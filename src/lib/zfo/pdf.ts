// ZFO → PDF: souhrnná strana (obálka, přílohy, podpis, události doručení)
// + přílohy PDF a obrázky jako další strany + ostatní přílohy vložené do PDF
// jako soubory. pdf-lib a fontkit se předávají zvenku (v prohlížeči líně
// načtené UMD, v testech require), takže modul nemá žádné závislosti.
import type { SignatureInfo } from "./cms.ts";
import { envelopeRows, formatIsdsTime, type ZfoFile, type ZfoLang, type ZfoMessage } from "./message.ts";

/* eslint-disable @typescript-eslint/no-explicit-any -- pdf-lib je UMD bez typů */
export interface ZfoPdfDeps {
  PDFLib: any;
  fontkit: any;
  regular: ArrayBuffer | Uint8Array;
  bold: ArrayBuffer | Uint8Array;
  /** Volitelně: převede jiný obrázek (GIF, WebP, BMP, TIFF…) na PNG; null = nejde. */
  rasterize?: (data: Uint8Array, mime: string) => Promise<Uint8Array | null>;
}

export interface ZfoPdfOptions {
  lang: ZfoLang;
  /** Připojit přílohy PDF a obrázky jako stránky. */
  appendPages: boolean;
  /** Ostatní přílohy vložit do PDF jako soubory (panel příloh v prohlížeči PDF). */
  embedOthers: boolean;
  sourceName: string;
  signature: SignatureInfo | null;
  now?: Date;
}

export type AttachmentFate = "pages" | "embedded" | "skipped" | "missing" | "failed";

export interface ZfoPdfResult {
  bytes: Uint8Array;
  fates: { name: string; fate: AttachmentFate; pages?: number }[];
}

const T = {
  cs: {
    message: "Datová zpráva", delivery: "Doručenka", details: "Údaje zprávy", from: "Od", to: "Komu", attachments: "Přílohy", none: "Bez příloh.",
    signature: "Elektronická pečeť / podpis", events: "Události doručení", sigValid: "Obsah od podepsání nikdo nezměnil, podpis sedí k certifikátu.",
    sigInvalid: "Podpis NESEDÍ – obsah byl po podepsání změněn nebo je soubor poškozený.", sigUnknown: "Podpis se nepodařilo ověřit (nepodporovaný algoritmus).",
    sigNone: "Soubor není podepsaný (jen XML), pravost nelze ověřit.", signer: "Podepsal", signedAt: "Čas podpisu", validity: "Platnost certifikátu",
    chainNote: "Důvěryhodnost certifikátu vůči certifikační autoritě se při převodu neověřuje.",
    pages: (n: number) => `připojeno jako ${n === 1 ? "1 strana" : n < 5 ? `${n} strany` : `${n} stran`}`, embedded: "vloženo do PDF jako soubor",
    skipped: "nepřipojeno", missing: "není součástí ZFO (velkoobjemová zpráva)", failed: "nepodařilo se připojit, vloženo jako soubor",
    footer: (src: string, d: string) => `Převedeno z ${src} · ${d} · EveryTool.cz`, page: (i: number, n: number) => `Strana ${i} / ${n}`,
    attachmentOf: "Příloha",
  },
  en: {
    message: "Data message", delivery: "Delivery receipt", details: "Message details", from: "From", to: "To", attachments: "Attachments", none: "No attachments.",
    signature: "Electronic seal / signature", events: "Delivery events", sigValid: "The content has not changed since signing; the signature matches the certificate.",
    sigInvalid: "Signature does NOT match – the content was changed after signing or the file is damaged.", sigUnknown: "The signature could not be verified (unsupported algorithm).",
    sigNone: "The file is not signed (plain XML); authenticity cannot be verified.", signer: "Signed by", signedAt: "Signing time", validity: "Certificate validity",
    chainNote: "Trust of the certificate towards its certification authority is not checked during conversion.",
    pages: (n: number) => `appended as ${n} page${n === 1 ? "" : "s"}`, embedded: "embedded in the PDF as a file",
    skipped: "not included", missing: "not part of the ZFO (large message)", failed: "could not be appended, embedded as a file",
    footer: (src: string, d: string) => `Converted from ${src} · ${d} · EveryTool.cz`, page: (i: number, n: number) => `Page ${i} / ${n}`,
    attachmentOf: "Attachment",
  },
};

