"use client";

// Generátor faktur: vlevo formulář, vpravo živý náhled A4. Vše se počítá a ukládá lokálně v prohlížeči
// (koncept v localStorage, export PDF přes pdf-lib, QR platba SPD). Na server se nic neodesílá.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ToolComponentProps, Locale } from "@/components/tools/registry/data";
import { Icon, toastSuccess, useToolState } from "@/components/tools/tool-runtime";
import {
  COLOR_PRESETS, CURRENCIES, calcLine, calcTotals, clearDraft, defaultInvoice, dueDate, emptyItem, fmtDate, formatSeriesNumber, invoiceNumber, loadDraft, loadTemplates,
  mergeInvoice, mergeParty, money, saveDraft, saveTemplates, spdString, uid, validIban, variableSymbol,
  type DiscountType, type Invoice, type Item, type Party, type PartyTemplate, type PayMethod, type Templates,
} from "@/components/tools/invoice/model";
import { InvoiceSheet, SheetViewport } from "@/components/tools/invoice/sheet";
import { buildInvoicePdf } from "@/components/tools/invoice/pdf";
import { dataUrlToBytes, qrPngDataUrl } from "@/components/tools/invoice/qr";

// ── Drobné vstupy ──────────────────────────────────────────────────────────
function Field({ id, label, children, hint, wide }: { id: string; label: string; children: React.ReactNode; hint?: string; wide?: boolean }) {
  return (
    <div className={`iv-field${wide ? " iv-wide" : ""}`}>
      <label className="field-label" htmlFor={id}>{label}</label>
      {children}
      {hint ? <span className="iv-hint">{hint}</span> : null}
    </div>
  );
}
function Text({ id, label, value, onChange, placeholder, wide, hint, inputMode }: {
  id: string; label: string; value: string; onChange: (v: string) => void; placeholder?: string; wide?: boolean; hint?: string; inputMode?: "numeric" | "email" | "tel" | "url" | "text";
}) {
  return (
    <Field id={id} label={label} wide={wide} hint={hint}>
      <input id={id} className="input" type="text" inputMode={inputMode} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} autoComplete="off" />
    </Field>
  );
}
function Num({ id, label, value, onChange, min = 0, max, step = "any", wide }: {
  id: string; label: string; value: number; onChange: (n: number) => void; min?: number; max?: number; step?: number | "any"; wide?: boolean;
}) {
  return (
    <Field id={id} label={label} wide={wide}>
      <input id={id} className="input" type="number" inputMode="decimal" min={min} max={max} step={step} value={Number.isFinite(value) ? value : 0}
        onChange={(e) => { const n = parseFloat(e.target.value); onChange(Number.isFinite(n) ? Math.min(max ?? Infinity, Math.max(min, n)) : 0); }} />
    </Field>
  );
}
function Card({ title, tone, children, actions }: { title: string; tone: "inv" | "sup" | "cus" | "items" | "pay" | "misc"; children: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <section className={`iv-card iv-card--${tone}`} aria-label={title}>
      <header className="iv-card-head"><h3>{title}</h3>{actions}</header>
      <div className="iv-card-body">{children}</div>
    </section>
  );
}

