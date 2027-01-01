"use client";

// Odpočet do nového roku na úvodní stránce. Počítá se v prohlížeči podle
// místního času návštěvníka; o půlnoci se sám přepne na přání. Zobrazuje se
// jen v prosinci a od 1. do 6. ledna.

import { useEffect, useState } from "react";

const DAY = 86_400_000;

interface Strings {
  until: (year: number) => string;
  happy: (year: number) => string;
  /** Hodiny, minuty, sekundy; dny skloňuje dayUnit. */
  units: [string, string, string];
}

const STRINGS: Record<string, Strings> = {
  cs: { until: (y) => `Do nového roku ${y} zbývá`, happy: (y) => `Šťastný nový rok ${y}!`, units: ["hod", "min", "s"] },
  sk: { until: (y) => `Do nového roka ${y} zostáva`, happy: (y) => `Šťastný nový rok ${y}!`, units: ["hod", "min", "s"] },
  en: { until: (y) => `Countdown to New Year ${y}`, happy: (y) => `Happy New Year ${y}!`, units: ["hrs", "min", "sec"] },
  de: { until: (y) => `Countdown bis Neujahr ${y}`, happy: (y) => `Frohes neues Jahr ${y}!`, units: ["Std", "Min", "Sek"] },
  es: { until: (y) => `Cuenta atrás para el Año Nuevo ${y}`, happy: (y) => `¡Feliz Año Nuevo ${y}!`, units: ["h", "min", "s"] },
  fr: { until: (y) => `Compte à rebours du Nouvel An ${y}`, happy: (y) => `Bonne année ${y} !`, units: ["h", "min", "s"] },
  uk: { until: (y) => `До Нового ${y} року залишилося`, happy: (y) => `Щасливого Нового ${y} року!`, units: ["год", "хв", "с"] },
};

/** Správný tvar slova „den" pro daný počet (1 den, 3 dny, 5 dní). */
const dayUnit = (locale: string, n: number) =>
  new Intl.NumberFormat(locale, { style: "unit", unit: "day", unitDisplay: "long" })
    .formatToParts(n)
    .find((p) => p.type === "unit")?.value;

/** Tiká každou sekundu; před připojením null (žádný nesoulad při hydrataci). */
function useNow(): Date | null {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

export function NewYearCountdown({ locale }: { locale: string }) {
  const now = useNow();
  if (!now) return null;
  const S = STRINGS[locale] ?? STRINGS.en;
  const year = now.getFullYear();

  if (now.getMonth() === 0 && now.getDate() <= 6) {
    return (
      <section className="vv-newyear">
        <h2 className="vv-newyear__happy">{S.happy(year)}</h2>
      </section>
    );
  }
  if (now.getMonth() !== 11) return null;

  const left = new Date(year + 1, 0, 1).getTime() - now.getTime();
  // Zaokrouhlení nahoru: nula se neukáže dřív než přání.
  const seconds = Math.ceil(left / 1000);
  const parts = [Math.floor(seconds / (DAY / 1000)), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];

  return (
    <section className="vv-newyear" aria-labelledby="vv-newyear-title">
      <h2 className="vv-newyear__title" id="vv-newyear-title">
        {S.until(year + 1)}
      </h2>
      <div className="vv-newyear__count" role="timer" aria-live="off">
        {parts.map((v, i) => (
          <span key={i} className="vv-newyear__unit">
            <b>{i === 0 ? v : String(v).padStart(2, "0")}</b>
            <small>{i === 0 ? dayUnit(locale, v) : S.units[i - 1]}</small>
          </span>
        ))}
      </div>
    </section>
  );
}
