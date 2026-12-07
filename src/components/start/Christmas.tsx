"use client";

// Vánoční výzdoba úvodní stránky: sníh, světelná girlanda a adventní věnec
// s odpočtem do další adventní neděle. Vše se počítá v prohlížeči podle
// místního času návštěvníka, takže v neděli o půlnoci se sama zapálí další
// svíčka. Mimo sezónu (21. 11. – 6. 1.) se nevykreslí nic.

import { useEffect, useState, type CSSProperties } from "react";

const DAY = 86_400_000;

interface AdventState {
  /** Počet zapálených svíček (0–4). */
  lit: number;
  /** Cíl odpočtu, nebo null po Štědrém dni. */
  target: number | null;
  /** Která neděle je cílem (1–4); 5 = Štědrý den. */
  next: number;
}

function sundays(year: number): Date[] {
  const eve = new Date(year, 11, 24);
  // 4. adventní neděle = poslední neděle před 25. 12. (může být i 24. 12.).
  const fourth = new Date(year, 11, 24 - eve.getDay());
  return [3, 2, 1, 0].map((w) => new Date(fourth.getFullYear(), fourth.getMonth(), fourth.getDate() - 7 * w));
}

/** Stav pro daný okamžik, nebo null mimo vánoční sezónu. */
export function adventState(now: Date): AdventState | null {
  const m = now.getMonth();
  const d = now.getDate();
  const inSeason = (m === 10 && d >= 21) || m === 11 || (m === 0 && d <= 6);
  if (!inSeason) return null;
  const year = m === 0 ? now.getFullYear() - 1 : now.getFullYear();
  const s = sundays(year).map((x) => x.getTime());
  const t = now.getTime();
  const lit = s.filter((x) => x <= t).length;
  if (lit < 4) return { lit, target: s[lit], next: lit + 1 };
  const eve = new Date(year, 11, 24).getTime();
  return t < eve ? { lit, target: eve, next: 5 } : { lit, target: null, next: 5 };
}

interface Strings {
  title: string;
  until: (n: number) => string;
  eve: string;
  merry: string;
  units: [string, string, string, string];
  candle: (n: number, lit: boolean) => string;
}

const ORD = (n: number) => `${n}.`;
const STRINGS: Record<string, Strings> = {
  cs: {
    title: "Adventní kalendář",
    until: (n) => `Do ${ORD(n)} adventní neděle zbývá`,
    eve: "Do Štědrého dne zbývá",
    merry: "Veselé Vánoce a šťastný nový rok!",
    units: ["dní", "hod", "min", "s"],
    candle: (n, l) => `${ORD(n)} svíčka – ${l ? "zapálená" : "nezapálená"}`,
  },
  sk: {
    title: "Adventný kalendár",
    until: (n) => `Do ${ORD(n)} adventnej nedele zostáva`,
    eve: "Do Štedrého dňa zostáva",
    merry: "Veselé Vianoce a šťastný nový rok!",
    units: ["dní", "hod", "min", "s"],
    candle: (n, l) => `${ORD(n)} sviečka – ${l ? "zapálená" : "nezapálená"}`,
  },
  en: {
    title: "Advent calendar",
    until: (n) => `Until the ${["1st", "2nd", "3rd", "4th"][n - 1]} Sunday of Advent`,
    eve: "Until Christmas Eve",
    merry: "Merry Christmas and a happy New Year!",
    units: ["days", "hrs", "min", "sec"],
    candle: (n, l) => `Candle ${n} – ${l ? "lit" : "not lit"}`,
  },
  de: {
    title: "Adventskalender",
    until: (n) => `Bis zum ${ORD(n)} Advent`,
    eve: "Bis Heiligabend",
    merry: "Frohe Weihnachten und ein gutes neues Jahr!",
    units: ["Tage", "Std", "Min", "Sek"],
    candle: (n, l) => `${ORD(n)} Kerze – ${l ? "brennt" : "aus"}`,
  },
  es: {
    title: "Calendario de Adviento",
    until: (n) => `Hasta el ${n}.º domingo de Adviento`,
    eve: "Hasta Nochebuena",
    merry: "¡Feliz Navidad y próspero Año Nuevo!",
    units: ["días", "h", "min", "s"],
    candle: (n, l) => `Vela ${n} – ${l ? "encendida" : "apagada"}`,
  },
  fr: {
    title: "Calendrier de l'Avent",
    until: (n) => `Jusqu'au ${n === 1 ? "1er" : `${n}e`} dimanche de l'Avent`,
    eve: "Jusqu'au réveillon de Noël",
    merry: "Joyeux Noël et bonne année !",
    units: ["jours", "h", "min", "s"],
    candle: (n, l) => `Bougie ${n} – ${l ? "allumée" : "éteinte"}`,
  },
  uk: {
    title: "Адвент-календар",
    until: (n) => `До ${n}-ї неділі Адвенту`,
    eve: "До Святвечора",
    merry: "Веселого Різдва та щасливого Нового року!",
    units: ["дн", "год", "хв", "с"],
    candle: (n, l) => `Свічка ${n} – ${l ? "запалена" : "не запалена"}`,
  },
};

