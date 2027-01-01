type Env = Record<string, string | undefined>;

/** Povolené adresy obchodu: web obchodu (bez nastavení www.vevit.cz) a případné další z prostředí. */
export function storeAllowedOrigins(env: Env): string[] {
  const appUrl = env.STORE_APP_URL?.trim() || env.APP_URL?.trim() || "https://www.vevit.cz/store";
  const extra = env.STORE_ALLOWED_ORIGINS?.split(",").map((value) => value.trim()) ?? [];
  // Hlavička Origin nikdy neobsahuje cestu, proto se porovnává jen začátek adresy.
  return [...new Set([appUrl, ...extra].flatMap((value) => (URL.canParse(value) ? [new URL(value).origin] : [])))];
}
