// Všechny texty videa na jednom místě. Časování scén je v src/timeline.ts.
// Čísla ({TOTAL}, {LOCAL}, {N}) se doplňují při renderu z registru (src/stats.ts) — nepiš je natvrdo.

export const DOMAIN = "everytool.cz";

export const COPY = {
  hook: {
    fileName: "faktura.pdf",
    fileSize: "248 kB",
    upload: "Nahrávání na server…",
    line: "Víš, kam putují tvoje soubory?",
  },
  problem: {
    line: "Většina online nástrojů je posílá na cizí servery.",
  },
  turn: {
    wordmark: "EveryTool",
    wordmarkTld: ".cz",
    byline: ["by ", "VeVit", " web applications"] as const,
  },
  privacy: {
    // Plné znění (až bude TOTAL ≥ 172): nad počítadlem {TOTAL} nástrojů., pod ním zbytek věty.
    fullAbove: "{TOTAL} nástrojů.",
    fullBelow: "z nich běží přímo ve tvém prohlížeči.",
    // Zkrácené znění (TOTAL < 172): „Přes {N} nástrojů běží přímo ve tvém prohlížeči.“
    shortAbove: "Přes",
    shortBelow: "nástrojů běží přímo ve tvém prohlížeči.",
    network: "Odesláno: 0 B",
    networkLabel: "Síť",
    deviceLabel: "Tvoje zařízení",
    line: "Tvůj soubor nikdy neopustí tvůj počítač.",
    fileStatus: "Zpracováno lokálně",
  },
  montage: {
    searchQuery: "komprese",
    searchPlaceholder: "Co chcete udělat? Třeba „komprese PDF“",
    searchCta: "Hledat",
    filterLabel: "Lokálně",
    filterAll: "Vše",
    localBadge: "Lokálně",
    newBadge: "NOVÉ",
    open: "Otevřít nástroj",
    categoriesTitle: "Vše na jednom místě",
  },
  benefits: {
    heroTitle: "Každý nástroj, který potřebujete.",
    pills: ["Zdarma", "Bez registrace", "Bez instalace", "Lokálně"],
  },
  cta: {
    button: "Vyzkoušet zdarma",
  },
  sting: {
    // Slova taglinu a jejich nástup (s) relativně k začátku hlasu.
    // Musí sedět s W_FAST/W_SAFE/W_REL ve scripts/make-audio.sh.
    words: [
      { text: "Fast.", at: 0.0 },
      { text: "Safe.", at: 0.85 },
      { text: "Reliable.", at: 1.7 },
    ],
  },
} as const;

/** Nástroje v montáži (scéna 5), v tomto pořadí. Zobrazí se jen ty, které jsou v registru client + working
 *  (a mimo kategorii AI); ostatní se při renderu vyřadí a vypíšou do konzole. */
export const MONTAGE_SLUGS = [
  "pdf-merge",
  "pdf-to-word",
  "img-compress",
  "blur-background",
  "file-encryption",
  "qr-generator",
  "hash-gen",
  "regex-tester",
  "vat-calc",
] as const;

/** Badge NOVÉ se v montáži ukáže jen u těchto nástrojů (registr má `new` u většiny, to by nic neříkalo). */
export const MONTAGE_NEW_BADGE = ["pdf-to-word"] as const;

/** Kategorie v mřížce (bez počtů, bez AI). Popisy se berou z registru. */
export const GRID_CATEGORIES = ["pdf", "image", "media", "text", "dev", "security", "calc"] as const;

export const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));