/** Ticks every second; null before mount (no hydration mismatch). */
function useNow(): Date | null {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

// ---------- Sníh a girlanda ----------

const FLAKES = Array.from({ length: 42 }, (_, i) => {
  // Deterministický „náhodný" rozptyl (stejný na serveru i klientu).
  const r = (k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
  return {
    left: `${(r(1) * 100).toFixed(2)}%`,
    "--s": `${(3 + r(2) * 5).toFixed(1)}px`,
    "--d": `${(9 + r(3) * 12).toFixed(1)}s`,
    "--delay": `${(-r(4) * 20).toFixed(1)}s`,
    "--x": `${((r(5) - 0.5) * 80).toFixed(0)}px`,
    "--o": (0.35 + r(6) * 0.5).toFixed(2),
  } as CSSProperties;
});

const BULBS = 24;
const WIRE = Array.from({ length: BULBS }, (_, i) => `Q${i + 0.5},10 ${i + 1},0`).join(" ");

export function ChristmasDecor() {
  const now = useNow();
  if (!now || !adventState(now)) return null;
  return (
    <>
      <div className="vv-xmas-snow" aria-hidden="true">
        {FLAKES.map((style, i) => (
          <i key={i} style={style} />
        ))}
      </div>
      <div className="vv-xmas-garland" aria-hidden="true">
        <svg viewBox={`0 0 ${BULBS} 10`} preserveAspectRatio="none">
          <path d={`M0,0 ${WIRE}`} vectorEffect="non-scaling-stroke" />
        </svg>
        {Array.from({ length: BULBS }, (_, i) => (
          <i key={i} style={{ left: `${((i + 0.5) / BULBS) * 100}%`, "--n": i } as CSSProperties} />
        ))}
      </div>
    </>
  );
}

// ---------- Adventní věnec ----------

// Pořadí zapalování: zleva, třetí svíčka je růžová (Gaudete).
const CANDLES = [
  { x: 74, base: 146, color: "#7b4bb3" },
  { x: 128, base: 124, color: "#7b4bb3" },
  { x: 192, base: 124, color: "#d77fb0" },
  { x: 246, base: 146, color: "#7b4bb3" },
];
const BERRIES = [
  [48, 150], [70, 168], [112, 174], [160, 176], [208, 174], [250, 168], [272, 150],
  [92, 118], [228, 118], [160, 108],
];

function Wreath({ lit, S }: { lit: number; S: Strings }) {
  return (
    <svg className="vv-advent__wreath" viewBox="0 0 320 200" role="img" aria-label={CANDLES.map((_, i) => S.candle(i + 1, i < lit)).join(", ")}>
      <defs>
        <radialGradient id="vv-advent-glow">
          <stop offset="0" stopColor="#ffd27a" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="vv-advent-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ff7a18" />
          <stop offset=".6" stopColor="#ffc94a" />
          <stop offset="1" stopColor="#fff3c4" />
        </linearGradient>
      </defs>
      {/* zadní část věnce */}
      <ellipse cx="160" cy="142" rx="118" ry="34" className="vv-advent__green" />
      <ellipse cx="160" cy="142" rx="118" ry="34" className="vv-advent__needles" />
      {CANDLES.map((c, i) => {
        const on = i < lit;
        const top = c.base - 72;
        return (
          <g key={i} className={on ? "is-lit" : undefined} style={{ "--n": i } as CSSProperties}>
            {on && <circle cx={c.x} cy={top - 14} r="30" fill="url(#vv-advent-glow)" className="vv-advent__glow" />}
            <rect x={c.x - 11} y={top} width="22" height="72" rx="4" fill={c.color} />
            <rect x={c.x - 11} y={top} width="7" height="72" rx="3" fill="#fff" opacity=".14" />
            <line x1={c.x} y1={top} x2={c.x} y2={top - 7} stroke="#2a2a2a" strokeWidth="2" strokeLinecap="round" />
            {on && (
              <path
                className="vv-advent__flame"
                d={`M${c.x},${top - 30} C${c.x + 9},${top - 16} ${c.x + 7},${top - 4} ${c.x},${top - 3} C${c.x - 7},${top - 4} ${c.x - 9},${top - 16} ${c.x},${top - 30} Z`}
                fill="url(#vv-advent-flame)"
              />
            )}
          </g>
        );
      })}
      {/* přední část věnce překryje paty svíček */}
      <path d="M42,142 A118,34 0 0 0 278,142" className="vv-advent__green front" />
      <path d="M42,142 A118,34 0 0 0 278,142" className="vv-advent__needles front" />
      {BERRIES.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill="#c8102e" stroke="#7a0a1c" strokeWidth="1" />
      ))}
    </svg>
  );
}

export function AdventCalendar({ locale }: { locale: string }) {
  const now = useNow();
  const state = now && adventState(now);
  if (!now || !state) return null;
  const S = STRINGS[locale] ?? STRINGS.en;
  const left = state.target === null ? 0 : Math.max(0, state.target - now.getTime());
  const parts = [Math.floor(left / DAY), Math.floor(left / 3_600_000) % 24, Math.floor(left / 60_000) % 60, Math.floor(left / 1000) % 60];

  return (
    <section className="vv-advent" aria-labelledby="vv-advent-title">
      <h2 className="vv-start__label" id="vv-advent-title">
        {S.title}
      </h2>
      <Wreath lit={state.lit} S={S} />
      {state.target === null ? (
        <p className="vv-advent__merry">{S.merry}</p>
      ) : (
        <>
          <p className="vv-advent__until">{state.next === 5 ? S.eve : S.until(state.next)}</p>
          <div className="vv-advent__count" role="timer" aria-live="off">
            {parts.map((v, i) => (
              <span key={i} className="vv-advent__unit">
                <b>{i === 0 ? v : String(v).padStart(2, "0")}</b>
                <small>{S.units[i]}</small>
              </span>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
