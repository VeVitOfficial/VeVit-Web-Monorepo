"use client";

// AI psaní eseje — jeden dotaz na /tools/api/ai/essay-writer (NDJSON stream).
// Markdown se renderuje přes UMD safe-markdown (DOMPurify).
import { useRef } from "react";
import type { ToolComponentProps } from "@/components/tools/registry/data";
import { useCopy, Icon } from "@/components/tools/tool-runtime";
import { useAiSingle } from "./_ai-shared";

const LENGTHS = ["krátká", "střední", "dlouhá"] as const;

export default function EssayWriter({ locale }: ToolComponentProps) {
  const t = (cs: string, en: string): string => (locale === "en" ? en : cs);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const lenRef = useRef<HTMLSelectElement | null>(null);
  const { copied, copy } = useCopy(locale);
  const { running, showOut, errMsg, mdRef, go, copyResult } = useAiSingle(
    "essay-writer", locale, t("Generuji…", "Generating…"), t("Zadejte téma eseje.", "Enter the essay topic."),
  );

  return (
    <div className="stack" style={{ maxWidth: "46rem", margin: "0 auto" }}>
      <div className="ai-head"><span className="badge badge-ai">AI</span></div>
      <input className="input" id="esw-topic" type="text" ref={inputRef} placeholder={t("Téma eseje…", "Essay topic…")} />
      <div className="row" style={{ flexWrap: "wrap", gap: "0.75rem", alignItems: "end" }}>
        <div className="stack-sm"><label className="field-label" htmlFor="esw-len">{t("Délka", "Length")}</label>
          <select className="select" id="esw-len" ref={lenRef} defaultValue="střední">
            {LENGTHS.map((l) => <option key={l} value={l}>{t(l.charAt(0).toUpperCase() + l.slice(1), { "krátká": "Short", "střední": "Medium", "dlouhá": "Long" }[l])}</option>)}
          </select></div>
      </div>
      <button
        className="btn btn-primary btn-touch" type="button"
        onClick={() => {
          const text = inputRef.current?.value || "";
          const len = lenRef.current?.value || "střední";
          go(text.trim() ? `Rozsah: ${len}\n\n${text}` : "");
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><line x1="5" x2="5" y1="12" y2="12" /><line x1="3" x2="5" y1="12" y2="12" /><line x1="19" x2="21" y1="12" y2="12" /><line x1="19" x2="19" y1="12" y2="12" /></svg>
        <span className="esw-label" style={{ display: running ? "none" : undefined }}>{t("Napsat esej", "Write essay")}</span>
        <span className="esw-stop" style={{ display: running ? undefined : "none" }}>{t("Zastavit", "Stop")}</span>
      </button>
      {errMsg ? (
        <div className="ai-error"><span className="ai-error-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="8" y2="12" /><line x1="12" x2="12.01" y1="16" y2="16" /></svg></span><span>{errMsg}</span></div>
      ) : null}
      {showOut ? (
        <div className="result-card">
          <div className="markdown-body" ref={mdRef} />
          <div className="row" style={{ gap: "0.5rem", marginTop: "0.75rem" }}>
            <button className="btn btn-secondary btn-sm" type="button" onClick={() => { void copyResult(); void copy(mdRef.current?.innerText || ""); }}>
              {copied ? <Icon name="Check" size={14} /> : <Icon name="Copy" size={14} />} {t("Kopírovat", "Copy")}
            </button>
          </div>
        </div>
      ) : null}
      <p className="muted" style={{ fontSize: "0.8rem" }}>{t("Napíše esej na zadané téma v zvoleném rozsahu. Běží lokálně přes Ollamu. Vstup max 20 000 znaků.", "Writes an essay on the given topic in the chosen length. Runs locally via Ollama. Max input 20,000 characters.")}</p>
    </div>
  );
}
