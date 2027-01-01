/**
 * Veřejné hodnoty pro Cloudflare, v prohlížeči je vidí každý. Tajné klíče (sk_, whsec_, service role) sem nikdy nepatří.
 * `vite build` je vloží do kódu, `cloudflare.config.ts` je předá běžícímu Workeru. Proměnná prostředí při buildu má přednost.
 */
export const PUBLIC_VARS = {
  NEXT_PUBLIC_SITE_URL: "https://www.vevit.cz",
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY:
    "pk_live_51TydxkAhGjmL798dKGRzgXMYpJ8NF0ASusFDqylWsr2k4KA0UQRLGBP3ebF5knB4nHjIGKnGOiJIjzyIzyErxl4i00EF3pvgk9",
  NEXT_PUBLIC_PACKETA_API_KEY: "93a3cdb8873a4e51",
  SUPABASE_URL: "https://ooxlxveagkxejlposfsi.supabase.co",
};
