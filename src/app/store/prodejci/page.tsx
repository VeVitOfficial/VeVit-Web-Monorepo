import Link from "next/link";
import { Icon } from "@/components/store/icon";
import { SellerApplyForm } from "@/components/store/seller-apply-form";

export const metadata = {
  title: "Prodávejte přes VeVit Store",
  description: "Vyrábíte svíčky, mýdla nebo jiné zboží a nechcete řešit logistiku a faktury? Postaráme se o platby, balení, dopravu i doklady.",
};

const STEPS = [
  { icon: "mail", title: "1. Pošlete žádost", text: "Vyplníte krátký formulář o sobě a produktu. Trvá to pár minut." },
  { icon: "policy", title: "2. Posoudíme ji", text: "Ozveme se do 3 pracovních dnů, domluvíme podmínky, cenu a způsob odeslání zboží." },
  { icon: "storefront", title: "3. Prodáváme za vás", text: "Produkt dáme do obchodu, vyřešíme platbu, objednávky a komunikaci se zákazníky." },
  { icon: "local_shipping", title: "4. Vy jen zabalíte", text: "Zásilku předáte nebo pošleme kurýra. Dopravu, doklady a vrácení řešíme my." },
];

const WE_DO = [
  "Online platby od zákazníků",
  "Faktury a evidence prodejů",
  "Zásilkovna a další doprava",
  "Komunikace se zákazníky a reklamace",
];

export default function SellersPage() {
  return (
    <main className="sf-main" id="main-content">
      <section className="sf-seller-hero" aria-labelledby="seller-title">
        <p className="sf-eyebrow">Pro malé prodejce a výrobce</p>
        <h1 id="seller-title">Vyrábějte. Prodej a papíry necháte na nás.</h1>
        <p>Domácí svíčky, mýdla, marmelády nebo řemesla. VeVit Store se postará o prodej, platby, dopravu i doklady, abyste se mohli věnovat tomu, co umíte.</p>
        <a className="sf-btn sf-btn--buy sf-btn--lg" href="#zadost">Registrovat produkt</a>
      </section>

      <section className="sf-section" aria-labelledby="steps-title">
        <div className="sf-section__head"><h2 id="steps-title">Jak to funguje</h2></div>
        <ol className="sf-seller-steps">
          {STEPS.map((step) => (
            <li key={step.title}>
              <Icon name={step.icon} />
              <b>{step.title}</b>
              <span>{step.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="sf-section sf-seller-cols" aria-labelledby="we-do-title">
        <div>
          <h2 id="we-do-title">Co za vás vyřešíme</h2>
          <ul className="sf-seller-list">
            {WE_DO.map((item) => <li key={item}><Icon name="check_circle" /> {item}</li>)}
          </ul>
        </div>
        <div>
          <h2>Podmínky</h2>
          <p>Konkrétní provizi a výplatu domluvíme individuálně podle produktu, než cokoli zveřejníme. Žádost vás k ničemu nezavazuje.</p>
          <p>U potravin, kosmetiky a dětských výrobků musí být splněné zákonné požadavky na bezpečnost a označení. Pomůžeme se zorientovat.</p>
          <p>Máte dotaz dřív, než pošlete žádost? Napište nám přes <Link href="/cs/store/contact.php">kontakt</Link>.</p>
        </div>
      </section>

      <section className="sf-section" id="zadost" aria-labelledby="apply-title">
        <div className="sf-section__head"><h2 id="apply-title">Registrace produktu</h2></div>
        <SellerApplyForm />
      </section>
    </main>
  );
}
