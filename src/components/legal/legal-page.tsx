// Stránky právních dokumentů VeVit (/<locale>/pravni a /<locale>/pravni/<slug>).
// Dokumenty jsou česky; v jiných jazycích ukážeme upozornění, že závazná je česká verze.
import type { ReactNode } from "react";
import { CookieSettingsButton } from "@/components/consent/site-consent";
import { LegalText } from "@/components/legal/legal-text";
import { EXTERNAL_LEGAL_LINKS, LEGAL_DOCS, type LegalDoc } from "@/lib/legal";
import { OPERATOR, OPERATOR_FULL } from "@/lib/operator";
import { PrintButton } from "@/components/legal/print-button";
import "@/styles/legal.css";

const NOTICE: Record<string, string> = {
  en: "This document is available in Czech only. The Czech version is binding.",
  de: "Dieses Dokument ist nur auf Tschechisch verfügbar. Maßgeblich ist die tschechische Fassung.",
  es: "Este documento solo está disponible en checo. La versión checa es la vinculante.",
  fr: "Ce document n’est disponible qu’en tchèque. La version tchèque fait foi.",
  uk: "Цей документ доступний лише чеською мовою. Обов’язковою є чеська версія.",
  sk: "Dokument je dostupný v češtine; záväzná je česká verzia.",
};

function Shell({ locale, children }: { locale: string; children: ReactNode }) {
  return (
    <div className="vl-page" lang="cs">
      <header className="vl-top">
        <a className="vl-brand" href={`/${locale}/home`}>VeVit</a>
        <nav aria-label="Právní informace">
          <a href={`/${locale}/pravni`}>Právní informace</a>
          <a href={`/${locale}/home`}>Zpět na VeVit</a>
        </nav>
      </header>
      {NOTICE[locale] && <p className="vl-notice" lang={locale}>{NOTICE[locale]}</p>}
      {children}
      <footer className="vl-foot">
        <p>{OPERATOR_FULL} Kontakt: <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a></p>
        <p>
          <a href={`/${locale}/pravni/podminky`}>Podmínky</a> · <a href={`/${locale}/pravni/ochrana-osobnich-udaju`}>Ochrana osobních údajů</a> ·{" "}
          <a href={`/${locale}/pravni/cookies`}>Cookies</a> · <CookieSettingsButton locale="cs" />
        </p>
      </footer>
    </div>
  );
}

export function LegalDocPage({ doc, locale }: { doc: LegalDoc; locale: string }) {
  const printable = doc.slug === "formular-odstoupeni" || doc.slug === "zpracovani-pro-skoly";
  return (
    <Shell locale={locale}>
      <div className="vl-layout">
        <nav className="vl-toc" aria-label="Obsah dokumentu">
          <strong>Obsah</strong>
          {doc.sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.h}</a>)}
        </nav>
        <article className="vl-doc">
          <p className="vl-version">{doc.version}</p>
          <h1>{doc.title}</h1>
          <p className="vl-lead">{doc.lead}</p>
          {printable && <PrintButton />}
          {doc.sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2>{s.h}</h2>
              {s.p?.map((t, i) => <p key={i}><LegalText text={t} locale={locale} /></p>)}
              {s.list && <ul>{s.list.map((t, i) => <li key={i}><LegalText text={t} locale={locale} /></li>)}</ul>}
              {s.table && (
                <div className="vl-table" role="region" aria-label={s.h} tabIndex={0}>
                  <table>
                    <thead><tr>{s.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                    <tbody>
                      {s.table.rows.map((r, i) => (
                        <tr key={i}>{r.map((c, j) => <td key={j} data-label={s.table!.head[j]}><LegalText text={c} locale={locale} /></td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {s.after?.map((t, i) => <p key={`a${i}`}><LegalText text={t} locale={locale} /></p>)}
            </section>
          ))}
        </article>
      </div>
    </Shell>
  );
}

export function LegalIndexPage({ locale }: { locale: string }) {
  return (
    <Shell locale={locale}>
      <article className="vl-doc vl-index">
        <p className="vl-version">VeVit · právní informace</p>
        <h1>Právní informace</h1>
        <p className="vl-lead">Kdo stojí za VeVit, podmínky jednotlivých služeb, ochrana osobních údajů a cookies.</p>

        <section id="provozovatel">
          <h2>Provozovatel</h2>
          <dl className="vl-dl">
            <dt>Jméno</dt><dd>{OPERATOR.name} (značka {OPERATOR.brand})</dd>
            <dt>IČO</dt><dd>{OPERATOR.ico}</dd>
            <dt>Místo podnikání</dt><dd>{OPERATOR.address}</dd>
            <dt>Zápis</dt><dd>{OPERATOR.register}</dd>
            <dt>DPH</dt><dd>{OPERATOR.vatPayer ? "plátce DPH" : "neplátce DPH"}</dd>
            <dt>E-mail</dt><dd><a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a></dd>
            <dt>Kontaktní místo (DSA)</dt><dd>{OPERATOR.email}, česky a anglicky</dd>
          </dl>
        </section>

        <section id="dokumenty">
          <h2>Dokumenty</h2>
          <ul className="vl-cards">
            {LEGAL_DOCS.map((d) => (
              <li key={d.slug}><a href={`/${locale}/pravni/${d.slug}`}><strong>{d.title}</strong><span>{d.lead}</span></a></li>
            ))}
            {EXTERNAL_LEGAL_LINKS.map((d) => (
              <li key={d.href}><a href={`/${locale}${d.href}`}><strong>{d.title}</strong><span>{d.lead}</span></a></li>
            ))}
          </ul>
        </section>

        <section id="dozor">
          <h2>Dozor a řešení sporů</h2>
          <ul>
            <li><strong>Česká obchodní inspekce</strong> — ochrana spotřebitele a mimosoudní řešení spotřebitelských sporů, Štěpánská 567/15, 120 00 Praha 2, <a href="https://adr.coi.cz" target="_blank" rel="noopener noreferrer">adr.coi.cz</a></li>
            <li><strong>Úřad pro ochranu osobních údajů</strong> — Pplk. Sochora 27, 170 00 Praha 7, <a href="https://uoou.gov.cz" target="_blank" rel="noopener noreferrer">uoou.gov.cz</a></li>
            <li><strong>Český telekomunikační úřad</strong> — koordinátor digitálních služeb (DSA), <a href="https://ctu.gov.cz" target="_blank" rel="noopener noreferrer">ctu.gov.cz</a></li>
            <li><strong>Živnostenský úřad</strong> příslušný podle místa podnikání — živnostenské podnikání</li>
          </ul>
        </section>
      </article>
    </Shell>
  );
}
