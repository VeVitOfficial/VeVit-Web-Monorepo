import handler from "vinext/server/fetch-handler";

/** Vstupní bod Cloudflare Workeru: předává požadavky aplikaci a spouští denní cron. */

type AssetsEnv = { ASSETS: { fetch(request: Request): Promise<Response> }; CRON_SECRET?: string };
type Context = { waitUntil(promise: Promise<unknown>): void; passThroughOnException(): void };

const { fetch: appFetch } = handler as unknown as {
  fetch(request: Request, env: AssetsEnv, ctx: Context): Promise<Response>;
};

// Statický soubor smí mít na Cloudflare nejvýš 25 MiB, jádro ffmpeg má 32 MB. Build ho proto
// uloží jen jako .gz (vite.config.ts) a prohlížeč ho pod původní adresou rozbalí sám.
const FFMPEG_WASM = "/tools/assets/js/lib/ffmpeg/ffmpeg-core.wasm";

/**
 * Aplikace věří hlavičkám s IP adresou, které na Vercelu nastavuje platforma. Tady by je mohl
 * podvrhnout klient (a obejít rate limit), proto se přepisují adresou od Cloudflare.
 */
function withTrustedIp(request: Request): Request {
  const headers = new Headers(request.headers);
  const ip = headers.get("cf-connecting-ip");
  for (const name of ["x-vercel-forwarded-for", "x-forwarded-for", "x-real-ip"]) headers.delete(name);
  if (ip) {
    headers.set("x-forwarded-for", ip);
    headers.set("x-real-ip", ip);
  }
  return new Request(request, { headers });
}

async function ffmpegWasm(request: Request, env: AssetsEnv): Promise<Response> {
  const asset = await env.ASSETS.fetch(new Request(new URL(`${FFMPEG_WASM}.gz`, request.url), { method: request.method }));
  if (!asset.ok) return asset;
  return new Response(asset.body, {
    headers: {
      "Content-Type": "application/wasm",
      "Content-Encoding": "gzip",
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
    encodeBody: "manual", // tělo už je zabalené
  } as ResponseInit);
}

const worker = {
  async fetch(request: Request, env: AssetsEnv, ctx: Context): Promise<Response> {
    const isRead = request.method === "GET" || request.method === "HEAD";
    if (isRead && new URL(request.url).pathname === FFMPEG_WASM) return ffmpegWasm(request, env);
    return appFetch(withTrustedIp(request), env, ctx);
  },

  /** Náhrada za Vercel Cron: zopakuje nedokončené úlohy po platbě. */
  async scheduled(_event: unknown, env: AssetsEnv, ctx: Context): Promise<void> {
    const response = await appFetch(
      new Request("https://www.vevit.cz/api/jobs/run", { headers: { Authorization: `Bearer ${env.CRON_SECRET ?? ""}` } }),
      env,
      ctx,
    );
    if (!response.ok) throw new Error(`jobs/run: HTTP ${response.status}`);
  },
};

export default worker;
