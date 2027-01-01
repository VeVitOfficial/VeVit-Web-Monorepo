import type { CSSProperties, ReactNode } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { HomePreview } from "./HomePreview";
import { StartScripts } from "./StartClient";
import { AdventCalendar, ChristmasDecor } from "./Christmas";
import { StartMenu } from "./StartMenu";
import {
  START_DESKTOP,
  START_DIVISIONS,
  START_ICONS,
  START_OFFICE,
  START_WEB,
  startStrings,
  type StartApp,
} from "./start-data";

// Sdílený styl widgetu účtu (.vv-session), který doplní session.js.
import "../../../public/assets/shared/session.css";
import "@/styles/start.css";

function Tile({
  app,
  name,
  href,
}: {
  app: Pick<StartApp, "id" | "icon" | "from" | "to">;
  name: string;
  /** Bez odkazu je dlaždice neaktivní („Již brzy"). */
  href?: string;
}) {
  // ID gradientu nesmí kolidovat s ID nadpisů sekcí (aria-labelledby).
  const gradientId = `vv-start-gradient-${app.id}`;
  const vars = { "--c": app.from, "--c2": app.to } as CSSProperties;
  const body: ReactNode = (
    <>
      <span className="vv-start__icon">
        <svg
          className="vv-start__glyph"
          viewBox="0 0 24 24"
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={1.9}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* userSpaceOnUse: gradient vázaný na rámeček prvku nekreslí rovné čáry (nulová šířka). */}
          <defs>
            <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="24" y2="24">
              <stop style={{ stopColor: "var(--c)" }} />
              <stop offset="1" style={{ stopColor: "var(--c2)" }} />
            </linearGradient>
          </defs>
          {/* Statická cesta z START_ICONS (lucide). */}
          <g dangerouslySetInnerHTML={{ __html: START_ICONS[app.icon] }} />
        </svg>
      </span>
      <span className="vv-start__name">{name}</span>
    </>
  );
  return href ? (
    <a className="vv-start__tile" href={href} style={vars}>
      {body}
    </a>
  ) : (
    <div className="vv-start__tile vv-start__tile--soon" style={vars}>
      {body}
    </div>
  );
}

/** Dlaždice v <li>; `--i` řídí prodlevu vstupní animace. */
function Item({ index, children }: { index: number; children: ReactNode }) {
  return (
    <li className="vv-start__item" style={{ "--i": index } as CSSProperties}>
      {children}
    </li>
  );
}

/**
 * Úvodní stránka (launchpad): náhled home a přehled aplikací VeVit.
 * Renderují ji src/app/start/[locale]/page.tsx (přes rewrite z `/`) a záložní
 * src/app/page.tsx.
 */
export function StartPage({ locale }: { locale: string }) {
  const L = `/${locale}`;
  const S = startStrings(locale);
  // Pořadí vstupní animace: náhled home má index 0, dlaždice navazují.
  const webIndex = 1;
  const desktopIndex = webIndex + START_WEB.length;
  const officeIndex = desktopIndex + 1;
  const divisionsIndex = officeIndex + START_OFFICE.length;
  const tiles = (apps: readonly StartApp[], offset: number) =>
    apps.map((app, i) => (
      <Item key={app.id} index={offset + i}>
        <Tile
          app={app}
          name={S.apps[app.name] ?? app.name}
          href={app.href.startsWith("http") ? app.href : `${L}${app.href}`}
        />
      </Item>
    ));

  return (
    <div className="vv-start">
      <header className="vv-start__header">
        <span className="vv-start__brand">
          VeVit <span className="vv-start__brand-suffix">Technologies</span>
        </span>

        <StartMenu locale={locale} controls="vv-start-actions" />

        <div className="vv-start__actions" id="vv-start-actions">
          <ThemeToggle />
          <span className="vv-start__lang">
            <span data-vevit-language />
          </span>
          {/* Widget účtu doplní session.js; odkaz na přihlášení zůstane i bez JavaScriptu. */}
          <span className="vv-start__account" data-vevit-session>
            <a className="vv-session vv-session--anonymous" href={`${L}/account/login?return_to=${encodeURIComponent(L)}`}>
              {S.signIn}
            </a>
          </span>
        </div>
      </header>

      <ChristmasDecor />

      <main className="vv-start__main">
        <h1 className="vv-start__title">{S.title}</h1>
        <p className="vv-start__lead">{S.lead}</p>

        <HomePreview href={`${L}/home`} text={S.homeText} />

        <section className="vv-start__section" aria-labelledby="vv-start-section-web">
          <h2 className="vv-start__label" id="vv-start-section-web">
            {S.web}
          </h2>
          <ul className="vv-start__grid">{tiles(START_WEB, webIndex)}</ul>
        </section>

        <div className="vv-start__duo">
          <section className="vv-start__section" aria-labelledby="vv-start-section-desktop">
            <h2 className="vv-start__label" id="vv-start-section-desktop">
              {S.desktop}
            </h2>
            <ul className="vv-start__grid">
              <Item index={desktopIndex}>
                <Tile app={START_DESKTOP} name={S.soon} />
              </Item>
            </ul>
          </section>

          <section className="vv-start__section" aria-labelledby="vv-start-section-office">
            <h2 className="vv-start__label" id="vv-start-section-office">
              VeVit Office
            </h2>
            <ul className="vv-start__grid">{tiles(START_OFFICE, officeIndex)}</ul>
          </section>
        </div>

        <section className="vv-start__section" aria-labelledby="vv-start-section-divisions">
          <h2 className="vv-start__label" id="vv-start-section-divisions">
            {S.divisions}
          </h2>
          <ul className="vv-start__grid">{tiles(START_DIVISIONS, divisionsIndex)}</ul>
        </section>

        <AdventCalendar locale={locale} />
      </main>

      <StartScripts locale={locale} />
    </div>
  );
}
