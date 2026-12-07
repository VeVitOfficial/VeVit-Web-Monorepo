// Zásady ochrany osobních údajů VeVit (GDPR, čl. 13 a 14) — společné pro všechny služby.
// Při změně zpracování (nový zpracovatel, nová služba) aktualizuj tabulky níže a cookies.ts.
import { OPERATOR, OPERATOR_FULL } from "@/lib/operator";
import type { LegalDoc } from "./types";

export const PRIVACY: LegalDoc = {
  slug: "ochrana-osobnich-udaju",
  title: "Zásady ochrany osobních údajů",
  lead: "Jaké osobní údaje ve službách VeVit zpracováváme, proč, na jakém právním základě, jak dlouho, komu je předáváme a jaká máte práva.",
  version: "Platné od 6. 12. 2026 · verze 2.0",
  sections: [
    {
      id: "spravce",
      h: "1. Správce a kontakt",
      p: [
        `**Správce:** ${OPERATOR_FULL}`,
        `**Kontakt pro ochranu osobních údajů:** ${OPERATOR.email}, nebo poštou na ${OPERATOR.address}. Pověřence pro ochranu osobních údajů jsme nejmenovali, protože nám to zákon neukládá.`,
        "Zásady platí pro web vevit.cz a všechny služby VeVit: VeVit Account, EveryTool (VeVit Tools), VeVit Edu, VeVit Store, VeVit Services, VeVit Events, VeVit Premium a VeVit Platinum. Kde zpracováváme údaje jako zpracovatel pro někoho jiného (typicky pro školu ve VeVit Edu pro školy), je správcem ten druhý a řídí se jeho zásadami; viz bod 8.",
      ],
    },
    {
      id: "zpracovani",
      h: "2. Co, proč a jak dlouho zpracováváme",
      p: ["Právní základy podle čl. 6 odst. 1 GDPR: **smlouva** = plnění smlouvy nebo jednání o ní (písm. b), **zákon** = zákonná povinnost (písm. c), **oprávněný zájem** (písm. f), **souhlas** (písm. a), který můžete kdykoli odvolat."],
      table: {
        head: ["Účel", "Údaje", "Právní základ", "Doba uložení"],
        rows: [
          ["Uživatelský účet VeVit", "e-mail, jméno, přezdívka, otisk hesla, profilová fotka, jazyk a nastavení, tarif, XP a aktivita, tajný klíč 2FA (šifrovaně), přihlašovací relace a zařízení", "smlouva", "po dobu existence účtu; po zrušení smažeme do 60 dnů"],
          ["Přihlášení přes Google, GitHub nebo Discord", "identifikátor účtu u poskytovatele, jméno, e-mail, profilová fotka", "smlouva", "do odpojení služby nebo zrušení účtu"],
          ["Bezpečnost a ochrana proti zneužití", "IP adresa, prohlížeč, technické záznamy, výsledek ochrany proti botům (Cloudflare Turnstile)", "oprávněný zájem", "technické záznamy nejvýše 90 dní, u bezpečnostního incidentu do jeho vyřešení"],
          ["VeVit Premium (předplatné)", "tarif, období, stav předplatného, historie plateb; platbu, doklad a DPH zpracovává Stripe", "smlouva, zákon", "po dobu předplatného; účetní údaje 10 let"],
          ["VeVit Store — objednávky", "jméno, e-mail, telefon, doručovací adresa nebo výdejní místo, u firem IČO, DIČ a sídlo, obsah objednávky, stav platby, udělené souhlasy, vrácení a reklamace; číslo karty nevidíme", "smlouva, zákon, oprávněný zájem (obrana nároků)", "daňové doklady 10 let; ostatní údaje objednávky 4 roky od dodání (záruční a promlčecí doba)"],
          ["VeVit Services", "profil poskytovatele (jméno, foto, popis, obory, lokalita, u podnikatelů IČO), poptávky, nabídky, zprávy, hodnocení, záložky, nahlášení obsahu", "smlouva; moderace a bezpečnost: oprávněný zájem", "do smazání uživatelem nebo zrušení účtu; nahlášení a rozhodnutí o moderaci 2 roky"],
          ["VeVit Edu", "studijní postup, odpovědi v kvízech a cvičeních, certifikáty, členství ve třídě a škole, dotazy na AI asistenta", "smlouva; u škol jako zpracovatel podle smlouvy se školou", "po dobu existence účtu; školní data do ukončení smlouvy se školou"],
          ["EveryTool — serverové a AI nástroje", "soubor nebo text, který do nástroje vložíte; nástroje běžící v prohlížeči nic neodesílají", "smlouva", "jen po dobu zpracování požadavku, poté se neukládá"],
          ["VeVit Events — poptávky a zakázky", "jméno, e-mail, telefon, údaje o akci, fakturační údaje, údaje potřebné k zajištění akce", "smlouva, zákon, oprávněný zájem", "poptávka bez objednávky 12 měsíců; doklady 10 let"],
          ["Podpora a komunikace", "obsah zprávy, kontaktní údaje", "oprávněný zájem, smlouva", "do vyřízení, nejdéle 3 roky"],
          ["Provozní e-maily", "e-mail, obsah oznámení (ověření, zabezpečení, platby, objednávky)", "smlouva", "po dobu existence účtu"],
          ["Novinky a obchodní sdělení", "e-mail, jméno, nastavení oznámení", "souhlas; zákazníkům k podobným službám oprávněný zájem s možností odhlášení", "do odvolání souhlasu nebo odhlášení"],
          ["Měření návštěvnosti a rychlosti webu", "souhrnné údaje o zobrazení stránek a výkonu (Vercel Web Analytics, Speed Insights), bez cookies a bez sledování napříč weby", "souhlas", "souhrnné statistiky; zapíná se jen po souhlasu v cookie liště"],
        ],
      },
      after: [
        "Poskytnutí údajů označených v formulářích jako povinné je nutné k uzavření a plnění smlouvy; bez nich službu poskytnout nemůžeme. Ostatní údaje jsou dobrovolné.",
        "Nerozhodujeme o vás výhradně automatizovaně s právními účinky ani vás neprofilujeme pro reklamu. Body XP, hodnosti a limity tarifů se počítají automaticky jen podle vaší aktivity a předplatného.",
      ],
    },
    {
      id: "prijemci",
      h: "3. Komu údaje předáváme",
      p: ["Údaje neprodáváme a nepředáváme marketingovým partnerům. Svěřujeme je jen zpracovatelům, kteří je smějí použít výhradně pro nás, a dalším příjemcům tam, kde je to nutné pro službu, kterou jste si objednali:"],
      table: {
        head: ["Příjemce", "K čemu", "Kde"],
        rows: [
          ["Vercel Inc.", "hosting webu, serverové funkce, měření návštěvnosti (jen se souhlasem)", "EU (Irsko), společnost v USA"],
          ["Supabase Inc.", "databáze, ukládání účtů a obsahu", "EU (Irsko, AWS eu-west-1), společnost v USA"],
          ["Amazon Web Services EMEA SARL", "AI modely (Amazon Bedrock) a výpočetní kapacita pro serverové nástroje", "EU nebo USA"],
          ["OpenAI, L.L.C. / Ireland", "AI asistent ve VeVit Edu", "USA"],
          ["Stripe Payments Europe Ltd.", "platby kartou, Apple Pay, Google Pay a PayPal; u VeVit Premium také prodej předplatného, doklady a DPH (Stripe jako obchodník)", "EU (Irsko), USA"],
          ["Packeta Czech s.r.o. (Zásilkovna)", "doručení zásilek, SMS a e-mail o zásilce", "ČR, EU"],
          ["Resend Inc., MailBux", "odesílání provozních e-mailů", "USA, EU"],
          ["Cloudflare Inc.", "ochrana registrace a přihlášení proti botům (Turnstile)", "celosvětově"],
          ["Google, GitHub, Discord", "jen pokud zvolíte přihlášení přes jejich účet", "USA"],
          ["Browserbase Inc., XposedOrNot, Have I Been Pwned", "jen pokud použijete příslušný nástroj EveryTool: snímek webu (adresa stránky), kontrola úniku e-mailu (zadaná adresa), kontrola úniku hesla (jen prvních 5 znaků otisku, heslo samo nikdy)", "USA, celosvětově"],
          ["Dodavatelé akcí VeVit Events", "jen údaje nutné k zajištění objednané akce", "ČR"],
          ["Účetní a daňový poradce, advokát", "vedení účetnictví, plnění zákonných povinností, obrana nároků", "ČR"],
          ["Státní orgány", "jen pokud to ukládá zákon (např. finanční úřad, soud, policie)", "ČR"],
        ],
      },
      after: ["Poskytovatelé AI vložený obsah podle svých podmínek pro firemní API nepoužívají k trénování modelů. Do AI nástrojů přesto nevkládejte citlivé údaje (zdravotní stav, rodná čísla, hesla)."],
    },
    {
      id: "zahranici",
      h: "4. Předávání mimo EU",
      p: ["Někteří příjemci sídlí v USA nebo mohou údaje zpracovávat mimo EU. Předání probíhá jen na základě rozhodnutí Evropské komise o odpovídající ochraně (rámec EU–USA Data Privacy Framework u certifikovaných společností) nebo standardních smluvních doložek schválených Evropskou komisí. Kopii záruk vám na požádání poskytneme."],
    },
    {
      id: "deti",
      h: "5. Děti a žáci",
      p: [
        "Samostatnou registraci nabízíme od 15 let. Mladší uživatel může účet založit a používat jen se souhlasem zákonného zástupce, nebo prostřednictvím své školy ve VeVit Edu pro školy.",
        "V části AI gramotnost ve VeVit Edu, která je určená i dětem, neběží žádná analytika třetích stran. Zjistíme-li, že jsme bez souhlasu zákonného zástupce získali údaje dítěte mladšího 15 let, údaje smažeme.",
      ],
    },
    {
      id: "prava",
      h: "6. Vaše práva",
      list: [
        "**přístup** ke svým údajům a kopie údajů (čl. 15)",
        "**oprava** nepřesných údajů (čl. 16)",
        "**výmaz** (čl. 17), pokud údaje nepotřebujeme pro zákonnou povinnost nebo obranu nároků",
        "**omezení zpracování** (čl. 18)",
        "**přenositelnost** údajů, které jste nám poskytli (čl. 20)",
        "**námitka** proti zpracování na základě oprávněného zájmu a proti přímému marketingu (čl. 21)",
        "**odvolání souhlasu** kdykoli, bez vlivu na zpracování před odvoláním",
      ],
      after: [
        "Údaje z účtu si můžete stáhnout a účet smazat přímo v [nastavení účtu](/account/privacy). Souhlas s měřením návštěvnosti změníte odkazem Nastavení cookies v patičce webu. Ostatní žádosti posílejte na " + OPERATOR.email + ". Vyřídíme je bez zbytečného odkladu, nejpozději do 1 měsíce; ve složitých případech můžeme lhůtu o 2 měsíce prodloužit a dáme vám vědět.",
        "Pokud se domníváte, že zpracování porušuje předpisy, můžete podat stížnost u Úřadu pro ochranu osobních údajů, Pplk. Sochora 27, 170 00 Praha 7, [uoou.gov.cz](https://uoou.gov.cz).",
      ],
    },
    {
      id: "zabezpeceni",
      h: "7. Zabezpečení",
      p: ["Komunikace probíhá šifrovaně (HTTPS). Hesla ukládáme jen jako bezpečný otisk (bcrypt), tajné klíče dvoufázového ověření šifrujeme, platební karty nikdy nevidíme. Přístup k údajům má jen nezbytně nutný okruh osob. Při porušení zabezpečení, které by pro vás představovalo vysoké riziko, vás bez zbytečného odkladu informujeme a událost ohlásíme dozorovému úřadu do 72 hodin."],
    },
    {
      id: "skoly",
      h: "8. VeVit Edu pro školy",
      p: ["Používá-li VeVit Edu škola pro své žáky a učitele, je správcem údajů škola a my jsme její zpracovatel. Zpracováváme údaje jen podle pokynů školy a [smlouvy o zpracování osobních údajů](/pravni/zpracovani-pro-skoly). Žádosti o uplatnění práv vyřizuje škola; pokud je pošlete nám, předáme je škole."],
    },
    {
      id: "cookies",
      h: "9. Cookies",
      p: ["Jaké cookies a úložiště v prohlížeči používáme, popisují [Zásady cookies](/pravni/cookies)."],
    },
    {
      id: "zmeny",
      h: "10. Změny zásad",
      p: ["Zásady aktualizujeme, když se změní služby, zpracovatelé nebo předpisy. Aktuální verze je vždy na této stránce. O podstatných změnách informujeme registrované uživatele e-mailem nebo v účtu předem."],
    },
  ],
};
