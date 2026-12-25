// Čte zdroj kurzů (src/content/kurzy/<kurz>/*.md + kurz.json) a převádí ho na lekce.
// Formát popisuje src/content/kurzy/README.md.
import fs from "node:fs";
import path from "node:path";

export const ROOT = "src/content/kurzy";
export const COURSE_LANG = {
  python: "python", javascript: "javascript", typescript: "typescript", sql: "sql", "html-css": "html",
  "zaklady-programovani": "python", "terminal-bash": "bash", "git-github": "bash", docker: "bash",
  php: "php", java: "java", csharp: "csharp", cpp: "cpp", rust: "rust", go: "go", kotlin: "kotlin", swift: "swift", ruby: "ruby",
};
const BROWSER = new Set(["python", "javascript", "typescript", "sql"]);

function splitTests(text, lang, where) {
  const mark = lang === "python" ? "#" : lang === "sql" ? "--" : "//";
  const re = new RegExp(`^${mark} (test|chybatypu|oktypu|poradi): *(.+)$`);
  const tests = [];
  for (const line of text.split("\n")) {
    const m = re.exec(line);
    if (m) {
      tests.push({ name: m[2].trim(), code: "", ...(m[1] === "chybatypu" && { typeError: true }), ...(m[1] === "oktypu" && { typeOk: true }), ...(m[1] === "poradi" && { ordered: true }) });
    } else if (tests.length) tests.at(-1).code += line + "\n";
    else if (line.trim()) throw new Error(`${where}: kód před prvním „${mark} test:“`);
  }
  if (!tests.length) throw new Error(`${where}: chybí testy`);
  return tests.map((t) => ({ ...t, code: t.code.trim() }));
}

