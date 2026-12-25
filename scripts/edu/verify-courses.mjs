// Ověří kurzy spuštěním: každá ukázka musí vypsat uvedený výstup, každé vzorové řešení
// projít testy a výchozí kód cvičení testy projít nesmí.
//   node scripts/edu/verify-courses.mjs [kurz…] [--doplnit]
// --doplnit zapíše skutečný výstup do prázdných bloků ```vystup ve zdroji.
import fs from "node:fs";
import path from "node:path";
import { allCourses, parseCourse, ROOT } from "./parse.mjs";
import { openRunner, runIn, previewIn } from "./browser-host.mjs";
import { runTool, closeContainers } from "./toolchains.mjs";
import { stripTypeScriptTypes } from "node:module";

const args = process.argv.slice(2);
const fill = args.includes("--doplnit");
const only = args.filter((a) => !a.startsWith("--"));
const lib = await import("data:text/javascript," + encodeURIComponent(stripTypeScriptTypes(fs.readFileSync("src/lib/edu/code-runner.ts", "utf8"))));
const problems = [];
const fills = [];
const jobs = { page: [], tool: [] };
let count = 0;
const norm = (s) => lib.normalizeOutput(s ?? "");
const short = (s) => (s.length > 600 ? s.slice(0, 600) + "…" : s);
const BROWSER = ["python", "javascript", "typescript", "sql"];

function compare(at, expected, actual) {
  if (expected === "" && actual !== "") {
    if (fill) fills.push({ at, actual });
    else problems.push(`${at}: prázdný výstup, spusť s --doplnit`);
  } else if (expected !== undefined && norm(expected) !== norm(actual)) problems.push(`${at}: výstup nesedí\n--- uvedeno\n${short(expected)}\n--- skutečně\n${short(actual)}`);
}

for (const slug of only.length ? only : allCourses()) {
  const { chapters, errors, missing } = parseCourse(slug);
  problems.push(...errors);
  if (only.length && missing.length) console.log(`${slug}: chybí ${missing.length} lekcí, další ${missing[0]}`);
  const sample = path.join(ROOT, slug, "priklad.sql");
  const setup = fs.existsSync(sample) ? fs.readFileSync(sample, "utf8") : undefined;
  for (const l of chapters.flatMap((c) => c.lessons)) {
    for (const b of l.content.filter((x) => x.type === "code" && !x._skip)) {
      if (BROWSER.includes(b.language) && !b._host) {
        jobs.page.push(async (page) => {
          const r = await runIn(page, { lang: b.language, code: b.code, setup, stdin: b._stdin });
          const text = [...r.logs, ...(r.error ? [r.error] : [])].join("\n");
          if (r.error && (b.output === undefined || (b.output !== "" && norm(b.output) !== norm(text)) || (b.output === ""))) problems.push(`${b._at}: ukázka skončila chybou: ${r.error}`);
          else compare(b._at, b.output, text);
        });
      } else if (b.language === "html") {
        jobs.page.push(async (page) => { const r = await previewIn(page, { mode: "html", code: b.code, tests: [{ name: "x", code: "" }] }); if (r.error) problems.push(`${b._at}: ${r.error}`); });
      } else if (!["text", "css", "json", "yaml", "dockerfile", "xml", "ini", "http"].includes(b.language)) {
        jobs.tool.push(async () => { const r = await runTool(b.language, b.code, b._stdin); if (r.error) problems.push(`${b._at}: ${r.error}`); else compare(b._at, b.output, r.out); });
      }
    }
    for (const ex of l.exercises) {
      const w = `${ex._at} (${ex.title})`;
      if (ex.run === "fill") {
        if (!lib.matchesAnswer(ex.modelSolution, ex.accept)) problems.push(`${w}: řešení neodpovídá přijímaným odpovědím`);
        count++;
      } else if (ex.run === "local") {
        jobs.tool.push(async () => { const r = await runTool(ex.language, ex.modelSolution, ex.stdin); if (r.error) problems.push(`${w}: ${r.error}`); else compare(ex._at, ex.expectedOutput, r.out); });
      } else {
        const exec = (page, code) => (ex.run === "browser"
          ? runIn(page, { lang: ex.language, code, tests: ex.tests, setup: ex.setup, solution: ex.modelSolution, stdin: ex.stdin, files: ex.files })
          : previewIn(page, { mode: ex.run, code, setup: ex.setup, tests: ex.tests }));
        jobs.page.push(async (page) => {
          const good = await exec(page, ex.modelSolution);
          if (good.error || !good.tests.length || good.tests.some((t) => !t.ok)) problems.push(`${w}: řešení neprošlo: ${good.error ?? ""} ${good.tests.filter((t) => !t.ok).map((t) => `[${t.name}] ${t.message}`).join("; ")}`);
          const bad = await exec(page, ex.starter);
          if (!bad.error && bad.tests.every((t) => t.ok)) problems.push(`${w}: výchozí kód už testy splňuje`);
        });
      }
    }
  }
}

const drain = (list, workers) => Promise.all(workers.map(async (w) => { while (list.length) { const job = list.shift(); count++; try { await job(w); } catch (e) { problems.push(String(e).slice(0, 400)); } } }));
const host = jobs.page.length ? await openRunner(Math.min(6, jobs.page.length)) : null;
try {
  await Promise.all([host && drain(jobs.page, host.pool), drain(jobs.tool, Array(16).fill(null))]);
} finally {
  await host?.close();
  closeContainers();
}

// Doplnění výstupů odspodu, ať se neposunou čísla řádků.
const byFile = new Map();
for (const f of fills) { const [, file, line] = /^(.+):(\d+)$/.exec(f.at); (byFile.get(file) ?? byFile.set(file, []).get(file)).push({ line: Number(line), text: f.actual }); }
for (const [file, list] of byFile) {
  const p = path.join(ROOT, file);
  const lines = fs.readFileSync(p, "utf8").split("\n");
  for (const { line, text } of list.sort((a, b) => b.line - a.line)) {
    let i = line - 1;
    while (i < lines.length && lines[i] !== "```vystup") i++;
    lines.splice(i + 1, 0, ...text.split("\n"));
    console.log(`+ ${file}:${line}\n${short(text)}`);
  }
  fs.writeFileSync(p, lines.join("\n"));
}
for (const p of problems) console.error("✗ " + p);
console.log(`Spuštěno ${count} kontrol, problémů: ${problems.length}`);
process.exit(problems.length ? 1 : 0);
