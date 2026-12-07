// Dekorativní pozadí motivu (celá stránka kurzu): moře s racky (piráti), hvězdné nebe s planetou
// (vesmírná expedice), papír s mřížkou a razítkem (agentura). Jen dekorace: aria-hidden,
// pointer-events: none, animace se vypínají při prefers-reduced-motion.

import type { MotifId } from "@/lib/edu/aifb/voice";

// Pevně dané pozice hvězd (deterministické kvůli hydrataci a cache).
const STARS = Array.from({ length: 70 }, (_, i) => {
  const x = (i * 137.508) % 100;
  const y = ((i * 61.8 + (i % 7) * 13) % 100);
  return { x, y, r: i % 9 === 0 ? 1.6 : i % 3 === 0 ? 1.1 : 0.7, d: (i % 5) * 0.8 };
});

function PirateBackdrop() {
  return (
    <>
      <svg className="mb-gulls" viewBox="0 0 300 80" preserveAspectRatio="xMidYMid meet">
        <path d="M20 40 q10 -10 20 0 q10 -10 20 0" />
        <path d="M90 22 q7 -7 14 0 q7 -7 14 0" />
        <path d="M150 52 q6 -6 12 0 q6 -6 12 0" />
      </svg>
      <div className="mb-waves">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="mb-wave mb-wave--back">
          <path d="M0 60 Q75 30 150 60 T300 60 T450 60 T600 60 T750 60 T900 60 T1050 60 T1200 60 V120 H0Z" />
        </svg>
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="mb-wave mb-wave--front">
          <path d="M0 70 Q100 45 200 70 T400 70 T600 70 T800 70 T1000 70 T1200 70 V120 H0Z" />
        </svg>
      </div>
      <svg className="mb-rose" viewBox="-50 -50 100 100">
        <circle r="44" fill="none" />
        <circle r="30" fill="none" />
        <path d="M0 -46 L7 0 L0 46 L-7 0Z M-46 0 L0 -7 L46 0 L0 7Z" />
        <text y="-36" textAnchor="middle">S</text>
      </svg>
    </>
  );
}

function SpaceBackdrop() {
  return (
    <>
      <svg className="mb-stars" viewBox="0 0 100 100" preserveAspectRatio="none">
        {STARS.map((star, i) => (
          <circle key={i} cx={star.x} cy={star.y} r={star.r / 6} style={{ animationDelay: `${star.d}s` }} className={i % 4 === 0 ? "mb-twinkle" : undefined} />
        ))}
      </svg>
      <svg className="mb-planet" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="56" className="mb-planet__body" />
        <path d="M60 92 C80 84 120 84 142 94" className="mb-planet__band" fill="none" />
        <path d="M56 112 C82 104 118 106 146 114" className="mb-planet__band" fill="none" />
        <ellipse cx="100" cy="104" rx="96" ry="22" className="mb-planet__ring" fill="none" transform="rotate(-14 100 104)" />
      </svg>
      <span className="mb-comet" />
    </>
  );
}

function AgencyBackdrop() {
  return (
    <>
      <div className="mb-grid" />
      <div className="mb-stamp">PŘÍSNĚ TAJNÉ</div>
      <svg className="mb-print" viewBox="0 0 100 120">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <ellipse key={i} cx="50" cy="62" rx={10 + i * 5} ry={14 + i * 6} fill="none" />
        ))}
      </svg>
      <span className="mb-scan" />
    </>
  );
}

export function MotifBackdrop({ motif }: { motif: MotifId }) {
  return (
    <div className={`mb mb--${motif}`} aria-hidden="true">
      {motif === "pirate" ? <PirateBackdrop /> : motif === "space" ? <SpaceBackdrop /> : <AgencyBackdrop />}
    </div>
  );
}