// ── Sekce dodavatel / odběratel (s uloženými šablonami) ────────────────────
function PartyForm({ prefix, party, onChange, templates, onSaveTemplate, onLoadTemplate, onDeleteTemplate, showDic, locale }: {
  prefix: string; party: Party; onChange: (p: Party) => void; templates: PartyTemplate[];
  onSaveTemplate: () => void; onLoadTemplate: (t: PartyTemplate) => void; onDeleteTemplate: (id: string) => void; showDic: boolean; locale: Locale;
}) {
  const t = (cs: string, en: string): string => (locale === "en" ? en : cs);
  const set = (k: keyof Party) => (v: string) => onChange({ ...party, [k]: v });
  const [pick, setPick] = useState("");
  return (
    <>
      <div className="iv-tpl">
        <select className="select" aria-label={t("Načíst uloženou šablonu", "Load a saved template")} value={pick}
          onChange={(e) => { const t = templates.find((x) => x.id === e.target.value); setPick(e.target.value); if (t) onLoadTemplate(t); }}>
          <option value="">{t("Načíst uloženou šablonu…", "Load a saved template…")}</option>
          {templates.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onSaveTemplate} title={t("Uloží údaje jen v tomto prohlížeči", "Saves the data in this browser only")}>{t("Uložit jako šablonu", "Save as template")}</button>
        {pick ? <button type="button" className="btn btn-ghost btn-sm" onClick={() => { onDeleteTemplate(pick); setPick(""); }} aria-label={t("Smazat vybranou šablonu", "Delete the selected template")}><Icon name="X" size={14} /></button> : null}
      </div>
      <div className="iv-grid">
        <Text id={`${prefix}-name`} label={t("Název / jméno", "Name")} value={party.name} onChange={set("name")} wide />
        <Text id={`${prefix}-street`} label={t("Ulice a č.p.", "Street and house no.")} value={party.street} onChange={set("street")} wide />
        <Text id={`${prefix}-zip`} label={t("PSČ", "ZIP")} value={party.zip} onChange={set("zip")} />
        <Text id={`${prefix}-city`} label={t("Město", "City")} value={party.city} onChange={set("city")} />
        <Text id={`${prefix}-country`} label={t("Země", "Country")} value={party.country} onChange={set("country")} wide />
        <Text id={`${prefix}-ico`} label="IČO" value={party.ico} onChange={set("ico")} inputMode="numeric" />
        {showDic ? <Text id={`${prefix}-dic`} label="DIČ" value={party.dic} onChange={set("dic")} /> : null}
        <Text id={`${prefix}-email`} label="E-mail" value={party.email} onChange={set("email")} inputMode="email" />
        <Text id={`${prefix}-phone`} label={t("Telefon", "Phone")} value={party.phone} onChange={set("phone")} inputMode="tel" />
        <Text id={`${prefix}-web`} label="Web" value={party.web} onChange={set("web")} inputMode="url" wide />
        <Field id={`${prefix}-note`} label={t("Doplňující údaje (např. zápis v rejstříku)", "Additional details (e.g. registry entry)")} wide>
          <textarea id={`${prefix}-note`} className="textarea" rows={2} value={party.note} onChange={(e) => set("note")(e.target.value)} />
        </Field>
      </div>
    </>
  );
}

