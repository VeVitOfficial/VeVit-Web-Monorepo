"use client";

// VeVit Events — samostatná landing page (styl „Electric stagecraft“: papírové
// pozadí, ink černá, zelená #3b8538, velká typografie, cue labely) doplněný
// o barevné akcenty jednotlivých typů akcí (stejné jako v klientských
// prezentacích). Obsah je česky; stránka není přeložená. Fotky nejsou →
// vizuály jsou CSS (světelné paprsky, lístky, značka V). Prezentace ke stažení
// generuje scripts/events-pdf/build.mjs do public/events/. Poptávkový formulář
// je zatím jen front-end (nic neodesílá), viz poznámku u formuláře.
import { HONEYPOT_STYLE, sendContact } from "@/lib/contact-client";
import { CookieSettingsButton } from "@/components/consent/site-consent";
import { useState } from "react";
import { OPERATOR_FULL } from "@/lib/operator";

// ── ikony (lucide cesty, inline — žádná nová závislost) ──────────────────
function Ico({ d, size = 16, filled = false }: { d: React.ReactNode; size?: number; filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"}
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {d}
    </svg>
  );
}
const IcoArrowUpRight = ({ size = 16 }: { size?: number }) => <Ico size={size} d={<><path d="M7 7h10v10" /><path d="M7 17 17 7" /></>} />;
const IcoArrowDownRight = ({ size = 16 }: { size?: number }) => <Ico size={size} d={<><path d="m7 7 10 10" /><path d="M17 7v10H7" /></>} />;
const IcoMoveRight = ({ size = 16 }: { size?: number }) => <Ico size={size} d={<><path d="M18 8 22 12 18 16" /><path d="M2 12h20" /></>} />;
const IcoCheck = ({ size = 16 }: { size?: number }) => <Ico size={size} d={<path d="M20 6 9 17l-5-5" />} />;
const IcoChevronRight = ({ size = 16 }: { size?: number }) => <Ico size={size} d={<path d="m9 18 6-6-6-6" />} />;
const IcoPlus = ({ size = 16 }: { size?: number }) => <Ico size={size} d={<><path d="M5 12h14" /><path d="M12 5v14" /></>} />;
const IcoMail = ({ size = 16 }: { size?: number }) => <Ico size={size} d={<><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></>} />;
const IcoMapPin = ({ size = 16 }: { size?: number }) => <Ico size={size} d={<><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></>} />;
const IcoClock = ({ size = 16 }: { size?: number }) => <Ico size={size} d={<><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>} />;
const IcoMenu = ({ size = 22 }: { size?: number }) => <Ico size={size} d={<><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="18" y2="18" /></>} />;
const IcoX = ({ size = 22 }: { size?: number }) => <Ico size={size} d={<path d="M18 6 6 18M6 6l12 12" />} />;
const IcoSparkles = ({ size = 16 }: { size?: number }) => (
  <Ico size={size} d={<><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z" /></>} />
);

// Značka V — dvě svahované paprsky s aperturou (z návrhu VeVit Events).
function VMARK({ className, size = 32 }: { className?: string; size?: number }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 44 44" aria-hidden="true">
      <path d="M5 8h8l9 22 9-22h8L26 36h-8L5 8Z" fill="currentColor" />
      <path d="M14 8h7l5 12-4 8-8-20Z" fill="#b8ddae" />
    </svg>
  );
}