// Pořadí možností v kvízu: stálé, odvozené z textu otázky, ať správná není vždy první.
function shuffle(options, seed) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.codePointAt(0), 16777619) >>> 0;
  const a = [...options];
  for (let i = a.length - 1; i > 0; i--) {
    h = (Math.imul(h, 1103515245) + 12345) >>> 0;
    const j = (h >>> 8) % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function parseCourse(slug) {
  const dir = path.join(ROOT, slug);
  const { lessons: metas, ...course } = JSON.parse(fs.readFileSync(path.join(dir, "kurz.json"), "utf8"));
  const courseLang = COURSE_LANG[slug];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort();
  const chapters = [];
  const seen = new Set();
  const errors = [];

  for (const file of files) {
    const lines = fs.readFileSync(path.join(dir, file), "utf8").replace(/\r/g, "").split("\n");
    let lesson = null, ex = null, q = null, para = [], list = null;
    const at = (i) => `${slug}/${file}:${i + 1}`;
    const flushPara = () => {
      if (!para.length) return;
      const text = para.join(ex ? "\n" : " ");
      if (ex) ex.task = ex.task ? `${ex.task}\n\n${text}` : text;
      else if (lesson) lesson.content.push({ type: "paragraph", text });
      para = [];
    };
    const flush = () => { flushPara(); list = null; };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      let m;
      try {
        if ((m = /^@ (.+)$/.exec(line))) {
          flush(); lesson = ex = q = null;
          chapters.push({ title: m[1].trim(), lessons: [] });
        } else if ((m = /^=== (\S+)(?: (\d+))?\s*$/.exec(line))) {
          flush(); ex = q = null;
          const meta = metas.find((l) => l.slug === m[1]);
          if (!meta) throw new Error(`neznámá lekce ${m[1]}`);
          if (seen.has(meta.slug)) throw new Error(`lekce ${meta.slug} je dvakrát`);
          if (!chapters.length) throw new Error("lekce před první kapitolou (@ Název)");
          seen.add(meta.slug);
          lesson = { ...meta, content: [], exercises: [], quiz: [], xp: meta.xp, estimatedMinutes: Number(m[2] || 15) };
          chapters.at(-1).lessons.push(lesson);
        } else if ((m = /^```(\S*)\s*(.*)$/.exec(line))) {
          flush();
          const body = [];
          let j = i + 1;
          while (j < lines.length && lines[j] !== "```") body.push(lines[j++]);
          if (j >= lines.length) throw new Error("neuzavřený blok kódu");
          const text = body.join("\n");
          const [tag, flags] = [m[1] || "text", m[2].split(/\s+/).filter(Boolean)];
          if (ex) {
            if (tag === "start") ex.starter = text;
            else if (tag === "reseni") ex.modelSolution = text;
            else if (tag === "testy") ex._tests = text;
            else if (tag === "setup") ex.setup = text;
            else if (tag === "vstup") ex.stdin = text.split("\n");
            else if (tag === "soubor") (ex.files ??= {})[flags[0]] = text + "\n";
            else if (tag === "prijmi") ex.accept = body.filter((l) => l.trim()).map((l) => l.replaceAll("\\n", (s) => (l.startsWith("/") ? s : "\n")));
            else if (tag === "vystup") ex.expectedOutput = text;
            else throw new Error(`neznámý blok „${tag}“ ve cvičení`);
          } else if (tag === "vystup") {
            const prev = lesson.content.at(-1);
            if (prev?.type !== "code") throw new Error("výstup bez předchozího kódu");
            prev.output = text;
          } else {
            const b = { type: "code", language: tag, code: text };
            for (const f of flags) {
              if (f === "nespoustet") b._skip = true;
              else if (f === "pocitac") b._host = true;
              else if (f.startsWith("vstup=")) b._stdin = f.slice(6).split("|").map((s) => s.replaceAll("_", " "));
              else throw new Error(`neznámý příznak „${f}“`);
            }
            Object.defineProperty(b, "_at", { value: at(i), enumerable: false });
            lesson.content.push(b);
          }
          i = j;
        } else if ((m = /^!!(?:\[(\S+)\])? (.+)$/.exec(line))) {
          flush(); q = null;
          const n = lesson.exercises.length + 1;
          const [mode, lang] = (m[1] || "").split(":");
          const language = lang || courseLang;
          ex = { id: `${lesson.id}-ex-${String(n).padStart(2, "0")}`, title: m[2].trim(), type: "code", language, run: mode || (language === "html" ? "html" : BROWSER.has(language) ? "browser" : "local"), task: "", xp: 0 };
          Object.defineProperty(ex, "_at", { value: at(i), enumerable: false });
          // SQL cvičení bez vlastního bloku ```setup pracují se společnými tabulkami kurzu.
          const sample = path.join(ROOT, slug, "priklad.sql");
          if (language === "sql" && fs.existsSync(sample)) ex.setup = fs.readFileSync(sample, "utf8").trim();
          lesson.exercises.push(ex);
        } else if ((m = /^\? (.+)$/.exec(line)) && ex) {
          flush(); ex.hint = m[1];
        } else if ((m = /^\?\? (.+)$/.exec(line))) {
          flush(); ex = null;
          q = { id: `${lesson.id}-q-${lesson.quiz.length + 1}`, question: m[1], options: [], explanation: "" };
          lesson.quiz.push(q);
        } else if (q && (m = /^([*\-=]) (.+)$/.exec(line))) {
          if (m[1] === "=") q.explanation = m[2];
          else { if (m[1] === "*") { if (q._ok) throw new Error("dvě správné odpovědi"); q._ok = m[2]; } q.options.push(m[2]); }
        } else if (q && line.trim()) {
          throw new Error("nečekaný text v kvízu");
        } else if (!ex && (m = /^## (.+)$/.exec(line))) {
          flush(); lesson.content.push({ type: "heading", level: 2, text: m[1] });
        } else if (!ex && (m = /^> (.+)$/.exec(line))) {
          flush(); lesson.content.push({ type: "callout", variant: "tip", text: m[1] });
        } else if (!ex && (m = /^>! (.+)$/.exec(line))) {
          flush(); lesson.content.push({ type: "callout", variant: "warning", text: m[1] });
        } else if (!ex && (m = /^(-|\d+\.) (.+)$/.exec(line))) {
          flushPara();
          const ordered = m[1] !== "-";
          if (!list || list.ordered !== ordered) { list = { type: "list", ordered, items: [] }; lesson.content.push(list); }
          list.items.push(m[2]);
        } else if (!line.trim()) {
          flush();
        } else {
          if (!lesson) throw new Error("text mimo lekci");
          list = null; para.push(line.trim());
        }
      } catch (e) { errors.push(`${at(i)}: ${e.message}`); }
    }
    flush();
  }

  for (const l of chapters.flatMap((c) => c.lessons)) {
    const where = `${slug}: ${l.slug}`;
    if (l.content.length < 5) errors.push(`${where}: málo obsahu`);
    if (!l.exercises.length) errors.push(`${where}: chybí cvičení`);
    if (l.quiz.length < 3) errors.push(`${where}: méně než 3 otázky`);
    l.exercises.forEach((ex, i) => {
      const each = Math.floor(l.xp / l.exercises.length / 5) * 5;
      ex.xp = i === l.exercises.length - 1 ? l.xp - each * i : each;
      const w = `${ex._at} (${ex.title})`;
      if (!ex.task) errors.push(`${w}: chybí zadání`);
      if (!ex.hint) errors.push(`${w}: chybí nápověda`);
      if (!ex.modelSolution) errors.push(`${w}: chybí řešení`);
      if (["browser", "html", "dom"].includes(ex.run)) {
        if (ex.starter === undefined) errors.push(`${w}: chybí start`);
        try { ex.tests = splitTests(ex._tests || "", ex.language, w); } catch (e) { errors.push(e.message); }
      }
      if (ex.run === "local" && ex.expectedOutput === undefined) errors.push(`${w}: chybí výstup`);
      if (ex.run === "fill" && !ex.accept) ex.accept = [ex.modelSolution];
      delete ex._tests;
    });
    for (const q of l.quiz) {
      if (!q._ok || q.options.length < 3 || !q.explanation) errors.push(`${where}: otázka „${q.question}“ není úplná`);
      if (new Set(q.options).size !== q.options.length) errors.push(`${where}: otázka „${q.question}“ má stejné možnosti`);
      q.options = shuffle(q.options, q.id + q.question);
      q.correctIndex = q.options.indexOf(q._ok);
      delete q._ok;
    }
  }
  const missing = metas.filter((l) => !seen.has(l.slug)).map((l) => l.slug);
  const order = chapters.flatMap((c) => c.lessons.map((l) => l.slug));
  if (order.join() !== metas.filter((l) => seen.has(l.slug)).map((l) => l.slug).join()) errors.push(`${slug}: pořadí lekcí nesedí s kurz.json`);
  return { slug, course, chapters, errors, missing };
}

export const allCourses = () => fs.readdirSync(ROOT).filter((d) => fs.existsSync(path.join(ROOT, d, "kurz.json")));
