"use client";

// AI SEO meta generátor — React port legacy tools/assets/js/tools/ai-seo.js.
// Jeden dotaz na /tools/api/ai/[tool] (NDJSON stream), výstup přes
// VeVitMarkdown. Markup i logika 1:1 s legacy. Komponenta renderuje POUZE
// vnitřní tělo (.stack) — shell dodává src/app/tools/[tool]/page.tsx.
//
// Odchylka: route odmítá `model` v těle (server vybírá model) — port ho
import { useCallback, useEffect, useRef, useState } from "react";
import type { ToolComponentProps } from "@/components/tools/registry/data";
import { copyText, loadScript } from "@/components/tools/tool-runtime";

// ── Sdílené AI helpery (port lib/ai-tool.js + lib/safe-markdown.js) ──────
type VvMd = { renderInto(el: HTMLElement, md: string): boolean };
function vvMd(): VvMd | undefined {
  return (window as unknown as { VeVitMarkdown?: VvMd }).VeVitMarkdown;
}
let mdLibP: Promise<void> | null = null;
async function ensureMarkdown(): Promise<void> {
  if (mdLibP) return mdLibP;
  mdLibP = (async () => {
    await loadScript("/tools/assets/js/lib/marked.min.js");
    await loadScript("/tools/assets/js/lib/purify.min.js");
    await loadScript("/tools/assets/js/lib/safe-markdown.js");
  })();
  return mdLibP;
}
interface AiOpts { prompt: string; locale?: ToolComponentProps["locale"]; onToken: (full: string) => void; onDone: (full: string) => void; onError: (msg: string) => void; }
function runAi(opts: AiOpts): { abort: () => void } {
  const controller = new AbortController();
  let full = "";
  let done = false;
  fetch("/tools/api/ai/ai-seo", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt: opts.prompt, tool: "ai-seo", stream: true }),
    signal: controller.signal,
  })
    .then(async (res) => {
      if (!res.ok) {
        let d: { message?: string; error?: string } = {};
        try { d = (await res.json()) as { message?: string; error?: string }; } catch { /* ignore */ }
        throw new Error(d.message || d.error || `HTTP ${res.status}`);
      }
      const reader = res.body!.getReader();
      const dec = new TextDecoder();
      let buf = "";
      for (;;) {
        const ch = await reader.read();
        if (ch.done) { if (!done) { done = true; opts.onDone(full); } return; }
        buf += dec.decode(ch.value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() || "";
        for (const line of lines) {
          if (!line.trim()) continue;
          try {
            const p = JSON.parse(line) as { response?: string; text?: string; done?: boolean };
            if (p.response || p.text) { full += p.response || p.text; opts.onToken(full); }
            if (p.done) { done = true; opts.onDone(full); return; }
          } catch { /* ignoruj */ }
        }
      }
    })
    .catch((e: unknown) => {
      if ((e instanceof DOMException || e instanceof Error) && e.name === "AbortError") { if (!done) opts.onDone(full); return; }
      opts.onError(e instanceof Error ? e.message || FALLBACK_ERR(opts.locale) : FALLBACK_ERR(opts.locale));
    });
  return { abort: () => controller.abort() };
}

const FALLBACK_ERR = (locale?: ToolComponentProps["locale"]): string =>
  locale === "en" ? "An unknown error occurred. Please try again." : "Nastala neznámá chyba. Zkuste to znovu.";

const TXT_CS = {
  model: "",
  run: "Vygenerovat meta",
  stop: "Zastavit",
  copy: "Kopírovat",
  errEmpty: "Vložte obsah nebo klíčová slova.",
  working: "Generuji…",
  note: "Vygeneruje SEO title (≤60 znaků) a meta description (≤155 znaků). Běží lokálně přes Ollamu. Vstup max 20 000 znaků.",
  placeholder: "Vložte obsah stránky (nebo klíčová slova)…",
};

const TXT_EN: typeof TXT_CS = {
  model: "",
  run: "Generate meta",
  stop: "Stop",
  copy: "Copy",
  errEmpty: "Paste the page content or keywords.",
  working: "Generating…",
  note: "Generates an SEO title (≤60 characters) and meta description (≤155 characters). Runs locally via Ollama. Input max 20,000 characters.",
  placeholder: "Paste the page content (or keywords)…",
};

export default function AiSeo({ locale }: ToolComponentProps) {
  const TXT = locale === "en" ? TXT_EN : TXT_CS;
  const [input, setInput] = useState("");
  const [running, setRunning] = useState(false);
  const [error, setError] = useState("");
  const [hasOut, setHasOut] = useState(false);
  const handleRef = useRef<{ abort: () => void } | null>(null);
  const mdRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = document.getElementById("tool-root");
    if (el) el.setAttribute("data-tool-state", running ? "processing" : hasOut ? "success" : "idle");
  }, [running, hasOut]);

  const renderMd = useCallback((text: string) => {
    if (!mdRef.current) return;
    ensureMarkdown().then(() => {
      if (!mdRef.current) return;
      const api = vvMd();
      if (!api || !api.renderInto(mdRef.current, text)) mdRef.current.textContent = text;
    });
  }, []);

  const go = useCallback(() => {
    if (handleRef.current) { handleRef.current.abort(); handleRef.current = null; setRunning(false); return; }
    const text = input.trim();
    if (!text) { setError(TXT.errEmpty); return; }
    setError("");
    setHasOut(true);
    if (mdRef.current) mdRef.current.textContent = TXT.working;
    setRunning(true);
    handleRef.current = runAi({
      prompt: text,
      locale,
      onToken: (full) => renderMd(full),
      onDone: (full) => { setRunning(false); handleRef.current = null; if (!full && mdRef.current) mdRef.current.textContent = ""; },
      onError: (m) => { setRunning(false); handleRef.current = null; setHasOut(false); setError(m); },
    });
  }, [input, renderMd]);

  return (
    <div className="stack" style={{ maxWidth: "46rem", margin: "0 auto" }}>
      <div className="ai-head"><span className="badge badge-ai">AI</span><span className="muted" style={{ fontSize: "0.875rem" }}>{TXT.model ? <span className="muted" style={{ fontSize: "0.875rem" }}>{TXT.model}</span> : null}</span></div>
      <textarea className="textarea" id="seo-input" rows={10} placeholder={TXT.placeholder} value={input} onChange={(e) => setInput(e.target.value)} />
      <button className="btn btn-primary btn-touch" id="seo-run" type="button" onClick={go}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>{" "}
        <span className="seo-label" style={{ display: running ? "none" : undefined }}>{TXT.run}</span>
        <span className="seo-stop" style={{ display: running ? undefined : "none" }}>{TXT.stop}</span>
      </button>
      <div className={`ai-error${error ? "" : " hidden"}`} id="seo-error">
        <span className="ai-error-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="8" y2="12" /><line x1="12" x2="12.01" y1="16" y2="16" /></svg></span>
        <span id="seo-error-text">{error}</span>
      </div>
      <div className={`result-card${hasOut ? "" : " hidden"}`} id="seo-out">
        <div className="markdown-body" id="seo-md" ref={mdRef} />
        <div className="row" style={{ gap: "0.5rem", marginTop: "0.75rem" }}>
          <button className="btn btn-secondary btn-sm" id="seo-copy" type="button" onClick={() => { const el = mdRef.current; void copyText(el?.innerText || el?.textContent || "", locale); }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg> {TXT.copy}
          </button>
        </div>
      </div>
      <p className="muted" style={{ fontSize: "0.8rem" }}>{TXT.note}</p>
    </div>
  );
}