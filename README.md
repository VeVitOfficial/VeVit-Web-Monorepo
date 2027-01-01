# VeVit Web App

Jedna Next.js 16 (App Router) aplikace v TypeScriptu a Reactu pro všechny
sekce webu: Home, Account, Edu, Tools, Store a Services. Běží na Vercelu
(Node.js runtime), data a autentizace jsou v Supabase.

```bash
npm ci
npm run dev
```

## Struktura

| Cesta | Obsah |
|---|---|
| `src/app/<sekce>/` | Stránky a Route Handlery (`/home`, `/account`, `/edu`, `/tools`, `/store`, `/services`). `start/<locale>` je úvodní stránka (launchpad) servírovaná na `/`. Staré `.php` adresy API jsou zachované jako názvy rout. |
| `src/components/<sekce>/` | React komponenty sekcí. |
| `src/lib/` | Serverová logika (session, Supabase, Stripe, kvízy…). |
| `src/styles/` | CSS sekcí importované z layoutů a stránek; `vevit-tailwind.css` generuje `npm run build:tailwind`. |
| `src/content/` | Serverový obsah (kurz AI gramotnosti, privátní kvízové otázky). |
| `src/proxy.ts` | Jazykové prefixy `/<cs\|en\|…>/<sekce>/…` → interní routy, `/` a `/<lang>` → úvodní stránka podle cookie `vevit-lang`, subdoménové redirecty. |
| `public/` | Statické soubory servírované tak, jak jsou: fonty, vendor knihovny, sdílené skripty (`assets/shared`), knihovny nástrojů (`tools/assets`), data kurzů (`edu/data`), obrázky. |
| `supabase/` | Edge Function `stripe-webhook` a historie SQL migrací (`supabase/sql`). |
| `scripts/` | `secret-scan.mjs` (CI). |
| `tests/` | `npm test` (sandbox runner), `npm run test:unit`, `npm run test:e2e:aifb`, `node tests/security/http-security.mjs URL`. |
| `docs/` | Rozhodnutí, reporty a postup nasazení ([VERCEL-MIGRATION.md](./docs/VERCEL-MIGRATION.md)). |

## Příkazy

```bash
npm run typecheck
npm run lint
npm test
npm run build   # build:tailwind + next build
```

## Cloudflare Workers

Vedle Vercelu jde aplikaci sestavit pro Cloudflare přes [vinext](https://vinext.dev).
Konfigurace: `cloudflare.config.ts`, `vite.config.mts`, `worker/index.ts` (důvěryhodné hlavičky, cron, ffmpeg), `public/_headers`.

```bash
npm run build:cloudflare
npm run start:cloudflare    # hotový Worker lokálně
npm run deploy:cloudflare   # nasadí poslední build, vyžaduje `npx cf auth login`
```

Workers Builds: Build command `npm run build:cloudflare`, Deploy command `npm run deploy:cloudflare`.

- **Veřejné hodnoty** (`NEXT_PUBLIC_*`, `SUPABASE_URL`) jsou v `cloudflare.public-vars.mts`, v dashboardu se nezadávají.
- **Variables and Secrets (běh):** vše zadávej jako **Secret**. Proměnné typu Text z dashboardu
  nasazení smaže, pokud nejsou v `cloudflare.config.ts`.
- Cron `/api/jobs/run` běží denně ve 4:00 UTC a potřebuje `CRON_SECRET`.
- Nefunguje: snímek webu (`/tools/api/screenshot`) a serverové HTML → PDF, `playwright-core` se ve Workeru nenačte.
