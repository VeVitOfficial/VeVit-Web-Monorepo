import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { OPERATOR } from "@/lib/operator";
import { LegalText } from "@/components/legal/legal-text";
import { FREE_SHIPPING_THRESHOLD_MINOR, SHIPPING_PRICES_MINOR } from "@/lib/checkout/shipping";

// Prices come from the one shipping module so the information page can never disagree with the checkout.
const czk = (minor: number) => `${(minor / 100).toLocaleString("cs-CZ")}\u00a0Kč`;
const PICKUP_PRICE = czk(SHIPPING_PRICES_MINOR.packeta_pickup);
const ADDRESS_PRICE = czk(SHIPPING_PRICES_MINOR.address);
const FREE_FROM = czk(FREE_SHIPPING_THRESHOLD_MINOR);

type Content = { title: string; lead: string; sections: Array<{ title: string; body: string }> };
const pages: Record<string, Content> = {
  about: {
    title: "O VeVit Store",
    lead: "Moderní e-shop zaměřený na digitální a fyzické produkty s důrazem na bezpečnost, transparentnost a spokojenost zákazníka.",
    sections: [
      { title: "Bezpečnost", body: "Platby kartou zpracovává Stripe. Údaje karty se odesílají přímo do Stripe a VeVit je neukládá." },
      { title: "Transparentnost", body: "Zobrazujeme reálné ceny bez skrytých poplatků a stav objednávky ověřujeme na serveru." },
      { title: "Rychlost a podpora", body: "Digitální produkty jsou dostupné po potvrzení platby. Fyzické zboží odesíláme zpravidla do dvou pracovních dní." }
    ]
  },
  contact: {
    title: "Kontakt",
    lead: "Máte dotaz k objednávce, produktu nebo potřebujete pomoc? Napište nám na info@vevit.cz.",
    sections: [
      { title: "Doba odezvy", body: "Na e-maily odpovídáme obvykle do 24 hodin v pracovní dny." },
      { title: "Objednávky", body: "Po zaplacení obdržíte potvrzení e-mailem. U dotazu vždy uveďte číslo objednávky." },
      { title: "Faktury", body: "Fakturu zasíláme po dokončení objednávky. Potřebujete-li ji znovu nebo s firemními údaji, kontaktujte podporu." }
    ]
  },
  shipping: {
    title: "Doprava a platba",
    lead: "Fyzické produkty doručujeme po České republice a na Slovensko, digitální produkty zpřístupňujeme po potvrzení platby.",
    sections: [
      { title: "Zásilkovna: výdejní místo nebo Z-BOX", body: `Zboží si vyzvednete na výdejním místě nebo v Z-BOXu v ČR a SR, které vyberete na mapě Zásilkovny. Doprava stojí ${PICKUP_PRICE}. Na vyzvednutí vás upozorní SMS, proto při objednávce uveďte telefon.` },
      { title: "Doručení na adresu", body: `Doručení domů nebo do práce v ČR a SR stojí ${ADDRESS_PRICE}. Dopravce a doba doručení se upřesní v potvrzení objednávky.` },
      { title: "Doprava zdarma", body: `Doprava je zdarma u objednávek od ${FREE_FROM} a pro členy Premium od úrovně Silver, u obou způsobů doručení.` },
      { title: "Digitální produkty", body: "Odkaz ke stažení dostanete po potvrzení platby. Obsahuje-li košík jen digitální produkty, výběr dopravy se přeskočí." },
      { title: "Nákup na firmu", body: "V pokladně zapněte „Nakupuji na firmu“ a zadejte IČO. Název, DIČ a sídlo doplníme z registru ARES, případně je můžete vyplnit ručně. Fakturu pošleme e-mailem po zaplacení." },
      { title: "Platba", body: "Zaplatit můžete platební kartou (Visa, Mastercard, Maestro, American Express), přes Apple Pay, Google Pay nebo PayPal. Platby zpracovává Stripe. Údaje karty se odesílají přímo do Stripe a VeVit je neukládá. Apple Pay a Google Pay se nabízejí jen na zařízeních, která je podporují." }
    ]
  },
  returns: {
    title: "Vrácení a reklamace",
    lead: "Zboží můžete jako spotřebitel vrátit bez udání důvodu do 14 dnů od převzetí. Na vady máte 24 měsíců. Úplná pravidla jsou v [obchodních podmínkách](/pravni/obchodni-podminky-store) a [reklamačním řádu](/pravni/reklamacni-rad).",
    sections: [
      { title: "Jak odstoupit od smlouvy", body: `Nejrychleji přes [online formulář pro vrácení](/store/return). Jinak napište na ${OPERATOR.email} nebo na adresu ${OPERATOR.address}: číslo objednávky, jméno a že od smlouvy odstupujete. Můžete použít [vzorový formulář](/pravni/formular-odstoupeni), není to povinné. Přijetí vám potvrdíme e-mailem.` },
      { title: "Vrácení zboží a peněz", body: "Zboží pošlete zpět do 14 dnů od odstoupení; přímé náklady na vrácení nesete vy. Peníze včetně ceny nejlevnějšího způsobu dopravy vrátíme do 14 dnů od odstoupení stejnou platební metodou, nejdříve však po obdržení zboží nebo dokladu o jeho odeslání." },
      { title: "Digitální produkty", body: "U digitálního obsahu, který jsme na vaši výslovnou žádost zpřístupnili ihned po zaplacení, právo na odstoupení zaniká; souhlas s tím dáváte zaškrtnutím v pokladně." },
      { title: "Reklamace", body: "Vadu nového zboží můžete uplatnit do 24 měsíců od převzetí přes [reklamační formulář](/store/claim) nebo e-mailem. Přijetí reklamace potvrdíme a vyřídíme ji nejpozději do 30 dnů. Podrobnosti najdete v [reklamačním řádu](/pravni/reklamacni-rad)." },
      { title: "Nesouhlasíte s vyřízením?", body: "Můžete se obrátit na Českou obchodní inspekci, která řeší spotřebitelské spory mimosoudně: [adr.coi.cz](https://adr.coi.cz)." },
    ]
  }
};

// Obchodní podmínky a ochrana osobních údajů jsou společné dokumenty na /pravni (src/lib/legal).
const MOVED: Record<string, string> = {
  terms: "/cs/pravni/obchodni-podminky-store",
  privacy: "/cs/pravni/ochrana-osobnich-udaju",
};

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }) {
  const content = pages[(await params).page];
  return content ? { title: content.title, description: content.lead } : {};
}

export default async function InformationPage({ params }: { params: Promise<{ page: string }> }) {
  const page = (await params).page;
  if (MOVED[page]) permanentRedirect(MOVED[page]);
  const content = pages[page];
  if (!content) notFound();
  return <main className="store-main store-info"><p className="store-eyebrow">VeVit Store</p><h1>{content.title}</h1><p className="store-info-lead"><LegalText text={content.lead} locale="cs" /></p>{content.sections.map((section) => <section key={section.title}><h2>{section.title}</h2><p><LegalText text={section.body} locale="cs" /></p></section>)}<div className="store-actions"><Link className="store-button primary" href="/store/catalog">Přejít do katalogu</Link>{content === pages.contact ? <a className="store-button" href="mailto:info@vevit.cz">info@vevit.cz</a> : null}</div></main>;
}
