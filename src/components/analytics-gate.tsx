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
// `spa: false`: měří se jen načtení stránky, ne přechody uvnitř webu. Po přechodu do AIFB
// nebo odvolání souhlasu se tak žádná další stránka nezapočítá.
const BEACON = JSON.stringify({ token: "84167dab7367422e830ce209bf1aabd8", spa: false });
const BEACON_ID = "cf-web-analytics";

/** Celý web: měření návštěvnosti jen po souhlasu v cookie liště (SiteConsent, „Přijmout vše“). */
export function AnalyticsGate() {
  const pathname = usePathname() ?? "";
  const allowed = useSyncExternalStore(subscribeConsent, analyticsAllowed, () => false);
  const measure = allowed && !PAYMENT_PAGES.test(pathname) && !NO_ANALYTICS_PAGES.test(pathname);
  useEffect(() => {
    // Jen ostrý web, ne vývoj a testy.
    if (!measure || !/(?:^|\.)vevit\.cz$/.test(location.hostname) || document.getElementById(BEACON_ID)) return;
    const script = document.createElement("script");
    script.id = BEACON_ID;
    script.type = "module";
    script.src = "https://static.cloudflareinsights.com/beacon.min.js";
    script.dataset.cfBeacon = BEACON;
    document.head.append(script);
  }, [measure]);
  return null;
}
