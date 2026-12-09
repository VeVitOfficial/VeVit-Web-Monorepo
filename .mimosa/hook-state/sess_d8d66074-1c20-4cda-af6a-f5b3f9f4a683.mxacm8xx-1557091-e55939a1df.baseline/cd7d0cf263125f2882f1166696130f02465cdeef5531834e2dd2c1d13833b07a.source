"use client";

// URL kodér/dekodér (percent encoding) — port legacy url-encoder.js.
// Používá encodeURIComponent / decodeURIComponent. Čistě client-side.
import { useCallback, useState } from "react";
import type { ToolComponentProps } from "@/components/tools/registry/data";
import { useCopy, Icon } from "@/components/tools/tool-runtime";

type Mode = "enc" | "dec";

export default function UrlEncoder({ locale }: ToolComponentProps) {
  const t = (cs: string, en: string): string => (locale === "en" ? en : cs);
  const { copied, copy } = useCopy(locale);
  const [mode, setMode] = useState<Mode>("enc");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [err, setErr] = useState<string | null>(null);

  const compute = useCallback((val: string, m: Mode) => {
    setErr(null);
    if (!val) { setOutput(""); return; }
    try {
      setOutput(m === "enc" ? encodeURIComponent(val) : decodeURIComponent(val));
    } catch {
      setOutput("");
      setErr(t("Neplatný vstup pro dekódování (špatná sekvence %).", "Invalid input for decoding (bad % sequence)."));
    }
  }, [t]);

  const onSwap = () => {
    setInput(output);
    const other: Mode = mode === "enc" ? "dec" : "enc";
    setMode(other);
    compute(output, other);
  };

  return (
    <div className="stack" style={{ maxWidth: "46rem", margin: "0 auto" }}>
      <div className="seg" role="tablist" aria-label={t("Režim URL kódování", "URL encoding mode")}>
        {(["enc", "dec"] as Mode[]).map((m) => (
          <button key={m} type="button" role="tab" aria-selected={mode === m}
            className={mode === m ? "active" : ""} onClick={() => { setMode(m); compute(input, m); }}>
            {m === "enc" ? t("Kódovat (encode)", "Encode") : t("Dekódovat (decode)", "Decode")}
          </button>
        ))}
      </div>

      <div className="stack-sm">
        <label className="field-label" htmlFor="ue-in">{t("Vstup", "Input")}</label>
        <textarea className="textarea mono" id="ue-in" rows={4} placeholder={t("Zadejte text nebo URL…", "Enter text or a URL…")}
          value={input} onChange={(e) => { setInput(e.target.value); compute(e.target.value, mode); }} />
      </div>
      <div className="stack-sm">
        <label className="field-label" htmlFor="ue-out">{t("Výstup", "Output")}</label>
        <textarea className="textarea mono" id="ue-out" rows={4} readOnly placeholder={t("Výstup se zobrazí zde…", "Output will appear here…")} value={output} />
        <div className="row" style={{ flexWrap: "wrap", gap: "0.5rem" }}>
          <button className="btn btn-secondary" type="button" disabled={!output} onClick={() => void copy(output)}>
            {copied ? <Icon name="Check" size={16} /> : <Icon name="Copy" size={16} />} {t("Kopírovat", "Copy")}
          </button>
          <button className="btn btn-ghost" type="button" title={t("Použít výstup jako vstup", "Use output as input")} onClick={onSwap}>{t("⇅ Prohodit", "⇅ Swap")}</button>
        </div>
      </div>

      {err ? <p className="error-text" role="alert">{err}</p> : null}
      <p className="muted" style={{ fontSize: "0.8rem" }}>{t("Používá encodeURIComponent / decodeURIComponent. Běží lokálně v prohlížeči.", "Uses encodeURIComponent / decodeURIComponent. Runs locally in the browser.")}</p>
    </div>
  );
}