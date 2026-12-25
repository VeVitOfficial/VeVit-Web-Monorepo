// Spouštěč kódu ve workeru: python (Pyodide), javascript, typescript (překlad
// včetně kontroly typů) a sql (SQLite přes sql.js).
const RUNTIME = self.ASSETS + "runtime/";
const post = self.postMessage.bind(self);
const MAX_LINES = 500;

const realSetTimeout = self.setTimeout.bind(self);
const realClearTimeout = self.clearTimeout.bind(self);
const realSetInterval = self.setInterval.bind(self);
const realClearInterval = self.clearInterval.bind(self);

async function loadUmd(path) {
  const res = await fetch(RUNTIME + path);
  if (!res.ok) throw new Error(`Nelze načíst ${path}`);
  const module = { exports: {} };
  new Function("module", "exports", "require", "process", (await res.text()) + "\n")(module, module.exports, undefined, undefined);
  return module.exports;
}

// ─── Python ───
let pyReady = null;
function getPython() {
  pyReady ??= (async () => {
    const indexURL = RUNTIME + "pyodide-314.0.8/";
    const { loadPyodide } = await import(indexURL + "pyodide.mjs");
    const py = await loadPyodide({ indexURL });
    py.runPython(PY_HARNESS);
    return py;
  })();
  return pyReady;
}

const PY_HARNESS = `
import sys, io, json, traceback, builtins, ast, inspect, os, linecache
from pyodide.code import eval_code_async

class _Konec(Exception): pass

class _Out(io.StringIO):
    def write(self, s):
        if self.tell() > 200000:
            raise RuntimeError("Program vypsal příliš mnoho textu.")
        return super().write(s)

def _mk_input(lines, out, echo):
    it = iter(lines)
    def _input(prompt=""):
        out.write(str(prompt))
        try:
            v = next(it)
        except StopIteration:
            raise EOFError("Program čeká na další vstup, ale žádný už není. Doplň řádek do pole Vstup.") from None
        if echo: out.write(v + "\\n")
        return v
    return _input

def _chyba(e, kod):
    if isinstance(e, SyntaxError) and e.filename == "program.py":
        return f"SyntaxError na řádku {e.lineno}: {e.msg}"
    radek = None
    for f in traceback.extract_tb(e.__traceback__):
        if f.filename == "program.py":
            radek = f.lineno
    text = f"{type(e).__name__}: {e}" if str(e) else type(e).__name__
    return f"{text} (řádek {radek})" if radek else text

async def _exec(kod, vstupy, echo=True, ns=None):
    out = _Out()
    ns = ns if ns is not None else {}
    ns.update({"__name__": "__main__", "__builtins__": builtins})
    old = (sys.stdout, sys.stderr, builtins.input, sys.argv)
    sys.stdout = sys.stderr = out
    builtins.input = _mk_input(vstupy, out, echo)
    sys.argv = ["program.py"]
    linecache.cache["program.py"] = (len(kod), None, kod.splitlines(True), "program.py")
    err = None
    import types
    mod = types.ModuleType("__main__"); 
    old_main = sys.modules.get("__main__")
    mod.__dict__.update(ns); ns = mod.__dict__
    sys.modules["__main__"] = mod
    try:
        await eval_code_async(kod, ns, filename="program.py", return_mode="none")
    except SystemExit:
        pass
    except BaseException as e:
        err = e
    finally:
        sys.stdout, sys.stderr, builtins.input, sys.argv = old
        if old_main is not None: sys.modules["__main__"] = old_main
    return ns, out.getvalue(), err, mod

def _uklid():
    for f in os.listdir("."):
        if os.path.isfile(f): os.remove(f)

async def _run(req):
    req = json.loads(req)
    kod = req["code"]
    _uklid()
    for jmeno, obsah in (req.get("files") or {}).items():
        with open(jmeno, "w", encoding="utf-8") as f: f.write(obsah)
    ns, vystup, err, mod = await _exec(kod, req.get("stdin") or [])
    vysl = {"logs": vystup, "error": _chyba(err, kod) if err else None, "tests": []}
    async def spust(*vstupy):
        _, o, e, _m = await _exec(kod, [str(v) for v in vstupy], False)
        if e: raise AssertionError("Program skončil chybou: " + _chyba(e, kod))
        return o
    for t in req.get("tests") or []:
        if err:
            vysl["tests"].append({"name": t["name"], "ok": False, "message": "Program skončil chybou."}); continue
        tns = ns
        tns.update({"vystup": vystup, "kod": kod, "spust": spust})
        o = _Out(); old = sys.stdout; sys.stdout = o
        old_main = sys.modules.get("__main__"); sys.modules["__main__"] = mod
        try:
            await eval_code_async(t["code"], tns, filename="test.py", return_mode="none")
            vysl["tests"].append({"name": t["name"], "ok": True, "message": None})
        except BaseException as e:
            if isinstance(e, AssertionError):
                zprava = str(e) or None
            elif isinstance(e, NameError) and getattr(e, "name", None):
                zprava = f"V programu chybí '{e.name}'."
            else:
                zprava = _chyba(e, kod)
            vysl["tests"].append({"name": t["name"], "ok": False, "message": zprava})
        finally:
            sys.stdout = old
            if old_main is not None: sys.modules["__main__"] = old_main
    return json.dumps(vysl)
`;