export function fmtBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1).replace(".0", "")} kB`;
  return `${(n / 1024 / 1024).toFixed(1).replace(".0", "")} MB`;
}

/** Znaky, které písmo nevykreslí (řídicí, NBSP varianty) → obyčejné. */
const clean = (s: string) => s.replace(/\r\n?/g, "\n").replace(/\t/g, "    ").replace(/[   ]/g, " ").replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, "");

const PW = 595.28, PH = 841.89, M = 48, CW = PW - 2 * M, BOTTOM = PH - 60;

export async function buildZfoPdf(m: ZfoMessage, opts: ZfoPdfOptions, deps: ZfoPdfDeps): Promise<ZfoPdfResult> {
  const { PDFDocument, rgb } = deps.PDFLib;
  const t = T[opts.lang];
  const doc = await PDFDocument.create();
  doc.registerFontkit(deps.fontkit);
  const font = await doc.embedFont(deps.regular, { subset: true });
  const bold = await doc.embedFont(deps.bold, { subset: true });
  const ink = rgb(0.09, 0.1, 0.12), grey = rgb(0.42, 0.44, 0.47), line = rgb(0.86, 0.87, 0.89);
  const accent = rgb(0.1, 0.36, 0.67), ok = rgb(0.08, 0.5, 0.27), bad = rgb(0.75, 0.12, 0.12);

  let page = doc.addPage([PW, PH]);
  const summaryPages = [page];
  let y = M;
  const newPage = () => { page = doc.addPage([PW, PH]); summaryPages.push(page); y = M; };
  const ensure = (h: number) => { if (y + h > BOTTOM) newPage(); };
  const w = (s: string, size: number, f = font) => f.widthOfTextAtSize(s, size);
  const text = (s: string, x: number, top: number, size: number, f = font, color = ink) => {
    if (s) page.drawText(s, { x, y: PH - top - size * 0.8, size, font: f, color });
  };
  const wrap = (s: string, maxW: number, size: number, f = font): string[] => {
    const out: string[] = [];
    for (const para of clean(s).split("\n")) {
      let cur = "";
      for (const word of para.split(/ +/).filter(Boolean)) {
        const test = cur ? `${cur} ${word}` : word;
        if (w(test, size, f) <= maxW) { cur = test; continue; }
        if (cur) out.push(cur);
        cur = word;
        while (w(cur, size, f) > maxW && cur.length > 1) {
          let n = cur.length - 1;
          while (n > 1 && w(cur.slice(0, n), size, f) > maxW) n--;
          out.push(cur.slice(0, n));
          cur = cur.slice(n);
        }
      }
      out.push(cur);
    }
    return out;
  };
  const para = (s: string, x: number, maxW: number, size: number, f = font, color = ink, lh = 1.35) => {
    for (const l of wrap(s, maxW, size, f)) { ensure(size * lh); text(l, x, y, size, f, color); y += size * lh; }
  };
  const heading = (s: string) => {
    ensure(40); y += 14;
    text(s, M, y, 12.5, bold, accent); y += 19;
    page.drawLine({ start: { x: M, y: PH - y }, end: { x: PW - M, y: PH - y }, thickness: 0.6, color: line }); y += 8;
  };

  // ── Záhlaví ──
  const isDelivery = m.kind === "delivery";
  page.drawRectangle({ x: 0, y: PH - 6, width: PW, height: 6, color: accent });
  text(isDelivery ? t.delivery : t.message, M, y, 22, bold); y += 30;
  if (m.fields.dmAnnotation) para(m.fields.dmAnnotation, M, CW, 13, font, ink, 1.3);
  y += 2;
  const party = (label: string, name?: string, box?: string) => {
    if (!name && !box) return;
    para(`${label}: ${[name, box ? `(${box})` : ""].filter(Boolean).join(" ")}`, M, CW, 10, font, grey);
  };
  party(t.from, m.fields.dmSender, m.fields.dbIDSender);
  party(t.to, m.fields.dmRecipient, m.fields.dbIDRecipient);

  // ── Obálka ──
  heading(t.details);
  const LW = 150;
  for (const [key, label, value] of envelopeRows(m, opts.lang)) {
    if (key === "dmAnnotation") continue;
    const lines = wrap(value, CW - LW - 8, 9.5);
    ensure(Math.min(lines.length, 3) * 13 + 4);
    text(label, M, y, 9, font, grey);
    for (const l of lines) { ensure(13); text(l, M + LW, y, 9.5); y += 13; }
    y += 3;
  }

  // ── Události (doručenka) ──
  if (m.events.length) {
    heading(t.events);
    for (const e of m.events) {
      const lines = wrap(e.descr, CW - LW - 8, 9.5);
      ensure(lines.length * 13 + 4);
      text(formatIsdsTime(e.time, opts.lang), M, y, 9, font, grey);
      for (const l of lines) { text(l, M + LW, y, 9.5); y += 13; }
      y += 3;
    }
  }

  // ── Přílohy: nejdřív zjistíme, co s kterou udělat (kvůli souhrnu) ──
  type Plan = { f: ZfoFile; fate: AttachmentFate; src?: any[]; img?: { kind: "png" | "jpg"; data: Uint8Array }; pages?: number };
  const plans: Plan[] = [];
  for (const f of m.files) {
    if (!f.data) { plans.push({ f, fate: "missing" }); continue; }
    if (opts.appendPages && f.mime === "application/pdf") {
      try {
        // Strany zkopírujeme hned: když kopie selže, souhrn už řekne pravdu.
        const src = await PDFDocument.load(f.data, { ignoreEncryption: true, updateMetadata: false });
        const copied = await doc.copyPages(src, src.getPageIndices());
        plans.push({ f, fate: "pages", src: copied, pages: copied.length });
        continue;
      } catch { plans.push({ f, fate: "failed" }); continue; }
    }
    if (opts.appendPages && f.mime.startsWith("image/")) {
      let img: Plan["img"];
      if (f.mime === "image/png") img = { kind: "png", data: f.data };
      else if (f.mime === "image/jpeg") img = { kind: "jpg", data: f.data };
      else {
        const png = deps.rasterize ? await deps.rasterize(f.data, f.mime).catch(() => null) : null;
        if (png) img = { kind: "png", data: png };
      }
      if (img) { plans.push({ f, fate: "pages", img, pages: 1 }); continue; }
    }
    plans.push({ f, fate: opts.embedOthers ? "embedded" : "skipped" });
  }

  // Obrázky zkusíme vložit hned, ať případné selhání ještě stihne souhrn.
  const embeddedImgs = new Map<Plan, any>();
  for (const p of plans) {
    if (!p.img) continue;
    try { embeddedImgs.set(p, p.img.kind === "png" ? await doc.embedPng(p.img.data) : await doc.embedJpg(p.img.data)); }
    catch { p.fate = "failed"; p.img = undefined; p.pages = undefined; }
  }

  // Doručenka přílohy nikdy nemá; sekci u ní vynecháme.
  if (!isDelivery || m.files.length) heading(`${t.attachments} (${m.files.length})`);
  if (!m.files.length && !isDelivery) para(t.none, M, CW, 9.5, font, grey);
  plans.forEach((p, i) => {
    const fate = p.fate === "pages" ? t.pages(p.pages ?? 1) : p.fate === "failed" ? (opts.embedOthers ? t.failed : t.skipped) : t[p.fate];
    const meta = [p.f.mime, p.f.size ? fmtBytes(p.f.size) : "", p.f.metaType === "main" ? (opts.lang === "cs" ? "hlavní dokument" : "main document") : "", fate].filter(Boolean).join(" · ");
    ensure(28);
    text(`${i + 1}.`, M, y, 9.5, bold);
    for (const l of wrap(p.f.name, CW - 18, 9.5, bold)) { ensure(13); text(l, M + 18, y, 9.5, bold); y += 13; }
    for (const l of wrap(meta, CW - 18, 8.5)) { ensure(12); text(l, M + 18, y, 8.5, font, grey); y += 12; }
    y += 4;
  });

  // ── Podpis ──
  heading(t.signature);
  const sig = opts.signature;
  if (!sig) para(t.sigNone, M, CW, 9.5, font, grey);
  else {
    const [msg, color] = sig.status === "valid" ? [t.sigValid, ok] : sig.status === "invalid" ? [t.sigInvalid, bad] : [t.sigUnknown, grey];
    para(msg, M, CW, 10, bold, color);
    y += 3;
    const rows: [string, string][] = [];
    if (sig.signer) rows.push([t.signer, [sig.signer.subject, sig.signer.organization, sig.signer.issuer && sig.signer.issuer !== sig.signer.subject && `(${sig.signer.issuer})`].filter(Boolean).join(", ")]);
    if (sig.signingTime) rows.push([t.signedAt, formatIsdsTime(sig.signingTime, opts.lang)]);
    if (sig.signer?.notBefore && sig.signer.notAfter) rows.push([t.validity, `${formatIsdsTime(sig.signer.notBefore, opts.lang)} – ${formatIsdsTime(sig.signer.notAfter, opts.lang)}`]);
    for (const [label, value] of rows) {
      ensure(14); text(label, M, y, 9, font, grey);
      for (const l of wrap(value, CW - LW - 8, 9.5)) { ensure(13); text(l, M + LW, y, 9.5); y += 13; }
      y += 3;
    }
    para(t.chainNote, M, CW, 8.5, font, grey);
  }

  // ── Připojení stran a souborů ──
  for (const p of plans) {
    if (p.src) {
      p.src.forEach((pg: any) => doc.addPage(pg));
    } else if (embeddedImgs.has(p)) {
      const img = embeddedImgs.get(p);
      const pg = doc.addPage([PW, PH]);
      const caption = clean(`${t.attachmentOf}: ${p.f.name}`);
      pg.drawText(caption.length > 110 ? caption.slice(0, 107) + "…" : caption, { x: M, y: PH - M + 10, size: 9, font, color: grey });
      const maxW = CW, maxH = PH - 2 * M - 20;
      const s = Math.min(maxW / img.width, maxH / img.height, 1);
      const iw = img.width * s, ih = img.height * s;
      pg.drawImage(img, { x: (PW - iw) / 2, y: PH - M - 20 - ih, width: iw, height: ih });
    }
    if ((p.fate === "embedded" || (p.fate === "failed" && opts.embedOthers)) && p.f.data) {
      await doc.attach(p.f.data, p.f.name, { mimeType: p.f.mime, description: `${t.attachmentOf}: ${p.f.name}` });
    }
  }

  // ── Patička souhrnných stran ──
  const stamp = formatIsdsTime(opts.now ?? new Date(), opts.lang);
  summaryPages.forEach((pg, i) => {
    pg.drawLine({ start: { x: M, y: 40 }, end: { x: PW - M, y: 40 }, thickness: 0.5, color: line });
    const foot = clean(t.footer(opts.sourceName, stamp));
    pg.drawText(foot.length > 100 ? foot.slice(0, 97) + "…" : foot, { x: M, y: 28, size: 7.5, font, color: grey });
    const pn = t.page(i + 1, summaryPages.length);
    pg.drawText(pn, { x: PW - M - w(pn, 7.5), y: 28, size: 7.5, font, color: grey });
  });

  doc.setTitle(clean(m.fields.dmAnnotation || (isDelivery ? t.delivery : t.message)));
  if (m.fields.dmSender) doc.setAuthor(clean(m.fields.dmSender));
  doc.setSubject(`${isDelivery ? t.delivery : t.message}${m.fields.dmID ? ` ${m.fields.dmID}` : ""}`);
  doc.setProducer("EveryTool.cz");
  doc.setCreator("EveryTool.cz – ZFO → PDF");

  const bytes = await doc.save();
  return { bytes, fates: plans.map((p) => ({ name: p.f.name, fate: p.fate, pages: p.pages })) };
}
