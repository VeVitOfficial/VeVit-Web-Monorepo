import { defineConfig, type Plugin } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import { createHash } from "node:crypto";
import { patchCssModules } from "vite-css-modules";
import path from "node:path";
import { PUBLIC_VARS } from "./cloudflare.public-vars.mts";
import { readFile, rm, writeFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";

/** Cloudflare nepřijme soubor nad 25 MiB: jádro ffmpeg jde do buildu jen zabalené, vydává ho worker/index.ts. */
function gzipFfmpegCore(): Plugin {
  return {
    name: "vevit:gzip-ffmpeg-core",
    apply: "build",
    applyToEnvironment: (environment) => environment.name === "client",
    async writeBundle(options) {
      const file = path.join(options.dir ?? "", "tools/assets/js/lib/ffmpeg/ffmpeg-core.wasm");
      await writeFile(`${file}.gz`, gzipSync(await readFile(file), { level: 9 }));
      await rm(file);
    },
  };
}

// Jen pro build: vývoj si bere hodnoty z .env.local, aby nejel na ostrých klíčích.
if (process.argv.includes("build")) {
  for (const [name, value] of Object.entries(PUBLIC_VARS)) process.env[name] ||= value;
}

export default defineConfig({
  plugins: [
    patchCssModules({ exportMode: "default" }),
    vinext(),
    cloudflare({
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
    gzipFfmpegCore(),
  ],
  // Nepovinná závislost playwright-core (jen protokol BiDi), aplikace ji nepoužívá.
  build: { rolldownOptions: { external: [/^chromium-bidi\//] } },
  css: {
    modules: {
      generateScopedName(name: string, filename: string) {
        const relativePath = path.relative(import.meta.dirname, filename.replace(/\?.*$/, "")).replaceAll("\\", "/");
        return `_${name}_${createHash("sha256").update(relativePath).digest("hex").slice(0, 7)}`;
      },
    },
  },
});
