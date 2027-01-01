// Právní stránky VeVit Events: obchodní podmínky a zásady ochrany osobních údajů.
// Texty jsou návrh pro běžné akce; před ostrým provozem je nech zkontrolovat
// advokátem (zejména storno, odpovědnost a model A/B/C). Identifikace
// provozovatele se bere z src/lib/operator.ts.
import { OPERATOR, OPERATOR_FULL, OPERATOR_LINE } from "@/lib/operator";

type Section = { h: string; p: string[] };
export type EventsLegalDoc = { title: string; lead: string; updated: string; sections: Section[] };

const COI = "Česká obchodní inspekce, Štěpánská 567/15, 120 00 Praha 2, adr.coi.cz";
const UOOU = "Úřad pro ochranu osobních údajů, Pplk. Sochora 27, 170 00 Praha 7, uoou.gov.cz";

export const EVENTS_TERMS: EventsLegalDoc = {
  title: "Obchodní podmínky VeVit Events",
  lead: "Podmínky, za kterých pro vás plánujeme, produkujeme a koordinujeme akce.",
  updated: "Platné od 1. 1. 2027, verze 1.0",
  sections: [
    { h: "1. Provozovatel", p: [`Službu VeVit Events poskytuje ${OPERATOR_FULL} Kontakt: ${OPERATOR.email}. Dále jen „agentura“. Klient je ten, kdo akci objedná.`] },
    { h: "2. Předmět a uzavření smlouvy", p: [
      "Agentura pro klienta plánuje, připravuje a koordinuje akci v rozsahu uvedeném v objednávce. Prezentace a web mají informativní charakter, závazný je rozsah, cena a termín potvrzené v objednávce.",
      "Smlouva vzniká potvrzením objednávky oběma stranami (e-mailem nebo podpisem). Každou změnu rozsahu, ceny nebo harmonogramu potvrzujeme písemně.",
    ] },
    { h: "3. Model spolupráce", p: [
      "Model A: agentura je hlavní organizátor a dodavatele sjednává a objednává sama. Model B: agentura akci koordinuje a dodavatele sjednává klient přímo. Model C: kombinace obou podle zakázky.",
      "V objednávce je vždy uvedeno, kdo službu objednává, kdo platí, komu dodavatel fakturuje a kdo za plnění odpovídá. Za plnění dodavatelů sjednaných klientem přímo agentura neodpovídá; odpovídá za vlastní koordinaci.",
    ] },
    { h: "4. Cena a platební podmínky", p: [
      `Cena se skládá z odměny agentury (pevná částka za zakázku) a nákladů na dodavatele. Rozpočet uvádí, co je závazné a co odhad. Ceny ${OPERATOR.vatPayer ? "uvádíme včetně DPH" : "jsou konečné, nejsme plátci DPH"}.`,
      "Standardní záloha je 30 % z odměny agentury, splatná dle objednávky. Další platební podmínky jsou v objednávce. Faktura je splatná v termínu na ní uvedeném.",
    ] },
    { h: "5. Storno a změna termínu", p: [
      "Klient může akci zrušit. Agentuře v tom případě náleží odstupné ve výši 10 %, 25 %, 60 % nebo 80 % z celkové sjednané ceny akce podle doby zbývající do konání; konkrétní lhůty pro každé pásmo jsou uvedeny v objednávce.",
      "Již vynaložené a nevratné náklady na dodavatele se nezapočítávají dvakrát. Zruší-li akci agentura, vrátí klientovi uhrazené částky snížené o prokazatelně nevratné náklady, které nezpůsobila.",
    ] },
    { h: "6. Spotřebitel a právo na odstoupení", p: [
      "Je-li klient spotřebitel a smlouva je uzavřena na dálku, nemá podle občanského zákoníku právo odstoupit od smlouvy do 14 dnů, jde-li o službu využití volného času poskytovanou v určeném termínu (například ples, oslava, festival). Klient bere před uzavřením smlouvy tuto informaci na vědomí. Právo zrušit akci za podmínek čl. 5 tím není dotčeno.",
      "Spotřebitel má dále práva z vadného plnění a jiná práva dle zákona, která tyto podmínky nevylučují.",
    ] },
    { h: "7. Odpovědnost pořadatele", p: [
      "Není-li v objednávce uvedeno jinak, je pořadatelem akce klient. Pořadatel odpovídá za povolení, souhlasy vlastníka prostoru, hudební licence (OSA, Intergram), požární, zdravotní a bezpečnostní zajištění. Agentura tyto činnosti na základě objednávky koordinuje nebo zajišťuje přes dodavatele a výslovně se uvádí, které z nich přebírá.",
      "Agentura neodpovídá za škodu způsobenou okolnostmi vylučujícími odpovědnost (vyšší moc, zásah úřadů, nepříznivé počasí u venkovních akcí) ani za jednání hostů.",
    ] },
    { h: "8. Reklamace", p: [
      `Vady poskytnuté služby oznamte bez zbytečného odkladu na ${OPERATOR.email}, ideálně během akce nebo ihned po ní, s popisem a podklady (fotky, záznam). Reklamaci vyřídíme bez zbytečného odkladu, nejpozději do 30 dnů, pokud se nedohodneme na delší lhůtě. O vyřízení vydáme potvrzení.`,
    ] },
    { h: "9. Osobní údaje a fotografie", p: [
      "Osobní údaje zpracováváme podle Zásad ochrany osobních údajů VeVit Events. Jsou-li na akci pořizovány fotografie nebo video, informují o tom pořadatel a agentura hosty předem (oznámení u vstupu nebo v pozvánce).",
    ] },
    { h: "10. Řešení sporů", p: [
      `Vztahy se řídí právem České republiky. Spotřebitel se může obrátit na subjekt mimosoudního řešení sporů: ${COI}. Dozor vykonává také ${COI.split(",")[0]}.`,
    ] },
    { h: "11. Závěrečná ustanovení", p: [
      "Tyto podmínky mohou být v objednávce upraveny odchylně; odchylné ujednání má přednost. Změny podmínek se na již uzavřené smlouvy nevztahují.",
    ] },
  ],
};

