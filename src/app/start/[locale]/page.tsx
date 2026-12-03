import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { StartPage } from "@/components/start/StartPage";
import { startStrings } from "@/components/start/start-data";

// /start/<locale>: úvodní stránka (launchpad). Veřejná URL je /, případně /<locale>;
// src/proxy.ts je přepisuje sem podle cookie `vevit-lang`. Locale je segment cesty,
// stránky se generují staticky per jazyk (jako /home/<locale>).
const LOCALES = ["cs", "en", "de", "es", "uk", "fr", "sk"] as const;
type Locale = (typeof LOCALES)[number];

/** og:locale podle jazyka stránky; neznámý jazyk spadá jako startStrings do en. */
const OG_LOCALE: Record<Locale, string> = {
  cs: "cs_CZ",
  en: "en_US",
  de: "de_DE",
  es: "es_ES",
  uk: "uk_UA",
  fr: "fr_FR",
  sk: "sk_SK",
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

// Popis stránky ve stejném jazyce jako její texty. Canonical dědí z root layoutu ("/").
export async function generateMetadata({ params }: Readonly<{ params: Promise<{ locale: string }> }>): Promise<Metadata> {
  const { locale } = await params;
  const description = startStrings(locale).lead;
  return {
    title: { absolute: "VeVit" },
    description,
    openGraph: {
      type: "website",
      title: "VeVit",
      description,
      url: "https://www.vevit.cz",
      locale: OG_LOCALE[locale as Locale] ?? OG_LOCALE.en,
    },
    twitter: { card: "summary_large_image" },
    icons: {
      icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%230d0d0d'/><path d='M8 10l4 12h2L18 10h-3l-2 8-2-8H8zm14 0v12h2v-5h3v-2h-3v-3h4v-2h-6z' fill='%233fd496'/></svg>",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#070a09",
};

export default async function StartLocalePage({ params }: Readonly<{ params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!(LOCALES as readonly string[]).includes(locale)) notFound();
  return <StartPage locale={locale} />;
}
