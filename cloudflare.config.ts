import { bindings, defineConfig, defineWorker, triggers } from "cf/config";

// Tajné hodnoty sem nepatří: zadávají se v dashboardu jako Secret (postup v README).
// Nasazení přes `cf` smaže proměnné typu Text, které nejsou v tomto souboru. Secrets zůstávají.
export default defineConfig({
  worker: defineWorker({
    name: "vevit-web",
    entrypoint: "./worker/index.ts",
    compatibilityDate: "2026-12-30",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    triggers: [triggers.scheduled({ schedule: "0 4 * * *" })],
    observability: { enabled: true },
    env: {
      ASSETS: bindings.assets(),
      // Testovací role: pojistka v kódu zná jen Vercel, tady je proto natvrdo vypnutá.
      AIFB_TEST_ROLES: bindings.text("0"),
      // Veřejný klíč Turnstile. K němu patří Secret TURNSTILE_SECRET v dashboardu, bez něj se ověření neprovádí.
      TURNSTILE_SITE_KEY: bindings.text("0x4AAAAAAHKM6uoFJuYz2nUR"),
      // Povolené domény formulářů. Nikdy sem nedávat localhost.
      TURNSTILE_HOSTNAMES: bindings.text("vevit.cz,www.vevit.cz,vevit.art,www.vevit.art"),
    },
  }),
});