// ── Položka ────────────────────────────────────────────────────────────────
function ItemEditor({ idx, item, inv, onChange, onRemove, canRemove, locale }: {
  idx: number; item: Item; inv: Invoice; onChange: (patch: Partial<Item>) => void; onRemove: () => void; canRemove: boolean; locale: Locale;
}) {
  const t = (cs: string, en: string): string => (locale === "en" ? en : cs);
  const c = calcLine(item, inv.vatPayer);
  const cur = (n: number) => money(n, inv.currency, inv.lang);
  const id = `iv-it-${item.id}`;
  return (
    <div className="iv-item">
      <div className="iv-item-head">
        <span className="iv-item-no">{idx + 1}</span>
        <input id={`${id}-desc`} className="input" type="text" value={item.desc} placeholder={t("Popis položky", "Item description")} aria-label={t(`Popis položky ${idx + 1}`, `Item ${idx + 1} description`)} onChange={(e) => onChange({ desc: e.target.value })} />
        <button type="button" className="btn btn-ghost btn-icon-sm" disabled={!canRemove} aria-label={t(`Odebrat položku ${idx + 1}`, `Remove item ${idx + 1}`)} onClick={onRemove}><Icon name="X" size={16} /></button>
      </div>
      <div className="iv-item-grid">
        <Num id={`${id}-qty`} label={t("Množství", "Quantity")} value={item.qty} onChange={(n) => onChange({ qty: n })} />
        <Text id={`${id}-unit`} label={t("Jednotka", "Unit")} value={item.unit} onChange={(v) => onChange({ unit: v })} />
        <Num id={`${id}-price`} label={t(`Cena/j. (${inv.currency})`, `Price/unit (${inv.currency})`)} value={item.price} onChange={(n) => onChange({ price: n })} />
        <div className="iv-field">
          <label className="field-label" htmlFor={`${id}-disc`}>{t("Sleva", "Discount")}</label>
          <div className="iv-disc">
            <input id={`${id}-disc`} className="input" type="number" inputMode="decimal" min={0} step="any" value={item.discount}
              onChange={(e) => { const n = parseFloat(e.target.value); onChange({ discount: Number.isFinite(n) ? Math.max(0, n) : 0 }); }} />
            <select className="select" aria-label={t("Typ slevy", "Discount type")} value={item.discType} onChange={(e) => onChange({ discType: e.target.value as DiscountType })}>
              <option value="pct">%</option>
              <option value="abs">{inv.currency}</option>
            </select>
          </div>
        </div>
        {inv.vatPayer ? (
          <Field id={`${id}-vat`} label={t("DPH (%)", "VAT (%)")}>
            <input id={`${id}-vat`} className="input" type="number" inputMode="decimal" min={0} max={100} step="any" list="iv-vat-rates" value={item.vat}
              onChange={(e) => { const n = parseFloat(e.target.value); onChange({ vat: Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 0 }); }} />
          </Field>
        ) : null}
      </div>
      <div className="iv-item-sum" aria-live="polite">
        {c.discountAmt > 0 ? <span>{t("Sleva", "Discount")} −{cur(c.discountAmt)}</span> : null}
        <span>{t("Základ", "Base")} {cur(c.net)}</span>
        {inv.vatPayer ? <span>{t("DPH", "VAT")} {cur(c.vat)}</span> : null}
        <strong>{t("Celkem", "Total")} {cur(c.total)}</strong>
      </div>
    </div>
  );
}

function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}
const safeName = (s: string) => s.replace(/[^\w.-]+/g, "_").replace(/^_+|_+$/g, "") || "faktura";

