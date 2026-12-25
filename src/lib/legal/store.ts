// VeVit Store: obchodní podmínky, reklamační řád a vzorový formulář pro odstoupení
// (zákon č. 89/2012 Sb., občanský zákoník; č. 634/1992 Sb., o ochraně spotřebitele;
// vzor formuláře podle nařízení vlády č. 363/2013 Sb.). Ceny dopravy se berou ze shipping.ts.
import { FREE_SHIPPING_THRESHOLD_MINOR, SHIPPING_PRICES_MINOR } from "@/lib/checkout/shipping";
import { OPERATOR, OPERATOR_FULL } from "@/lib/operator";
import type { LegalDoc } from "./types";

const czk = (minor: number) => `${(minor / 100).toLocaleString("cs-CZ")} Kč`;
const COI = "Česká obchodní inspekce, Štěpánská 567/15, 120 00 Praha 2, [adr.coi.cz](https://adr.coi.cz)";

export const STORE_TERMS: LegalDoc = {
  slug: "obchodni-podminky-store",
  title: "Obchodní podmínky VeVit Store",
  lead: "Podmínky nákupu fyzického zboží a digitálního obsahu v internetovém obchodě VeVit Store.",
  version: "Účinné od 6. 12. 2026 pro objednávky učiněné od tohoto dne · verze 2.0",
  sections: [
    {
      id: "prodavajici",
      h: "1. Prodávající",
      p: [
        `**Prodávající:** ${OPERATOR_FULL}`,
        `**Kontakt:** ${OPERATOR.email}, adresa pro písemný styk a vrácení zboží: ${OPERATOR.address}.`,
        "**Dozor:** Česká obchodní inspekce (ochrana spotřebitele), Úřad pro ochranu osobních údajů (osobní údaje), příslušný živnostenský úřad (živnostenské podnikání).",
      ],
    },
    {
      id: "uvod",
      h: "2. Úvodní ustanovení",
      p: [
        "Tyto podmínky upravují práva a povinnosti při nákupu v internetovém obchodě VeVit Store na vevit.cz/store (dále „obchod“). Kupující, který nakupuje mimo svou podnikatelskou činnost, je **spotřebitel**; ustanovení výslovně určená spotřebitelům se na podnikatele nepoužijí. Kupující, který zadá IČO, je podnikatel.",
        "Smlouvu uzavíráme v češtině. Odchylná ujednání ve smlouvě mají přednost před těmito podmínkami.",
      ],
    },
    {
      id: "zbozi",
      h: "3. Zboží, ceny a slevy",
      list: [
        "Prezentace zboží v obchodě je informativní; nejde o závazný návrh na uzavření smlouvy. Obrázky mohou být ilustrační.",
        `Ceny jsou konečné, včetně všech daní a poplatků${OPERATOR.vatPayer ? " (i DPH)" : "; nejsme plátci DPH"}. Náklady na dodání jsou uvedeny v pokladně před odesláním objednávky.`,
        "U zboží ve slevě uvádíme jako předchozí cenu **nejnižší cenu, za kterou jsme zboží nabízeli v posledních 30 dnech před slevou**.",
        "Zjevnou chybu v ceně (např. technickou chybu, kvůli které je cena zcela neobvyklá) nejsme povinni respektovat; pokud již byla objednávka zaplacena, kupujícímu bez odkladu vrátíme zaplacenou částku.",
      ],
    },
    {
      id: "objednavka",
      h: "4. Objednávka a uzavření smlouvy",
      list: [
        "Objednávku vytvoříte vložením zboží do košíku, výběrem dopravy, vyplněním údajů a zaplacením. Před odesláním můžete obsah košíku i údaje kontrolovat a opravovat; na konci pokladny je souhrn s celkovou cenou.",
        "Stisknutím tlačítka **Zaplatit** odesíláte objednávku zavazující k platbě. Smlouva vzniká přijetím platby. Uzavření smlouvy vám bez zbytečného odkladu potvrdíme e-mailem (potvrzení objednávky) s odkazem na tyto podmínky a reklamační řád v podobě, kterou si můžete uložit.",
        "Uzavřenou smlouvu i objednávku archivujeme v elektronické podobě; potvrzení najdete v e-mailu a přihlášení zákazníci i v přehledu objednávek. Náklady na prostředky komunikace na dálku (internet) si nesete sami.",
        "Objednávku můžeme odmítnout nebo zrušit, pokud zboží nelze dodat (např. vyprodání u dodavatele) nebo při zjevné chybě; zaplacenou částku pak vrátíme do 14 dnů.",
      ],
    },
    {
      id: "platba",
      h: "5. Platba",
      p: [
        "Platit můžete platební kartou (Visa, Mastercard, Maestro, American Express), Apple Pay, Google Pay nebo PayPal. Platbu zpracovává Stripe Payments Europe Ltd.; údaje karty se zadávají přímo do platební brány a my je nevidíme.",
        "Fakturu zasíláme e-mailem po zaplacení. U nákupu na firmu obsahuje IČO a DIČ zadané v pokladně.",
      ],
    },
    {
      id: "dodani",
      h: "6. Dodání",
      list: [
        `Fyzické zboží doručujeme v České republice a na Slovensku přes Zásilkovnu: na výdejní místo nebo do Z-BOXu za ${czk(SHIPPING_PRICES_MINOR.packeta_pickup)}, na adresu za ${czk(SHIPPING_PRICES_MINOR.address)}. Od ${czk(FREE_SHIPPING_THRESHOLD_MINOR)} a pro členy VeVit Premium s výhodou dopravy zdarma je doprava zdarma.`,
        "Zboží skladem odesíláme zpravidla do 2 pracovních dnů od zaplacení; dodací lhůta u jiného zboží je uvedena u produktu. Nejpozději dodáme do 30 dnů od uzavření smlouvy, nebylo-li dohodnuto jinak.",
        "Při převzetí zkontrolujte neporušenost obalu; poškozenou zásilku můžete odmítnout nebo poškození zapsat s dopravcem. Nebezpečí škody na zboží přechází na spotřebitele převzetím.",
        "**Digitální obsah** (soubory ke stažení, licence) zpřístupníme odkazem v e-mailu a v účtu ihned po potvrzení platby.",
      ],
    },
    {
      id: "odstoupeni",
      h: "7. Odstoupení od smlouvy (spotřebitel)",
      p: [
        "**Lhůta.** Spotřebitel může od smlouvy odstoupit bez udání důvodu do **14 dnů** od převzetí zboží (u více kusů dodávaných zvlášť od převzetí poslední dodávky).",
        `**Jak.** Stačí jednoznačné prohlášení odeslané v této lhůtě: online přes [formulář pro vrácení](/store/return), e-mailem na ${OPERATOR.email} nebo dopisem na ${OPERATOR.address}. Můžete použít [vzorový formulář](/pravni/formular-odstoupeni), není to povinné. Přijetí odstoupení vám potvrdíme.`,
        `**Vrácení zboží.** Zboží odešlete nebo předejte zpět do 14 dnů od odstoupení na adresu ${OPERATOR.address}, nebo podle pokynů, které vám pošleme. Přímé náklady na vrácení zboží nese spotřebitel; u Zásilkovny činí zpravidla částku srovnatelnou s cenou dopravy výše.`,
        "**Vrácení peněz.** Do 14 dnů od odstoupení vrátíme všechny přijaté platby včetně nákladů na dodání v nejlevnější nabízené variantě, stejným platebním prostředkem, nedohodneme-li se jinak. Peníze nevrátíme dříve, než zboží obdržíme nebo nám doložíte, že jste ho odeslali.",
        "**Snížení hodnoty.** Za snížení hodnoty zboží způsobené nakládáním jinak, než je nutné k seznámení se s jeho povahou, vlastnostmi a funkčností (jako v kamenném obchodě), odpovídá spotřebitel.",
      ],
      list: [
        "**Výjimky:** odstoupit nelze u **digitálního obsahu** nedodaného na hmotném nosiči, pokud byl zpřístupněn s vaším výslovným souhlasem před uplynutím lhůty a vzali jste na vědomí, že tím právo na odstoupení ztrácíte (souhlas udělujete zaškrtnutím v pokladně a potvrzujeme ho v e-mailu),",
        "u zboží upraveného podle vašeho přání, u zboží rychle podléhajícího zkáze a u zboží v zapečetěném obalu, které z hygienických důvodů nelze vrátit, pokud jste obal porušili,",
        "u zvukových či obrazových nahrávek a počítačových programů, pokud jste porušili jejich originální obal.",
      ],
      after: ["Podnikatel právo na odstoupení podle tohoto článku nemá."],
    },
    {
      id: "vady",
      h: "8. Práva z vadného plnění (reklamace)",
      p: [
        "Odpovídáme za to, že zboží při převzetí nemá vady: má sjednané nebo obvyklé vlastnosti, hodí se k účelu, je v odpovídajícím množství, jakosti a provedení a odpovídá právním předpisům. Spotřebitel může vadu, která se projeví u nového zboží do **24 měsíců** od převzetí, uplatnit u nás; u použitého zboží lze sjednat lhůtu 12 měsíců, což vždy uvedeme u produktu.",
        "U digitálního obsahu odpovídáme za vady, které se vyskytnou při jeho zpřístupnění nebo během doby, po kterou ho máme podle smlouvy poskytovat, a za poskytnutí aktualizací nutných k zachování funkčnosti.",
        "Postup reklamace, lhůty a vaše nároky popisuje [Reklamační řád](/pravni/reklamacni-rad).",
      ],
    },
    {
      id: "udaje",
      h: "9. Osobní údaje",
      p: ["Osobní údaje zpracováváme podle [Zásad ochrany osobních údajů](/pravni/ochrana-osobnich-udaju): k vyřízení objednávky, platby a doručení, k plnění zákonných povinností a k vyřízení případné reklamace. Údaje nutné k doručení předáváme Zásilkovně, údaje k platbě Stripe."],
    },
    {
      id: "spory",
      h: "10. Mimosoudní řešení sporů a závěrečná ustanovení",
      p: [
        `Stížnosti vyřizujeme na ${OPERATOR.email}. K mimosoudnímu řešení spotřebitelských sporů je příslušná ${COI}; návrh lze podat do 1 roku od prvního uplatnění nároku u nás.`,
        "Smlouva se řídí právem České republiky; spotřebitele to nezbavuje ochrany podle kogentních předpisů státu jeho bydliště (např. Slovenska).",
        "Podmínky můžeme měnit; na již uzavřené smlouvy se použije znění účinné v den objednávky.",
      ],
    },
  ],
};

