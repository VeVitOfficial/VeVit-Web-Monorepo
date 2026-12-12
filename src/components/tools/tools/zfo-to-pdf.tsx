"use client";

// ZFO → PDF — datové zprávy a doručenky z datové schránky převede na PDF:
// souhrnná strana (obálka, přílohy, podpis, události) + přílohy PDF a obrázky
// jako další strany + ostatní přílohy vložené do PDF jako soubory. Lokálně.
import { useRef, useState } from "react";
import type { ToolComponentProps } from "@/components/tools/registry/data";
import { fmtSize, loadScript, toastSuccess } from "@/components/tools/tool-runtime";
import { ConverterProgress, PrivacyNote, downloadBlob, type PhaseState } from "@/components/tools/converter-ui";
import { ZFO_ACCEPT, ZFO_MAX, loadPdfDeps, zfoErrorText, zfoLang } from "@/components/tools/zfo/shared";
import { baseName, parseZfo } from "@/lib/zfo/message";
import { buildZfoPdf, type AttachmentFate, type ZfoPdfDeps } from "@/lib/zfo/pdf";

interface Item {
  file: File;
  status: "waiting" | "done" | "error";
  pdf?: Blob;
  outName?: string;
  note?: string;
}

export default function ZfoToPdf({ locale }: ToolComponentProps) {
  const lang = zfoLang(locale);
  const cs = lang === "cs";
  const [items, setItems] = useState<Item[]>([]);
  const [appendPages, setAppendPages] = useState(true);
  const [embedOthers, setEmbedOthers] = useState(true);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<PhaseState | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const depth = useRef(0);
  const [over, setOver] = useState(false);
  const depsRef = useRef<ZfoPdfDeps | null>(null);

  const add = (list: FileList | File[] | null) => {
    if (!list || running) return;
    const next = Array.from(list).map((file): Item => (
      file.size > ZFO_MAX
        ? { file, status: "error", note: cs ? `Větší než ${fmtSize(ZFO_MAX)}.` : `Larger than ${fmtSize(ZFO_MAX)}.` }
        : { file, status: "waiting" }
    ));
    setItems((prev) => [...prev.filter((p) => p.status !== "waiting" || !next.some((n) => n.file.name === p.file.name && n.file.size === p.file.size)), ...next]);
  };

  const summary = (fates: { fate: AttachmentFate }[]) => {
    const n = (f: AttachmentFate) => fates.filter((x) => x.fate === f).length;
    const parts: string[] = [];
    if (n("pages")) parts.push(cs ? `${n("pages")} příloh jako stránky` : `${n("pages")} attachment(s) as pages`);
    if (n("embedded") + n("failed")) parts.push(cs ? `${n("embedded") + n("failed")} vloženo jako soubor` : `${n("embedded") + n("failed")} embedded as file(s)`);
    if (n("skipped")) parts.push(cs ? `${n("skipped")} nepřipojeno` : `${n("skipped")} not included`);
    if (n("missing")) parts.push(cs ? `${n("missing")} není v ZFO` : `${n("missing")} not in the ZFO`);
    return parts.join(" · ");
  };

  const run = async () => {
    const todo = items.filter((i) => i.status === "waiting");
    if (!todo.length) return;
    setRunning(true);
    try {
      if (!depsRef.current) {
        setPhase({ label: cs ? "Načítám pdf-lib a písma…" : "Loading pdf-lib and fonts…" });
        depsRef.current = await loadPdfDeps();
      }
      let done = 0;
      for (const it of todo) {
        setPhase({ label: `${cs ? "Převádím" : "Converting"} ${done + 1}/${todo.length}: ${it.file.name}`, ratio: done / todo.length });
        let patch: Partial<Item>;
        try {
          const parsed = parseZfo(new Uint8Array(await it.file.arrayBuffer()));
          const signature = parsed.verify ? await parsed.verify() : null;
          const { bytes, fates } = await buildZfoPdf(parsed.message, { lang, appendPages, embedOthers, sourceName: it.file.name, signature }, depsRef.current);
          const pdf = new Blob([bytes as BlobPart], { type: "application/pdf" });
          const sigNote = !signature ? (cs ? "nepodepsaný soubor" : "unsigned file")
            : signature.status === "valid" ? (cs ? "podpis v pořádku" : "signature OK")
            : signature.status === "invalid" ? (cs ? "PODPIS NESEDÍ" : "SIGNATURE MISMATCH") : (cs ? "podpis neověřen" : "signature not verified");
          patch = { status: "done", pdf, outName: `${baseName(parsed.message, it.file.name)}.pdf`, note: [fmtSize(pdf.size), sigNote, summary(fates)].filter(Boolean).join(" · ") };
        } catch (e) {
          patch = { status: "error", note: zfoErrorText(e, lang) };
        }
        setItems((prev) => prev.map((p) => (p === it ? { ...p, ...patch } : p)));
        done++;
      }
      setPhase(null);
      toastSuccess(cs ? "Převod dokončen" : "Conversion finished");
    } catch (e) {
      setPhase({ label: (e as Error).message || (cs ? "Převod selhal." : "Conversion failed.") });
    } finally {
      setRunning(false);
    }
  };

  const doneItems = items.filter((i) => i.status === "done" && i.pdf);

  const downloadZip = async () => {
    await loadScript("/tools/assets/js/lib/jszip.min.js");
    const JSZip = (window as unknown as { JSZip: new () => { file(n: string, d: Blob): void; generateAsync(o: { type: "blob" }): Promise<Blob> } }).JSZip;
    const zip = new JSZip();
    const used = new Set<string>();
    for (const it of doneItems) {
      let n = it.outName!, k = 2;
      while (used.has(n)) n = it.outName!.replace(/\.pdf$/, ` (${k++}).pdf`);
      used.add(n);
      zip.file(n, it.pdf!);
    }
    downloadBlob(await zip.generateAsync({ type: "blob" }), "zfo-pdf.zip");
  };

  const title = cs ? "Přetáhněte sem soubory .zfo" : "Drop .zfo files here";
  return (
    <div className="stack" style={{ maxWidth: "46rem", margin: "0 auto" }}>
      <div
        className={`dropzone${over ? " dragover" : ""}`}
        role="button"
        tabIndex={0}
        aria-label={title}
        aria-disabled={running}
        onClick={() => !running && inputRef.current?.click()}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (!running) inputRef.current?.click(); } }}
        onDragEnter={(e) => { e.preventDefault(); depth.current++; setOver(true); }}
        onDragOver={(e) => e.preventDefault()}
        onDragLeave={(e) => { e.preventDefault(); if (--depth.current <= 0) setOver(false); }}
        onDrop={(e) => { e.preventDefault(); depth.current = 0; setOver(false); add(e.dataTransfer.files); }}
      >
        <span className="dz-ico"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="M17 8l-5-5-5 5" /><path d="M12 3v12" /></svg></span>
        <span className="dz-title">{title}</span>
        <span className="dz-hint">{cs ? "nebo klikněte pro výběr" : "or click to browse"}</span>
        <span className="dz-accept">{cs ? "Zprávy i doručenky z datové schránky · více souborů najednou" : "Data box messages and delivery receipts · multiple files"}</span>
        <input ref={inputRef} type="file" className="hidden" accept={ZFO_ACCEPT} multiple aria-hidden="true" onChange={(e) => { add(e.target.files); e.target.value = ""; }} />
      </div>

      <fieldset className="conv-options zfo-options" disabled={running}>
        <label className="conv-option">
          <input type="checkbox" checked={appendPages} onChange={(e) => setAppendPages(e.target.checked)} />
          <span>{cs ? "Připojit přílohy PDF a obrázky jako stránky" : "Append PDF and image attachments as pages"}<small>{cs ? "Za souhrnnou stranu se vloží celé dokumenty, vznikne jedno PDF k tisku nebo archivaci." : "Whole documents follow the summary page – one PDF to print or archive."}</small></span>
        </label>
        <label className="conv-option">
          <input type="checkbox" checked={embedOthers} onChange={(e) => setEmbedOthers(e.target.checked)} />
          <span>{cs ? "Ostatní přílohy vložit do PDF jako soubory" : "Embed other attachments in the PDF as files"}<small>{cs ? "Word, Excel, XML apod. zůstanou uvnitř PDF (panel příloh v prohlížeči PDF)." : "Word, Excel, XML etc. stay inside the PDF (attachments panel of your PDF viewer)."}</small></span>
        </label>
      </fieldset>

      {items.length ? (
        <ul className="file-list zfo-list" aria-live="polite">
          {items.map((it, i) => (
            <li key={`${it.file.name}-${i}`} className="file-item">
              <div className="fi-meta">
                <span className="fi-name" title={it.file.name}>{it.status === "done" ? it.outName : it.file.name}</span>
                <span className={`fi-size${it.status === "error" ? " text-destructive" : ""}`}>
                  {it.status === "waiting" ? `${fmtSize(it.file.size)} · ${cs ? "čeká na převod" : "waiting"}` : it.note}
                </span>
              </div>
              {it.status === "done" && it.pdf ? (
                <button type="button" className="btn btn-outline btn-sm" onClick={() => downloadBlob(it.pdf!, it.outName!)}>{cs ? "Stáhnout" : "Download"}</button>
              ) : null}
              {!running ? (
                <button type="button" className="btn btn-ghost btn-icon-sm fi-remove" aria-label={cs ? `Odebrat ${it.file.name}` : `Remove ${it.file.name}`} onClick={() => setItems((prev) => prev.filter((p) => p !== it))}>×</button>
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="row" style={{ flexWrap: "wrap" }}>
        <button type="button" className="btn btn-primary btn-touch" disabled={running || !items.some((i) => i.status === "waiting")} onClick={run}>
          {running ? (cs ? "Převádím…" : "Converting…") : (cs ? "Převést do PDF" : "Convert to PDF")}
        </button>
        {doneItems.length > 1 ? <button type="button" className="btn btn-outline" onClick={downloadZip}>{cs ? "Stáhnout vše (ZIP)" : "Download all (ZIP)"}</button> : null}
        <button type="button" className="btn btn-ghost" disabled={running || !items.length} onClick={() => setItems([])}>{cs ? "Vyčistit" : "Clear"}</button>
      </div>

      {phase ? <ConverterProgress work={phase} /> : null}

      <PrivacyNote>
        {cs
          ? "Převod běží jen ve vašem prohlížeči (pdf-lib), zprávy se nikam neodesílají. U podepsaných zpráv PDF uvádí, zda obsah od podepsání nikdo nezměnil."
          : "Conversion runs only in your browser (pdf-lib); messages are never uploaded. For signed messages the PDF states whether the content changed since signing."}
      </PrivacyNote>
    </div>
  );
}
