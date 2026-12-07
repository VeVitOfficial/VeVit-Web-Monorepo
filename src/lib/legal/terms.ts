// Všeobecné podmínky užívání služeb VeVit (účet, Premium, Services, Edu, AI, obsah uživatelů,
// oznamování nezákonného obsahu podle nařízení DSA). Zvláštní podmínky (EveryTool, Store, Events)
// mají přednost — viz čl. 1.
import { OPERATOR, OPERATOR_FULL } from "@/lib/operator";
import type { LegalDoc } from "./types";

export const TERMS: LegalDoc = {
  slug: "podminky",
  title: "Všeobecné podmínky užívání služeb VeVit",
  lead: "Pravidla pro účet VeVit, předplatné VeVit Premium, VeVit Services, VeVit Edu, AI funkce a obsah, který na VeVit zveřejňujete.",
  version: "Účinné od 6. 12. 2026 (pro uživatele registrované dříve od 6. 1. 2027) · verze 1.0",
  sections: [
    {
      id: "uvod",
      h: "1. Úvodní ustanovení",
      p: [
        `Služby VeVit provozuje ${OPERATOR_FULL} Kontakt: ${OPERATOR.email}. Dále jen „VeVit“ nebo „my“.`,
        "Tyto podmínky upravují používání webu vevit.cz, uživatelského účtu VeVit a služeb, které jsou na účet napojené. Pro některé služby platí navíc zvláštní podmínky, které mají v případě rozporu přednost: [Podmínky užití EveryTool](/tools/podminky-uziti), [Obchodní podmínky VeVit Store](/pravni/obchodni-podminky-store) a [Obchodní podmínky VeVit Events](/events/podminky).",
        "Jak zpracováváme osobní údaje, popisují [Zásady ochrany osobních údajů](/pravni/ochrana-osobnich-udaju).",
      ],
    },
    {
      id: "ucet",
      h: "2. Uživatelský účet",
      list: [
        "Účet si může založit osoba starší 15 let. Mladší uživatel jen se souhlasem zákonného zástupce nebo prostřednictvím školy (VeVit Edu pro školy). Zákonný zástupce odpovídá za používání účtu dítětem.",
        "Při registraci uvádějte pravdivé údaje. Účet je osobní a nepřenosný; jedna osoba má mít jeden účet.",
        "Heslo chraňte a nesdílejte. Doporučujeme zapnout dvoufázové ověření. Za činnost ve vašem účtu odpovídáte, pokud nedošlo ke zneužití bez vaší viny.",
        "Účet můžete kdykoli zrušit v nastavení účtu. Tím končí i smlouva o bezplatných službách; běžící předplatné nejdříve zrušte (čl. 3).",
      ],
    },
    {
      id: "premium",
      h: "3. VeVit Premium",
      p: [
        "VeVit Premium je placené členství (tarify Bronze, Silver a Gold) s výhodami ve službách VeVit, například vyššími limity AI, Premium kurzy ve VeVit Edu nebo slevou ve VeVit Store. Aktuální obsah a ceny tarifů jsou uvedeny v účtu v sekci Předplatné a na webu.",
        "**Platba a prodejce.** Předplatné se platí předem za měsíc nebo rok kartou nebo jinou metodou nabízenou v platební bráně. Prodej předplatného, platbu, daňový doklad a DPH zajišťuje Stripe jako obchodník (merchant of record, služba Stripe Managed Payments); na platbu se vztahují i jeho podmínky, které vám zobrazí při placení. Ceny jsou konečné, včetně DPH.",
        "**Automatické obnovení.** Předplatné se na konci každého období automaticky obnoví a zaplatí na další období stejné délky, dokud ho nezrušíte. Zrušit ho můžete kdykoli ve správě předplatného v účtu; výhody vám zůstanou do konce zaplaceného období a další platba se již nestrhne.",
        "**Odstoupení spotřebitele.** Jako spotřebitel můžete od smlouvy o předplatném odstoupit do 14 dnů od jejího uzavření bez udání důvodu, a to e-mailem na " + OPERATOR.email + " nebo přes [vzorový formulář](/pravni/formular-odstoupeni). Protože předplatné začne platit ihned po zaplacení na vaši žádost, vrátíme vám zaplacenou částku sníženou o poměrnou část za dobu, po kterou jste Premium už měli. Peníze vrátíme stejnou platební metodou do 14 dnů.",
        "**Změna ceny a výhod.** Změnu ceny vám oznámíme e-mailem nejméně 30 dní předem; nová cena platí až od dalšího období a do té doby můžete předplatné zrušit. Výhody můžeme přiměřeně upravovat; podstatné zhoršení oznámíme předem a můžete předplatné zrušit s vrácením poměrné části.",
        "**VeVit Platinum** pro firmy a školy se sjednává individuálně smlouvou; tyto podmínky se použijí podpůrně.",
      ],
    },
    {
      id: "pravidla",
      h: "4. Pravidla používání a obsah uživatelů",
      p: ["Na VeVit můžete zveřejňovat obsah (profil, poptávky, nabídky, zprávy, hodnocení, vlastní lekce, avatar). Za svůj obsah odpovídáte vy. Je zakázáno zejména:"],
      list: [
        "obsah nezákonný, podvodný, klamavý, nenávistný, násilný, sexuálně explicitní nebo ohrožující děti,",
        "porušování práv jiných (autorských, ochranných známek, osobnostních práv, ochrany osobních údajů),",
        "spam, nevyžádaná reklama, falešné poptávky, nabídky nebo hodnocení, vydávání se za jinou osobu,",
        "obcházení limitů, zabezpečení nebo plateb, automatizované stahování obsahu a přetěžování služeb,",
        "šíření malwaru a pokusy o neoprávněný přístup k účtům či systémům.",
      ],
      after: [
        "Zveřejněním obsahu nám udělujete bezplatnou, nevýhradní licenci obsah ukládat, zobrazovat a technicky upravovat (např. zmenšit obrázek) v rozsahu nutném pro provoz služby, po dobu, kdy je obsah zveřejněn. Vlastnictví vašeho obsahu se nemění.",
      ],
    },
    {
      id: "moderace",
      h: "5. Oznámení nezákonného obsahu a moderace",
      p: [
        "**Jak nahlásit obsah.** Ve VeVit Services použijte tlačítko Nahlásit u poptávky, nabídky nebo profilu. Jinak pište na " + OPERATOR.email + ". Uveďte, o jaký obsah jde (odkaz), proč ho považujete za nezákonný nebo v rozporu s podmínkami, své jméno a e-mail (u oznámení týkajících se zneužívání dětí nejsou nutné) a prohlášení, že oznámení podáváte v dobré víře.",
        "**Jak rozhodujeme.** Oznámení posoudíme bez zbytečného odkladu, objektivně a ručně (automatické rozhodování o obsahu nepoužíváme). Obsah, který porušuje zákon nebo tyto podmínky, můžeme skrýt nebo smazat, omezit funkce účtu nebo účet při opakovaném či závažném porušení zablokovat. Odesílateli oznámení i autorovi obsahu sdělíme rozhodnutí a jeho důvody, včetně informace o možnosti opravného prostředku.",
        "**Námitka proti rozhodnutí.** Proti rozhodnutí o moderaci můžete do 6 měsíců podat námitku e-mailem; posoudí ji znovu člověk. Máte také právo obrátit se na soud nebo na certifikovaný orgán mimosoudního řešení sporů podle nařízení o digitálních službách (DSA).",
        "**Kontaktní místo** pro orgány členských států, Evropskou komisi a uživatele podle čl. 11 a 12 DSA: " + OPERATOR.email + ", komunikujeme česky a anglicky. Při podezření na trestný čin ohrožující život nebo bezpečnost osob informujeme orgány činné v trestním řízení.",
      ],
    },
    {
      id: "services",
      h: "6. VeVit Services",
      list: [
        "VeVit Services je online platforma, která propojuje zadavatele poptávek s poskytovateli služeb a umožňuje zveřejňovat nabídky práce a brigád. **VeVit není stranou smlouvy** mezi zadavatelem a poskytovatelem, neposkytuje poptávané služby, nezprostředkovává zaměstnání a za provedení, kvalitu, cenu ani platbu zakázky neodpovídá. Platí se přímo mezi stranami.",
        "Poskytovatel, který jedná jako podnikatel, to musí uvést v profilu (včetně IČO) a odpovídá za dodržení předpisů, včetně ochrany spotřebitele, živnostenského oprávnění a daní. Pokud poskytovatel podnikatelem není, práva spotřebitele vůči němu z předpisů na ochranu spotřebitele neplynou.",
        "Kdo zveřejňuje nabídku práce nebo brigády, odpovídá za dodržení pracovněprávních předpisů a nesmí v inzerátu diskriminovat (např. podle pohlaví, věku, původu nebo zdravotního stavu).",
        "**Řazení:** poptávky filtrujete podle oboru, typu zakázky, lokality, okruhu a dalších kritérií; výchozí řazení je od nejnovějších (při zadané obci od nejbližších) a můžete zvolit řazení podle rozpočtu, termínu nebo počtu nabídek. Poskytovatele řadíme podle data poslední aktualizace profilu. Za lepší pozici se neplatí.",
        "**Hodnocení** může napsat jen strana zakázky, u které byla přijata nabídka, a to jedno ke každé zakázce. Hodnocení nekupujeme ani neupravujeme; zjevně falešná nebo urážlivá hodnocení po nahlášení odstraníme.",
        "Služba je ve zkušebním provozu (beta) a je bezplatná.",
      ],
    },
    {
      id: "edu",
      h: "7. VeVit Edu",
      list: [
        "Vzdělávací obsah má informativní a vzdělávací charakter. Certifikáty VeVit Edu potvrzují absolvování kurzu na VeVit, nejsou úředním dokladem o vzdělání.",
        "Používá-li VeVit Edu škola, platí také smlouva se školou a [smlouva o zpracování osobních údajů](/pravni/zpracovani-pro-skoly). Učitel odpovídá za obsah, který žákům zadá.",
        "Vlastní lekce, které vytvoříte, zůstávají vaše; pravidla v čl. 4 platí i pro ně.",
      ],
    },
    {
      id: "ai",
      h: "8. Funkce s umělou inteligencí",
      list: [
        "Některé funkce (AI asistent ve VeVit Edu, AI nástroje EveryTool) generují odpovědi pomocí modelů umělé inteligence. Vždy je označujeme a víte, že komunikujete s AI, ne s člověkem.",
        "Odpovědi AI mohou být nepřesné, neúplné nebo zastaralé. Nejde o odbornou radu (právní, lékařskou, finanční). Před důležitým použitím výsledek ověřte.",
        "Do AI funkcí nevkládejte citlivé osobní údaje ani obsah, ke kterému nemáte práva. Za použití výstupu odpovídáte vy.",
        "Využití AI je omezeno denními limity podle tarifu; limity můžeme upravit, pokud hrozí zneužití nebo přetížení.",
      ],
    },
    {
      id: "dostupnost",
      h: "9. Dostupnost a změny služeb",
      p: ["Služby průběžně vyvíjíme. Bezplatné služby a funkce můžeme měnit, omezit nebo ukončit; o podstatných změnách placených služeb informujeme předem (čl. 3). Usilujeme o nepřetržitou dostupnost, ale nezaručujeme ji; plánovanou údržbu se snažíme provádět mimo špičku."],
    },
    {
      id: "odpovednost",
      h: "10. Odpovědnost",
      p: [
        "Za vady placených služeb odpovídáme podle občanského zákoníku. Vady (např. nefunkční Premium výhodu) reklamujte e-mailem na " + OPERATOR.email + "; reklamaci vyřídíme do 30 dnů a o vyřízení vás informujeme.",
        "Neodpovídáme za obsah a jednání jiných uživatelů, za smlouvy uzavřené mezi uživateli ve VeVit Services ani za škodu způsobenou výpadkem služeb třetích stran nebo vyšší mocí. U podnikatelů je naše odpovědnost za škodu omezena na částku, kterou nám zaplatili za posledních 12 měsíců; to neplatí pro škodu způsobenou úmyslně nebo z hrubé nedbalosti a pro újmu na zdraví. Práva spotřebitelů, která nelze smluvně omezit, zůstávají nedotčena.",
      ],
    },
    {
      id: "ukonceni",
      h: "11. Pozastavení a ukončení účtu",
      p: ["Při závažném nebo opakovaném porušení podmínek můžeme účet pozastavit nebo zrušit. Předem vás upozorníme a sdělíme důvod, ledaže by to zmařilo ochranu jiných uživatelů nebo vyšetřování. U zrušení účtu s běžícím předplatným z našeho podnětu bez vašeho porušení podmínek vrátíme poměrnou část předplatného."],
    },
    {
      id: "spory",
      h: "12. Stížnosti a řešení sporů",
      p: [
        "Stížnosti a podněty posílejte na " + OPERATOR.email + ". Spotřebitel může spor řešit také mimosoudně u České obchodní inspekce, Štěpánská 567/15, 120 00 Praha 2, [adr.coi.cz](https://adr.coi.cz). Dozor nad ochranou spotřebitele vykonává Česká obchodní inspekce, nad ochranou osobních údajů Úřad pro ochranu osobních údajů a nad dodržováním nařízení DSA Český telekomunikační úřad.",
        "Smlouvy se řídí právem České republiky. Spotřebitele to nezbavuje ochrany, kterou mu poskytují kogentní předpisy státu jeho bydliště.",
      ],
    },
    {
      id: "zmeny",
      h: "13. Změny podmínek",
      p: ["Podmínky můžeme změnit z důvodu změny služeb, předpisů nebo bezpečnosti. Změnu oznámíme registrovaným uživatelům e-mailem nebo v účtu nejméně 30 dní předem. Pokud se změnou nesouhlasíte, můžete smlouvu do její účinnosti vypovědět zrušením účtu (u předplatného s vrácením poměrné části). Pokračováním v používání služeb po účinnosti změny ji přijímáte."],
    },
  ],
};