export const COMPLAINTS: LegalDoc = {
  slug: "reklamacni-rad",
  title: "Reklamační řád VeVit Store",
  lead: "Jak uplatnit vadu zboží nebo digitálního obsahu z VeVit Store, v jakých lhůtách a co vám náleží.",
  version: "Účinné od 6. 12. 2026 · verze 1.0",
  sections: [
    {
      id: "kde",
      h: "1. Kde a jak reklamovat",
      p: [
        `Reklamaci uplatníte online přes [reklamační formulář](/store/claim), e-mailem na ${OPERATOR.email} nebo dopisem na ${OPERATOR.address}. Uveďte číslo objednávky, popis vady a ideálně fotografie. Zboží nám zašlete až podle našich pokynů; náklady na zaslání oprávněně reklamovaného zboží vám uhradíme.`,
        "Přijetí reklamace vám potvrdíme bez zbytečného odkladu e-mailem s datem uplatnění, obsahem reklamace a požadovaným způsobem vyřízení. Po vyřízení vám pošleme potvrzení o datu a způsobu vyřízení, případně odůvodnění zamítnutí.",
      ],
    },
    {
      id: "lhuty",
      h: "2. Lhůty",
      list: [
        "Vadu může spotřebitel uplatnit do **24 měsíců** od převzetí nového zboží (u použitého zboží 12 měsíců, je-li to u produktu uvedeno). Projeví-li se vada během prvního roku, má se za to, že existovala už při převzetí.",
        "Reklamaci vyřídíme a spotřebitele informujeme nejpozději do **30 dnů** od jejího uplatnění, nedohodneme-li se na delší lhůtě. Po marném uplynutí lhůty můžete od smlouvy odstoupit nebo požadovat přiměřenou slevu.",
        "Doba od uplatnění reklamace do jejího vyřízení se do záruční doby nepočítá.",
      ],
    },
    {
      id: "naroky",
      h: "3. Vaše nároky (spotřebitel)",
      list: [
        "Především můžete požadovat **odstranění vady** opravou nebo dodáním nové věci bez vady, podle své volby, ledaže je zvolený způsob nemožný nebo nepřiměřeně nákladný.",
        "**Přiměřenou slevu** nebo **odstoupení od smlouvy** můžete požadovat, pokud vadu odmítneme nebo nezvládneme odstranit v přiměřené době či bez značných obtíží, pokud se vada projeví opakovaně, je podstatným porušením smlouvy, nebo je zřejmé, že ji neodstraníme. Pro nevýznamnou vadu od smlouvy odstoupit nelze.",
        "Máte právo na náhradu nákladů účelně vynaložených při uplatnění práv z vadného plnění.",
      ],
    },
    {
      id: "kdy-ne",
      h: "4. Kdy nejde o vadu",
      list: [
        "opotřebení způsobené obvyklým užíváním,",
        "u použitého zboží vada odpovídající míře používání nebo opotřebení při převzetí,",
        "poškození způsobené nesprávným používáním, zásahem kupujícího, vnější událostí nebo nedodržením návodu,",
        "vada, o které jste byli při koupi výslovně upozorněni (např. sleva kvůli vadě).",
      ],
    },
    {
      id: "zaruka",
      h: "5. Záruka za jakost",
      p: ["Pokud výrobce nebo my poskytujeme nad rámec zákona záruku za jakost, je její rozsah a doba uvedena u produktu nebo v záručním listu. Záruka nezkracuje vaše zákonná práva."],
    },
    {
      id: "podnikatel",
      h: "6. Podnikatelé",
      p: ["Pro kupující podnikatele platí práva z vadného plnění podle občanského zákoníku bez ustanovení určených jen spotřebitelům; vadu je nutné oznámit bez zbytečného odkladu po její zjištění."],
    },
    {
      id: "spory",
      h: "7. Spory",
      p: [`Nevyhovíme-li vaší reklamaci a nesouhlasíte, můžete se obrátit na ${COI}, nebo na soud.`],
    },
  ],
};

