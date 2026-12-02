"use client";

// AI titulky pro Facebook — jeden dotaz na /tools/api/ai/fb-headline-generator (NDJSON stream).
// Markdown se renderuje přes UMD safe-markdown (DOMPurify).
import { useRef } from "react";
import type { ToolComponentProps } from "@/components/tools/registry/data";
import { useCopy, Icon } from "@/components/tools/tool-runtime";
import { useAiSingle } from "./_ai-shared";

export default function FbHeadlineGenerator({ locale }: ToolComponentProps) {
  const t = (cs: string, en: string): string => (locale === "en" ? en : cs);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const { copied, copy } = useCopy(locale);
  const { running, showOut, errMsg, mdRef, go, copyResult } = useAiSingle(
    "fb-headline-generator", locale, t("Generuji…", "Generating…"), t("Popište příspěvek nebo reklamu.", "Describe the post or ad."),
  );

  return (
    <div className="stack" style={{ maxWidth: "46rem", margin: "0 auto" }}>
      <div className="ai-head"><span className="badge badge-ai">AI</span></div>
      <textarea
        className="textarea" ref={inputRef} rows={6}
        placeholder={t("Popište, o čem je příspěvek nebo reklama (produkt, služba, nabídka)…", "Describe what the post or ad is about (product, service, offer)…")}
      />
      <button className="btn btn-primary btn-touch" type="button" onClick={() => go(inputRef.current?.value || "")}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><line x1="5" x2="5" y1="12" y2="12" /><line x1="3" x2="5" y1="12" y2="12" /><line x1="19" x2="21" y1="12" y2="12" /><line x1="19" x2="19" y1="12" y2="12" /></svg>
        <span className="fbh-label" style={{ display: running ? "none" : undefined }}>{t("Vygenerovat titulky", "Generate headlines")}</span>
        <span className="fbh-stop" style={{ display: running ? undefined : "none" }}>{t("Zastavit", "Stop")}</span>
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
      <p className="muted" style={{ fontSize: "0.8rem" }}>{t("Vygeneruje několik variant titulků pro facebookový příspěvek nebo reklamu. Běží lokálně přes Ollamu. Vstup max 20 000 znaků.", "Generates several headline variants for a Facebook post or ad. Runs locally via Ollama. Max input 20,000 characters.")}</p>
    </div>
  );
}
