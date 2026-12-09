// Scéna 8 (37–43 s): černá, půl vteřiny ticha, logo VeVit se světelným přejezdem a jemnou září,
// pod ním tagline slovo po slově synchronně s hlasem; podržet 1,5 s a stmívačka do černé.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COPY } from "../copy";
import { clamp } from "../components/ui";
import { FONT_DISPLAY, useLayout } from "../theme";
import { SCENES, T } from "../timeline";

export const LOGO = staticFile("brand/vevit-logo.png");

export const Sting: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { vertical } = useLayout();
  const S = T.sting;
  const dur = SCENES.sting.dur;

  const logoIn = interpolate(frame, [S.logoIn, S.logoIn + 30], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const glow = interpolate(frame, [S.logoIn + 10, S.logoIn + 60], [0, 1], clamp);
  const sweep = interpolate(frame, [S.shimmer, S.shimmer + 34], [-0.35, 1.35], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const fade = interpolate(frame, [dur - S.fadeOut, dur], [1, 0], clamp);

  const size = vertical ? 600 : 470;

  return (
    <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center" }}>
      <div style={{ opacity: fade, display: "flex", flexDirection: "column", alignItems: "center", gap: vertical ? 80 : 56, marginTop: vertical ? -40 : -20 }}>
        <div
          style={{
            position: "relative",
            width: size,
            height: Math.round((size * 592) / 609),
            opacity: logoIn,
            transform: `scale(${0.94 + 0.06 * logoIn})`,
            filter: `drop-shadow(0 0 ${28 * glow}px rgba(46, 207, 160, ${0.4 * glow})) drop-shadow(0 0 ${70 * glow}px rgba(130, 230, 170, ${0.16 * glow}))`,
          }}
        >
          <Img src={LOGO} style={{ width: "100%", height: "100%" }} />
          {/* světelný přejezd maskovaný tvarem loga */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(105deg, transparent ${(sweep - 0.12) * 100}%, rgba(255,255,255,0.85) ${sweep * 100}%, transparent ${(sweep + 0.12) * 100}%)`,
              WebkitMaskImage: `url(${LOGO})`,
              maskImage: `url(${LOGO})`,
              WebkitMaskSize: "100% 100%",
              maskSize: "100% 100%",
              mixBlendMode: "screen",
            }}
          />
        </div>
        <div style={{ display: "flex", gap: vertical ? 30 : 34, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: vertical ? 76 : 64, letterSpacing: 1, color: "#f2f2f7" }}>
          {COPY.sting.words.map((w) => {
            const at = S.voice + Math.round(w.at * fps);
            const a = interpolate(frame, [at, at + 8], [0, 1], clamp);
            return (
              <span key={w.text} style={{ opacity: a, transform: `translateY(${(1 - a) * 14}px)`, filter: `blur(${(1 - a) * 6}px)` }}>
                {w.text}
              </span>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