// ── obsah (z návrhu; koncepty jsou záměrně modelové, ne realizované akce) ─
const services = [
  { number: "01", title: "Event planning", eyebrow: "Od nápadu po harmonogram", copy: "Ujasníme si, co má vaše akce říct, komu má sloužit a co se musí stát, aby vše drželo pohromadě.", items: ["Koncept a dramaturgie", "Rozpočet a časový plán", "Výběr a zajištění prostoru"] },
  { number: "02", title: "Event production", eyebrow: "Produkce, která myslí dopředu", copy: "Poskládáme dodavatele, techniku a provoz do jednoho přehledného plánu, který funguje i v den D.", items: ["Zvuk, světla a projekce", "Dodavatelský plán", "Technické a provozní zajištění"] },
  { number: "03", title: "Vizuální stránka", eyebrow: "Atmosféra má svůj scénář", copy: "Navrhneme vizuální jazyk prostoru — od barev a dekorací po světelný moment, který si hosté zapamatují.", items: ["Dekorace a tematický design", "Scénografie a branding", "Moodboard a návrh prostoru"] },
  { number: "04", title: "Program a zábava", eyebrow: "Co se bude dít, když se otevřou dveře", copy: "Program stavíme podle energie hostů, rytmu večera a toho, co dává smysl právě vašemu publiku.", items: ["DJ, moderátor a vystoupení", "Aktivace a doprovodný program", "Časování a dramaturgie večera"] },
  { number: "05", title: "Koordinace akcí", eyebrow: "Klid v zákulisí", copy: "V den akce držíme komunikaci, čas a návaznosti tak, abyste si mohli užít to, co jste pomohli vytvořit.", items: ["Koordinace na místě", "Komunikace s dodavateli", "Řešení změn a provozních situací"] },
];

const eventTypes = [
  { index: "A", title: "Maturitní plesy", copy: "Večer, který patří celé třídě — od prvního nástupu po poslední tanec.", color: "#d4a63a" },
  { index: "B", title: "Firemní akce", copy: "Setkání, které není jen položka v kalendáři, ale důvod být spolu.", color: "#4aa3a0" },
  { index: "C", title: "Soukromé oslavy", copy: "Osobní momenty s prostorem pro emoci, detail i překvapení.", color: "#e5735c" },
  { index: "D", title: "Komunitní akce", copy: "Formáty, které přirozeně propojí lidi kolem společného tématu.", color: "#7a6bd6" },
  { index: "E", title: "Festivaly a veřejné akce", copy: "Od prvního návštěvníka po poslední světlo — s jasným provozem v pozadí.", color: "#f08a24" },
  { index: "F", title: "Afterparty", copy: "Pokračování večera, které drží energii až do rána — hudba, světla i bezpečný provoz.", color: "#5fb85a" },
];

// Klientské prezentace (PDF, 8 slidů) — soubory v public/events/.
const decks = [
  { slug: "01-obecny-prehled-sluzeb", title: "Obecný přehled služeb", note: "Co zajišťujeme a jak spolupracujeme", color: "#3b8538" },
  { slug: "02-maturitni-a-spolecenske-plesy", title: "Maturitní a společenské plesy", note: "Pro výbory, školy a spolky", color: "#d4a63a" },
  { slug: "03-firemni-akce-a-vecirky", title: "Firemní akce a večírky", note: "Konference, teambuildingy, setkání", color: "#4aa3a0" },
  { slug: "04-soukrome-oslavy-a-rodinne-akce", title: "Soukromé oslavy a rodinné akce", note: "Narozeniny, výročí, tematické oslavy", color: "#e5735c" },
  { slug: "05-festivaly-a-verejne-akce", title: "Festivaly a veřejné akce", note: "Pro obce, instituce a spolky", color: "#f08a24" },
  { slug: "06-komunitni-a-networkingove-akce", title: "Komunitní a networkingové akce", note: "Meetupy, workshopy, menší konference", color: "#7a6bd6" },
];

const IcoDownload = ({ size = 16 }: { size?: number }) => <Ico size={size} d={<><path d="M12 15V3" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></>} />;

