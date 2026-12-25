// Spouštění kódu žáka v prohlížeči. Python, JavaScript, TypeScript a SQL běží ve
// workeru uvnitř izolovaného iframe (public/edu/code-runner.html), HTML a práce
// s DOM ve viditelném náhledu (buildPreview). Kód nikdy neopouští prohlížeč.

export type RunnerLang = "python" | "javascript" | "typescript" | "sql";

export interface CodeTest {
  name: string;
  code: string;
  typeError?: boolean;
  typeOk?: boolean;
  ordered?: boolean;
}
export interface TestResult { name: string; ok: boolean; message: string | null }
export interface ResultTable { columns: string[]; rows: string[][] }
export interface RunResult {
  logs: string[];
  error: string | null;
  tests: TestResult[];
  table?: ResultTable[];
}
export interface RunRequest {
  lang: RunnerLang;
  code: string;
  tests?: CodeTest[];
  setup?: string;
  solution?: string;
  stdin?: string[];
  files?: Record<string, string>;
}

const FRAME_URL = "/edu/code-runner.html";

function makeNonce(): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
}

let framePromise: Promise<HTMLIFrameElement> | null = null;

function getFrame(): Promise<HTMLIFrameElement> {
  framePromise ??= new Promise((resolve, reject) => {
    const frame = document.createElement("iframe");
    frame.hidden = true;
    frame.setAttribute("sandbox", "allow-scripts");
    frame.setAttribute("aria-hidden", "true");
    const timer = setTimeout(() => {
      window.removeEventListener("message", onReady);
      frame.remove();
      framePromise = null;
      reject(new Error("frame"));
    }, 20000);
    function onReady(e: MessageEvent) {
      if (e.source !== frame.contentWindow || e.data?.type !== "vevit-run-frame-ready") return;
      clearTimeout(timer);
      window.removeEventListener("message", onReady);
      resolve(frame);
    }
    window.addEventListener("message", onReady);
    frame.src = FRAME_URL;
    document.body.appendChild(frame);
  });
  return framePromise;
}

// Spustí kód a vrátí výstup i výsledky testů. Chyby běhu vrací v poli `error`.
export async function runCode(request: RunRequest, onStatus?: (status: "loading" | "running") => void): Promise<RunResult> {
  let frame: HTMLIFrameElement;
  try {
    frame = await getFrame();
  } catch {
    return { logs: [], tests: [], error: "Spouštění kódu se nepodařilo načíst. Zkontroluj připojení a zkus to znovu." };
  }
  const nonce = makeNonce();
  return new Promise((resolve) => {
    function onMessage(e: MessageEvent) {
      if (e.source !== frame.contentWindow || e.data?.nonce !== nonce) return;
      if (e.data.type === "vevit-run-status") onStatus?.(e.data.status);
      if (e.data.type !== "vevit-run-result") return;
      window.removeEventListener("message", onMessage);
      const { logs, error, tests, table } = e.data;
      resolve({ logs: logs ?? [], error: error ?? null, tests: tests ?? [], table });
    }
    window.addEventListener("message", onMessage);
    // Neprůhledný sandbox má origin "null", přesnější targetOrigin nejde použít.
    frame.contentWindow?.postMessage({ type: "vevit-run", nonce, ...request }, "*");
  });
}

// ─── HTML / DOM náhled ───

const toScript = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");