export const EVENTS_PRIVACY: EventsLegalDoc = {
  title: "Zásady ochrany osobních údajů VeVit Events",
  lead: "Jaké údaje při poptávce a spolupráci zpracováváme, proč a jak dlouho.",
  updated: "Platné od 1. 1. 2027, verze 1.0",
  sections: [
    { h: "Správce", p: [`${OPERATOR_FULL} Kontakt: ${OPERATOR.email}.`] },
    { h: "Jaké údaje zpracováváme", p: [
      "Z poptávky: jméno a příjmení, e-mail, telefon (nepovinný), typ akce, termín, lokalita, počet hostů, orientační rozpočet a vaše zpráva. Ze spolupráce také fakturační údaje a údaje potřebné k zajištění akce (například dietní požadavky, jsou-li je klient sdělí).",
    ] },
    { h: "Účel a právní základ", p: [
      "Vyřízení poptávky a jednání o smlouvě na vaši žádost (čl. 6 odst. 1 písm. b GDPR). Plnění smlouvy o akci (písm. b). Účetní a daňové povinnosti (písm. c). Ochrana našich právních nároků (písm. f, oprávněný zájem). Zasílání obchodních sdělení jen se souhlasem nebo v rozsahu povoleném zákonem.",
    ] },
    { h: "Doba uložení", p: [
      "Poptávka bez objednávky: nejdéle 12 měsíců od posledního kontaktu. Údaje ze smlouvy a daňové doklady: po dobu stanovenou zákonem (obvykle 10 let). Údaje k ochraně nároků: po dobu promlčecí lhůty.",
    ] },
    { h: "Komu údaje předáváme", p: [
      "Dodavatelům akce (například catering, technika, místo konání) jen v rozsahu nezbytném pro zajištění objednané akce. Poskytovatelům IT služeb (e-mail, hosting) a účetní, kteří zpracovávají údaje na základě smlouvy. Údaje neprodáváme.",
    ] },
    { h: "Vaše práva", p: [
      `Máte právo na přístup, opravu, výmaz, omezení zpracování, přenositelnost a právo vznést námitku. Žádost pošlete na ${OPERATOR.email}. Můžete podat stížnost u dozorového úřadu: ${UOOU}.`,
    ] },
    { h: "Fotografie a video z akcí", p: [
      "Pořizují-li se na akci záznamy, informujeme o tom hosty předem a u vstupu. Záznamy z akce slouží primárně pořadateli a účastníkům. Použití záznamů v propagaci agentury je možné jen se souhlasem zachycených osob nebo u záběrů, kde to zákon dovoluje.",
    ] },
    { h: "Cookies", p: ["Stránka používá jen nezbytné úložiště prohlížeče. Měření návštěvnosti (Cloudflare Web Analytics, bez cookies) zapneme jen s vaším souhlasem v cookie liště; marketingové cookies nepoužíváme. Podrobnosti jsou v Zásadách cookies na vevit.cz/pravni/cookies, obecné zásady ochrany osobních údajů VeVit na vevit.cz/pravni/ochrana-osobnich-udaju."] },
  ],
};

export function EventsLegal({ doc }: { doc: EventsLegalDoc }) {
  return (
    <main className="ev-shell ev-legal">
      <header className="ev-header">
        <a className="ev-brand" href="/events" aria-label="VeVit Events — domů">
          <span className="ev-brand-type"><strong>VeVit</strong><em>Events</em></span>
        </a>
        <a className="ev-header-cta" href="/events">Zpět na Events</a>
      </header>
      <article className="ev-pad ev-legal-body">
        <p className="ev-kicker">{doc.updated}</p>
        <h1>{doc.title}</h1>
        <p className="ev-legal-lead">{doc.lead}</p>
        {doc.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p.map((t) => <p key={t}>{t}</p>)}
          </section>
        ))}
        <p className="ev-legal-op">{OPERATOR_LINE}</p>
      </article>
    </main>
  );
}
