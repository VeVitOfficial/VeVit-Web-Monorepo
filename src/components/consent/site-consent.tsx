"use client";

// Cookie lišta pro celý web VeVit (vykresluje ji kořenový layout). Dvě rovnocenná tlačítka:
// „Přijmout vše“ zapne měření návštěvnosti (Cloudflare Web Analytics), „Jen nezbytné“
// ne. Web funguje stejně v obou případech (souhlas nesmí být podmínkou služby). Volbu lze
// kdykoli změnit tlačítkem CookieSettingsButton v patičkách. Na platebních stránkách a v AI
// gramotnosti (děti) se lišta neukazuje — měření tam neběží nikdy (analytics-gate.tsx).
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { consentNeeded, onOpenConsent, openConsent, saveConsent, subscribeConsent } from "@/lib/consent";
import "@/styles/consent.css";

const LOCALES = ["cs", "sk", "en", "de", "es", "fr", "uk"] as const;
type L = (typeof LOCALES)[number];

const HIDDEN = /(?:^|\/)(?:store\/checkout\/platba|account\/billing\/(?:platba|karta)|edu\/(?:[a-z]{2}\/)?ai-gramotnost)(?:\/|$)/;

type Strings = { title: string; body: string; cookies: string; privacy: string; tools: string; toolsTerms: string; accept: string; necessary: string; settings: string };
const S: Record<L, Strings> = {
  cs: {
    title: "Cookies a soukromí",
    body: "Nezbytné cookies a úložiště prohlížeče používáme, aby web fungoval (přihlášení, jazyk, motiv, košík a tato volba). S vaším souhlasem zapneme i měření návštěvnosti a rychlosti webu (Cloudflare Web Analytics) — bez cookies a bez sledování napříč weby. Volbu změníte kdykoli v patičce v odkazu Nastavení cookies.",
    cookies: "Zásady cookies", privacy: "Ochrana osobních údajů",
    tools: "Pro nástroje EveryTool platí také", toolsTerms: "podmínky užití",
    accept: "Přijmout vše", necessary: "Jen nezbytné", settings: "Nastavení cookies",
  },
  sk: {
    title: "Cookies a súkromie",
    body: "Nevyhnutné cookies a úložisko prehliadača používame, aby web fungoval (prihlásenie, jazyk, motív, košík a táto voľba). S vaším súhlasom zapneme aj meranie návštevnosti a rýchlosti webu (Cloudflare Web Analytics) — bez cookies a bez sledovania naprieč webmi. Voľbu zmeníte kedykoľvek v pätičke v odkaze Nastavenia cookies.",
    cookies: "Zásady cookies", privacy: "Ochrana osobných údajov",
    tools: "Pre nástroje EveryTool platia aj", toolsTerms: "podmienky používania",
    accept: "Prijať všetko", necessary: "Len nevyhnutné", settings: "Nastavenia cookies",
  },
  en: {
    title: "Cookies and privacy",
    body: "We use essential cookies and browser storage to make the site work (sign-in, language, theme, cart and this choice). With your consent we also turn on traffic and speed measurement (Cloudflare Web Analytics) — without cookies and without cross-site tracking. You can change your choice any time via Cookie settings in the footer.",
    cookies: "Cookie policy", privacy: "Privacy policy",
    tools: "EveryTool tools are also covered by the", toolsTerms: "Terms of Use",
    accept: "Accept all", necessary: "Essential only", settings: "Cookie settings",
  },
  de: {
    title: "Cookies und Datenschutz",
    body: "Wir verwenden notwendige Cookies und Browserspeicher, damit die Website funktioniert (Anmeldung, Sprache, Design, Warenkorb und diese Auswahl). Mit Ihrer Einwilligung aktivieren wir zusätzlich die Messung von Besuchen und Ladezeiten (Cloudflare Web Analytics) — ohne Cookies und ohne websiteübergreifendes Tracking. Ihre Auswahl ändern Sie jederzeit über „Cookie-Einstellungen“ in der Fußzeile.",
    cookies: "Cookie-Richtlinie", privacy: "Datenschutz",
    tools: "Für EveryTool gelten außerdem die", toolsTerms: "Nutzungsbedingungen",
    accept: "Alle akzeptieren", necessary: "Nur notwendige", settings: "Cookie-Einstellungen",
  },
  es: {
    title: "Cookies y privacidad",
    body: "Usamos cookies esenciales y almacenamiento del navegador para que el sitio funcione (inicio de sesión, idioma, tema, carrito y esta elección). Con tu consentimiento activamos también la medición de visitas y velocidad (Cloudflare Web Analytics), sin cookies y sin seguimiento entre sitios. Puedes cambiar tu elección en cualquier momento en «Configuración de cookies» en el pie de página.",
    cookies: "Política de cookies", privacy: "Privacidad",
    tools: "Para EveryTool se aplican también los", toolsTerms: "Términos de uso",
    accept: "Aceptar todo", necessary: "Solo esenciales", settings: "Configuración de cookies",
  },
  fr: {
    title: "Cookies et confidentialité",
    body: "Nous utilisons des cookies essentiels et le stockage du navigateur pour faire fonctionner le site (connexion, langue, thème, panier et ce choix). Avec votre accord, nous activons aussi la mesure d’audience et de vitesse (Cloudflare Web Analytics), sans cookies ni suivi entre sites. Vous pouvez modifier votre choix à tout moment via « Paramètres des cookies » en bas de page.",
    cookies: "Politique cookies", privacy: "Confidentialité",
    tools: "Pour EveryTool s’appliquent aussi les", toolsTerms: "conditions d’utilisation",
    accept: "Tout accepter", necessary: "Essentiels uniquement", settings: "Paramètres des cookies",
  },
  uk: {
    title: "Cookies і приватність",
    body: "Ми використовуємо необхідні cookies і сховище браузера, щоб сайт працював (вхід, мова, тема, кошик і цей вибір). З вашої згоди також вмикаємо вимірювання відвідуваності та швидкості (Cloudflare Web Analytics) — без cookies і без стеження між сайтами. Змінити вибір можна будь-коли через «Налаштування cookies» у нижній частині сторінки.",
    cookies: "Політика cookies", privacy: "Захист персональних даних",
    tools: "Для EveryTool також діють", toolsTerms: "умови використання",
    accept: "Прийняти все", necessary: "Лише необхідні", settings: "Налаштування cookies",
  },
};