const concepts = [
  { id: "ples", title: "Noc, co má svůj moment", type: "Maturitní ples", capacity: "cca 250 hostů", audience: "Střední škola / maturitní ročník", visual: "Tmavý sál, hluboká zelená, teplé slonovinové světlo a geometrická světelná brána.", accent: "#28632b", summary: "Elegantní ples s moderní scénografií, který dá třídě společný obraz a večeru přirozený rytmus.", programme: "Slavnostní nástup, šerpování, krátký třídní film, taneční bloky a večerní DJ set.", organisation: "Příprava scénáře, návrh prostoru, technický rider, koordinace školy, moderátora a dodavatelů.", budget: "Rozpočtová kategorie: střední až vyšší podle prostoru a technického rozsahu." },
  { id: "firma", title: "After hours / together", type: "Firemní večírek", capacity: "cca 100 hostů", audience: "Menší tým / firma", visual: "Industriální prostor, černá ocel, měkké zelené světlo a centrální světelná instalace.", accent: "#3b4a3b", summary: "Večerní firemní event, který přirozeně střídá setkání, dobré jídlo a momenty, o kterých se mluví druhý den.", programme: "Příchod s welcome drinkem, krátké vystoupení, networking, večeře a hudební část.", organisation: "Jeden produkční plán pro prostor, catering, techniku, program a hladký průběh večera.", budget: "Rozpočtová kategorie: střední; záleží na venue, cateringu a programu." },
  { id: "festival", title: "Sousedství v pohybu", type: "Komunitní festival", capacity: "cca 500 návštěvníků", audience: "Komunita / městská část / spolek", visual: "Lehká modulární stage, zelené vlajky, přírodní materiály a otevřený park při zlaté hodině.", accent: "#4f7f4c", summary: "Menší venkovní festival postavený na lokální energii, otevřeném prostoru a programu pro různé generace.", programme: "Lokální hudba, dílny, komunitní stage, food zóna a klidová místa pro setkávání.", organisation: "Zónování areálu, návštěvnický tok, stage management, dodavatelé a plán mokré varianty.", budget: "Rozpočtová kategorie: střední až vyšší podle programu, infrastruktury a lokality." },
];

const process = [
  ["01", "Posloucháme", "Začínáme u představy, cíle a lidí, pro které akci připravujete."],
  ["02", "Skládáme", "Překládáme nápad do konceptu, programu, prostoru, rozpočtu a termínů."],
  ["03", "Zajišťujeme", "Propojíme správné části produkce a hlídáme, aby do sebe zapadly."],
  ["04", "Držíme průběh", "V den akce jsme oporou v zákulisí, abyste mohli být přítomní před ním."],
] as const;

function SectionLabel({ number, children, light = false }: { number: string; children: React.ReactNode; light?: boolean }) {
  return <p className={`ev-label ${light ? "is-light" : ""}`}><span>{number}</span>{children}</p>;
}