// Prelude běží před kódem žáka: zachytí konzoli, nahradí localStorage (v sandboxu
// není dostupné) a po načtení stránky spustí testy.
function prelude(nonce: string, code: string, tests: CodeTest[], script: string | null): string {
  return `<script>(() => {
const nonce=${toScript(nonce)}, tests=${toScript(tests)}, kod=${toScript(code)}, script=${toScript(script)};
const logs=[]; let error=null;
const fmt=(v)=>{ if(typeof v==="string")return v; if(v instanceof Element)return "<"+v.tagName.toLowerCase()+">"; try{const s=JSON.stringify(v);return s===undefined?String(v):s}catch{return String(v)} };
for(const k of ["log","info","warn","error"]) console[k]=(...a)=>{ if(logs.length<500) logs.push((k==="warn"?"[WARN] ":k==="error"?"[ERROR] ":"")+a.map(fmt).join(" ")); report(); };
class MemoryStorage{ #m=new Map(); get length(){return this.#m.size} key(i){return [...this.#m.keys()][i]??null} getItem(k){return this.#m.get(String(k))??null} setItem(k,v){this.#m.set(String(k),String(v))} removeItem(k){this.#m.delete(String(k))} clear(){this.#m.clear()} }
for(const k of ["localStorage","sessionStorage"]) Object.defineProperty(window,k,{value:new MemoryStorage(),configurable:true});
let results=null;
const report=()=>{ if(results) parent.postMessage({type:"vevit-preview",nonce,logs,error,tests:results},"*"); };
addEventListener("error",(e)=>{ if(e.message){ error??=e.message.replace(/^Uncaught /,""); report(); } });
addEventListener("unhandledrejection",(e)=>{ error??=String(e.reason&&e.reason.message||e.reason); report(); });
addEventListener("submit",(e)=>e.preventDefault());
addEventListener("click",(e)=>{ const a=e.target.closest&&e.target.closest("a[href]"); if(a&&!a.getAttribute("href").startsWith("#")) e.preventDefault(); });
addEventListener("load",async()=>{
  if(script!==null){ const s=document.createElement("script"); s.textContent=script; document.body.appendChild(s); }
  const cekej=(ms)=>new Promise(r=>setTimeout(r,ms)); await cekej(30);
  const $=(s)=>document.querySelector(s), $$=(s)=>[...document.querySelectorAll(s)];
  const styl=(s,p,pseudo)=>{ const el=typeof s==="string"?$(s):s; if(!el) throw new Error("Na stránce chybí prvek "+s+"."); return getComputedStyle(el,pseudo).getPropertyValue(p).trim(); };
  const assert=(c,m)=>{ if(!c) throw new Error(m||"Podmínka neplatí."); };
  const eq=(a,b,m)=>{ if(JSON.stringify(a)!==JSON.stringify(b)) throw new Error((m?m+" ":"")+"Čekám "+JSON.stringify(b)+", na stránce je "+JSON.stringify(a)+"."); };
  const pravidla=()=>{ const out=[]; const go=(rs)=>{ for(const r of rs){ out.push(r); if(r.cssRules) go(r.cssRules); } }; for(const s of document.styleSheets) go(s.cssRules); return out; };
  const AF=(async()=>{}).constructor, out=[];
  for(const t of tests){
    try{ await new AF("$","$$","styl","assert","eq","cekej","logs","kod","pravidla",t.code)($,$$,styl,assert,eq,cekej,logs,kod,pravidla); out.push({name:t.name,ok:true,message:null}); }
    catch(e){ const x=e instanceof ReferenceError&&/^(\\S+) is not defined/.exec(e.message); out.push({name:t.name,ok:false,message:x?"V programu chybí '"+x[1]+"'.":e.message}); }
  }
  results=out; report();
});
})();</script>`;
}

// html: kód je celá stránka. dom: `setup` je HTML stránky a kód je skript.
export function buildPreview(opts: { mode: "html" | "dom"; code: string; setup?: string; tests?: CodeTest[] }): { nonce: string; srcDoc: string } {
  const nonce = makeNonce();
  const page = opts.mode === "dom" ? opts.setup || "" : opts.code;
  const head = prelude(nonce, opts.code, opts.tests ?? [], opts.mode === "dom" ? opts.code : null);
  const body = page.replace(/^\s*<!doctype[^>]*>/i, "");
  return { nonce, srcDoc: `<!doctype html><meta charset="utf-8">${head}${body}` };
}

// ─── Kontrola odpovědí, které se nespouštějí v prohlížeči ───

export function normalizeOutput(text: string): string {
  return text.replace(/\r/g, "").split("\n").map((l) => l.trimEnd()).join("\n").trim();
}

export function matchesOutput(answer: string, expected: string): boolean {
  return normalizeOutput(answer) === normalizeOutput(expected);
}

const normalizeAnswer = (text: string) => text.replace(/\r/g, "").replace(/^\s*\$\s+/gm, "").replace(/[ \t]+/g, " ").replace(/ ?\n ?/g, "\n").trim();

// Přijímaná odpověď je doslovný text, nebo regulární výraz zapsaný jako /…/.
export function matchesAnswer(answer: string, accept: string[]): boolean {
  const a = normalizeAnswer(answer);
  return accept.some((item) => {
    const re = /^\/(.*)\/([a-z]*)$/s.exec(item);
    return re ? new RegExp(`^(?:${re[1]})$`, re[2]).test(a) : normalizeAnswer(item) === a;
  });
}
