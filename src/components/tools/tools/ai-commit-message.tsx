"use client";

// AI commit zpráva z diffu — port legacy ai-commit-message.js.
// Jeden dotaz na /tools/api/ai/[tool], Conventional Commits formát.
import { useRef } from "react";
import type { ToolComponentProps } from "@/components/tools/registry/data";
import { useCopy, Icon } from "@/components/tools/tool-runtime";
import { useAiSingle } from "./_ai-shared";

export default function AiCommitMessage({ locale }: ToolComponentProps) {
  const t = (cs: string, en: string): string => (locale === "en" ? en : cs);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const { copied, copy } = useCopy(locale);
  const { running, showOut, errMsg, mdRef, go, copyResult } = useAiSingle(
    "ai-commit-message", locale, t("Generuji…", "Generating…"), t("Vložte diff nebo seznam změn.", "Paste a diff or list of changes."),
  );

  return (
    <div className="stack" style={{ maxWidth: "46rem", margin: "0 auto" }}>
      <div className="ai-head"><span className="badge badge-ai">AI</span></div>
      <textarea
        className="textarea" ref={inputRef} rows={10}
        placeholder={t("Vložte git diff nebo seznam změn (git diff --staged)…", "Paste a git diff or list of changes (git diff --staged)…")}
        style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.85rem" }}
      />
      <button className="btn btn-primary btn-touch" type="button" onClick={() => go(inputRef.current?.value || "")}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><line x1="5" x2="5" y1="12" y2="12" /><line x1="3" x2="5" y1="12" y2="12" /><line x1="19" x2="21" y1="12" y2="12" /><line x1="19" x2="19" y1="12" y2="12" /></svg>
        <span className="cm-label" style={{ display: running ? "none" : undefined }}>{t("Vygenerovat", "Generate")}</span>
        <span className="cm-stop" style={{ display: running ? undefined : "none" }}>{t("Zastavit", "Stop")}</span>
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
      <p className="muted" style={{ fontSize: "0.8rem" }}>{t("Vygeneruje commit zprávu ve formátu Conventional Commits. Běží lokálně přes Ollamu. Vstup max 20 000 znaků.", "Generates a commit message in Conventional Commits format. Runs locally via Ollama. Input max 20,000 characters.")}</p>
    </div>
  );
}