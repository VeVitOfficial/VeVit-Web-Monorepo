"use client";

import { useCallback, useEffect, useState } from "react";
import { accountT as t, accountFormatDate, type AccountLocale } from "@/lib/account-i18n";
import { RANKS } from "@/lib/ranks";
import { useAccountLocale } from "../use-account-locale";
import { AccountApiError, useAccountApi } from "../api";
import { StateError } from "../ui";

/**
 * Current subscription, Bronze / Silver / Gold checkout (Stripe) and the
 * Platinum enquiry. Activation happens in the stripe-webhook edge function;
 * this page only starts Checkout or opens the Stripe customer portal.
 */

type SubscriptionData = {
  subscription: {
    tier: string;
    status: string;
    started_at: string;
    expires_at: string | null;
  } | null;
};

type Plan = {
  key: string;
  xp_bonus_pct: number;
  ai_daily_limit: number | null;
  store_discount_pct: number;
  free_shipping: boolean;
  prices: { monthly: number | null; yearly: number | null };
  available: { monthly: boolean; yearly: boolean };
};

type PlansData = { current_tier: string; plans: Plan[] };

// Předsmluvní informace k předplatnému (zkráceně; úplné znění v Podmínkách VeVit, oddíl Premium).
const PREMIUM_NOTICE: Record<string, string> = {
  cs: "Předplatné se automaticky obnovuje na další období za uvedenou cenu (vč. DPH), dokud ho nezrušíte; zrušit lze kdykoli v Platbách s účinností ke konci zaplaceného období. Jako spotřebitel můžete do 14 dnů od uzavření odstoupit a vrátíme vám poměrnou část ceny. Platbu a fakturaci zajišťuje Stripe jako prodejce (merchant of record). O změně ceny vás informujeme alespoň 30 dní předem.",
  sk: "Predplatné sa automaticky obnovuje na ďalšie obdobie za uvedenú cenu (vrátane DPH), kým ho nezrušíte; zrušiť ho môžete kedykoľvek v Platbách s účinnosťou ku koncu zaplateného obdobia. Ako spotrebiteľ môžete do 14 dní od uzavretia odstúpiť a vrátime vám pomernú časť ceny. Platbu a fakturáciu zabezpečuje Stripe ako predajca (merchant of record). O zmene ceny vás informujeme aspoň 30 dní vopred.",
  en: "Your subscription renews automatically at the listed price (incl. VAT) until you cancel; you can cancel any time in Billing, effective at the end of the paid period. As a consumer you may withdraw within 14 days and we refund the pro-rata part of the price. Payment and invoicing are handled by Stripe as merchant of record. We announce price changes at least 30 days in advance.",
  de: "Das Abo verlängert sich automatisch zum angegebenen Preis (inkl. MwSt.), bis Sie es kündigen; Kündigung jederzeit unter Zahlungen zum Ende des bezahlten Zeitraums. Als Verbraucher können Sie binnen 14 Tagen widerrufen; wir erstatten den anteiligen Preis. Zahlung und Rechnung übernimmt Stripe als Händler (Merchant of Record). Preisänderungen kündigen wir mindestens 30 Tage vorher an.",
  es: "La suscripción se renueva automáticamente al precio indicado (IVA incl.) hasta que la canceles; puedes cancelarla en cualquier momento en Pagos, con efecto al final del periodo pagado. Como consumidor puedes desistir en 14 días y te devolvemos la parte proporcional. Stripe gestiona el pago y la factura como vendedor (merchant of record). Avisamos de cambios de precio con al menos 30 días de antelación.",
  fr: "L’abonnement se renouvelle automatiquement au prix indiqué (TTC) jusqu’à résiliation ; vous pouvez résilier à tout moment dans Paiements, avec effet à la fin de la période payée. En tant que consommateur, vous pouvez vous rétracter sous 14 jours et nous remboursons la part au prorata. Stripe gère le paiement et la facturation en tant que vendeur (merchant of record). Tout changement de prix est annoncé au moins 30 jours à l’avance.",
  uk: "Підписка автоматично поновлюється за вказаною ціною (з ПДВ), доки ви її не скасуєте; скасувати можна будь-коли в розділі Платежі з дією до кінця оплаченого періоду. Як споживач ви можете відмовитися протягом 14 днів, і ми повернемо пропорційну частину ціни. Оплату й рахунки забезпечує Stripe як продавець (merchant of record). Про зміну ціни повідомимо щонайменше за 30 днів.",
};
const PREMIUM_TERMS: Record<string, string> = {
  cs: "Podmínky předplatného", sk: "Podmienky predplatného", en: "Subscription terms", de: "Abo-Bedingungen",
  es: "Condiciones de la suscripción", fr: "Conditions de l’abonnement", uk: "Умови підписки",
};
type Cycle = "monthly" | "yearly";

