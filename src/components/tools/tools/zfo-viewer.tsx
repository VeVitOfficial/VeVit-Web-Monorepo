"use client";

// Prohlížeč ZFO — datové zprávy a doručenky z datové schránky (ISDS).
// Vše lokálně: rozbalení podpisu (CMS), XML obálka, přílohy ke stažení/náhledu,
// ověření, že obsah od podepsání nikdo nezměnil (WebCrypto).
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ToolComponentProps } from "@/components/tools/registry/data";
import { fmtSize, loadScript, toastError, toastSuccess } from "@/components/tools/tool-runtime";
import { ConverterDropzone, PrivacyNote, downloadBlob } from "@/components/tools/converter-ui";
import { SignatureBadge, ZFO_ACCEPT, ZFO_MAX, loadPdfDeps, zfoErrorText, zfoLang } from "@/components/tools/zfo/shared";
import type { SignatureInfo } from "@/lib/zfo/cms";
import { baseName, envelopeRows, extOf, formatIsdsTime, parseZfo, type ZfoFile, type ZfoMessage } from "@/lib/zfo/message";

const TEXT_EXT = new Set(["txt", "xml", "csv", "json", "isdoc", "html", "htm", "md"]);
const IMG_MIME = new Set(["image/png", "image/jpeg", "image/gif", "image/webp", "image/bmp"]);

type PreviewKind = "pdf" | "image" | "text" | null;
function previewKind(f: ZfoFile): PreviewKind {
  if (!f.data) return null;
  if (f.mime === "application/pdf" && f.data[0] === 0x25 && f.data[1] === 0x50) return "pdf"; // %P
  if (IMG_MIME.has(f.mime)) return "image";
  if (f.mime.startsWith("text/") || TEXT_EXT.has(extOf(f.name)) || f.mime.endsWith("/xml") || f.mime.endsWith("+xml")) return "text";
  return null;
}

const TEXT_LIMIT = 300_000;

