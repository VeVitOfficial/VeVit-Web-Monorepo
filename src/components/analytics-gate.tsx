"use client";

import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { analyticsAllowed, subscribeConsent } from "@/lib/consent";

// Pages with card fields run no analytics. Reaching them is always a full page load, so the
// script is never loaded there (see checkout/page.tsx).
const PAYMENT_PAGES = /(?:^|\/)(?:store\/checkout\/platba|account\/billing\/(?:platba|karta))(?:\/|$)/;

// AI gramotnost (AIFB) je určená i dětem a škole: žádná analytika třetích stran (pravidlo R3).
// Interní cesta je /edu/<locale>/ai-gramotnost (src/proxy.ts), veřejná /<locale>/edu/ai-gramotnost.
const NO_ANALYTICS_PAGES = /(?:^|\/)edu\/(?:[a-z]{2}\/)?ai-gramotnost(?:\/|$)/;

// Cloudflare Web Analytics, web vevit.cz. Token je veřejný (je vidět ve stránce). V Cloudflare musí
// být u webu zvoleno „Enable with JS Snippet installation“, jinak by se skript vkládal i bez souhlasu.
// `spa: false`: měří se jen načtení stránky, ne přechody uvnitř webu.
const BEACON = JSON.stringify({ token: "84167dab7367422e830ce209bf1aabd8", spa: false });
const BEACON_ID = "cf-web-analytics";

const measured = (pathname: string) => analyticsAllowed() && !PAYMENT_PAGES.test(pathname) && !NO_ANALYTICS_PAGES.test(pathname);

// Při odchodu posílá skript ještě jednu zprávu s aktuální adresou. Po přechodu do AIFB
// nebo odvolání souhlasu už odejít nesmí (skript sám na to nastavení nemá).
function guardBeacon() {
  const send = navigator.sendBeacon?.bind(navigator);
  if (!send) return;
  navigator.sendBeacon = (url, data) =>
    String(url).startsWith("https://cloudflareinsights.com/") && !measured(location.pathname) ? true : send(url, data);
}

/** Celý web: měření návštěvnosti jen po souhlasu v cookie liště (SiteConsent, „Přijmout vše“). */
export function AnalyticsGate() {
  const pathname = usePathname() ?? "";
  const measure = useSyncExternalStore(subscribeConsent, () => measured(pathname), () => false);
  useEffect(() => {
    // Jen ostrý web, ne vývoj a testy.
    if (!measure || !/(?:^|\.)vevit\.cz$/.test(location.hostname) || document.getElementById(BEACON_ID)) return;
    guardBeacon();
    const script = document.createElement("script");
    script.id = BEACON_ID;
    script.type = "module";
    script.src = "https://static.cloudflareinsights.com/beacon.min.js";
    script.dataset.cfBeacon = BEACON;
    document.head.append(script);
  }, [measure]);
  return null;
}
