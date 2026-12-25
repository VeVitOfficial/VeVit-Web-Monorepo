"use client";

// Programovací cvičení s kontrolou řešení. Podle `run`:
//   browser – kód běží v prohlížeči (Python, JavaScript, TypeScript, SQL)
//   html/dom – kód se vykreslí v náhledu a testy kontrolují výslednou stránku
//   local   – žák program spustí u sebe a vloží výstup, ten se porovná
//   fill    – žák napíše příkaz nebo úryvek, porovná se s přijímanými odpověďmi

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { useEduLang } from "../i18n";
import { XPBadge } from "../ui";
import { Icon } from "./icon";
import { Inline } from "./inline";
import { CodeBlock } from "./code-block";
import type { Exercise } from "./exercise";
import {
  buildPreview, matchesAnswer, matchesOutput, runCode,
  type CodeTest, type ResultTable, type RunnerLang, type TestResult,
} from "@/lib/edu/code-runner";

export interface ProgrammingExercise extends Exercise {
  run: "browser" | "html" | "dom" | "local" | "fill";
  language: string;
  starter?: string;
  setup?: string;
  stdin?: string[];
  files?: Record<string, string>;
  tests?: CodeTest[];
  accept?: string[];
  expectedOutput?: string;
}

const RUNTIME_LABEL: Record<string, string> = { python: "Python", typescript: "TypeScript", sql: "SQLite", javascript: "JavaScript" };
// Po kolika neúspěšných pokusech se nabídne vzorové řešení.
const SOLUTION_AFTER = 2;

const primaryBtn = "gap-2 inline-flex items-center rounded-md px-4 py-2 text-sm font-medium bg-vv-green text-white hover:bg-vv-green-dim disabled:opacity-50 disabled:pointer-events-none transition-colors";
const quietBtn = "gap-1 inline-flex items-center rounded-md px-3 py-1.5 text-sm text-[var(--color-muted)] hover:text-[var(--color-text-primary)] transition-colors";

function Editor({ value, onChange, language, label }: { value: string; onChange: (v: string) => void; language: string; label: string }) {
  const id = useId();
  // Tab odsazuje; po Esc jde Tabem normálně odejít (ovládání jen klávesnicí).
  const leave = useRef(false);
  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Escape") { leave.current = true; return; }
    if (e.key !== "Tab" || e.shiftKey || leave.current) { leave.current = false; return; }
    e.preventDefault();
    const el = e.currentTarget;
    const pad = language === "python" ? "    " : "  ";
    const at = el.selectionStart;
    onChange(value.slice(0, at) + pad + value.slice(el.selectionEnd));
    requestAnimationFrame(() => el.setSelectionRange(at + pad.length, at + pad.length));
  }
  return (
    <div className="rounded-lg overflow-hidden border border-[#30363d]">
      <label htmlFor={id} className="block px-3 py-2 bg-[#0d1117] border-b border-[#30363d] text-xs text-[#8b949e] font-mono">{label}</label>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        rows={Math.min(24, Math.max(6, value.split("\n").length + 1))}
        className="block w-full bg-[#0d1117] text-[#e6edf3] font-mono text-sm leading-6 p-4 resize-y focus:outline-none focus:ring-2 focus:ring-inset focus:ring-vv-green/50"
        style={{ tabSize: 2 }}
      />
    </div>
  );
}

