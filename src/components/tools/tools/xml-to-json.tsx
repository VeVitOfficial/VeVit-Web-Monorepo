"use client";

// XML → JSON převodník, čistě client-side, bez externích knihoven
// (parsování přes nativní DOMParser). Vlastní rekurzivní serializace:
//   element → { "tag": { "@attr": hodnota, "dite": ..., "#text": ... } } (tag jako klíč,
//   opakované elementy jako pole — kompatibilní s json-to-xml pro zpětný převod)
//   textový element bez atributů → obyčejný string.
// Vstup lze vložit do textarea nebo nahrát soubor .xml (naplní textarea).
import { useRef, useState } from "react";
import type { ToolComponentProps } from "@/components/tools/registry/data";
import { useCopy, Icon, toastSuccess } from "@/components/tools/tool-runtime";

/**
 * Element → JS objekt ve formátu "tag jako klíč" (kompatibilní s json-to-xml
 * i fast-xml-parser): atributy jako "@attr", text jako "#text" (jen když se
 * míchá s elementy), opakované elementy jako pole. Čistě textový element
 * bez atributů → jen string.
 */
function elToJson(el: Element): unknown {
  const out: Record<string, unknown> = {};
  for (let i = 0; i < el.attributes.length; i++) {
    const a = el.attributes[i];
    out["@" + a.name] = a.value;
  }
  const elemChildren = Array.from(el.children);
  if (!elemChildren.length) {
    const text = (el.textContent ?? "").trim();
    if (!Object.keys(out).length) return text; // list bez atributů → string
    if (text) out["#text"] = text;
    return out;
  }
  // děti: shodné názvy tagů → pole
  for (const child of elemChildren) {
    const val = elToJson(child);
    const existing = out[child.tagName];
    if (existing === undefined) out[child.tagName] = val;
    else if (Array.isArray(existing)) existing.push(val);
    else out[child.tagName] = [existing, val];
  }
  return out;
}

/** Kořenový element zabalí výsledek pod jeho tagName: { katalog: {...} }. */
function documentToJson(root: Element): unknown {
  return { [root.tagName]: elToJson(root) };
}

export default function XmlToJson({ locale }: ToolComponentProps) {
  const t = (cs: string, en: string): string => (locale === "en" ? en : cs);
  const { copied, copy } = useCopy(locale);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const inputFileRef = useRef<HTMLInputElement | null>(null);

  const convert = () => {
    setErr(null);
    if (!input.trim()) { setOutput(""); return; }
    try {
      const doc = new DOMParser().parseFromString(input, "application/xml");
      if (doc.getElementsByTagName("parsererror").length) {
        throw new Error(t("XML není well-formed — zkontrolujte uzavřené tagy a entity.", "The XML is not well-formed — check closed tags and entities."));
      }
      if (!doc.documentElement) throw new Error(t("XML nemá kořenový element.", "XML has no root element."));
      setOutput(JSON.stringify(documentToJson(doc.documentElement), null, 2));
    } catch (e) {
      setOutput("");
      setErr(t("Neplatné XML: ", "Invalid XML: ") + (e as Error).message);
    }
  };

  /** Nahrání .xml souboru → naplní vstupní textarea. */
  const onFile = async (f: File | undefined) => {
    if (!f) return;
    setErr(null);
    try { setInput(await f.text()); setOutput(""); } catch { setErr(t("Soubor se nepodařilo načíst.", "The file could not be loaded.")); }
  };

  const onCopy = async () => { if (output) { await copy(output); } };

  const download = () => {
    if (!output) return;
    const blob = new Blob([output], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "prevedeno.json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toastSuccess(t("JSON stažen", "JSON downloaded"));
  };

  return (
    <div className="stack" style={{ maxWidth: "56rem", margin: "0 auto" }}>
      <div className="row" style={{ flexWrap: "wrap", gap: "0.5rem" }}>
        <button className="btn btn-secondary" id="xj-load" type="button" onClick={() => inputFileRef.current?.click()}>
          <Icon name="Upload" size={16} /> {t("Načíst .xml soubor", "Load .xml file")}
        </button>
        <input
          ref={inputFileRef} type="file" className="hidden" accept=".xml,application/xml,text/xml"
          aria-hidden="true" onChange={(e) => { onFile(Array.from(e.target.files ?? [])[0]); e.target.value = ""; }}
        />
      </div>
      <div className="two-col">
        <div className="stack-sm">
          <label className="field-label" htmlFor="xj-in">{t("XML vstup", "XML input")}</label>
          <textarea className="textarea mono" id="xj-in" rows={14} value={input} onChange={(e) => setInput(e.target.value)} placeholder={'<data>\n  <item id="1">hodnota</item>\n</data>'} />
        </div>
        <div className="stack-sm">
          <label className="field-label" htmlFor="xj-out">{t("JSON výstup", "JSON output")}</label>
          <textarea className="textarea mono" id="xj-out" rows={14} readOnly value={output} />
        </div>
      </div>
      {err ? <p className="error-text" role="alert">{err}</p> : null}
      <div className="row" style={{ flexWrap: "wrap" }}>
        <button className="btn btn-primary" id="xj-run" type="button" onClick={convert}>{t("Převést", "Convert")}</button>
        <button className="btn btn-secondary" id="xj-dl" type="button" disabled={!output} onClick={download}>
          <Icon name="Download" size={16} /> {t("Stáhnout prevedeno.json", "Download prevedeno.json")}
        </button>
        <button className="btn btn-ghost" id="xj-copy" type="button" disabled={!output} onClick={onCopy}>
          {copied ? <Icon name="Check" size={16} /> : <Icon name="Copy" size={16} />} {t("Kopírovat", "Copy")}
        </button>
      </div>
      <p className="muted" style={{ fontSize: "0.8rem" }}>
        {t("Atributy se serializují jako „@název“, čistě textové elementy jako string. Bez externích knihoven, vše běží lokálně.", "Attributes are serialized as \"@name\", text-only elements as strings. No external libraries, everything runs locally.")}
      </p>
    </div>
  );
}
