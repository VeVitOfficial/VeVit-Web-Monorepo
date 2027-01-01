"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { SvcIcon } from "./icons";

import { ThemeToggle } from "@/components/theme-toggle";
import { MobileMenuButton } from "@/components/mobile-menu";
// Sdílené moduly (jazyk, přepínač aplikací, účet) — stejné jako v Tools a Edu.
const MODULE_SCRIPTS = [
  "/assets/shared/app-switcher.js?v=20261231b",
  "/assets/shared/localization.js?v=20261113a",
  "/assets/shared/session.js?v=20261117a",
] as const;

const LINKS = [
  { href: "/poptavky", label: "Poptávky", match: (path: string) => path.startsWith("/poptavky") || (path.startsWith("/poptavka/") && !path.startsWith("/poptavka/nova")) },
  { href: "/poskytovatele", label: "Poskytovatelé", match: (path: string) => path.startsWith("/poskytovatel") },
  { href: "/moje", label: "Moje zakázky", match: (path: string) => path.startsWith("/moje") },
  { href: "/profil", label: "Profil poskytovatele", match: (path: string) => path.startsWith("/profil") },
];

export function ServicesHeader({ locale, unread = 0 }: { locale: string; unread?: number }) {
  const pathname = usePathname() ?? "";
  const rel = pathname.replace(/^\/[a-z]{2}(?=\/)/, "").replace(/^\/services/, "").replace(/\/$/, "");
  const base = `/${locale}/services`;

  useEffect(() => {
    const injected: HTMLScriptElement[] = [];
    for (const src of MODULE_SCRIPTS) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const script = document.createElement("script");
      script.type = "module";
      script.src = src;
      document.body.appendChild(script);
      injected.push(script);
    }
    return () => injected.forEach((script) => script.remove());
  }, []);

  const nav = LINKS.map((link) => (
    <a key={link.label} href={`${base}${link.href}`} aria-current={link.match(rel) ? "page" : undefined}>
      {link.label}
      {link.href === "/moje" && unread > 0 ? <span className="svc-navbadge" aria-label={`${unread} nepřečtených zpráv`}>{unread > 99 ? "99+" : unread}</span> : null}
    </a>
  ));

  return (
    <header className="svc-header">
      <div className="svc-container svc-header__bar">
        <span className="vv-app-brand" aria-label="VeVit Services">
          <a href={`/${locale}/home`}>VeVit</a>
          <a href={base}>Services</a>
        </span>
        {/* Mobil (≤ 640 px): odkazy i ovládání v burger menu (sdílené mobile-menu). */}
        <MobileMenuButton controls="svc-mm" locale={locale} />
        <div className="vv-mm-panel" id="svc-mm">
          <nav className="svc-nav vv-mm-links" aria-label="Navigace VeVit Services">{nav}</nav>
          <a className="svc-btn svc-btn--primary svc-btn--sm svc-header__cta" href={`${base}/poptavka/nova`}>
            <SvcIcon name="plus" size={15} /> Zadat poptávku
          </a>
          <div className="svc-actions vv-app-actions vv-mm-actions">
            <ThemeToggle />
            <span data-vevit-language />
            <span data-vevit-app-switcher data-vevit-app="Services" />
            <span data-vevit-session>
              <a className="vv-session vv-session--anonymous" href={`/${locale}/account/login?return_to=${encodeURIComponent(`${base}${rel}`)}`}>Přihlásit se</a>
            </span>
          </div>
        </div>
      </div>
      <nav className="svc-subnav" aria-label="Navigace VeVit Services">{nav}</nav>
    </header>
  );
}
