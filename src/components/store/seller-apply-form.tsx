"use client";

import { useRef, useState } from "react";
import { TurnstileField, captchaToken, resetCaptcha } from "@/components/account/auth/captcha";
import { HONEYPOT_STYLE } from "@/lib/contact-client";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CATEGORIES = [
  "Svíčky a vůně", "Jídlo a nápoje", "Kosmetika a mýdla", "Oblečení a textil", "Bižuterie a šperky",
  "Dekorace a bydlení", "Dřevo a řemesla", "Hračky a dětské zboží", "Zahrada a domácí zvířata",
  "Elektronika a příslušenství", "Jiné",
];

type Values = Record<string, string>;
const EMPTY: Values = {
  name: "", brand: "", email: "", phone: "", seller_type: "osoba", ico: "", category: "", product_name: "",
  product_description: "", price: "", quantity: "", weight: "", photos_url: "", note: "", website: "",
};

export function SellerApplyForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState("");
  const [error, setError] = useState("");
  const startedAt = useRef(Date.now());

  const set = (key: string) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setError("");
    setValues((prev) => ({ ...prev, [key]: event.target.value }));
  };

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    if (!values.name.trim() || !values.product_name.trim() || !values.product_description.trim() || !values.category) {
      setError("Vyplňte prosím všechna povinná pole.");
      return;
    }
    if (!EMAIL_RE.test(values.email.trim())) {
      setError("Zadejte platný e-mail.");
      return;
    }
    if (!consent) {
      setError("Potvrďte prosím souhlas se zpracováním údajů.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/store/api/seller-apply", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, consent, started: startedAt.current, cf_turnstile: captchaToken() }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (!res.ok || !data.ok) {
        resetCaptcha();
        setError(data.message || "Žádost se nepodařilo odeslat. Zkuste to prosím znovu.");
        return;
      }
      setDone(data.message || "Děkujeme, žádost dorazila.");
    } catch {
      resetCaptcha();
      setError("Chyba připojení. Zkuste to prosím znovu.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="sf-seller-done" role="status">
        <h2>Žádost je odeslaná</h2>
        <p>{done}</p>
        <p>Do té doby si můžete připravit kvalitní fotky produktu (světlé pozadí, denní světlo) a přibližné rozměry balíku.</p>
      </div>
    );
  }

  return (
    <form className="sf-seller-form" onSubmit={submit} noValidate>
      <fieldset>
        <legend>O vás</legend>
        <label className="sf-field">Jméno a příjmení *
          <input className="sf-input" value={values.name} onChange={set("name")} maxLength={200} autoComplete="name" required />
        </label>
        <label className="sf-field">Název značky nebo provozovny
          <input className="sf-input" value={values.brand} onChange={set("brand")} maxLength={200} placeholder="Např. Svíčky od Marie" />
        </label>
        <div className="sf-seller-form__row">
          <label className="sf-field">E-mail *
            <input className="sf-input" type="email" value={values.email} onChange={set("email")} maxLength={254} autoComplete="email" required />
          </label>
          <label className="sf-field">Telefon
            <input className="sf-input" type="tel" value={values.phone} onChange={set("phone")} maxLength={40} autoComplete="tel" />
          </label>
        </div>
        <div className="sf-seller-form__row">
          <label className="sf-field">Prodáváte jako *
            <select className="sf-input" value={values.seller_type} onChange={set("seller_type")}>
              <option value="osoba">Fyzická osoba bez IČO</option>
              <option value="osvc">OSVČ (mám IČO)</option>
              <option value="firma">Firma (s.r.o. apod.)</option>
            </select>
          </label>
          <label className="sf-field">IČO (pokud ho máte)
            <input className="sf-input" inputMode="numeric" value={values.ico} onChange={set("ico")} maxLength={12} />
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend>Produkt</legend>
        <div className="sf-seller-form__row">
          <label className="sf-field">Kategorie *
            <select className="sf-input" value={values.category} onChange={set("category")} required>
              <option value="">Vyberte…</option>
              {CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
          </label>
          <label className="sf-field">Název produktu *
            <input className="sf-input" value={values.product_name} onChange={set("product_name")} maxLength={200} required />
          </label>
        </div>
        <label className="sf-field">Popis produktu *
          <textarea className="sf-input" rows={5} value={values.product_description} onChange={set("product_description")} maxLength={3000}
            placeholder="Z čeho je vyrobený, velikost, varianty, jak ho vyrábíte, čím je výjimečný." required />
        </label>
        <div className="sf-seller-form__row">
          <label className="sf-field">Představa o prodejní ceně (Kč)
            <input className="sf-input" inputMode="numeric" value={values.price} onChange={set("price")} maxLength={12} />
          </label>
          <label className="sf-field">Kolik kusů měsíčně zvládnete
            <input className="sf-input" value={values.quantity} onChange={set("quantity")} maxLength={60} placeholder="Např. 50" />
          </label>
        </div>
        <label className="sf-field">Rozměry a hmotnost zabaleného kusu
          <input className="sf-input" value={values.weight} onChange={set("weight")} maxLength={120} placeholder="Např. 10 × 10 × 12 cm, 350 g" />
        </label>
        <label className="sf-field">Odkaz na fotky, web nebo Instagram
          <input className="sf-input" type="url" value={values.photos_url} onChange={set("photos_url")} maxLength={500} placeholder="https://" />
        </label>
        <label className="sf-field">Poznámka
          <textarea className="sf-input" rows={3} value={values.note} onChange={set("note")} maxLength={3000} />
        </label>
      </fieldset>

      <div style={HONEYPOT_STYLE} aria-hidden="true">
        <label>Web<input tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} /></label>
      </div>

      <label className="sf-check">
        <input type="checkbox" checked={consent} onChange={(event) => { setConsent(event.target.checked); setError(""); }} />
        <span>Souhlasím se zpracováním uvedených údajů za účelem posouzení žádosti.</span>
      </label>

      <TurnstileField action="seller_apply" style={{ marginTop: 8 }} />

      {error ? <p className="sf-seller-form__error" role="alert">{error}</p> : null}
      <button className="sf-btn sf-btn--buy sf-btn--lg" type="submit" disabled={busy} aria-busy={busy}>
        {busy ? "Odesílám…" : "Odeslat žádost"}
      </button>
      <p className="sf-seller-form__hint">Odesláním se nic nezavazujete. Žádost posoudíme a ozveme se vám s podmínkami.</p>
    </form>
  );
}