function Tables({ tables }: { tables: ResultTable[] }) {
  return (
    <>
      {tables.map((tb, i) => (
        <div key={i} className="overflow-x-auto rounded-lg border border-[var(--color-border-subtle)]">
          <table className="w-full text-xs font-mono">
            <thead>
              <tr className="bg-[var(--color-input-bg)]">{tb.columns.map((c, j) => <th key={j} className="px-3 py-2 text-left font-medium text-[var(--color-text-primary)]">{c}</th>)}</tr>
            </thead>
            <tbody>
              {tb.rows.map((r, j) => (
                <tr key={j} className="border-t border-[var(--color-border-subtle)]">{r.map((v, k) => <td key={k} className="px-3 py-1.5 text-[var(--color-text-secondary)]">{v}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </>
  );
}

export function ProgrammingCard({ exercise, index, completed, onComplete }: {
  exercise: ProgrammingExercise;
  index: number;
  completed: boolean;
  onComplete?: () => void;
}) {
  const { t } = useEduLang();
  const { run, language } = exercise;
  const tests = exercise.tests ?? [];
  const inBrowser = run === "browser";
  const isPreview = run === "html" || run === "dom";
  const [code, setCode] = useState(exercise.starter ?? "");
  const [answer, setAnswer] = useState("");
  const [stdin, setStdin] = useState((exercise.stdin ?? []).join("\n"));
  const [status, setStatus] = useState<"idle" | "loading" | "running">("idle");
  const [result, setResult] = useState<{ logs: string[]; error: string | null; tests: TestResult[]; table?: ResultTable[] } | null>(null);
  const [preview, setPreview] = useState<{ nonce: string; srcDoc: string } | null>(null);
  const [passed, setPassed] = useState(false);
  const [fails, setFails] = useState(0);
  const [wrong, setWrong] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const busy = status !== "idle";
  const done = completed || passed;

  function settle(ok: boolean) {
    setWrong(!ok);
    if (ok) { setPassed(true); onComplete?.(); } else setFails((n) => n + 1);
  }

  // Výsledky z náhledu stránky. První zpráva po spuštění rozhoduje, další jen doplňují konzoli.
  const settleRef = useRef(settle);
  useEffect(() => { settleRef.current = settle; });
  useEffect(() => {
    if (!preview) return;
    let first = true;
    const timer = setTimeout(() => {
      if (!first) return;
      first = false;
      setStatus("idle");
      setResult({ logs: [], error: "Stránka se nenačetla do 8 sekund. Nemáš ve skriptu nekonečnou smyčku?", tests: [] });
      settleRef.current(false);
    }, 8000);
    function onMessage(e: MessageEvent) {
      if (e.source !== frame.current?.contentWindow || e.data?.type !== "vevit-preview" || e.data.nonce !== preview?.nonce) return;
      const { logs, error, tests: results } = e.data as { logs: string[]; error: string | null; tests: TestResult[] };
      setResult({ logs, error, tests: results });
      if (!first) return;
      first = false;
      clearTimeout(timer);
      setStatus("idle");
      settleRef.current(results.length > 0 && results.every((r) => r.ok));
    }
    window.addEventListener("message", onMessage);
    return () => { clearTimeout(timer); window.removeEventListener("message", onMessage); };
  }, [preview]);

  async function execute() {
    setWrong(false);
    if (isPreview) {
      setStatus("running");
      setPreview(buildPreview({ mode: run, code, setup: exercise.setup, tests }));
      return;
    }
    setStatus("loading");
    const r = await runCode({
      lang: language as RunnerLang, code, tests, setup: exercise.setup, solution: exercise.modelSolution,
      stdin: stdin ? stdin.split("\n") : [], files: exercise.files,
    }, setStatus);
    setStatus("idle");
    setResult(r);
    settle(!r.error && r.tests.length > 0 && r.tests.every((x) => x.ok));
  }

  function checkAnswer() {
    settle(run === "local" ? matchesOutput(answer, exercise.expectedOutput ?? "") : matchesAnswer(answer, exercise.accept ?? []));
  }

  function reset() {
    setCode(exercise.starter ?? "");
    setResult(null);
    setPreview(null);
    setWrong(false);
    setStatus("idle");
  }

  const okCount = result?.tests.filter((x) => x.ok).length ?? 0;
  const runLabel = status === "loading" ? `Načítám ${RUNTIME_LABEL[language] ?? "prostředí"}…` : status === "running" ? "Běží…" : "Spustit a zkontrolovat";

  return (
    <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-card-bg)] overflow-hidden">
      <div className="px-5 py-4 border-b border-[var(--color-border-subtle)] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-vv-green/15 text-vv-green text-xs font-semibold">{index}</span>
          <h4 className="text-sm font-medium text-[var(--color-text-primary)]">{exercise.title}</h4>
        </div>
        <div className="flex items-center gap-2">
          {exercise.xp ? <XPBadge xp={exercise.xp} size="sm" /> : null}
          {done ? <Icon name="check-circle-2" className="h-4 w-4 text-vv-green" /> : null}
        </div>
      </div>

      <div className="p-5 space-y-4">
        <div className="space-y-2">
          {(exercise.task ?? "").split("\n\n").map((p, i) => (
            <p key={i} className="text-sm text-[var(--color-text-secondary)] leading-6 whitespace-pre-line"><Inline text={p} /></p>
          ))}
        </div>

        {exercise.setup && (language === "sql" || run === "dom") ? (
          <details className="rounded-lg border border-[var(--color-border-subtle)]">
            <summary className="cursor-pointer px-4 py-2.5 text-sm text-[var(--color-text-secondary)]">{language === "sql" ? "Tabulky a data" : "HTML stránky"}</summary>
            <div className="px-4 [&_.code-block]:mt-0 [&_.code-block]:mb-4"><CodeBlock code={exercise.setup} language={language === "sql" ? "sql" : "html"} /></div>
          </details>
        ) : null}
        {exercise.files ? Object.entries(exercise.files).map(([name, text]) => (
          <details key={name} className="rounded-lg border border-[var(--color-border-subtle)]">
            <summary className="cursor-pointer px-4 py-2.5 text-sm text-[var(--color-text-secondary)]">Soubor {name}</summary>
            <pre className="overflow-x-auto px-4 pb-4 text-xs font-mono leading-5 text-[var(--color-text-secondary)]">{text}</pre>
          </details>
        )) : null}

        {inBrowser || isPreview ? (
          <Editor value={code} onChange={setCode} language={language} label={run === "html" ? "stránka.html" : `tvůj kód (${language})`} />
        ) : null}

        {inBrowser && exercise.stdin ? (
          <label className="block text-sm text-[var(--color-text-secondary)]">
            Vstup pro <code className="font-mono">input()</code>, každý řádek je jedna odpověď
            <textarea value={stdin} onChange={(e) => setStdin(e.target.value)} rows={Math.max(2, exercise.stdin.length)} spellCheck={false} className="mt-1 block w-full rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-input-bg)] px-3 py-2 font-mono text-sm text-[var(--color-text-primary)]" />
          </label>
        ) : null}

        {run === "local" ? (
          <>
            {exercise.starter ? <CodeBlock code={exercise.starter} language={language} /> : null}
            <label className="block text-sm text-[var(--color-text-secondary)]">
              Program napiš a spusť u sebe. Sem vlož celý jeho výstup.
              <textarea value={answer} onChange={(e) => setAnswer(e.target.value)} rows={Math.min(12, (exercise.expectedOutput ?? "").split("\n").length + 1)} spellCheck={false} className="mt-1 block w-full rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-input-bg)] px-3 py-2 font-mono text-sm text-[var(--color-text-primary)]" />
            </label>
          </>
        ) : null}
        {run === "fill" ? (
          <>
            {exercise.starter ? <CodeBlock code={exercise.starter} language={language} /> : null}
            <label className="block text-sm text-[var(--color-text-secondary)]">
              Tvoje odpověď
              <textarea value={answer} onChange={(e) => setAnswer(e.target.value)} rows={Math.max(1, (exercise.modelSolution ?? "").split("\n").length)} spellCheck={false} autoCapitalize="off" className="mt-1 block w-full rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-input-bg)] px-3 py-2 font-mono text-sm text-[var(--color-text-primary)]" />
            </label>
          </>
        ) : null}

        <div className="flex flex-wrap items-center gap-2">
          {inBrowser || isPreview ? (
            <>
              <button type="button" disabled={busy || !code.trim()} onClick={execute} className={primaryBtn}><Icon name="play" className="h-4 w-4" />{runLabel}</button>
              <button type="button" onClick={reset} disabled={busy} className={quietBtn}><Icon name="rotate-ccw" className="h-4 w-4" />Začít znovu</button>
            </>
          ) : (
            <button type="button" disabled={!answer.trim()} onClick={checkAnswer} className={primaryBtn}><Icon name="check" className="h-4 w-4" />{t("exercise.check")}</button>
          )}
          {exercise.hint ? (
            <button type="button" aria-expanded={showHint} onClick={() => setShowHint((v) => !v)} className={quietBtn}><Icon name="lightbulb" className="h-4 w-4" />{showHint ? t("exercise.hideHint") : t("exercise.hint")}</button>
          ) : null}
          {exercise.modelSolution && (done || fails >= SOLUTION_AFTER) ? (
            <button type="button" aria-expanded={showSolution} onClick={() => setShowSolution((v) => !v)} className={quietBtn}><Icon name="eye" className="h-4 w-4" />{showSolution ? t("exercise.hideSolution") : t("exercise.showSolution")}</button>
          ) : null}
        </div>

        {showHint && exercise.hint ? (
          <div className="rounded-lg border border-warning/20 bg-warning/[0.05] p-4 flex gap-3">
            <Icon name="lightbulb" className="h-5 w-5 flex-shrink-0 mt-0.5 text-warn-text" />
            <p className="text-sm leading-6 text-[var(--color-text-secondary)]"><Inline text={exercise.hint} /></p>
          </div>
        ) : null}

        {preview ? (
          <iframe key={preview.nonce} ref={frame} title="Náhled stránky" sandbox="allow-scripts" srcDoc={preview.srcDoc} className="block h-80 w-full resize-y overflow-auto rounded-lg border border-[var(--color-border-subtle)] bg-white" />
        ) : null}

        <div aria-live="polite" className="space-y-4">
          {result && (result.logs.length > 0 || result.error || (inBrowser && !result.table?.length)) ? (
            result.table?.length ? null : (
              <div className="rounded-lg overflow-hidden border border-[#30363d] bg-[#0d1117] p-3 max-h-72 overflow-y-auto font-mono text-xs leading-5">
                {result.logs.map((l, i) => <pre key={i} className="whitespace-pre-wrap text-[#e6edf3]">{l || " "}</pre>)}
                {result.error ? <pre className="whitespace-pre-wrap text-[#ff7b72]">{result.error}</pre> : null}
                {!result.logs.length && !result.error ? <span className="text-[#8b949e]">Program nic nevypsal.</span> : null}
              </div>
            )
          ) : null}
          {result?.table?.length ? <Tables tables={result.table} /> : null}
          {result && result.tests.length > 0 ? (
            <div className="rounded-lg border border-[var(--color-border-subtle)] p-4">
              <p className="mb-2 text-sm font-medium text-[var(--color-text-primary)]">Kontrola: {okCount} z {result.tests.length} v pořádku</p>
              <ul className="space-y-1.5">
                {result.tests.map((r, i) => (
                  <li key={i} className="flex gap-2 text-sm leading-6 text-[var(--color-text-secondary)]">
                    <Icon name={r.ok ? "check" : "x"} className={`h-4 w-4 mt-1 shrink-0 ${r.ok ? "text-vv-green" : "text-danger-text"}`} />
                    <span><span className="sr-only">{r.ok ? "Splněno: " : "Nesplněno: "}</span><Inline text={r.name} />{!r.ok && r.message ? <span className="block text-danger-text">{r.message}</span> : null}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {!inBrowser && !isPreview && wrong ? (
            <p className="text-sm text-danger-text">{run === "local" ? "Výstup nesedí. Porovnej ho se zadáním řádek po řádku, včetně mezer a diakritiky." : "To ještě není ono. Zkus to znovu."}</p>
          ) : null}
          {passed ? (
            <p className="flex items-center gap-2 text-sm font-medium text-vv-green"><Icon name="check-circle-2" className="h-4 w-4" />Správně, cvičení je splněné.</p>
          ) : null}
        </div>

        {showSolution && exercise.modelSolution ? <CodeBlock code={exercise.modelSolution} language={language} /> : null}
      </div>
    </div>
  );
}
