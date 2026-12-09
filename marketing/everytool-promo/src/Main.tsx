import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Benefits } from "./scenes/Benefits";
import { Cta } from "./scenes/Cta";
import { Montage } from "./scenes/Montage";
import { Opening } from "./scenes/Opening";
import { Privacy } from "./scenes/Privacy";
import { Sting } from "./scenes/Sting";
import { Turn } from "./scenes/Turn";
import { Soundtrack } from "./Soundtrack";
import { SCENES } from "./timeline";

export const Main: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Sequence name="1–2 Hook + Problém" from={SCENES.hook.from} durationInFrames={SCENES.hook.dur + SCENES.problem.dur}>
      <Opening />
    </Sequence>
    <Sequence name="3 Zlom" from={SCENES.turn.from} durationInFrames={SCENES.turn.dur}>
      <Turn />
    </Sequence>
    <Sequence name="4 Soukromí" from={SCENES.privacy.from} durationInFrames={SCENES.privacy.dur}>
      <Privacy />
    </Sequence>
    <Sequence name="5 Šíře" from={SCENES.montage.from} durationInFrames={SCENES.montage.dur}>
      <Montage />
    </Sequence>
    <Sequence name="6 Benefity" from={SCENES.benefits.from} durationInFrames={SCENES.benefits.dur}>
      <Benefits />
    </Sequence>
    <Sequence name="7 CTA" from={SCENES.cta.from} durationInFrames={SCENES.cta.dur}>
      <Cta />
    </Sequence>
    <Sequence name="8 Sting" from={SCENES.sting.from} durationInFrames={SCENES.sting.dur}>
      <Sting />
    </Sequence>
    <Soundtrack />
  </AbsoluteFill>
);
