// Časování scén (snímky při 30 fps). Délku scény změň tady; celková délka se dopočítá.
export const FPS = 30;
const s = (sec: number) => Math.round(sec * FPS);

export const SCENES = {
  hook: { from: 0, dur: s(4) }, //            0–4 s   soubor odlétá na server
  problem: { from: s(4), dur: s(4) }, //      4–8 s   další servery, otazníky
  turn: { from: s(8), dur: s(3) }, //         8–11 s  stop uploadu, wordmark
  privacy: { from: s(11), dur: s(9) }, //     11–20 s štít, počítadlo, 0 B
  montage: { from: s(20), dur: s(10) }, //    20–30 s karty nástrojů + kategorie
  benefits: { from: s(30), dur: s(4) }, //    30–34 s pilulky
  cta: { from: s(34), dur: s(3) }, //         34–37 s adresní řádek
  sting: { from: s(37), dur: s(6) }, //       37–43 s logo VeVit + tagline
} as const;

export const TOTAL_FRAMES = SCENES.sting.from + SCENES.sting.dur;

// Detaily uvnitř scén (relativně k začátku scény).
export const T = {
  hook: { lineIn: s(0.5), flyStart: s(0.6) },
  problem: { lineIn: s(0.3) },
  turn: { strike: s(0.15), cut: s(0.7) },
  privacy: {
    shield: s(0.9),
    counterStart: s(2.4),
    counterEnd: s(4.4),
    claimIn: s(2.2),
    network: s(1.6),
    lineIn: s(5.8),
  },
  montage: {
    typeStart: s(0.2),
    typePerChar: 2,
    dropdown: s(0.9),
    gridStart: s(2.2),
    cardEvery: 10,
    categoriesStart: s(6.2),
    tileEvery: 5,
  },
  benefits: { pillsStart: s(1.0), pillEvery: s(0.5) },
  cta: { typeStart: s(0.3), typePerChar: 2, cursorMove: s(1.3), click: s(1.95) },
  sting: {
    silence: s(0.5), //      černá + ticho
    logoIn: s(0.5),
    shimmer: s(1.0),
    voice: s(1.3), //       začátek hlasu (slova viz COPY.sting.words)
    holdAfterVoice: s(1.5),
    fadeOut: s(0.7),
  },
} as const;
