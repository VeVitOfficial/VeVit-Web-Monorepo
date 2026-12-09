// Zvuková stopa. Všechny zvuky jsou syntetizované (scripts/make-audio.sh), hlas z Piper TTS.
// Hlasitosti: hlas taglinu a sting dominují, podklad a SFX pod nimi.
import React from "react";
import { Audio } from "@remotion/media";
import { staticFile } from "remotion";
import { COPY, DOMAIN, GRID_CATEGORIES } from "./copy";
import { MONTAGE_TOOLS } from "./scenes/Montage";
import { SCENES, T } from "./timeline";

const a = (f: string) => staticFile(`audio/${f}`);

const VOL = {
  voice: 1.0,
  sting: 0.9,
  bed: 0.32,
  sfx: 0.55,
  pop: 0.45,
  key: 0.6,
};

export const Soundtrack: React.FC = () => {
  const { hook, problem, turn, privacy, montage, benefits, cta, sting } = SCENES;
  const M = T.montage;
  const sfx: { src: string; at: number; vol: number }[] = [
    { src: "whoosh.wav", at: hook.from + T.hook.flyStart, vol: VOL.sfx },
    { src: "whoosh.wav", at: problem.from + 14, vol: VOL.sfx * 0.6 },
    { src: "stop.wav", at: turn.from, vol: 0.8 },
    { src: "pop.wav", at: turn.from + T.turn.cut, vol: 0.7 },
    { src: "shield.wav", at: privacy.from + T.privacy.shield, vol: 0.7 },
    { src: "pop.wav", at: privacy.from + T.privacy.network, vol: VOL.pop },
    ...Array.from({ length: 8 }, (_, i) => ({ src: "tick.wav", at: privacy.from + T.privacy.counterStart + i * 7, vol: 0.5 })),
    ...COPY.montage.searchQuery.split("").map((_, i) => ({ src: "key.wav", at: montage.from + M.typeStart + i * M.typePerChar, vol: VOL.key })),
    { src: "pop.wav", at: montage.from + M.dropdown, vol: VOL.pop },
    ...MONTAGE_TOOLS.map((_, i) => ({ src: "pop.wav", at: montage.from + M.gridStart + i * M.cardEvery, vol: VOL.pop })),
    { src: "whoosh.wav", at: montage.from + M.categoriesStart - 10, vol: VOL.sfx * 0.6 },
    ...GRID_CATEGORIES.map((_, i) => ({ src: "pop.wav", at: montage.from + M.categoriesStart + i * M.tileEvery, vol: VOL.pop * 0.8 })),
    ...COPY.benefits.pills.map((_, i) => ({ src: "pop.wav", at: benefits.from + T.benefits.pillsStart + i * T.benefits.pillEvery, vol: 0.6 })),
    ...DOMAIN.split("").map((_, i) => ({ src: "key.wav", at: cta.from + T.cta.typeStart + i * T.cta.typePerChar, vol: VOL.key })),
    { src: "click.wav", at: cta.from + T.cta.click, vol: 0.7 },
  ];

  return (
    <>
      <Audio src={a("bed-dark.wav")} from={0} durationInFrames={turn.from} volume={VOL.bed} />
      <Audio src={a("bed-bright.wav")} from={turn.from + T.turn.cut} durationInFrames={sting.from - (turn.from + T.turn.cut)} volume={VOL.bed} />
      {sfx.map((s, i) => (
        <Audio key={i} src={a(s.src)} from={s.at} volume={s.vol} />
      ))}
      {/* sting: po půl vteřině ticha */}
      <Audio src={a("sting.wav")} from={sting.from + T.sting.logoIn} volume={VOL.sting} />
      <Audio src={a("voice.wav")} from={sting.from + T.sting.voice} volume={VOL.voice} />
    </>
  );
};