function localeOf(pathname: string): L {
  const first = pathname.split("/").filter(Boolean)[0] ?? "";
  if ((LOCALES as readonly string[]).includes(first)) return first as L;
  // Interní cesty /tools/<locale>/… nebo /home/<locale>/… (bez přepisu v prohlížeči nebývají, ale pro jistotu).
  const second = pathname.split("/").filter(Boolean)[1] ?? "";
  return (LOCALES as readonly string[]).includes(second) ? (second as L) : "cs";
}

const noop = () => () => {};

export function SiteConsent() {
  const pathname = usePathname() ?? "/";
  const needed = useSyncExternalStore(subscribeConsent, consentNeeded, () => false);
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  const [reopened, setReopened] = useState(false);
  useEffect(() => onOpenConsent(() => setReopened(true)), []);
  if (!hydrated || HIDDEN.test(pathname) || (!needed && !reopened)) return null;

  const locale = localeOf(pathname);
  const s = S[locale];
  const onTools = /(?:^|\/)tools(?:\/|$)/.test(pathname);
  const choose = (analytics: boolean) => { saveConsent(analytics); setReopened(false); };
  return (
    <section className="vv-consent" role="dialog" aria-modal="false" aria-labelledby="vv-consent-title" aria-describedby="vv-consent-body">
      {/* eslint-disable-next-line @next/next/no-img-element -- malá dekorace (WebP 32 kB) mimo LCP */}
      <img className="vv-consent__art" src="/tools/images/cookie-banner.webp" width={418} height={440} alt="" aria-hidden="true" />
      <div className="vv-consent__text">
        <h2 id="vv-consent-title">{s.title}</h2>
        <p id="vv-consent-body">{s.body}</p>
        <p className="vv-consent__links">
          <a href={`/${locale}/pravni/cookies`}>{s.cookies}</a>
          <a href={`/${locale}/pravni/ochrana-osobnich-udaju`}>{s.privacy}</a>
          {onTools && <span>{s.tools} <a href={`/${locale}/tools/podminky-uziti`}>{s.toolsTerms}</a>.</span>}
        </p>
        <div className="vv-consent__actions">
          <button type="button" className="vv-consent__btn" onClick={() => choose(true)}>{s.accept}</button>
          <button type="button" className="vv-consent__btn" onClick={() => choose(false)}>{s.necessary}</button>
        </div>
      </div>
    </section>
  );
}

/** Odkaz „Nastavení cookies“ do patiček: znovu otevře lištu (změna nebo odvolání souhlasu). */
export function CookieSettingsButton({ locale, className = "consent-link" }: { locale?: string; className?: string }) {
  const s = S[(LOCALES as readonly string[]).includes(locale ?? "") ? (locale as L) : "cs"];
  return <button type="button" className={className} onClick={openConsent}>{s.settings}</button>;
}
