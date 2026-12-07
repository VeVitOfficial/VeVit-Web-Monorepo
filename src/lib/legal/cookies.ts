// Zásady cookies — seznam cookies a úložišť v prohlížeči. Při přidání nové cookie nebo
// klíče v localStorage doplň řádek sem (a zvaž, jestli nepotřebuje souhlas: src/lib/consent.ts).
import { OPERATOR } from "@/lib/operator";
import type { LegalDoc } from "./types";

export const COOKIES: LegalDoc = {
  slug: "cookies",
  title: "Zásady cookies",
  lead: "Jaké cookies a úložiště v prohlížeči web VeVit používá, k čemu a jak dlouho, a jak svou volbu změníte.",
  version: "Platné od 6. 12. 2026 · verze 1.0",
  sections: [
    {
      id: "co-to-je",
      h: "1. Co jsou cookies",
      p: [
        "Cookies jsou malé soubory, které web ukládá do vašeho prohlížeče. Podobně funguje úložiště prohlížeče (localStorage a sessionStorage). Pro všechny platí stejná pravidla: bez vašeho souhlasu smíme ukládat jen to, co je nezbytné pro službu, kterou jste si sami vyžádali (§ 89 odst. 3 zákona o elektronických komunikacích).",
        "**Nepoužíváme reklamní ani sledovací cookies** a nesledujeme vás napříč weby.",
      ],
    },
    {
      id: "volba",
      h: "2. Vaše volba",
      p: [
        "Při první návštěvě se zobrazí lišta s volbou **Přijmout vše** nebo **Jen nezbytné**. Obě tlačítka jsou rovnocenná a web funguje stejně i bez souhlasu. Volbu změníte nebo souhlas odvoláte kdykoli odkazem **Nastavení cookies** v patičce stránek.",
        "Volbu ukládáme jen ve vašem prohlížeči (klíč vv-consent) i s datem a verzí, abychom ji uměli doložit. Cookies můžete také smazat nebo zablokovat v nastavení prohlížeče; nezbytné cookies ale web potřebuje, např. k přihlášení.",
      ],
    },
    {
      id: "nezbytne",
      h: "3. Nezbytné cookies (bez souhlasu)",
      table: {
        head: ["Název", "Účel", "Platnost", "Kdo"],
        rows: [
          ["__Host-vvsession", "přihlášení k účtu VeVit (bezpečná, httpOnly)", "do zavření prohlížeče, s volbou Zapamatovat 99 dní", "VeVit"],
          ["__vvsession", "starší varianta přihlašovací cookie, při odhlášení se maže", "jako výše", "VeVit"],
          ["vevit-lang", "zvolený jazyk webu", "1 rok", "VeVit"],
          ["vv_xp_day", "aby se denní body XP připsaly jen jednou za den", "2 dny", "VeVit"],
          ["__stripe_mid, __stripe_sid", "prevence podvodů při platbě kartou (jen na platebních stránkách)", "1 rok, resp. 30 minut", "Stripe"],
        ],
      },
    },
    {
      id: "uloziste",
      h: "4. Úložiště v prohlížeči (bez souhlasu)",
      p: ["Tato data zůstávají ve vašem zařízení a nikam se neodesílají, dokud je sami neuložíte do účtu. Smažete je vymazáním dat webu v prohlížeči."],
      table: {
        head: ["Klíč", "Účel", "Platnost"],
        rows: [
          ["vv-consent", "vaše volba cookies a verze podmínek", "do smazání"],
          ["vv-theme, vevit-theme", "světlý nebo tmavý motiv", "do smazání"],
          ["vv-me", "poslední známý stav přihlášení (rychlejší načtení hlavičky)", "do smazání nebo odhlášení"],
          ["vevit_cart", "obsah košíku VeVit Store", "do smazání nebo dokončení objednávky"],
          ["vevit_checkout_draft_v1", "rozpracovaná pokladna (bez údajů karty)", "do zavření panelu (sessionStorage)"],
          ["vevit_tools_favorites, vevit_tools_recents", "oblíbené a naposledy použité nástroje EveryTool", "do smazání"],
          ["vv.invoice.*, vevit:md-editor", "rozpracované dokumenty v nástrojích (faktura, Markdown editor)", "do smazání"],
          ["vevit-lang, vevit-wiki-lang", "jazyk VeVit Edu a encyklopedie", "do smazání"],
          ["vevit-ai-progress, vevit.edu.aifb.progress.v1, vevit-custom-lessons*", "postup v lekcích VeVit Edu a vlastní lekce", "do smazání"],
          ["vv:home-fade a další dočasné klíče", "plynulé přechody a obnovení pozice na stránce", "do zavření panelu (sessionStorage)"],
        ],
      },
    },
    {
      id: "treti-strany",
      h: "5. Služby třetích stran na vyžádání",
      p: ["Následující služby se načtou jen na konkrétní stránce, když je potřebujete:"],
      list: [
        "**Cloudflare Turnstile** na registraci a přihlášení: ověří, že nejste robot. Nepoužívá reklamní cookies.",
        "**Mapa Zásilkovny** při výběru výdejního místa: může si v prohlížeči zapamatovat naposledy zvolené místo.",
        "**Stripe** na platebních stránkách: platební formulář a prevence podvodů (viz cookies výše).",
        "**Přihlášení přes Google, GitHub nebo Discord**: jen pokud ho zvolíte; řídí se zásadami daného poskytovatele.",
        "**Přehrávač YouTube** v nástroji Náhled videa: načte se jen po zadání odkazu na video, v režimu youtube-nocookie.",
      ],
    },
    {
      id: "analytika",
      h: "6. Měření návštěvnosti (jen se souhlasem)",
      p: [
        "Pokud zvolíte **Přijmout vše**, zapneme **Vercel Web Analytics** a **Vercel Speed Insights**. Měří, které stránky se zobrazují a jak rychle se načítají, abychom web zlepšovali. Nepoužívají cookies, neukládají nic do vašeho zařízení a nesledují vás napříč weby; vidíme jen souhrnné statistiky.",
        "Na platebních stránkách a v části AI gramotnost ve VeVit Edu (určené i dětem) měření neběží nikdy, ani se souhlasem.",
      ],
    },
    {
      id: "kontakt",
      h: "7. Kontakt",
      p: [`Dotazy k cookies posílejte na ${OPERATOR.email}. Další informace o zpracování osobních údajů najdete v [Zásadách ochrany osobních údajů](/pravni/ochrana-osobnich-udaju).`],
    },
  ],
};
