import { StoreHeader } from "@/components/store/store-header";
import { StoreFooter } from "@/components/store/store-footer";

// Original store design system: legacy icon and font setup,
// compiled Tailwind build and the storefront design tokens —
// see store/lib/tw_config.php for the PHP load order.
import "../../../public/assets/fonts/vevit-fonts.css";
import "@/styles/vevit-tailwind.css";
import "@/styles/store.css";
// Sdílený brand (.vv-app-brand) jako v ostatních aplikacích.
import "../../../public/assets/shared/app-switcher.css";
import "./store-design.css";
// Storefront 2: tokeny pro světlý i tmavý režim + nové komponenty (sf-*).
import "./storefront.css";

export default function StoreLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="store-theme min-h-screen flex flex-col bg-background text-on-surface font-body-md text-body-md antialiased pb-16 md:pb-0">
      {/* Výchozí vzhled obchodu je světlý (bílá) i pro uživatele s tmavým systémem.
          Přepínač témat volbu uloží do localStorage a ta pak má přednost
          (obnoví ji head skript v root layoutu, tenhle fallback dobírá jen chybějící volbu). */}
      <script
        dangerouslySetInnerHTML={{
          __html: "try{if(!document.documentElement.getAttribute('data-theme'))document.documentElement.setAttribute('data-theme','light')}catch(e){}",
        }}
      />
      <StoreHeader />
      {children}
      <StoreFooter />
    </div>
  );
}