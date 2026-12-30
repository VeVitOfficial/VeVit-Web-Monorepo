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
    },
  }),
});
