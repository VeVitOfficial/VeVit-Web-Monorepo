// Spustí headless Chromium se skutečným spouštěčem kódu z public/edu a zpřístupní ho skriptům.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { stripTypeScriptTypes } from "node:module";
import { chromium } from "@playwright/test";

const MIME = { ".js": "text/javascript", ".mjs": "text/javascript", ".wasm": "application/wasm", ".json": "application/json", ".html": "text/html" };

export async function openRunner(pages = 4) {
  const lib = stripTypeScriptTypes(fs.readFileSync("src/lib/edu/code-runner.ts", "utf8"));
  const server = http.createServer((req, res) => {
    const p = new URL(req.url, "http://x").pathname;
    if (p === "/") return res.writeHead(200, { "content-type": "text/html" }).end("<!doctype html><body><script type=module>import * as r from '/lib.js';window.R=r;window.ok=true</script>");
    if (p === "/lib.js") return res.writeHead(200, { "content-type": "text/javascript" }).end(lib);
    const file = path.join("public", path.normalize(p));
    if (!fs.existsSync(file)) return res.writeHead(404).end();
    res.writeHead(200, { "content-type": MIME[path.extname(file)] || "application/octet-stream", "access-control-allow-origin": "*" });
    fs.createReadStream(file).pipe(res);
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const browser = await chromium.launch();
  const url = `http://127.0.0.1:${server.address().port}/`;
  const pool = await Promise.all(Array.from({ length: pages }, async () => {
    const page = await browser.newPage({ viewport: { width: 1000, height: 700 } });
    await page.goto(url);
    await page.waitForFunction("window.ok");
    return page;
  }));
  return { pool, close: async () => { await browser.close(); server.close(); } };
}

export const runIn = (page, req) => page.evaluate((r) => window.R.runCode(r), req);

export const previewIn = (page, req) => page.evaluate((r) => new Promise((resolve) => {
  const { nonce, srcDoc } = window.R.buildPreview(r);
  const f = document.createElement("iframe");
  f.setAttribute("sandbox", "allow-scripts");
  f.style.cssText = "width:760px;height:320px;border:0";
  const done = (v) => { clearTimeout(timer); removeEventListener("message", on); f.remove(); resolve(v); };
  const on = (e) => { if (e.source === f.contentWindow && e.data?.nonce === nonce) done(e.data); };
  const timer = setTimeout(() => done({ logs: [], error: "timeout", tests: [] }), 8000);
  addEventListener("message", on);
  f.srcdoc = srcDoc;
  document.body.appendChild(f);
}), req);
