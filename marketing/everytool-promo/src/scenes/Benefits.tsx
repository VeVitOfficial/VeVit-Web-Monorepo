// Scéna 6 (30–34 s): hero claim stránky + čtyři pilulky ve stylu rotujících slov (.et-word).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COPY } from "../copy";
import { HeroBlobs, clamp, usePop } from "../components/ui";
import { C, FONT_DISPLAY, useLayout } from "../theme";
import { T } from "../timeline";

const PILL_BG = [C.sun, C.teal, C.pink, C.green];
const PILL_ROT = [-2, 2, -1.5, 2.2];

export const Benefits: React.FC = () => {
  const frame = useCurrentFrame();
  const { vertical, safeTop } = useLayout();
  const titleIn = interpolate(frame, [0, 10], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: C.lilac, alignItems: "center", justifyContent: vertical ? "flex-start" : "center" }}>
      <HeroBlobs appear={1} scale={vertical ? 1.1 : 1.3} skip={vertical ? [] : [1]} />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: vertical ? 70 : 64,
          marginTop: vertical ? safeTop + 180 : 0,
          padding: "0 60px",
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 800,
            fontSize: vertical ? 88 : 86,
            lineHeight: 1.06,
            letterSpacing: -3,
            color: C.ink,
            textAlign: "center",
            maxWidth: vertical ? 900 : 1500,
            textWrap: "balance",
            opacity: titleIn,
            transform: `translateY(${(1 - titleIn) * 20}px)`,
          }}
        >
          {COPY.benefits.heroTitle}
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            flexDirection: vertical ? "column" : "row",
            alignItems: "center",
            justifyContent: "center",
            gap: vertical ? 34 : 30,
          }}
        >
          {COPY.benefits.pills.map((label, i) => (
            <Pill key={label} label={label} bg={PILL_BG[i]} rot={PILL_ROT[i]} at={T.benefits.pillsStart + i * T.benefits.pillEvery} big={vertical} />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Pill: React.FC<{ label: string; bg: string; rot: number; at: number; big: boolean }> = ({ label, bg, rot, at, big }) => {
  const frame = useCurrentFrame();
  const p = usePop(at, { damping: 9, stiffness: 200 });
  const float = frame > at + 15 ? Math.sin((frame - at) / 9) * 4 : 0;
  return (
    <span
      style={{
        display: "inline-block",
        padding: big ? "8px 36px" : "6px 28px",
        borderRadius: 22,
        background: bg,
        color: C.ink,
        fontFamily: FONT_DISPLAY,
        fontWeight: 800,
        fontSize: big ? 84 : 62,
        letterSpacing: -1.5,
        whiteSpace: "nowrap",
        transform: `translateY(${(1 - p) * -70 + float}px) scale(${0.5 + 0.5 * p}) rotate(${rot + (1 - p) * -24}deg)`,
        opacity: Math.min(1, p * 2),
      }}
    >
      {label}
    </span>
  );
};