export function EventsPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeConcept, setActiveConcept] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [started] = useState(() => Date.now());
  // Poptávka → /home/api/contact (Resend → info@vevit.cz, Reply-To = e-mail zájemce).
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fields: Record<string, string> = {};
    new FormData(form).forEach((value, key) => { fields[key] = String(value); });
    setSending(true);
    setError("");
    const result = await sendContact("events", fields, started);
    setSending(false);
    if (result.ok) { form.reset(); setSubmitted(true); }
    else setError(result.message || "Poptávku se nepodařilo odeslat. Zkuste to prosím znovu, nebo napište na info@vevit.cz.");
  };

  return (
    <main id="ev-top" className="ev-shell">
      <div className="ev-topline"><span>VEVIT / EVENTS</span><span>Praha &amp; okolí · Česká republika</span></div>
      <header className="ev-header">
        <a className="ev-brand" href="#ev-top" aria-label="VeVit Events — domů">
          <VMARK size={32} />
          <span className="ev-brand-type"><strong>VeVit</strong><em>Events</em></span>
        </a>
        <nav id="ev-nav" className={`ev-nav ${menuOpen ? "is-open" : ""}`} aria-label="Hlavní navigace">
          <a href="#ev-sluzby" onClick={closeMenu}>Služby</a>
          <a href="#ev-akce" onClick={closeMenu}>Typy akcí</a>
          <a href="#ev-koncepty" onClick={closeMenu}>Naše koncepty</a>
          <a href="#ev-prezentace" onClick={closeMenu}>Prezentace</a>
          <a href="#ev-o-nas" onClick={closeMenu}>O nás</a>
          <a href="#ev-kontakt" onClick={closeMenu}>Kontakt</a>
        </nav>
        <a className="ev-header-cta" href="#ev-kontakt">Naplánovat akci <IcoArrowUpRight size={15} /></a>
        <button className="ev-menu-toggle" aria-expanded={menuOpen} aria-controls="ev-nav" onClick={() => setMenuOpen((v) => !v)}>
          <span className="ev-sr">{menuOpen ? "Zavřít menu" : "Otevřít menu"}</span>
          {menuOpen ? <IcoX /> : <IcoMenu />}
        </button>
      </header>

      <section className="ev-hero" aria-labelledby="ev-hero-title">
        <div className="ev-hero-copy">
          <SectionLabel number="00 / 01">Event production with a point of view</SectionLabel>
          <h1 id="ev-hero-title">Vy tvoříte<br /><span>představu.</span><br />My jí dáváme podobu.</h1>
          <p className="ev-lede">Od prvního nápadu až po posledního hosta. Plánujeme, připravujeme a organizujeme akce, na které se nezapomíná.</p>
          <div className="ev-actions">
            <a className="ev-btn ev-btn-green" href="#ev-kontakt">Naplánovat akci <IcoArrowUpRight size={17} /></a>
            <a className="ev-textlink" href="#ev-koncepty">Prohlédnout naše koncepty <IcoMoveRight size={17} /></a>
          </div>
          <div className="ev-footnote"><span className="ev-dot" />Nová eventová agentura pod značkou VeVit</div>
        </div>
        <div className="ev-hero-visual">
          <div className="ev-hero-panel" aria-hidden="true">
            <i className="ev-beam b1" /><i className="ev-beam b2" /><i className="ev-beam b3" /><i className="ev-beam b4" />
            <i className="ev-ring r1" /><i className="ev-ring r2" /><i className="ev-ring r3" />
            <VMARK className="ev-hero-mark" size={150} />
            <span className="ev-hero-word">EVENTS</span>
            <i className="ev-conf c1" /><i className="ev-conf c2" /><i className="ev-conf c3" /><i className="ev-conf c4" /><i className="ev-conf c5" /><i className="ev-conf c6" />
          </div>
          <div className="ev-ticket t1" aria-hidden="true"><b>ADMIT ONE</b><span>Maturitní ples</span><em>Nº 001</em></div>
          <div className="ev-ticket t2" aria-hidden="true"><b>VIP</b><span>After hours</span><em>Nº 042</em></div>
          <div className="ev-stamp">V<br /><span>Events</span></div>
          <div className="ev-caption"><span>01 / Visual direction</span><span>Look closer <IcoArrowDownRight size={15} /></span></div>
        </div>
      </section>

      <div className="ev-marquee" aria-hidden="true">
        <div className="ev-marquee-track">
          {[0, 1].map((k) => (
            <span key={k}>
              {eventTypes.map((t) => <span key={t.title} style={{ "--c": t.color } as React.CSSProperties}><i />{t.title}</span>)}
            </span>
          ))}
        </div>
      </div>

      <section className="ev-pad ev-intro" id="ev-o-nas" aria-labelledby="ev-intro-title">
        <div className="ev-intro-aside"><SectionLabel number="01 / 07">Kdo jsme</SectionLabel><span className="ev-vertical">VeVit Events / 2026</span></div>
        <div className="ev-intro-main">
          <p className="ev-kicker">Není to jen datum v kalendáři.</p>
          <h2 id="ev-intro-title">Je to způsob, jak se lidé <span>potkají.</span></h2>
          <div className="ev-intro-grid">
            <p>VeVit Events je nově vznikající eventová agentura pod značkou VeVit. Pomáháme dát tvar akcím, které mají být dobře připravené, přirozené a vaše.</p>
            <p>Nezačínáme u hotového balíčku. Začínáme u otázky, co má vaše akce znamenat — a teprve potom skládáme prostor, program, lidi a rytmus celého dne.</p>
          </div>
          <a className="ev-textlink ev-darklink" href="#ev-kontakt">Řekněte nám, co chystáte <IcoMoveRight size={17} /></a>
        </div>
      </section>

      <section className="ev-pad ev-services" id="ev-sluzby" aria-labelledby="ev-services-title">
        <div className="ev-headrow"><SectionLabel number="02 / 07">Co děláme</SectionLabel><span className="ev-sidenote">Od prvního briefu po poslední světlo</span></div>
        <div className="ev-sv-head"><h2 id="ev-services-title">Jeden tým pro celý <span>obraz.</span></h2><p>Vyberte si, s čím potřebujete pohnout. Nebo nám nechte poskládat celou produkci.</p></div>
        <div className="ev-sv-list">
          {services.map((s) => (
            <article className="ev-sv-row" key={s.number}>
              <span className="ev-sv-num">{s.number}</span>
              <div className="ev-sv-title"><span>{s.eyebrow}</span><h3>{s.title}</h3></div>
              <p>{s.copy}</p>
              <ul>{s.items.map((item) => <li key={item}><IcoCheck size={14} />{item}</li>)}</ul>
              <span className="ev-sv-arrow"><IcoArrowUpRight size={22} /></span>
            </article>
          ))}
        </div>
      </section>

      <section className="ev-pad ev-types" id="ev-akce" aria-labelledby="ev-types-title">
        <div className="ev-types-intro">
          <SectionLabel number="03 / 07" light>Pro koho</SectionLabel>
          <h2 id="ev-types-title">Každá akce má<br /><span>svůj rytmus.</span></h2>
          <p>Od studentského večera po festival pro celé okolí. Rozsah se mění, pozornost k detailu ne.</p>
        </div>
        <div className="ev-types-list">
          {eventTypes.map((t) => (
            <a className="ev-type" style={{ "--c": t.color } as React.CSSProperties} href="#ev-kontakt" key={t.title}>
              <span className="ev-type-idx">{t.index}</span>
              <h3>{t.title}</h3>
              <p>{t.copy}</p>
              <span className="ev-type-arrow"><IcoChevronRight size={19} /></span>
            </a>
          ))}
        </div>
      </section>

      <section className="ev-pad ev-concepts" id="ev-koncepty" aria-labelledby="ev-concepts-title">
        <div className="ev-headrow"><SectionLabel number="04 / 07">Naše koncepty</SectionLabel><span className="ev-sidenote">Podívejte se, jak přemýšlíme o eventech</span></div>
        <div className="ev-co-head"><div><h2 id="ev-concepts-title">Nápad je začátek.<br /><span>Koncept je směr.</span></h2></div><p>Podívejte se, jak přemýšlíme o eventech a jaké zážitky dokážeme navrhnout. Nejde o realizované akce.</p></div>
        <div className="ev-co-grid">
          {concepts.map((c) => (
            <article className="ev-co-card" key={c.id}>
              <div className="ev-co-visual" style={{ background: c.accent }} role="img" aria-label={`${c.type} – vizuální směr modelového konceptu`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- ilustrační stock foto (CC0, rawpixel), bez optimalizátoru (Vercel image limit) */}
                <img className="ev-co-photo" src={`/events/koncept-${c.id}.webp`} alt="" width={960} height={640} loading="lazy" decoding="async" />
                <VMARK className="ev-co-mark" size={64} />
                <span className="ev-co-tag">Modelový koncept – nerealizovaná akce</span>
              </div>
              <div className="ev-co-body">
                <div className="ev-co-meta"><span>{c.type}</span><span>{c.capacity}</span></div>
                <h3>{c.title}</h3>
                <p>{c.summary}</p>
                <button className="ev-co-toggle" aria-expanded={activeConcept === c.id} onClick={() => setActiveConcept(activeConcept === c.id ? null : c.id)}>
                  {activeConcept === c.id ? "Skrýt detail" : "Otevřít detail"}<IcoPlus size={17} />
                </button>
                {activeConcept === c.id && (
                  <div className="ev-co-detail">
                    <div><b>Pro koho</b><span>{c.audience}</span></div>
                    <div><b>Vizuální směr</b><span>{c.visual}</span></div>
                    <div><b>Program</b><span>{c.programme}</span></div>
                    <div><b>Organizace</b><span>{c.organisation}</span></div>
                    <div><b>Rozpočet</b><span>{c.budget}</span></div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
        <p className="ev-honesty"><IcoSparkles size={18} /> Všechny koncepty na této stránce jsou záměrně označené jako nerealizované. Jakmile přibydou skutečné akce, oddělíme je od návrhové práce stejnou transparentností.</p>
      </section>

      <section className="ev-pad ev-decks" id="ev-prezentace" aria-labelledby="ev-decks-title">
        <div className="ev-headrow"><SectionLabel number="05 / 07">Prezentace ke stažení</SectionLabel><span className="ev-sidenote">PDF · 8 slidů · česky</span></div>
        <div className="ev-co-head"><div><h2 id="ev-decks-title">Pro každý typ akce<br /><span>vlastní prezentace.</span></h2></div><p>Služby, průběh spolupráce, na co se zaměřujeme a jak vypadají podmínky. Stáhněte si tu, která sedí vaší akci, nebo ji pošlete výboru či kolegům.</p></div>
        <div className="ev-deck-grid">
          {decks.map((d) => (
            <a className="ev-deck" key={d.slug} href={`/events/${d.slug}.pdf`} target="_blank" rel="noopener" download style={{ "--c": d.color } as React.CSSProperties}>
              <span className="ev-deck-cover">
                {/* eslint-disable-next-line @next/next/no-img-element -- statický náhled 720 px, bez optimalizátoru (Vercel image limit) */}
                <img src={`/events/${d.slug}.webp`} alt="" width={720} height={405} loading="lazy" decoding="async" />
              </span>
              <span className="ev-deck-body">
                <span className="ev-deck-title">{d.title}</span>
                <span className="ev-deck-note">{d.note}</span>
                <span className="ev-deck-dl"><IcoDownload size={16} /> Stáhnout PDF <small>8 slidů</small></span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="ev-pad ev-process" aria-labelledby="ev-process-title">
        <div className="ev-pr-copy">
          <SectionLabel number="06 / 07">Jak spolupracujeme</SectionLabel>
          <h2 id="ev-process-title">Méně chaosu.<br /><span>Více prostoru.</span></h2>
          <p>Dobrá produkce není vidět. Je cítit v tom, že věci navazují, lidé vědí, co mají dělat, a vy se můžete soustředit na své hosty.</p>
          <a className="ev-btn ev-btn-dark" href="#ev-kontakt">Pojďme to poskládat <IcoArrowUpRight size={17} /></a>
        </div>
        <div className="ev-pr-steps">
          {process.map(([n, title, copy]) => (
            <div className="ev-pr-step" key={n}><span>{n}</span><div><h3>{title}</h3><p>{copy}</p></div></div>
          ))}
        </div>
      </section>

      <section className="ev-pad ev-contact" id="ev-kontakt" aria-labelledby="ev-contact-title">
        <div className="ev-co-intro">
          <SectionLabel number="07 / 07" light>Kontakt</SectionLabel>
          <h2 id="ev-contact-title">Řekněte nám,<br /><span>co chystáte.</span></h2>
          <p>Nemusíte mít hotový brief. Stačí představa, termín nebo otázka. Ozveme se s prvním směrem, jak se na to můžeme podívat.</p>
          <div className="ev-co-details">
            <div><IcoMail size={17} /><span>info@vevit.cz</span></div>
            <div><IcoMapPin size={17} /><span>Praha a okolí / Česká republika</span></div>
            <div><IcoClock size={17} /><span>Ozveme se obvykle do dvou pracovních dnů</span></div>
          </div>
        </div>
        <div className="ev-form">
          {submitted ? (
            <div className="ev-ok">
              <div className="ev-ok-ico"><IcoCheck size={23} /></div>
              <h3>Poptávka dorazila.</h3>
              <p>Děkujeme. Projdeme zadání a ozveme se obvykle do dvou pracovních dnů na e-mail, který jste uvedli.</p>
              <button className="ev-textlink" onClick={() => setSubmitted(false)}>Poslat další poptávku <IcoMoveRight size={17} /></button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="ev-f-head"><span>Poptávkový brief</span><span>01 / 01</span></div>
              <div aria-hidden="true" style={HONEYPOT_STYLE}><label>Web <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" /></label></div>
              <div className="ev-f-grid">
                <label>Jméno a příjmení<input required name="name" placeholder="Jak vám říkáme?" /></label>
                <label>E-mail<input required type="email" name="email" placeholder="kam@mamepsat.cz" /></label>
                <label>Telefon <small>nepovinné</small><input type="tel" name="phone" placeholder="+420 ..." /></label>
                <label>Typ akce
                  <select required name="type" defaultValue="">
                    <option value="" disabled>Vyberte typ akce</option>
                    <option>Maturitní ples</option>
                    <option>Firemní akce</option>
                    <option>Soukromá oslava</option>
                    <option>Komunitní akce</option>
                    <option>Festival / veřejná akce</option>
                    <option>Afterparty</option>
                    <option>Jiné</option>
                  </select>
                </label>
                <label>Termín<input type="text" name="date" placeholder="Měsíc nebo konkrétní datum" /></label>
                <label>Lokalita<input type="text" name="location" placeholder="Praha, okolí..." /></label>
                <label>Počet hostů<input type="number" min={1} name="guests" placeholder="Přibližně" /></label>
                <label>Orientační rozpočet
                  <select name="budget" defaultValue="">
                    <option value="" disabled>Vyberte kategorii</option>
                    <option>Do 50 000 Kč</option>
                    <option>50 000–150 000 Kč</option>
                    <option>150 000–300 000 Kč</option>
                    <option>300 000 Kč a více</option>
                    <option>Zatím nevím</option>
                  </select>
                </label>
              </div>
              <label className="ev-f-full">Představa o akci<textarea required name="message" rows={4} placeholder="Co má být na akci nejdůležitější?" /></label>
              <p className="ev-consent">
                Odesláním poptávky bereme vaše údaje na vědomí pouze k vyřízení poptávky a jednání o spolupráci. Správce, účel, dobu uložení a vaše práva najdete v <a href="/events/ochrana-osobnich-udaju">zásadách ochrany osobních údajů</a>.
              </p>
              <button className="ev-btn ev-btn-green" type="submit" disabled={sending}>{sending ? "Odesílám…" : "Odeslat poptávku"} <IcoArrowUpRight size={17} /></button>
              {error ? <p className="ev-f-note ev-f-error" role="alert">{error}</p> : <p className="ev-f-note">Poptávka je nezávazná. Odpovíme obvykle do dvou pracovních dnů.</p>}
            </form>
          )}
        </div>
      </section>

      <footer className="ev-footer">
        <div className="ev-ft-top">
          <a className="ev-brand is-reversed" href="#ev-top" aria-label="VeVit Events — domů">
            <VMARK size={28} />
            <span className="ev-brand-type"><strong>VeVit</strong><em>Events</em></span>
          </a>
          <p>Akce s jasným plánem<br />a vlastním rukopisem.</p>
          <a className="ev-ft-up" href="#ev-top">Zpět nahoru <IcoArrowUpRight size={17} /></a>
        </div>
        <div className="ev-ft-legal">
          <span>{OPERATOR_FULL}</span>
          <span><a href="/events/podminky">Obchodní podmínky</a> · <a href="/events/ochrana-osobnich-udaju">Ochrana osobních údajů</a> · <a href="/pravni">Právní informace</a> · <a href="/pravni/cookies">Cookies</a> · <CookieSettingsButton locale="cs" /></span>
        </div>
        <div className="ev-ft-bottom">
          <span>© 2026 VeVit Events / VeVit</span>
          <span>Modelové koncepty jsou označeny transparentně.</span>
          <span>Web / verze 01</span>
        </div>
      </footer>
    </main>
  );
}
