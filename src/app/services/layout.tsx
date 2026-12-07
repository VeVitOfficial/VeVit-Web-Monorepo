import type { ReactNode } from "react";
import { servicesLocale } from "@/lib/services-locale";
import { unreadCounts, viewer } from "@/lib/services";
import { ServicesHeader } from "@/components/services/header";
import { CookieSettingsButton } from "@/components/consent/site-consent";

import "../../../public/assets/fonts/vevit-fonts.css";
import "../../../public/assets/shared/session.css";
import "../../../public/assets/shared/app-switcher.css";
import "./services.css";

export default async function ServicesLayout({ children }: { children: ReactNode }) {
  const locale = await servicesLocale();
  const session = await viewer();
  const unread = session ? (await unreadCounts(session.user.id).catch(() => null))?.total ?? 0 : 0;
  return (
    <div className="svc">
      {/* Výchozí vzhled sekce je světlý (jako prace.cz) i pro uživatele s tmavým systémem.
          Přepínač témat volbu uloží do localStorage a ta pak má přednost. */}
      <script
        dangerouslySetInnerHTML={{
          __html: "try{if(!document.documentElement.getAttribute('data-theme'))document.documentElement.setAttribute('data-theme','light')}catch(e){}",
        }}
      />
      <ServicesHeader locale={locale} unread={unread} />
      <main className="svc-main">
        <div className="svc-container">{children}</div>
      </main>
      <footer className="svc-footer">
        <div className="svc-container svc-spread">
          <span>VeVit Services · beta. VeVit zakázky jen propojuje, není stranou smlouvy a za jejich provedení neručí. Nezákonný obsah nahlaste tlačítkem Nahlásit nebo na info@vevit.cz.</span>
          <nav className="svc-row" aria-label="Odkazy v patičce">
            <a href={`/${locale}/services/poptavky`}>Poptávky</a>
            <a href={`/${locale}/services/poskytovatele`}>Poskytovatelé</a>
            <a href={`/${locale}/account/services`}>Services v účtu</a>
            <a href={`/${locale}/home/support`}>Podpora</a>
            <a href={`/${locale}/pravni/podminky#services`}>Podmínky</a>
            <a href={`/${locale}/pravni/ochrana-osobnich-udaju`}>Ochrana údajů</a>
            <CookieSettingsButton locale={locale} />
          </nav>
        </div>
      </footer>
    </div>
  );
}
