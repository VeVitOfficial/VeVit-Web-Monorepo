"use client";

// AI generátor názvů firem — jeden dotaz na /tools/api/ai/business-name-generator (NDJSON stream).
// Markdown se renderuje přes UMD safe-markdown (DOMPurify).
import { useRef } from "react";
import type { ToolComponentProps } from "@/components/tools/registry/data";
import { useCopy, Icon } from "@/components/tools/tool-runtime";
import { useAiSingle } from "./_ai-shared";

const STYLES = ["české", "mezinárodní", "hravé", "seriózní"] as const;
const STYLE_EN: Record<(typeof STYLES)[number], string> = {
  "české": "Czech",
  "mezinárodní": "International",
  "hravé": "Playful",
  "seriózní": "Serious",
};

export default function BusinessNameGenerator({ locale }: ToolComponentProps) {
  const t = (cs: string, en: string): string => (locale === "en" ? en : cs);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const styleRef = useRef<HTMLSelectElement | null>(null);
  const { copied, copy } = useCopy(locale);
  const { running, showOut, errMsg, mdRef, go, copyResult } = useAiSingle(
    "business-name-generator", locale, t("Generuji…", "Generating…"), t("Popište firmu.", "Describe your business."),
  );

  return (
    <div className="stack" style={{ maxWidth: "46rem", margin: "0 auto" }}>
      <div className="ai-head"><span className="badge badge-ai">AI</span></div>
      <textarea
        className="textarea" ref={inputRef} rows={6}
        placeholder={t("Popište firmu (obor, hodnoty, cílovou skupinu)…", "Describe your business (field, values, target audience)…")}
      />
      <div className="row" style={{ flexWrap: "wrap", gap: "0.75rem", alignItems: "end" }}>
        <div className="stack-sm"><label className="field-label" htmlFor="bng-style">{t("Styl názvů", "Name style")}</label>
          <select className="select" id="bng-style" ref={styleRef} defaultValue="české">
            {STYLES.map((s) => <option key={s} value={s}>{locale === "en" ? STYLE_EN[s] : s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
          </select></div>
      </div>
      <button
        className="btn btn-primary btn-touch" type="button"
        onClick={() => {
          const text = inputRef.current?.value || "";
          const style = styleRef.current?.value || "české";
          go(text.trim() ? `Styl: ${style}\n\n${text}` : "");
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><line x1="5" x2="5" y1="12" y2="12" /><line x1="3" x2="5" y1="12" y2="12" /><line x1="19" x2="21" y1="12" y2="12" /><line x1="19" x2="19" y1="12" y2="12" /></svg>
        <span className="bng-label" style={{ display: running ? "none" : undefined }}>{t("Navrhnout názvy", "Suggest names")}</span>
        <span className="bng-stop" style={{ display: running ? undefined : "none" }}>{t("Zastavit", "Stop")}</span>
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
      <p className="muted" style={{ fontSize: "0.8rem" }}>{t("Navrhne názvy firem podle popisu oboru a hodnot ve zvoleném stylu. Běží lokálně přes Ollamu. Vstup max 20 000 znaků.", "Suggests business names based on the description of your field and values in the chosen style. Runs locally via Ollama. Input max 20,000 characters.")}</p>
    </div>
  );
}
