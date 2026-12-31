import { bindings, defineConfig, defineWorker, triggers } from "cf/config";
import { PUBLIC_VARS } from "./cloudflare.public-vars.mts";

// Tajné hodnoty sem nepatří: zadávají se v dashboardu jako Secret (postup v README).
// Nasazení přes `cf` smaže proměnné typu Text, které nejsou v tomto souboru. Secrets zůstávají.
export default defineConfig({
  worker: defineWorker({
    name: "vevitweb",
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
      NEXT_PUBLIC_SITE_URL: bindings.text(PUBLIC_VARS.NEXT_PUBLIC_SITE_URL),
      NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: bindings.text(PUBLIC_VARS.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY),
      NEXT_PUBLIC_PACKETA_API_KEY: bindings.text(PUBLIC_VARS.NEXT_PUBLIC_PACKETA_API_KEY),
      SUPABASE_URL: bindings.text(PUBLIC_VARS.SUPABASE_URL),
      // Veřejná ID přihlášení přes Google, GitHub a Discord. Jejich *_CLIENT_SECRET patří do Secrets.
      GOOGLE_CLIENT_ID: bindings.text("917731895206-o3669r7l5gfj12u9ks527gq35svt7rf7.apps.googleusercontent.com"),
      GITHUB_CLIENT_ID: bindings.text("Ov23lihOpLkukJ0dWiOk"),
      DISCORD_CLIENT_ID: bindings.text("1531465767865024663"),
      // Databáze vevit.art, klíč k ní je Secret ART_SUPABASE_SECRET_KEY.
      ART_SUPABASE_URL: bindings.text("https://qbfwujnwpmyjjchzwwug.supabase.co"),
      // Testovací role: pojistka v kódu zná jen Vercel, tady je proto natvrdo vypnutá.
      AIFB_TEST_ROLES: bindings.text("0"),
      // Veřejný klíč Turnstile. K němu patří Secret TURNSTILE_SECRET v dashboardu, bez něj se ověření neprovádí.
      TURNSTILE_SITE_KEY: bindings.text("0x4AAAAAAHKM6uoFJuYz2nUR"),
      // Povolené domény formulářů. Nikdy sem nedávat localhost.
      TURNSTILE_HOSTNAMES: bindings.text("vevit.cz,www.vevit.cz,vevit.art,www.vevit.art"),
    },
  }),
});
