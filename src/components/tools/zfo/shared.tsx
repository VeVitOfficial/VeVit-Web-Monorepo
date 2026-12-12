"use client";

// Sdílené části nástrojů pro .zfo z datové schránky (prohlížeč, převod do PDF).
import type { SignatureInfo } from "@/lib/zfo/cms";
import { formatIsdsTime, ZfoError, type ZfoLang } from "@/lib/zfo/message";
import type { ZfoPdfDeps } from "@/lib/zfo/pdf";
import type { Locale } from "@/components/tools/registry/data";
import { loadScript } from "@/components/tools/tool-runtime";

/** Čeština pro cs/sk, jinak angličtina (ZFO je český formát). */
export const zfoLang = (locale: Locale): ZfoLang => (locale === "cs" || locale === "sk" ? "cs" : "en");

export const ZFO_ACCEPT = ".zfo,.xml,application/vnd.software602.filler.form-xml-zip";
export const ZFO_MAX = 100 * 1024 * 1024;

const LIB = "/tools/assets/js/lib/";

export async function loadPdfDeps(): Promise<ZfoPdfDeps> {
  await Promise.all([loadScript(`${LIB}pdf-lib.min.js`), loadScript(`${LIB}invoice/fontkit.umd.min.js`)]);
  const fetchBytes = async (u: string) => {
    const r = await fetch(u);
    if (!r.ok) throw new Error(`Font ${r.status}`);
    return r.arrayBuffer();
  };
  const [regular, bold] = await Promise.all([fetchBytes(`${LIB}invoice/LiberationSans-Regular.ttf`), fetchBytes(`${LIB}invoice/LiberationSans-Bold.ttf`)]);
  const w = window as unknown as { PDFLib: unknown; fontkit: unknown };
  return { PDFLib: w.PDFLib, fontkit: w.fontkit, regular, bold, rasterize: rasterizeImage };
}

/** GIF/WebP/BMP/TIFF… → PNG přes canvas (co prohlížeč umí dekódovat). */
export async function rasterizeImage(data: Uint8Array, mime: string): Promise<Uint8Array | null> {
  try {
    const bmp = await createImageBitmap(new Blob([data as BlobPart], { type: mime }));
    const c = document.createElement("canvas");
    c.width = bmp.width; c.height = bmp.height;
    c.getContext("2d")!.drawImage(bmp, 0, 0);
    bmp.close();
    const blob = await new Promise<Blob | null>((res) => c.toBlob(res, "image/png"));
    return blob ? new Uint8Array(await blob.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

export function zfoErrorText(e: unknown, lang: ZfoLang): string {
  const cs = lang === "cs";
  if (e instanceof ZfoError) {
    if (e.code === "form602") {
      return cs
        ? "Tohle vypadá na formulář 602 (Form Filler), ne na zprávu z datové schránky. Formuláře 602 otevřete v aplikaci 602 Form Filler nebo na portálu úřadu."
        : "This looks like a 602 form (Form Filler), not a data box message. Open 602 forms in 602 Form Filler or on the authority's portal.";
    }
    if (e.code === "bad-xml") return cs ? `Soubor je poškozený (XML: ${e.message}).` : `The file is damaged (XML: ${e.message}).`;
    return cs
      ? "Soubor není zpráva ani doručenka z datové schránky. Nahrajte .zfo stažené z datové schránky (např. „Stáhnout ZFO“)."
      : "The file is not a data box message or delivery receipt. Upload a .zfo downloaded from the Czech data box (ISDS).";
  }
  return (e as Error)?.message || (cs ? "Soubor se nepodařilo přečíst." : "Could not read the file.");
}

export function SignatureBadge({ sig, pending, signed, lang }: { sig: SignatureInfo | null; pending: boolean; signed: boolean; lang: ZfoLang }) {
  const cs = lang === "cs";
  let tone = "muted", title: string, detail = "";
  if (!signed) title = cs ? "Nepodepsaný soubor – pravost nelze ověřit" : "Unsigned file – authenticity cannot be verified";
  else if (pending || !sig) title = cs ? "Ověřuji podpis…" : "Verifying signature…";
  else if (sig.status === "valid") { tone = "ok"; title = cs ? "Obsah od podepsání nikdo nezměnil" : "Content unchanged since signing"; }
  else if (sig.status === "invalid") { tone = "bad"; title = cs ? "Podpis nesedí – obsah byl změněn nebo je soubor poškozený" : "Signature mismatch – content changed or file damaged"; }
  else title = cs ? "Podpis se nepodařilo ověřit (nepodporovaný algoritmus)" : "Signature could not be verified (unsupported algorithm)";
  if (sig?.signer) {
    const who = [sig.signer.subject, sig.signer.organization].filter(Boolean).join(", ");
    detail = `${cs ? "Podepsal" : "Signed by"}: ${who}${sig.signingTime ? ` · ${formatIsdsTime(sig.signingTime, lang)}` : ""}`;
  }
  return (
    <div className={`zfo-sig zfo-sig-${tone}`} role="status" data-testid="zfo-signature">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {tone === "ok" ? <><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></>
          : tone === "bad" ? <><circle cx="12" cy="12" r="10" /><path d="m15 9-6 6" /><path d="m9 9 6 6" /></>
          : <><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></>}
      </svg>
      <div>
        <strong>{title}</strong>
        {detail ? <small>{detail}</small> : null}
        {signed && sig && sig.status !== "invalid" ? (
          <small>{cs ? "Důvěryhodnost certifikátu vůči certifikační autoritě se v prohlížeči neověřuje." : "Certificate trust (certification authority chain) is not checked in the browser."}</small>
        ) : null}
      </div>
    </div>
  );
}