async function runPython(m) {
  const py = await getPython();
  post({ type: "status", nonce: m.nonce, status: "running" });
  const json = await py.globals.get("_run")(JSON.stringify({ code: m.code, tests: m.tests, stdin: m.stdin, files: m.files }));
  const r = JSON.parse(json);
  return { ...r, logs: r.logs ? r.logs.replace(/\n$/, "").split("\n") : [] };
}

// ─── JavaScript ───
function format(value, depth = 0, seen = []) {
  if (typeof value === "string") return depth ? JSON.stringify(value) : value;
  if (typeof value === "function") return value.prototype && /^class\b/.test(Function.prototype.toString.call(value)) ? `[class ${value.name}]` : `[Function: ${value.name || "anonymous"}]`;
  if (typeof value === "bigint") return `${value}n`;
  if (typeof value === "symbol") return value.toString();
  if (Object.is(value, -0)) return "-0";
  if (value === null || typeof value !== "object") return String(value);
  if (seen.includes(value)) return "[Circular]";
  const next = [...seen, value];
  const f = (v) => format(v, depth + 1, next);
  if (value instanceof Error) return depth ? `[${value.name}: ${value.message}]` : `${value.name}: ${value.message}`;
  if (value instanceof Date) return isNaN(value) ? "Invalid Date" : value.toISOString();
  if (value instanceof RegExp) return String(value);
  if (value instanceof Promise) return "Promise {}";
  if (value instanceof WeakMap) return "WeakMap { <items unknown> }";
  if (value instanceof WeakSet) return "WeakSet { <items unknown> }";
  if (Array.isArray(value)) return depth > 3 ? "[Array]" : value.length ? `[ ${value.map(f).join(", ")} ]` : "[]";
  if (value instanceof Map) return `Map(${value.size}) {${value.size ? " " + [...value].map(([k, v]) => `${f(k)} => ${f(v)}`).join(", ") + " " : ""}}`;
  if (value instanceof Set) return `Set(${value.size}) {${value.size ? " " + [...value].map(f).join(", ") + " " : ""}}`;
  if (depth > 3) return "[Object]";
  const name = value.constructor && value.constructor !== Object ? value.constructor.name + " " : Object.getPrototypeOf(value) === null ? "[Object: null prototype] " : "";
  const parts = Object.keys(value).map((k) => {
    const d = Object.getOwnPropertyDescriptor(value, k);
    const key = /^[\p{L}_$][\p{L}\p{N}_$]*$/u.test(k) ? k : `'${k}'`;
    if (d && d.get) return `${key}: ${d.set ? "[Getter/Setter]" : "[Getter]"}`;
    return `${key}: ${f(value[k])}`;
  });
  return parts.length ? `${name}{ ${parts.join(", ")} }` : `${name}{}`;
}

function equal(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== "object" || typeof b !== "object" || !a || !b) return false;
  if (a instanceof Date && b instanceof Date) return +a === +b;
  if (a instanceof Map && b instanceof Map) return equal([...a], [...b]);
  if (a instanceof Set && b instanceof Set) return equal([...a], [...b]);
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a), kb = Object.keys(b);
  return ka.length === kb.length && ka.every((k) => Object.hasOwn(b, k) && equal(a[k], b[k]));
}

const AsyncFunction = (async () => {}).constructor;