// EveryTool Premium nemá hodnost v RANKS; barva podle značky EveryTool.
const PLAN_COLORS: Record<string, string> = { everytool: "#e8b400" };

const PLATINUM_ENQUIRY = "mailto:info@vevit.cz?subject=VEVIT%20Platinum%20%E2%80%93%20popt%C3%A1vka";

function statusLabel(status: unknown, locale: AccountLocale): string {
  const known = ["active", "trialing", "past_due", "canceling", "canceled"];
  return known.includes(String(status)) ? t(`sub.${String(status)}`, locale) : t("sub.none", locale);
}

export function BillingSection() {
  const locale = useAccountLocale();
  const run = useAccountApi();
  const [data, setData] = useState<SubscriptionData | null>(null);
  const [plans, setPlans] = useState<PlansData | null>(null);
  const [failed, setFailed] = useState(false);
  const [cycle, setCycle] = useState<Cycle>("monthly");
  const [busy, setBusy] = useState<string | null>(null);
  const [highlight, setHighlight] = useState<string | null>(null);
  const [message, setMessage] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  const refresh = useCallback(() => {
    Promise.all([run<SubscriptionData>("subscription.php"), run<PlansData>("billing/plans.php")]).then(
      ([subscription, planData]) => {
        setData(subscription);
        setPlans(planData);
        setFailed(false);
      },
      (error) => {
        console.error("Billing load failed", error);
        setFailed(true);
      },
    );
  }, [run]);

  useEffect(() => {
    refresh();
    // Result of the Stripe redirect (?checkout=success|cancelled), read after mount.
    const query = new URLSearchParams(window.location.search);
    // Odkaz z EveryTool (?plan=everytool&cycle=yearly): předvybrat období a zvýraznit tarif.
    const wantedCycle = query.get("cycle");
    const wantedPlan = query.get("plan");
    void Promise.resolve().then(() => {
      if (wantedCycle === "monthly" || wantedCycle === "yearly") setCycle(wantedCycle);
      if (wantedPlan) setHighlight(wantedPlan);
    });
    const result = query.get("checkout");
    if (result !== "success" && result !== "cancelled") return;
    void Promise.resolve().then(() =>
      setMessage(result === "success"
        ? { kind: "ok", text: t("billing.checkoutSuccess", locale) }
        : { kind: "err", text: t("billing.checkoutCancelled", locale) }),
    );
  }, [refresh, locale]);

  async function redirectTo(path: string, body: unknown, key: string) {
    setBusy(key);
    setMessage(null);
    try {
      const result = await run<{ url: string }>(path, { method: "POST", body });
      window.location.assign(result.url);
    } catch (error) {
      setBusy(null);
      setMessage({
        kind: "err",
        text: error instanceof AccountApiError && error.message ? error.message : t("billing.unavailable", locale),
      });
    }
  }

  if (failed) {
    return <StateError message={t("billing.loadFailed", locale)} onRetry={refresh} retryLabel={t("action.retry", locale)} />;
  }
  if (!data || !plans) {
    return <div className="card"><div className="skeleton skeleton--line" /><div className="skeleton skeleton--line skeleton--short" /></div>;
  }

  const subscription = data.subscription;
  const subscribed = plans.current_tier !== "free";

  return (
    <section className="account-panel">
      {message && <p className={`status status--${message.kind}`} role="status">{message.text}</p>}

      <article className="card">
        <div className="card-heading card-heading--split">
          <div>
            <h2>{t("billing.currentTier", locale)}</h2>
            <p>{t("billing.currentTierDesc", locale)}</p>
          </div>
          {subscription && (
            <button
              className="btn btn--ghost btn--sm"
              type="button"
              disabled={busy !== null}
              onClick={() => redirectTo("billing/portal.php", {}, "portal")}
            >
              {t("billing.manage", locale)}
            </button>
          )}
        </div>
        <strong className="metric-value">{t(`tier.${plans.current_tier}`, locale)}</strong>
        {subscription ? (
          <p className="overview-detail">
            {statusLabel(subscription.status, locale)} · {accountFormatDate(subscription.started_at, locale)}
            {subscription.expires_at ? ` · ${t("billing.renewal", locale)} ${accountFormatDate(subscription.expires_at, locale)}` : ""}
          </p>
        ) : (
          <p className="overview-detail">{subscribed ? "" : t("billing.freeTier", locale)}</p>
        )}
      </article>

      <article className="card" id="plans">
        <div className="card-heading card-heading--split">
          <div>
            <h2>{t("billing.availableTiers", locale)}</h2>
            <p>{t("billing.availableDesc", locale)} {t("billing.vatIncluded", locale)}</p>
          </div>
          <div className="cycle-toggle" role="radiogroup" aria-label={t("billing.availableTiers", locale)}>
            {(["monthly", "yearly"] as const).map((value) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={cycle === value}
                className={`btn btn--sm ${cycle === value ? "btn--primary" : "btn--ghost"}`}
                onClick={() => setCycle(value)}
              >
                {t(`billing.${value}`, locale)}
              </button>
            ))}
          </div>
        </div>

        <div className="plan-grid">
          {plans.plans.map((plan) => {
            const price = plan.prices[cycle];
            const isCurrent = plans.current_tier === plan.key;
            const canBuy = !subscribed && plan.available[cycle] && price !== null;
            return (
              <div
                key={plan.key}
                id={`plan-${plan.key}`}
                className={`plan-card${isCurrent ? " plan-card--current" : ""}`}
                style={{
                  "--rank-color": PLAN_COLORS[plan.key] ?? RANKS[plan.key]?.color ?? "#9aa4b2",
                  ...(highlight === plan.key && !isCurrent ? { outline: "2px solid var(--rank-color)", outlineOffset: 2 } : {}),
                } as React.CSSProperties}
              >
                <div className="plan-name">
                  {t(`tier.${plan.key}`, locale)}
                  {isCurrent && <span className="badge badge--ok">{t("billing.current", locale)}</span>}
                </div>
                <div className="plan-price">
                  {price === null ? ", " : price.toLocaleString(locale)}{" "}
                  <span>{t(cycle === "monthly" ? "billing.perMonth" : "billing.perYear", locale)}</span>
                </div>
                <ul className="plan-benefits">
                  {plan.key === "everytool" && <li>{t("billing.everytoolPerk", locale)}</li>}
                  {plan.xp_bonus_pct > 0 && <li>{t("billing.xpBonus", locale, { n: plan.xp_bonus_pct })}</li>}
                  <li>
                    {plan.ai_daily_limit === null
                      ? t("billing.aiUnlimited", locale)
                      : t("billing.aiLimit", locale, { n: plan.ai_daily_limit })}
                  </li>
                  {plan.store_discount_pct > 0 && <li>{t("billing.storeDiscount", locale, { n: plan.store_discount_pct })}</li>}
                  {plan.key !== "everytool" && <li>{t("billing.vevitIncludesEverytool", locale)}</li>}
                  {plan.free_shipping && <li>{t("billing.freeShipping", locale)}</li>}
                </ul>
                {!subscribed && (
                  <button
                    className="btn btn--primary btn--sm"
                    type="button"
                    disabled={!canBuy || busy !== null}
                    title={canBuy ? undefined : t("billing.unavailable", locale)}
                    onClick={() => redirectTo("billing/checkout.php", { tier: plan.key, billing_cycle: cycle }, plan.key)}
                  >
                    {canBuy ? t("billing.choose", locale, { tier: t(`tier.${plan.key}`, locale) }) : t("billing.comingSoon", locale)}
                  </button>
                )}
              </div>
            );
          })}
        </div>
        {/* Předsmluvní informace (§ 1820 OZ): automatické obnovení, zrušení, odstoupení, prodávající. */}
        <p className="billing-legal" style={{ marginTop: 16, fontSize: 13, lineHeight: 1.55, opacity: 0.8 }}>
          {PREMIUM_NOTICE[locale] ?? PREMIUM_NOTICE.en}{" "}
          <a href={`/${locale}/pravni/podminky#premium`} target="_blank" rel="noopener">{PREMIUM_TERMS[locale] ?? PREMIUM_TERMS.en}</a>
        </p>
      </article>

      <article className="card">
        <div className="card-heading card-heading--split">
          <div>
            <h2>{t("billing.platinumTitle", locale)}</h2>
            <p>{t("billing.platinumDesc", locale)}</p>
          </div>
          <a className="btn btn--ghost btn--sm" href={PLATINUM_ENQUIRY}>{t("billing.platinumCta", locale)}</a>
        </div>
      </article>
    </section>
  );
}
