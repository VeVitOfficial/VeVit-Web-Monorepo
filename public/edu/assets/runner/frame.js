// Běží v iframe se sandbox="allow-scripts" (neprůhledný origin): kód žáka nemá
// přístup k cookies, localStorage ani DOM webu. Kód běží ve workeru, který lze
// při nekonečné smyčce ukončit. Worker s běhovým prostředím se mezi spuštěními drží.
(function () {
  "use strict";
  const parentOrigin = document.referrer ? new URL(document.referrer).origin : "";
  const base = new URL("/edu/assets/", location.href).href;
  const workers = new Map();
  let active = null;

  function getWorker(kind) {
    let w = workers.get(kind);
    if (!w) {
      const src = `self.ASSETS=${JSON.stringify(base)};import(${JSON.stringify(base + "runner/worker.js?v=1")}).then(()=>self.postMessage({type:"ready"}),(e)=>self.postMessage({type:"fatal",error:String(e)}));`;
      const url = URL.createObjectURL(new Blob([src], { type: "text/javascript" }));
      w = { worker: new Worker(url), ready: null };
      w.ready = new Promise((resolve, reject) => {
        w.worker.addEventListener("message", (e) => {
          if (e.data.type === "ready") resolve();
          if (e.data.type === "fatal") reject(new Error(e.data.error));
        });
        w.worker.addEventListener("error", (e) => reject(new Error(e.message || "worker")));
      });
      workers.set(kind, w);
    }
    return w;
  }

  function drop(kind) {
    const w = workers.get(kind);
    if (w) w.worker.terminate();
    workers.delete(kind);
  }

  window.addEventListener("message", (event) => {
    const m = event.data;
    if (event.source !== window.parent || event.origin !== parentOrigin) return;
    if (!m || m.type !== "vevit-run" || typeof m.code !== "string" || typeof m.nonce !== "string") return;
    const send = (data) => window.parent.postMessage({ nonce: m.nonce, ...data }, parentOrigin);
    if (active) { send({ type: "vevit-run-result", logs: [], error: "Jiný program ještě běží.", tests: [] }); return; }
    const kind = m.lang === "typescript" ? "typescript" : m.lang;
    const w = getWorker(kind);
    let timer = null;
    active = w;

    function finish(result, kill) {
      clearTimeout(timer);
      w.worker.removeEventListener("message", onMessage);
      if (kill) drop(kind);
      active = null;
      send({ type: "vevit-run-result", ...result });
    }
    function onMessage(e) {
      const d = e.data;
      if (d.nonce !== m.nonce) return;
      if (d.type === "status") {
        send({ type: "vevit-run-status", status: d.status });
        if (d.status === "running") {
          clearTimeout(timer);
          const limit = m.timeoutMs || 10000;
          timer = setTimeout(() => finish({
            logs: [], tests: [],
            error: `Program běžel déle než ${Math.round(limit / 1000)} sekund, tak jsem ho zastavil. Nemáš v něm nekonečnou smyčku?`,
          }, true), limit);
        }
      }
      // JS po doběhnutí nechává ve workeru stav (globální proměnné), proto se worker zahodí.
      if (d.type === "result") finish({ logs: d.logs, error: d.error, tests: d.tests, table: d.table }, kind === "javascript");
    }
    w.worker.addEventListener("message", onMessage);
    // Pomalé připojení: běhové prostředí má několik MB, ale čekat donekonečna nemá smysl.
    timer = setTimeout(() => finish({ logs: [], tests: [], error: "Běhové prostředí se nenačetlo do minuty. Zkus to znovu." }, true), 60000);
    w.ready.then(
      () => w.worker.postMessage(m),
      () => finish({ logs: [], tests: [], error: "Běhové prostředí se nepodařilo načíst. Zkontroluj připojení a zkus to znovu." }, true),
    );
  });
  window.parent.postMessage({ type: "vevit-run-frame-ready" }, parentOrigin || "*");
})();