async function runJs(m, code = m.code) {
  const logs = [];
  const push = (prefix) => (...args) => {
    if (logs.length < MAX_LINES) logs.push(prefix + args.map((a) => format(a)).join(" "));
    else if (logs.length === MAX_LINES) logs.push("… výstup zkrácen");
  };
  const con = { log: push(""), info: push(""), debug: push(""), warn: push("[WARN] "), error: push("[ERROR] "), table: push(""), group: push(""), groupEnd() {}, time() {}, timeEnd() {} };
  const pending = new Set();
  let asyncError = null;
  self.setTimeout = (fn, ms, ...a) => {
    const id = realSetTimeout(() => { pending.delete(id); try { fn(...a); } catch (e) { asyncError ??= e; } }, ms);
    pending.add(id);
    return id;
  };
  self.clearTimeout = (id) => { pending.delete(id); realClearTimeout(id); };
  self.setInterval = (fn, ms, ...a) => {
    const id = realSetInterval(() => { try { fn(...a); } catch (e) { asyncError ??= e; self.clearInterval(id); } }, ms);
    pending.add(id);
    return id;
  };
  self.clearInterval = (id) => { pending.delete(id); realClearInterval(id); };
  const onRejection = (e) => { e.preventDefault(); asyncError ??= e.reason; };
  self.addEventListener("unhandledrejection", onRejection);

  const sleep = (ms) => new Promise((r) => realSetTimeout(r, ms));
  async function drain() {
    await sleep(0);
    const end = performance.now() + 5000;
    while (pending.size && performance.now() < end) await sleep(5);
    await sleep(0);
  }
  const assert = (cond, msg) => { if (!cond) throw new Error(msg || "Podmínka neplatí."); };
  const eq = (a, b, msg) => { if (!equal(a, b)) throw new Error(`${msg ? msg + " " : ""}Čekám ${format(b, 1)}, program vrátil ${format(a, 1)}.`); };
  const throws = (fn, msg) => { let ok = false; try { fn(); } catch { ok = true; } assert(ok, msg || "Čekám vyhozenou chybu."); };

  const errText = (e) => (e instanceof Error ? `${e.name}: ${e.message}` : String(e));
  const tests = [];
  let error = null;
  const api = { drain, tests: m.tests || [], results: tests, errText, assert, eq, throws, sleep, logs, kod: m.code };
  // Testy musí vidět const/let/class z kódu žáka, proto jsou ve stejné funkci pod ním.
  const testSource = (m.tests || []).map((t) => `await __run(${JSON.stringify(t.name)}, async () => {\n${t.code}\n});`).join("\n");
  const missing = (e) => { const x = e instanceof ReferenceError && /^(\S+) is not defined/.exec(e.message); return x ? `V programu chybí '${x[1]}'.` : e.message || String(e); };
  api.run = async (name, fn) => {
    try { await fn(); tests.push({ name, ok: true, message: null }); }
    catch (e) { tests.push({ name, ok: false, message: missing(e) }); }
  };
  const body = `${code}\n;return (async ({ run: __run, drain: __drain, assert, eq, throws, sleep: cekej, logs, kod }) => { await __drain();\n${testSource}\n})(__api);`;
  try {
    const fn = new AsyncFunction("console", "__api", body);
    await fn(con, api);
    if (asyncError) error = errText(asyncError);
  } catch (e) {
    error = errText(e);
  }
  self.removeEventListener("unhandledrejection", onRejection);
  pending.forEach((id) => { realClearTimeout(id); realClearInterval(id); });
  if (tests.length === 0) (m.tests || []).forEach((t) => tests.push({ name: t.name, ok: false, message: "Program skončil chybou." }));
  return { logs, error, tests };
}

// ─── TypeScript ───
let tsReady = null;
function getTs() {
  tsReady ??= Promise.all([loadUmd("typescript-6/typescript.js"), fetch(RUNTIME + "typescript-6/libs.json").then((r) => r.json())]);
  return tsReady;
}
const tsLibCache = new Map();

function compileTs(ts, libs, source) {
  const options = {
    target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, strict: true, lib: ["lib.es2023.d.ts"], types: [],
    moduleDetection: ts.ModuleDetectionKind.Force, noEmitOnError: false, experimentalDecorators: false, ignoreDeprecations: "6.0",
  };
  const files = { "program.ts": source, "console.d.ts": libs["console.d.ts"] };
  let js = "";
  const host = {
    getSourceFile(name, target) {
      const base = name.split("/").pop();
      if (base in files) return ts.createSourceFile(name, files[base], target);
      if (!(base in libs)) return undefined;
      if (!tsLibCache.has(base)) tsLibCache.set(base, ts.createSourceFile(name, libs[base], target));
      return tsLibCache.get(base);
    },
    writeFile: (name, text) => { if (name.endsWith("program.js")) js = text; },
    getDefaultLibFileName: () => "lib.es2023.d.ts", getDefaultLibLocation: () => "/", getCurrentDirectory: () => "/",
    getCanonicalFileName: (f) => f, useCaseSensitiveFileNames: () => true, getNewLine: () => "\n",
    fileExists: (f) => f.split("/").pop() in files || f.split("/").pop() in libs, readFile: () => undefined,
  };
  const program = ts.createProgram(["program.ts", "console.d.ts"], options, host);
  const file = program.getSourceFile("program.ts");
  const diags = [...program.getSyntacticDiagnostics(file), ...program.getSemanticDiagnostics(file)];
  program.emit(file);
  return {
    js: js.replace(/^export \{\};?\s*$/gm, "").replace(/^export (?=(?:async |abstract )?(?:const|let|var|function|class))/gm, ""),
    errors: diags.map((d) => ({
      code: d.code,
      text: `Řádek ${file.getLineAndCharacterOfPosition(d.start || 0).line + 1}: TS${d.code}: ${ts.flattenDiagnosticMessageText(d.messageText, "\n")}`,
    })),
  };
}