export default function ZfoViewer({ locale }: ToolComponentProps) {
  const lang = zfoLang(locale);
  const cs = lang === "cs";
  const [file, setFile] = useState<File | null>(null);
  const [msg, setMsg] = useState<ZfoMessage | null>(null);
  const [signed, setSigned] = useState(false);
  const [sig, setSig] = useState<SignatureInfo | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [preview, setPreview] = useState<{ kind: PreviewKind; url?: string; text?: string } | null>(null);
  const urlRef = useRef("");
  const loadId = useRef(0);

  const freeUrl = () => { if (urlRef.current) { URL.revokeObjectURL(urlRef.current); urlRef.current = ""; } };
  useEffect(() => freeUrl, []);

  const onFile = useCallback(async (f: File) => {
    const id = ++loadId.current;
    setFile(f); setMsg(null); setSig(null); setError(""); setOpen(null); setPreview(null); freeUrl();
    if (f.size > ZFO_MAX) { setError(cs ? `Soubor je větší než ${fmtSize(ZFO_MAX)}.` : `The file is larger than ${fmtSize(ZFO_MAX)}.`); return; }
    setBusy(true);
    try {
      const parsed = parseZfo(new Uint8Array(await f.arrayBuffer()));
      if (id !== loadId.current) return;
      setMsg(parsed.message);
      setSigned(!!parsed.verify);
      if (parsed.verify) parsed.verify().then((s) => { if (id === loadId.current) setSig(s); }).catch(() => {
        if (id === loadId.current) setSig({ status: "unknown", contentIntact: null, signer: null, signingTime: null });
      });
    } catch (e) {
      if (id === loadId.current) setError(zfoErrorText(e, lang));
    } finally {
      if (id === loadId.current) setBusy(false);
    }
  }, [cs, lang]);

  const rows = useMemo(() => (msg ? envelopeRows(msg, lang).filter(([k]) => k !== "dmAnnotation") : []), [msg, lang]);

  const download = (f: ZfoFile) => {
    if (!f.data) return;
    downloadBlob(new Blob([f.data as BlobPart], { type: "application/octet-stream" }), f.name);
  };

  const downloadAll = async () => {
    if (!msg) return;
    try {
      await loadScript("/tools/assets/js/lib/jszip.min.js");
      const JSZip = (window as unknown as { JSZip: new () => { file(n: string, d: Uint8Array): void; generateAsync(o: { type: "blob" }): Promise<Blob> } }).JSZip;
      const zip = new JSZip();
      const used = new Set<string>();
      for (const f of msg.files) {
        if (!f.data) continue;
        let n = f.name, k = 2;
        while (used.has(n.toLowerCase())) { const e = extOf(f.name); n = e ? f.name.replace(new RegExp(`\\.${e}$`, "i"), ` (${k++}).${e}`) : `${f.name} (${k++})`; }
        used.add(n.toLowerCase());
        zip.file(n, f.data);
      }
      downloadBlob(await zip.generateAsync({ type: "blob" }), `${baseName(msg, file?.name ?? "zprava")}_prilohy.zip`);
      toastSuccess(cs ? "Přílohy staženy" : "Attachments downloaded");
    } catch (e) {
      toastError((e as Error).message);
    }
  };

  const toggle = (i: number) => {
    freeUrl();
    if (open === i || !msg) { setOpen(null); setPreview(null); return; }
    const f = msg.files[i];
    const kind = previewKind(f);
    setOpen(i);
    if (!f.data || !kind) { setPreview({ kind: null }); return; }
    if (kind === "text") {
      const t = new TextDecoder("utf-8").decode(f.data.subarray(0, TEXT_LIMIT));
      setPreview({ kind, text: f.data.length > TEXT_LIMIT ? `${t}\n…` : t });
      return;
    }
    urlRef.current = URL.createObjectURL(new Blob([f.data as BlobPart], { type: kind === "pdf" ? "application/pdf" : f.mime }));
    setPreview({ kind, url: urlRef.current });
  };

  const [pdfBusy, setPdfBusy] = useState(false);
  const saveAsPdf = async () => {
    if (!msg) return;
    setPdfBusy(true);
    try {
      const { buildZfoPdf } = await import("@/lib/zfo/pdf");
      const deps = await loadPdfDeps();
      const { bytes } = await buildZfoPdf(msg, { lang, appendPages: true, embedOthers: true, sourceName: file?.name ?? "zprava.zfo", signature: signed ? sig : null }, deps);
      downloadBlob(new Blob([bytes as BlobPart], { type: "application/pdf" }), `${baseName(msg, file?.name ?? "zprava")}.pdf`);
      toastSuccess(cs ? "PDF uloženo" : "PDF saved");
    } catch (e) {
      toastError((e as Error).message || (cs ? "Převod do PDF selhal." : "PDF conversion failed."));
    } finally {
      setPdfBusy(false);
    }
  };

  const clear = () => { loadId.current++; setFile(null); setMsg(null); setSig(null); setError(""); setOpen(null); setPreview(null); freeUrl(); };

  const isDelivery = msg?.kind === "delivery";

  return (
    <div className="stack" style={{ maxWidth: "52rem", margin: "0 auto" }}>
      <ConverterDropzone
        title={cs ? "Přetáhněte sem soubor .zfo" : "Drop a .zfo file here"}
        hint={cs ? "nebo klikněte pro výběr" : "or click to browse"}
        accept={ZFO_ACCEPT}
        acceptLabel={cs ? "Zpráva nebo doručenka z datové schránky (.zfo)" : "Czech data box message or delivery receipt (.zfo)"}
        file={file}
        onFile={onFile}
        disabled={busy}
      />

      {error ? <p className="error-text" role="alert">{error}</p> : null}

      {msg ? (
        <section className="zfo-card" aria-label={isDelivery ? (cs ? "Doručenka" : "Delivery receipt") : (cs ? "Datová zpráva" : "Data message")}>
          <header className="zfo-head">
            <span className="zfo-kind">{isDelivery ? (cs ? "Doručenka" : "Delivery receipt") : (cs ? "Datová zpráva" : "Data message")}{msg.fields.dmID ? ` · ${msg.fields.dmID}` : ""}</span>
            <h2 className="zfo-subject">{msg.fields.dmAnnotation || (cs ? "(bez věci)" : "(no subject)")}</h2>
            <p className="zfo-parties">
              <span><b>{cs ? "Od" : "From"}:</b> {msg.fields.dmSender || "—"}</span>
              <span><b>{cs ? "Komu" : "To"}:</b> {msg.fields.dmRecipient || "—"}</span>
            </p>
          </header>

          <SignatureBadge sig={sig} pending={signed && !sig} signed={signed} lang={lang} />

          <dl className="zfo-env">
            {rows.map(([k, label, value]) => (
              <div key={k}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>

          {msg.events.length ? (
            <div className="stack-sm">
              <h3 className="zfo-h">{cs ? "Události doručení" : "Delivery events"}</h3>
              <ol className="zfo-events">
                {msg.events.map((e, i) => <li key={i}><time>{formatIsdsTime(e.time, lang)}</time><span>{e.descr}</span></li>)}
              </ol>
            </div>
          ) : null}

          {!isDelivery || msg.files.length ? (
            <div className="stack-sm">
              <div className="row-between">
                <h3 className="zfo-h">{cs ? "Přílohy" : "Attachments"} ({msg.files.length})</h3>
                {msg.files.filter((f) => f.data).length > 1 ? (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={downloadAll}>{cs ? "Stáhnout vše (ZIP)" : "Download all (ZIP)"}</button>
                ) : null}
              </div>
              {!msg.files.length ? <p className="muted">{cs ? "Zpráva nemá přílohy." : "The message has no attachments."}</p> : null}
              <ul className="file-list zfo-list">
                {msg.files.map((f, i) => (
                  <li key={i} className="stack-sm">
                    <div className="file-item">
                      <div className="fi-meta">
                        <span className="fi-name" title={f.name}>{f.name}</span>
                        <span className="fi-size">
                          {[f.mime, f.data ? fmtSize(f.size) : (cs ? "není součástí ZFO (velkoobjemová zpráva)" : "not inside the ZFO (large message)"), f.metaType === "main" ? (cs ? "hlavní dokument" : "main document") : ""].filter(Boolean).join(" · ")}
                        </span>
                      </div>
                      {f.data ? (
                        <>
                          <button type="button" className="btn btn-ghost btn-sm" aria-expanded={open === i} onClick={() => toggle(i)}>{open === i ? (cs ? "Skrýt" : "Hide") : (cs ? "Zobrazit" : "View")}</button>
                          <button type="button" className="btn btn-outline btn-sm" onClick={() => download(f)}>{cs ? "Stáhnout" : "Download"}</button>
                        </>
                      ) : null}
                    </div>
                    {open === i && preview ? (
                      <div className="zfo-preview">
                        {preview.kind === "pdf" ? <iframe src={preview.url} title={f.name} /> : null}
                        {/* eslint-disable-next-line @next/next/no-img-element -- blob: URL přílohy */}
                        {preview.kind === "image" ? <img src={preview.url} alt={f.name} /> : null}
                        {preview.kind === "text" ? <pre>{preview.text}</pre> : null}
                        {preview.kind === null ? (
                          <p className="muted">
                            {/^(zfo|fo)$/.test(extOf(f.name))
                              ? (cs ? "Příloha je formulář 602 – otevřete ji po stažení v aplikaci 602 Form Filler." : "The attachment is a 602 form – open it in 602 Form Filler after downloading.")
                              : (cs ? "Náhled tohoto typu není k dispozici, přílohu stáhněte." : "No preview for this type; download the attachment.")}
                          </p>
                        ) : null}
                      </div>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="row" style={{ flexWrap: "wrap" }}>
            <button type="button" className="btn btn-primary" onClick={saveAsPdf} disabled={pdfBusy || (signed && !sig)}>
              {pdfBusy ? (cs ? "Vytvářím PDF…" : "Creating PDF…") : (cs ? "Uložit jako PDF" : "Save as PDF")}
            </button>
            <button type="button" className="btn btn-ghost" onClick={clear}>{cs ? "Otevřít jiný soubor" : "Open another file"}</button>
          </div>
        </section>
      ) : null}

      <PrivacyNote>
        {cs
          ? "Soubor se čte jen ve vašem prohlížeči, nic se neodesílá na server. Podpis se ověřuje přes WebCrypto. Více zpráv najednou převedete nástrojem ZFO → PDF."
          : "The file is read only in your browser; nothing is uploaded. The signature is checked with WebCrypto. Convert several messages at once with the ZFO → PDF tool."}
      </PrivacyNote>
    </div>
  );
}
