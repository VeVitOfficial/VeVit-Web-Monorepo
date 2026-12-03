"use client";

import { useEffect } from "react";

// Sdílené ES moduly hlavičky (widget účtu, přepínač jazyka). next/script vkládá
// klasický <script>, proto je injectujeme přes DOM API jako HomeBehaviors.
// Stejné URL jako na home, ať se využije cache.
const SHARED_MODULES = [
  "/assets/shared/localization.js?v=20261113a",
  "/assets/shared/session.js?v=20261117a",
] as const;

/**
 * Sdílené skripty hlavičky. Texty launchpadu renderuje server podle cookie
 * `vevit-lang`, takže po přepnutí jazyka pillem stránku načti znovu na `/`
 * (pill sám jinak mění jen texty na klientovi).
 */
export function StartScripts({ locale }: { locale: string }) {
  useEffect(() => {
    for (const src of SHARED_MODULES) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const script = document.createElement("script");
      script.type = "module";
      script.src = src;
      document.body.appendChild(script);
    }
    const onLocaleChange = (event: Event) => {
      if ((event as CustomEvent<{ locale?: string }>).detail?.locale !== locale) {
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- deliberate full page load
        window.location.assign("/");
      }
    };
    window.addEventListener("vevit:localechange", onLocaleChange);
    return () => window.removeEventListener("vevit:localechange", onLocaleChange);
  }, [locale]);
  return null;
}
