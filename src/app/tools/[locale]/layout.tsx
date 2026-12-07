import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SUPPORTED_LOCALES } from "@/components/tools/registry/data";
import { etFontsClass } from "@/components/tools/fonts";

// /tools/<locale>/*: locale je segment cesty (src/proxy.ts), stránky se generují staticky per jazyk.
export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

// EveryTool.cz favicon — jen pro stránky nástrojů; ostatní aplikace
// (home/account/store) si drží sdílený src/app/favicon.ico.
export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/brand/everytool/everytool.ico", sizes: "48x48" },
      { url: "/brand/everytool/everytool-mark.svg", type: "image/svg+xml" },
    ],
    apple: "/brand/everytool/apple-touch-icon.png",
  },
};

// Společné pro všechny stránky nástrojů (cookie lišta je v kořenovém layoutu, SiteConsent).
export default async function ToolsLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const value = (await params).locale;
  if (!(SUPPORTED_LOCALES as readonly string[]).includes(value)) notFound();
  return (
    // .tools-app — vizuální scope pro EveryTool.cz redesign (tokeny a et-* třídy
    // ve tools.css). Wraper je v layoutu, takž pokrývá hub, jednotlivé nástroje
    // i právní stránky; mimo tools se třída nevyskytuje.
    <div className={`tools-app ${etFontsClass}`}>
      {/* EveryTool.cz má SVĚTLÝ režim jako výchozí vždy — i pro uživatele s
          tmavým systémem, a i když si na jiné aplikaci (home výchozí následuje
          systém) uložili vv-theme=dark. Jen tools-scoped volba vv-theme-tools
          (ukládá ThemeToggle v site-header/legal-page) tmavý režim na tools
          povolí; jinak nastavíme light před prvním vykreslením. */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            "try{var t='light';try{if(localStorage.getItem('vv-theme-tools')==='dark')t='dark'}catch(e){}document.documentElement.setAttribute('data-theme',t)}catch(e){}",
        }}
      />
      {children}
    </div>
  );
}
