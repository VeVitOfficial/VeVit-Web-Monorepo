"use client";

// LessonContent – port edu/js/components/lesson-content.js. Renderuje statické
// bloky lekce (heading/paragraph/list/code/math/callout) do JSX. Na rozdíl od
// legacy (string + innerHTML + escapeHtml) používáme JSX — text je tak automaticky
// escapován. Jedině výstup KaTeX (`renderMath`) vkládáme přes dangerouslySetInnerHTML,
// protože KaTeX produkuje MathML/HTML znění — stejně jako legacy (sanitizer
// legacy neaplikoval; KaTeX je bezpečný renderer, takže chování zachováno beze
// změny / oslabení).

import { useEffect, useState } from "react";
import { CodeBlock } from "./code-block";
import { Icon } from "./icon";
import { Inline } from "./inline";

export interface LessonBlock {
  type: string;
  level?: number;
  text?: string;
  items?: string[];
  ordered?: boolean;
  language?: string;
  code?: string;
  latex?: string;
  display?: boolean;
  variant?: string;
  [key: string]: unknown;
}

const headingClasses: Record<number, string> = {
  1: "text-3xl md:text-4xl font-bold mb-6 mt-2 tracking-tight text-[var(--color-text-primary)]",
  2: "text-xl md:text-2xl font-semibold mb-4 mt-10 tracking-tight text-[var(--color-text-primary)]",
  3: "text-lg font-semibold mb-3 mt-6 text-[var(--color-text-primary)]",
};

const calloutIcons: Record<string, string> = {
  info: "info",
  warning: "alert-triangle",
  tip: "lightbulb",
  xp: "zap",
};
const calloutStyles: Record<string, { border: string; bg: string; text: string }> = {
  info: { border: "border-info/50", bg: "bg-info/[0.03]", text: "text-info-text" },
  warning: { border: "border-warning/50", bg: "bg-warning/[0.03]", text: "text-warn-text" },
  tip: { border: "border-vv-green/50", bg: "bg-vv-green/[0.03]", text: "text-vv-green" },
  xp: { border: "border-vv-green/50", bg: "bg-vv-green/[0.05]", text: "text-vv-green" },
};

function isTimelineList(items: string[]): boolean {
  if (items.length < 2) return false;
  const yearPattern = /^\d{3,4}\s*[–, \-\s]/;
  return items.every((item) => yearPattern.test(item.trim()));
}

function parseTimelineItem(item: string): { year: string; text: string } {
  const match = item.trim().match(/^(\d{3,4})\s*[–, \-\s]\s*(.*)$/);
  if (match) return { year: match[1], text: match[2] };
  return { year: "", text: item.trim() };
}

interface KatexGlobal {
  renderToString?: (latex: string, opts?: { throwOnError?: boolean; displayMode?: boolean }) => string;
}

function renderMath(latex: string, display: boolean): { html: string; error: boolean } {
  try {
    const katex = (window as unknown as { katex?: KatexGlobal }).katex;
    if (katex?.renderToString) {
      const html = katex.renderToString(latex, { throwOnError: false, displayMode: !!display });
      return { html: `<span class="${display ? "katex-display block" : "inline"}">${html}</span>`, error: false };
    }
  } catch {
    // padneme do textové reprezentace níže
  }
  return { html: "", error: true };
}

// KaTeX (~76 kB) se stahuje až pro lekci, která vzorec opravdu obsahuje, ne na každé stránce Edu.
const KATEX_SRC = "/assets/vendor/katex/katex.min.js";
let katexLoading: Promise<void> | null = null;
function loadKatex(): Promise<void> {
  if ((window as unknown as { katex?: KatexGlobal }).katex) return Promise.resolve();
  katexLoading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = KATEX_SRC;
    script.onload = () => resolve();
    script.onerror = () => { katexLoading = null; reject(new Error("katex")); };
    document.head.appendChild(script);
  });
  return katexLoading;
}

function useKatexReady(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let cancelled = false;
    loadKatex().then(() => { if (!cancelled) setReady(true); }, () => {});
    return () => { cancelled = true; };
  }, []);
  return ready;
}

function MathBlock({ latex, display }: { latex: string; display: boolean }) {
  const ready = useKatexReady();
  if (!ready) return <span className="text-[var(--color-text-muted)]">{latex}</span>;
  const { html, error } = renderMath(latex, display);
  if (error) {
    return <span className="text-danger-text">{latex}</span>;
  }
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

function ListBlock({ items, ordered }: { items: string[]; ordered?: boolean }) {
  if (isTimelineList(items)) {
    return (
      <div className="my-8">
        <div className="relative pl-6">
          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-[var(--color-border-subtle)]" />
          <div className="space-y-6">
            {items.map((item, i) => {
              const { year, text } = parseTimelineItem(item);
              return (
                <div key={i} className="relative">
                  <div className="absolute -left-6 top-1 h-3 w-3 rounded-full bg-vv-green shadow-[0_0_8px_rgba(var(--vv-green-rgb),0.06)] ring-2 ring-[var(--color-background)]" />
                  <div className="flex items-start gap-3">
                    {year ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-vv-green/10 border border-vv-green/20 text-vv-green text-xs font-mono font-semibold flex-shrink-0 mt-0.5">
                        {year}
                      </span>
                    ) : null}
                    <span className="text-sm leading-6 text-[var(--color-text-secondary)]">{text}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }
  const Tag = ordered ? "ol" : "ul";
  const style = ordered ? "list-decimal" : "list-disc";
  return (
    <Tag className={`mb-6 pl-5 text-[var(--color-text-secondary)] ${style}`}>
      {items.map((it, i) => (
        <li key={i} className="mb-2 leading-7 pl-1"><Inline text={it} /></li>
      ))}
    </Tag>
  );
}

function CalloutBlock({ variant, text }: { variant: string; text: string }) {
  const ic = calloutIcons[variant] || calloutIcons.info;
  const st = calloutStyles[variant] || calloutStyles.info;
  return (
    <div className={`my-6 rounded-lg border-l-4 ${st.border} ${st.bg} p-4 flex gap-3`}>
      <Icon name={ic} className={`h-5 w-5 flex-shrink-0 mt-0.5 ${st.text}`} />
      <p className="text-sm leading-6 text-[var(--color-text-secondary)]"><Inline text={text} /></p>
    </div>
  );
}

export function LessonContent({ blocks }: { blocks: LessonBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.type) {
          case "heading": {
            const level = block.level ?? 3;
            const cls = headingClasses[level] || headingClasses[3];
            const Tag = (`h${Math.min(Math.max(level, 1), 6)}`) as "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
            return <Tag key={i} className={cls}>{block.text || ""}</Tag>;
          }
          case "paragraph":
            return <p key={i} className="text-base leading-7 text-[var(--color-text-secondary)] mb-4 text-pretty"><Inline text={block.text || ""} /></p>;
          case "list":
            return <ListBlock key={i} items={block.items || []} ordered={block.ordered} />;
          case "code":
            return <CodeBlock key={i} code={block.code || ""} language={block.language} output={block.output as string | undefined} />;
          case "math":
            return <MathBlock key={i} latex={block.latex || ""} display={!!block.display} />;
          case "callout":
            return <CalloutBlock key={i} variant={block.variant || "info"} text={block.text || ""} />;
          default:
            return null;
        }
      })}
    </>
  );
}