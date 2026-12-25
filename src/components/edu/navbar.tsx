"use client";

// Port edu/js/components/navbar.js do Reactu.
// Header (brand + breadcrumbs + navigace + theme toggle + lang switcher +
// app-switcher/session placeholdery). ClassNames identické s legacy, aby
// src/styles/edu.css + public/assets/shared/*.css aplikovaly styly.
//
// Rozdíly oproti legacy:
//   - setBreadcrumbs() → useEduBreadcrumbs() kontext
//   - theme toggle → useEduTheme() kontext
//   - lang switcher = sdílený data-vevit-language pill (localization.js),
//     stejně jako Home/Tools — přepnutí vede na /<lang>/edu/…
//   - session / app-switcher zůstávají jako <span data-vevit-*> placeholdery
//     a edu-root načítá sdílené skripty, takže fungují jako v legacy

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useEduLang } from "./i18n";
import { useEduTheme } from "./theme-provider";
import { useEduBreadcrumbs } from "./breadcrumbs";
import { MobileMenuButton } from "@/components/mobile-menu";

function SunIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

export function Navbar() {
  const { t, lang } = useEduLang();
  const { theme, toggleTheme } = useEduTheme();
  const { breadcrumbs } = useEduBreadcrumbs();
  const pathname = usePathname() ?? "/edu";

  // Edu React routy: /<locale>/edu/..., interně /edu/<locale>/... — pro aktivní stav ořezeme prefix i locale.
  const rel = pathname.replace(/^(?:\/[a-z]{2})?\/edu(?:\/[a-z]{2}(?=\/|$))?/, "");
  const isDashboard = rel === "/dashboard" || rel === "/" || rel === "";
  const isProgramming = rel.startsWith("/programovani");
  const isSearch = rel.startsWith("/hledat");

  // Scroll surface (edu-navbar--scrolled) — port bindNavbarScroll().
  useEffect(() => {
    function onScroll() {
      document.querySelector(".edu-navbar")?.classList.toggle("edu-navbar--scrolled", window.scrollY > 6);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="edu-navbar">
      <div className="edu-navbar__inner">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <span className="vv-app-brand" aria-label="VeVit Edu">
            <Link href="/home">VeVit</Link>
            <Link href="/edu">Edu</Link>
          </span>
          {breadcrumbs.length ? (
            <nav className="edu-navbar__crumbs hidden md:flex items-center gap-2 min-w-0 overflow-hidden text-xs text-[var(--color-muted)] ml-4" aria-label="Drobečková navigace">
              {breadcrumbs.map((c, i) => (
                <div key={i} className="flex items-center gap-2 min-w-0">
                  {i > 0 ? <span className="text-[var(--color-text-muted)]">/</span> : null}
                  {c.href ? (
                    <Link href={c.href} className="truncate hover:text-[var(--color-foreground)] transition-colors" title={c.label}>
                      {c.label}
                    </Link>
                  ) : (
                    <span className="truncate text-[var(--color-text-secondary)]" title={c.label}>{c.label}</span>
                  )}
                </div>
              ))}
            </nav>
          ) : null}
        </div>
        {/* Mobil (≤ 640 px): odkazy i ovládání v burger menu (sdílené mobile-menu). */}
        <MobileMenuButton controls="edu-mm" locale={lang} />
        <div className="vv-mm-panel" id="edu-mm">
          <nav className="edu-navbar__links vv-mm-links" aria-label="Navigace VeVit Edu">
            <Link
              href="/edu/dashboard"
              className={`edu-navbar__link${isDashboard ? " edu-navbar__link--active" : ""}`}
            >
              {t("nav.overview")}
            </Link>
            <Link
              href="/edu/programovani"
              className={`edu-navbar__link${isProgramming ? " edu-navbar__link--active" : ""}`}
            >
              {t("nav.programming")}
            </Link>
            <Link
              href="/edu/hledat"
              className={`edu-navbar__link${isSearch ? " edu-navbar__link--active" : ""}`}
            >
              {t("nav.search")}
            </Link>
          </nav>
          <div className="edu-navbar__actions vv-app-actions vv-mm-actions">
            <span data-vevit-language />
            <button
              id="theme-btn"
              type="button"
              className="edu-navbar__icon-button"
              aria-label="Změnit motiv"
              onClick={toggleTheme}
            >
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>
            <span data-vevit-app-switcher data-vevit-app="Edu" />
            <span data-vevit-session>
              <span className="vv-session vv-session--loading">Ověřuji přihlášení…</span>
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}