// ── Editor ─────────────────────────────────────────────────────────────────
function Editor({ initial, initialTemplates, restored, locale }: { initial: Invoice; initialTemplates: Templates; restored: boolean; locale: Locale }) {
  const t = (cs: string, en: string): string => (locale === "en" ? en : cs);
  const { setState: setToolState, rootRef } = useToolState("ready");
  const [inv, setInv] = useState<Invoice>(initial);
  const [templates, setTemplates] = useState<Templates>(initialTemplates);
  const [busy, setBusy] = useState<"" | "pdf">("");
  const [error, setError] = useState("");
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const [qr, setQr] = useState<{ text: string; url: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => { rootRef.current = document.getElementById("tool-root") as HTMLDivElement | null; }, [rootRef]);

  const totals = useMemo(() => calcTotals(inv), [inv]);
  const number = invoiceNumber(inv);
  const spd = useMemo(() => spdString(inv, totals), [inv, totals]);

  // QR pro náhled (jen když je zapnutý a máme platný IBAN)
  useEffect(() => {
    if (!spd || !inv.showQr) return;
    let alive = true;
    void qrPngDataUrl(spd, 6, 2).then((url) => { if (alive && url) setQr({ text: spd, url }); });
    return () => { alive = false; };
  }, [spd, inv.showQr]);
  const qrUrl = spd && inv.showQr && qr?.text === spd ? qr.url : null;

  // Autosave konceptu
  useEffect(() => {
    const h = window.setTimeout(() => { saveDraft(inv); setSavedAt(new Date()); }, 400);
    return () => window.clearTimeout(h);
  }, [inv]);

  const patch = useCallback((p: Partial<Invoice>) => setInv((v) => ({ ...v, ...p })), []);
  const patchItem = (id: string, p: Partial<Item>) => setInv((v) => ({ ...v, items: v.items.map((it) => (it.id === id ? { ...it, ...p } : it)) }));
  const patchPay = (p: Partial<Invoice["payment"]>) => setInv((v) => ({ ...v, payment: { ...v.payment, ...p } }));
  const patchSeries = (p: Partial<Invoice["series"]>) => setInv((v) => ({ ...v, series: { ...v.series, ...p } }));

  // Šablony
  const updateTemplates = (next: Templates) => { setTemplates(next); saveTemplates(next); };
  const saveParty = (kind: "suppliers" | "customers") => {
    const party = kind === "suppliers" ? inv.supplier : inv.customer;
    const label = party.name.trim();
    if (!label) { setError(t("Před uložením šablony vyplňte název.", "Fill in the name before saving the template.")); return; }
    setError("");
    const entry: PartyTemplate = { id: uid(), label, party, ...(kind === "suppliers" ? { vatPayer: inv.vatPayer, payment: inv.payment } : {}) };
    const rest = templates[kind].filter((t) => t.label.toLowerCase() !== label.toLowerCase());
    updateTemplates({ ...templates, [kind]: [...rest, entry].sort((a, b) => a.label.localeCompare(b.label, "cs")) });
    toastSuccess(t("Šablona uložena v tomto prohlížeči", "Template saved in this browser"));
  };
  const deleteParty = (kind: "suppliers" | "customers", id: string) => updateTemplates({ ...templates, [kind]: templates[kind].filter((t) => t.id !== id) });

  // Akce
  const exportPdf = async () => {
    setError(""); setBusy("pdf"); setToolState("processing");
    try {
      const png = qrUrl ? dataUrlToBytes(qrUrl) : null;
      const bytes = await buildInvoicePdf(inv, totals, png);
      download(new Blob([bytes as BlobPart], { type: "application/pdf" }), `faktura-${safeName(number)}.pdf`);
      setToolState("success"); toastSuccess(t("PDF faktury staženo", "Invoice PDF downloaded"));
    } catch (e) {
      const m = e instanceof Error ? e.message : t("Export PDF se nepodařil.", "PDF export failed.");
      setError(m); setToolState("error");
    } finally { setBusy(""); }
  };
  const printInvoice = () => {
    const sheet = sheetRef.current?.querySelector(".iv-sheet");
    if (!sheet) return;
    const root = document.createElement("div");
    root.id = "iv-print-root";
    root.appendChild(sheet.cloneNode(true));
    document.body.appendChild(root);
    document.body.classList.add("iv-printing");
    const cleanup = () => { document.body.classList.remove("iv-printing"); root.remove(); window.removeEventListener("afterprint", cleanup); };
    window.addEventListener("afterprint", cleanup);
    window.print();
  };
  const exportQr = async () => {
    setError("");
    if (!spd) { setError(t("QR platbu nelze vytvořit: vyplňte platný IBAN, způsob úhrady „Bankovní převod“ a nenulovou částku.", "QR payment cannot be created: fill in a valid IBAN, payment method \"Bank transfer\" and a non-zero amount.")); return; }
    const url = await qrPngDataUrl(spd, 10, 4);
    if (!url) { setError(t("QR kód se nepodařilo vytvořit.", "Failed to create the QR code.")); return; }
    download(new Blob([dataUrlToBytes(url) as BlobPart], { type: "image/png" }), `qr-platba-${safeName(number)}.png`);
  };
  const exportJson = () => {
    const data = { app: "vevit-invoice", version: 1, invoice: inv };
    download(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }), `faktura-${safeName(number)}.json`);
  };
  const importJson = async (file: File) => {
    setError("");
    try {
      const data = JSON.parse(await file.text()) as { invoice?: unknown };
      setInv(mergeInvoice(data.invoice ?? data));
      toastSuccess(t("Faktura načtena ze souboru", "Invoice loaded from file"));
    } catch { setError(t("Soubor se nepodařilo načíst, očekávám JSON exportovaný z tohoto nástroje.", "Failed to load the file; expecting JSON exported from this tool.")); }
  };
  const newInvoice = () => {
    if (!window.confirm(t("Založit novou fakturu s dalším číslem? Odběratel a položky se vymažou, údaje dodavatele a platby zůstanou.", "Create a new invoice with the next number? The customer and items will be cleared; supplier and payment details stay."))) return;
    const fresh = defaultInvoice();
    setInv((v) => ({
      ...v, series: { ...v.series, next: v.numberAuto ? v.series.next + 1 : v.series.next }, number: "",
      issue: fresh.issue, taxDate: fresh.taxDate, customer: mergeParty(null), items: [emptyItem()], note: "",
      payment: { ...v.payment, vs: "" },
    }));
  };
  const resetAll = () => {
    if (!window.confirm(t("Smazat celý koncept i uložené šablony z tohoto prohlížeče?", "Delete the whole draft and saved templates from this browser?"))) return;
    clearDraft(); updateTemplates({ suppliers: [], customers: [] }); setInv(defaultInvoice());
  };

  const addItem = () => setInv((v) => ({ ...v, items: [...v.items, { ...emptyItem(), vat: v.items[v.items.length - 1]?.vat ?? 21 }] }));
  const ibanBad = inv.payment.method === "transfer" && inv.payment.iban.trim() !== "" && !validIban(inv.payment.iban);
  const cur = (n: number) => money(n, inv.currency, inv.lang);

  return (
    <div className="iv-layout">
      <datalist id="iv-vat-rates"><option value="21" /><option value="12" /><option value="0" /></datalist>

      <div className="iv-form">
        {restored ? <p className="iv-restored" role="status">{t("Obnoven rozpracovaný koncept z tohoto prohlížeče.", "Unfinished draft restored from this browser.")}</p> : null}

        <Card title={t("Faktura", "Invoice")} tone="inv">
          <div className="iv-grid">
            <Field id="iv-lang" label={t("Jazyk dokladu", "Document language")}>
              <select id="iv-lang" className="select" value={inv.lang} onChange={(e) => patch({ lang: e.target.value as Invoice["lang"] })}>
                <option value="cs">Česky</option><option value="en">English</option>
              </select>
            </Field>
            <Field id="iv-cur" label={t("Měna", "Currency")}>
              <select id="iv-cur" className="select" value={inv.currency} onChange={(e) => patch({ currency: e.target.value as Invoice["currency"] })}>
                {CURRENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
            <Field id="iv-color" label={t("Hlavní barva dokladu", "Document accent color")} wide>
              <div className="iv-colors">
                {COLOR_PRESETS.map((c) => (
                  <button key={c.value} type="button" className="iv-swatch" style={{ background: c.value }} title={c.label} aria-label={c.label}
                    aria-pressed={inv.color === c.value} onClick={() => patch({ color: c.value })} />
                ))}
                <input id="iv-color" type="color" className="iv-color-input" value={inv.color} aria-label={t("Vlastní barva", "Custom color")} onChange={(e) => patch({ color: e.target.value })} />
              </div>
            </Field>
            <label className="iv-check iv-wide">
              <input id="iv-vatpayer" type="checkbox" checked={inv.vatPayer} onChange={(e) => patch({ vatPayer: e.target.checked })} />
              <span>{t("Dodavatel je plátce DPH", "Supplier is a VAT payer")}</span>
            </label>
            {!inv.vatPayer ? <p className="iv-hint iv-wide">{t("Na dokladu se uvede „Nejsem plátce DPH“ a DPH se nepočítá.", "The document will state \"Not a VAT payer\" and no VAT is calculated.")}</p> : null}

            <Text id="iv-prefix" label={t("Řada (předpona)", "Series (prefix)")} value={inv.series.prefix} onChange={(v) => patchSeries({ prefix: v.slice(0, 12) })} placeholder={t("např. FV", "e.g. INV")} />
            <Num id="iv-next" label={t("Pořadové číslo", "Sequence number")} value={inv.series.next} min={1} step={1} onChange={(n) => patchSeries({ next: Math.max(1, Math.round(n)) })} />
            <Num id="iv-pad" label={t("Počet číslic", "Number of digits")} value={inv.series.pad} min={1} max={8} step={1} onChange={(n) => patchSeries({ pad: Math.min(8, Math.max(1, Math.round(n))) })} />
            <label className="iv-check">
              <input id="iv-year" type="checkbox" checked={inv.series.year} onChange={(e) => patchSeries({ year: e.target.checked })} />
              <span>{t("Rok v čísle", "Year in number")}</span>
            </label>
            <label className="iv-check iv-wide">
              <input id="iv-auto" type="checkbox" checked={inv.numberAuto} onChange={(e) => patch({ numberAuto: e.target.checked, number: e.target.checked ? inv.number : number })} />
              <span>{t("Číslovat automaticky", "Number automatically")} ({formatSeriesNumber(inv.series, inv.issue)})</span>
            </label>
            {!inv.numberAuto ? <Text id="iv-number" label={t("Číslo faktury", "Invoice number")} value={inv.number} onChange={(v) => patch({ number: v })} wide /> : null}

            <Field id="iv-issue" label={t("Datum vystavení", "Issue date")}>
              <input id="iv-issue" className="input" type="date" value={inv.issue} onChange={(e) => patch({ issue: e.target.value || inv.issue })} />
            </Field>
            {inv.vatPayer ? (
              <Field id="iv-tax" label={t("Datum zdan. plnění", "Tax date")}>
                <input id="iv-tax" className="input" type="date" value={inv.taxDate} onChange={(e) => patch({ taxDate: e.target.value || inv.taxDate })} />
              </Field>
            ) : null}
            <Num id="iv-days" label={t("Splatnost (dnů)", "Due (days)")} value={inv.dueDays} min={0} max={365} step={1} onChange={(n) => patch({ dueDays: Math.round(n) })} />
            <Field id="iv-due" label={t("Datum splatnosti", "Due date")}><output id="iv-due" className="iv-output">{fmtDate(dueDate(inv), inv.lang)}</output></Field>
          </div>
        </Card>

        <Card title={t("Dodavatel", "Supplier")} tone="sup">
          <PartyForm prefix="iv-sup" party={inv.supplier} onChange={(p) => patch({ supplier: p })} templates={templates.suppliers} showDic={inv.vatPayer} locale={locale}
            onSaveTemplate={() => saveParty("suppliers")} onDeleteTemplate={(id) => deleteParty("suppliers", id)}
            onLoadTemplate={(t) => setInv((v) => ({ ...v, supplier: t.party, vatPayer: t.vatPayer ?? v.vatPayer, payment: t.payment ?? v.payment }))} />
        </Card>

        <Card title={t("Odběratel", "Customer")} tone="cus">
          <PartyForm prefix="iv-cus" party={inv.customer} onChange={(p) => patch({ customer: p })} templates={templates.customers} showDic locale={locale}
            onSaveTemplate={() => saveParty("customers")} onDeleteTemplate={(id) => deleteParty("customers", id)}
            onLoadTemplate={(t) => patch({ customer: t.party })} />
        </Card>

        <Card title={t("Položky", "Items")} tone="items" actions={<button className="btn btn-ghost btn-sm" id="iv-add-row" type="button" onClick={addItem}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg> {t("Přidat položku", "Add item")}</button>}>
          <div className="iv-item-list" id="iv-rows">
            {inv.items.map((it, i) => (
              <ItemEditor key={it.id} idx={i} item={it} inv={inv} canRemove={inv.items.length > 1} locale={locale}
                onChange={(p) => patchItem(it.id, p)} onRemove={() => setInv((v) => ({ ...v, items: v.items.filter((x) => x.id !== it.id) }))} />
            ))}
          </div>
          <div className="iv-totals" aria-live="polite">
            {totals.discount > 0 ? <div><span>{t("Slevy celkem", "Total discounts")}</span><span>−{cur(totals.discount)}</span></div> : null}
            <div><span>{inv.vatPayer ? t("Základ celkem", "Total base") : t("Mezisoučet", "Subtotal")}</span><span>{cur(totals.base)}</span></div>
            {inv.vatPayer ? totals.groups.map((g) => <div key={g.rate}><span>{t("DPH", "VAT")} {g.rate} % {t("ze", "of")} {cur(g.base)}</span><span>{cur(g.vat)}</span></div>) : null}
            {totals.rounding !== 0 ? <div><span>{t("Zaokrouhlení", "Rounding")}</span><span>{cur(totals.rounding)}</span></div> : null}
            <div className="iv-total"><span>{t("Celkem k úhradě", "Total due")}</span><span>{cur(totals.payable)}</span></div>
          </div>
          <label className="iv-check">
            <input id="iv-round" type="checkbox" checked={inv.roundTotal} onChange={(e) => patch({ roundTotal: e.target.checked })} />
            <span>{t("Zaokrouhlit celkovou částku na celé jednotky", "Round the total amount to whole units")}</span>
          </label>
        </Card>

        <Card title={t("Platba", "Payment")} tone="pay">
          <div className="iv-grid">
            <Field id="iv-method" label={t("Způsob úhrady", "Payment method")} wide>
              <select id="iv-method" className="select" value={inv.payment.method} onChange={(e) => patchPay({ method: e.target.value as PayMethod })}>
                <option value="transfer">{t("Bankovní převod", "Bank transfer")}</option><option value="cash">{t("Hotově", "Cash")}</option><option value="card">{t("Kartou", "Card")}</option><option value="cod">{t("Dobírka", "Cash on delivery")}</option>
              </select>
            </Field>
            {inv.payment.method === "transfer" ? (
              <>
                <Text id="iv-bank" label={t("Banka", "Bank")} value={inv.payment.bank} onChange={(v) => patchPay({ bank: v })} wide />
                <Text id="iv-account" label={t("Číslo účtu", "Account number")} value={inv.payment.account} onChange={(v) => patchPay({ account: v })} placeholder="123456789/0800" />
                <Text id="iv-bic" label="BIC / SWIFT" value={inv.payment.bic} onChange={(v) => patchPay({ bic: v })} />
                <Field id="iv-iban" label="IBAN" wide hint={ibanBad ? undefined : t("Pro QR platbu je potřeba platný IBAN.", "A valid IBAN is required for the QR payment.")}>
                  <input id="iv-iban" className="input" type="text" value={inv.payment.iban} placeholder="CZ65 0800 0000 1920 0014 5399" aria-invalid={ibanBad} onChange={(e) => patchPay({ iban: e.target.value })} autoComplete="off" />
                  {ibanBad ? <span className="iv-hint iv-hint--err">{t("IBAN nemá platný tvar.", "The IBAN is not valid.")}</span> : null}
                </Field>
              </>
            ) : null}
            <Text id="iv-vs" label={t("Variabilní symbol", "Variable symbol")} value={inv.payment.vs} onChange={(v) => patchPay({ vs: v.replace(/\D/g, "").slice(0, 10) })} placeholder={variableSymbol({ ...inv, payment: { ...inv.payment, vs: "" } })} inputMode="numeric" hint={t("Prázdný = číslo faktury", "Empty = invoice number")} />
            {inv.payment.method === "transfer" ? (
              <>
                <Text id="iv-ks" label={t("Konstantní symbol", "Constant symbol")} value={inv.payment.ks} onChange={(v) => patchPay({ ks: v.replace(/\D/g, "").slice(0, 10) })} inputMode="numeric" />
                <Text id="iv-ss" label={t("Specifický symbol", "Specific symbol")} value={inv.payment.ss} onChange={(v) => patchPay({ ss: v.replace(/\D/g, "").slice(0, 10) })} inputMode="numeric" />
              </>
            ) : null}
            <label className="iv-check iv-wide">
              <input id="iv-qr" type="checkbox" checked={inv.showQr} onChange={(e) => patch({ showQr: e.target.checked })} />
              <span>{t("Zobrazit QR platbu na faktuře", "Show QR payment on the invoice")}</span>
            </label>
          </div>
        </Card>

        <Card title={t("Poznámka", "Note")} tone="misc">
          <textarea id="iv-note" className="textarea" rows={3} value={inv.note} placeholder={t("Např. Děkujeme za spolupráci.", "e.g. Thank you for your cooperation.")} onChange={(e) => patch({ note: e.target.value })} aria-label={t("Poznámka na faktuře", "Invoice note")} />
        </Card>

        <div className="iv-data-row">
          <button type="button" className="btn btn-ghost btn-sm" onClick={newInvoice}>{t("Nová faktura (další číslo)", "New invoice (next number)")}</button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => fileRef.current?.click()}>{t("Načíst z JSON", "Load from JSON")}</button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={resetAll}>{t("Smazat uložená data", "Delete saved data")}</button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) void importJson(f); e.target.value = ""; }} />
        </div>
      </div>

      <aside className="iv-preview" aria-label={t("Náhled faktury", "Invoice preview")}>
        <div className="iv-actions">
          <button className="btn btn-primary btn-touch" id="iv-run" type="button" disabled={busy !== ""} onClick={exportPdf}>
            <Icon name="Download" size={16} /> {busy ? t("Připravuji PDF…", "Preparing PDF…") : t("Stáhnout PDF", "Download PDF")}
          </button>
          <button className="btn btn-ghost btn-sm" type="button" onClick={printInvoice}>{t("Tisk", "Print")}</button>
          <button className="btn btn-ghost btn-sm" type="button" onClick={exportQr} disabled={!spd} title={spd ? "" : t("Vyplňte platný IBAN", "Fill in a valid IBAN")}>QR (PNG)</button>
          <button className="btn btn-ghost btn-sm" type="button" onClick={exportJson}>JSON</button>
        </div>
        {error ? <p className="error-text" role="alert">{error}</p> : null}
        <div ref={sheetRef}>
          <SheetViewport><InvoiceSheet inv={inv} totals={totals} qrUrl={qrUrl} /></SheetViewport>
        </div>
        <p className="iv-saved" role="status">{savedAt ? t(`Koncept uložen v tomto prohlížeči (${savedAt.toLocaleTimeString("cs-CZ", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}).`, `Draft saved in this browser (${savedAt.toLocaleTimeString("cs-CZ", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}).`) : t("Koncept se ukládá automaticky v tomto prohlížeči.", "The draft is saved automatically in this browser.")}</p>
        <div className="privacy-note">{t("Faktura se počítá a vykresluje lokálně v prohlížeči. Údaje se neodesílají na server, koncept i šablony zůstávají jen v úložišti tohoto zařízení.", "The invoice is calculated and rendered locally in the browser. Data is not sent to the server; the draft and templates stay in this device's storage only.")}</div>
      </aside>
    </div>
  );
}

export default function InvoiceGen({ locale }: ToolComponentProps) {
  const t = (cs: string, en: string): string => (locale === "en" ? en : cs);
  const [boot, setBoot] = useState<{ inv: Invoice; tpl: Templates; restored: boolean } | null>(null);
  useEffect(() => {
    // localStorage čteme až v prohlížeči (SSR nezná koncept ani dnešní datum)
    Promise.resolve().then(() => {
      const draft = loadDraft();
      setBoot({ inv: draft ?? defaultInvoice(), tpl: loadTemplates(), restored: draft !== null });
    });
  }, []);
  if (!boot) return <p className="muted" role="status">{t("Načítám editor faktury…", "Loading invoice editor…")}</p>;
  return <Editor initial={boot.inv} initialTemplates={boot.tpl} restored={boot.restored} locale={locale} />;
}