export const WITHDRAWAL_FORM: LegalDoc = {
  slug: "formular-odstoupeni",
  title: "Vzorový formulář pro odstoupení od smlouvy",
  lead: "Vyplňte a pošlete jen v případě, že chcete odstoupit od smlouvy (VeVit Store, VeVit Premium). Použití formuláře není povinné.",
  version: "Podle nařízení vlády č. 363/2013 Sb.",
  sections: [
    {
      id: "formular",
      h: "Oznámení o odstoupení od smlouvy",
      p: [
        `**Adresát:** ${OPERATOR.name}, ${OPERATOR.address}, IČO ${OPERATOR.ico}, e-mail: ${OPERATOR.email}`,
        "Oznamuji, že tímto odstupuji od smlouvy o nákupu tohoto zboží / o poskytnutí této služby (*):",
        "………………………………………………………………………………………… (název zboží nebo služby, číslo objednávky)",
        "Datum objednání (*) / datum obdržení (*): ………………………………",
        "Jméno a příjmení spotřebitele: ………………………………………………",
        "Adresa spotřebitele: ………………………………………………………………",
        "E-mail a číslo účtu pro vrácení peněz (nepovinné): ………………………………",
        "Podpis spotřebitele (pouze pokud je formulář zasílán v listinné podobě): ………………………",
        "Datum: ………………………",
        "(*) Nehodící se škrtněte nebo údaje doplňte.",
      ],
      after: ["U VeVit Store můžete místo formuláře použít [online formulář pro vrácení](/store/return)."],
    },
  ],
};
