"use client";

// AI vylepšení textu — jeden dotaz na /tools/api/ai/content-improver (NDJSON stream).
// Markdown se renderuje přes UMD safe-markdown (DOMPurify).
import { useRef } from "react";
import type { ToolComponentProps } from "@/components/tools/registry/data";
import { useCopy, Icon } from "@/components/tools/tool-runtime";
import { useAiSingle } from "./_ai-shared";

export default function ContentImprover({ locale }: ToolComponentProps) {
  const EN = locale === "en";
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const { copied, copy } = useCopy(locale);
  const { running, showOut, errMsg, mdRef, go, copyResult } = useAiSingle(
    "content-improver", locale, EN ? "Generating…" : "Generuji…", EN ? "Paste text to improve." : "Vložte text k vylepšení.",
  );

  return (
    <div className="stack" style={{ maxWidth: "46rem", margin: "0 auto" }}>
      <div className="ai-head"><span className="badge badge-ai">AI</span></div>
      <textarea
        className="textarea" ref={inputRef} rows={10}
        placeholder={EN ? "Paste the text you want to improve (style, clarity, fluency)…" : "Vložte text, který chcete vylepšit (styl, srozumitelnost, plynulost)…"}
      />
      <button className="btn btn-primary btn-touch" type="button" onClick={() => go(inputRef.current?.value || "")}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><line x1="5" x2="5" y1="12" y2="12" /><line x1="3" x2="5" y1="12" y2="12" /><line x1="19" x2="21" y1="12" y2="12" /><line x1="19" x2="19" y1="12" y2="12" /></svg>
        <span className="ci-label" style={{ display: running ? "none" : undefined }}>{EN ? "Improve text" : "Vylepšit text"}</span>
        <span className="ci-stop" style={{ display: running ? undefined : "none" }}>{EN ? "Stop" : "Zastavit"}</span>
      </button>
      {errMsg ? (
        <div className="ai-error"><span className="ai-error-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="8" y2="12" /><line x1="12" x2="12.01" y1="16" y2="16" /></svg></span><span>{errMsg}</span></div>
      ) : null}
      {showOut ? (
        <div className="result-card">
          <div className="markdown-body" ref={mdRef} />
          <div className="row" style={{ gap: "0.5rem", marginTop: "0.75rem" }}>
            <button className="btn btn-secondary btn-sm" type="button" onClick={() => { void copyResult(); void copy(mdRef.current?.innerText || ""); }}>
              {copied ? <Icon name="Check" size={14} /> : <Icon name="Copy" size={14} />} {EN ? "Copy" : "Kopírovat"}
            </button>
          </div>
        </div>
      ) : null}
      <p className="muted" style={{ fontSize: "0.8rem" }}>{EN ? "Improves text in terms of style, clarity and fluency. Runs locally via Ollama. Max 20,000 characters of input." : "Vylepší text po stránce stylu, srozumitelnosti a plynulosti. Běží lokálně přes Ollamu. Vstup max 20 000 znaků."}</p>
    </div>
  );
}
