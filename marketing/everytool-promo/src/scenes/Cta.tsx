// Scéna 7 (34–37 s): do adresního řádku se napíše everytool.cz, kurzor klikne na tlačítko.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { COPY, DOMAIN } from "../copy";
import { Cursor, HeroBlobs, Mark, ToolIcon, clamp } from "../components/ui";
import { C, FONT_TEXT, useLayout } from "../theme";
import { T } from "../timeline";

export const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const { vertical, width, height } = useLayout();
  const P = T.cta;

  const typed = Math.max(0, Math.min(DOMAIN.length, Math.floor((frame - P.typeStart) / P.typePerChar) + 1));
  const shown = frame < P.typeStart ? "" : DOMAIN.slice(0, typed);
  const barW = vertical ? 940 : 1120;
  const barH = vertical ? 120 : 120;
  const cx = width / 2;
  const cy = height / 2 - (vertical ? 60 : 40);

  // Kurzor: zprava dole → na tlačítko.
  const btnY = cy + barH / 2 + 110;
  const move = interpolate(frame, [P.cursorMove, P.click - 4], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const curX = interpolate(move, [0, 1], [width * 0.86, cx + 40]);
  const curY = interpolate(move, [0, 1], [height * (vertical ? 0.78 : 0.92), btnY + 10]);
  const press = interpolate(frame, [P.click, P.click + 3, P.click + 9], [0, 1, 0], clamp);
  const ripple = interpolate(frame, [P.click, P.click + 18], [0, 1], clamp);
  const appear = interpolate(frame, [0, 8], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ background: C.lilac, fontFamily: FONT_TEXT }}>
      <HeroBlobs appear={1} scale={1.2} />
      {/* adresní řádek */}
      <div
        style={{
          position: "absolute",
          left: cx - barW / 2,
          top: cy - barH / 2,
          width: barW,
          height: barH,
          borderRadius: 999,
          background: "#fff",
          border: `3px solid ${C.accent}`,
          boxShadow: "0 0 0 8px rgba(85,70,255,0.14), 0 24px 60px rgba(26,26,46,0.12)",
          display: "flex",
          alignItems: "center",
          gap: 22,
          padding: "0 40px",
          opacity: appear,
          transform: `scale(${0.95 + 0.05 * appear})`,
        }}
      >
        <span style={{ color: C.greenText, display: "flex" }}>
          <ToolIcon name="Lock" size={40} />
        </span>
        <span style={{ fontSize: vertical ? 60 : 62, fontWeight: 700, color: C.ink, letterSpacing: -1 }}>
          {shown}
          <span style={{ display: "inline-block", width: 4, height: 60, marginLeft: 4, verticalAlign: "middle", background: C.accent, opacity: Math.floor(frame / 8) % 2 ? 1 : 0 }} />
        </span>
        <span style={{ flex: 1 }} />
        <Mark size={64} />
      </div>

      {/* tlačítko */}
      <div
        style={{
          position: "absolute",
          left: cx,
          top: btnY,
          transform: `translate(-50%,-50%) scale(${1 - press * 0.06})`,
          height: 96,
          padding: "0 56px",
          borderRadius: 999,
          background: C.accent,
          color: "#fff",
          fontSize: 38,
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          gap: 16,
          boxShadow: "0 16px 36px rgba(85,70,255,0.35)",
          opacity: interpolate(frame, [P.cursorMove - 12, P.cursorMove], [0, 1], clamp),
        }}
      >
        {COPY.cta.button}
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
        {ripple > 0 && ripple < 1 ? (
          <span
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 120,
              height: 120,
              borderRadius: "50%",
              border: `4px solid ${C.accent}`,
              transform: `translate(-50%,-50%) scale(${1 + ripple * 3.4})`,
              opacity: 1 - ripple,
            }}
          />
        ) : null}
      </div>

      {/* kurzor */}
      {frame >= P.cursorMove - 6 ? (
        <div style={{ position: "absolute", left: curX, top: curY }}>
          <Cursor scale={1.6} pressed={press} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