async function runTs(m) {
  const [ts, libs] = await getTs();
  post({ type: "status", nonce: m.nonce, status: "running" });
  const { js, errors } = compileTs(ts, libs, m.code);
  if (errors.length) {
    return { logs: [], error: `Kontrola typů našla chyby:\n${errors.map((e) => e.text).join("\n")}`, tests: (m.tests || []).map((t) => ({ name: t.name, ok: false, message: "Program neprošel kontrolou typů." })) };
  }
  const typeTests = (m.tests || []).filter((t) => t.typeError || t.typeOk);
  const r = await runJs({ ...m, tests: (m.tests || []).filter((t) => !t.typeError && !t.typeOk) }, js);
  // „typeError“: přidaný kód musí skončit chybou typů, „typeOk“: musí projít.
  for (const t of typeTests) {
    const bad = compileTs(ts, libs, `${m.code}\n${t.code}`).errors;
    const ok = t.typeError ? bad.length > 0 : bad.length === 0;
    r.tests.push({ name: t.name, ok, message: ok ? null : t.typeError ? "Překladač měl tento kód odmítnout, ale prošel." : bad[0].text.replace(/^Řádek \d+: /, "") });
  }
  return r;
}

// ─── SQL ───
let sqlReady = null;
function getSql() {
  sqlReady ??= loadUmd("sqljs-1.17.0/sql-wasm.js").then((init) => (init.default || init)({ locateFile: (f) => RUNTIME + "sqljs-1.17.0/" + f }));
  return sqlReady;
}
async function runSql(m) {
  const SQL = await getSql();
  post({ type: "status", nonce: m.nonce, status: "running" });
  const open = (code) => {
    const db = new SQL.Database();
    db.run("PRAGMA foreign_keys = ON");
    if (m.setup) db.exec(m.setup);
    const res = db.exec(code);
    return { db, res };
  };
  const cell = (v) => (v === null ? "NULL" : String(v));
  let mine;
  try { mine = open(m.code); } catch (e) {
    return { logs: [], error: e.message, tests: (m.tests || []).map((t) => ({ name: t.name, ok: false, message: "Dotaz skončil chybou." })) };
  }
  const last = mine.res.at(-1);
  const tables = mine.res.map((r) => ({ columns: r.columns, rows: r.values.slice(0, 100).map((row) => row.map(cell)) }));
  const logs = mine.res.flatMap((r) => [r.columns.join(" | "), ...r.values.slice(0, 100).map((row) => row.map(cell).join(" | "))]);
  const tests = [];
  if (m.tests && m.tests.length) {
    const ref = open(m.solution || "");
    for (const t of m.tests) {
      let ok = false, message = null;
      try {
        const q = t.code.trim();
        const a = q ? mine.db.exec(q).at(-1) : last;
        const b = q ? ref.db.exec(q).at(-1) : ref.res.at(-1);
        const ra = a ? a.values : [], rb = b ? b.values : [];
        const norm = (rows) => rows.map((r) => JSON.stringify(r.map((v) => (typeof v === "number" ? Math.round(v * 1e6) / 1e6 : v))));
        const na = norm(ra), nb = norm(rb);
        if (!t.ordered) { na.sort(); nb.sort(); }
        if (!q && b && !a) message = "Dotaz nevrátil žádnou tabulku.";
        else if (a && b && a.columns.length !== b.columns.length) message = `Čekám ${b.columns.length} sloupců, dotaz jich vrátil ${a.columns.length}.`;
        else if (na.length !== nb.length) message = `Čekám ${nb.length} řádků, dotaz jich vrátil ${na.length}.`;
        else if (na.join("\n") !== nb.join("\n")) message = t.ordered ? "Hodnoty nebo pořadí řádků nesedí." : "Hodnoty v řádcích nesedí.";
        else ok = true;
      } catch (e) { message = e.message; }
      tests.push({ name: t.name, ok, message });
    }
    ref.db.close();
  }
  mine.db.close();
  return { logs, table: tables, error: null, tests };
}

const RUNNERS = {
  python: runPython, typescript: runTs, sql: runSql,
  javascript: (m) => { post({ type: "status", nonce: m.nonce, status: "running" }); return runJs(m); },
};

self.addEventListener("message", async (event) => {
  const m = event.data;
  if (!m || m.type !== "vevit-run") return;
  post({ type: "status", nonce: m.nonce, status: "loading" });
  try {
    const r = await RUNNERS[m.lang](m);
    post({ type: "result", nonce: m.nonce, ...r });
  } catch (e) {
    post({ type: "result", nonce: m.nonce, logs: [], tests: [], error: `Kód se nepodařilo spustit: ${e && e.message ? e.message : e}` });
  }
});
