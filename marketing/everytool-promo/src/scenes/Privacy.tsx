// Scéna 4 (11–20 s): soubor zůstává v prohlížeči, kolem se uzavře hranice zařízení se štítem,
// počítadlo lokálních nástrojů a indikátor sítě „Odesláno: 0 B“.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { COPY, DOMAIN, fill } from "../copy";
import { BrowserWindow, FileDoc, HeroBlobs, ToolIcon, clamp, usePop } from "../components/ui";
import { Caption } from "../components/text";
import { STATS } from "../stats";
import { C, FONT_DISPLAY, FONT_TEXT, useLayout } from "../theme";
import { SCENES, T } from "../timeline";

export const Privacy: React.FC = () => {
  const frame = useCurrentFrame();
  const { vertical, safeTop } = useLayout();
  const P = T.privacy;

  const enter = usePop(0, { damping: 14, stiffness: 120 });
  const shieldPop = usePop(P.shield, { damping: 10, stiffness: 150 });
  const ring = interpolate(frame, [P.shield - 8, P.shield + 16], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const netPop = usePop(P.network);
  const claimIn = interpolate(frame, [P.claimIn, P.claimIn + 10], [0, 1], clamp);

  // Počítadlo: plné znění → LOCAL; zkrácené („Přes N“) → N zaokrouhlené dolů na desítky.
  const target = STATS.fullClaim ? STATS.local : STATS.localFloor10;
  const count = Math.round(
    interpolate(frame, [P.counterStart, P.counterEnd], [0, target], { ...clamp, easing: Easing.out(Easing.cubic) }),
  );
  const above = STATS.fullClaim ? fill(COPY.privacy.fullAbove, { TOTAL: STATS.total }) : COPY.privacy.shortAbove;
  const below = STATS.fullClaim ? COPY.privacy.fullBelow : COPY.privacy.shortBelow;

  const bw = vertical ? 900 : 860;
  const bh = vertical ? 600 : 600;
  const browserPos: React.CSSProperties = vertical
    ? { left: (1080 - bw) / 2, top: safeTop + 40 }
    : { left: 150, top: 180 };

  // Hranice zařízení (čárkovaný rámeček kolem okna).
  const pad = 34;
  const perim = 2 * (bw + bh + 4 * pad);

  return (
    <AbsoluteFill style={{ background: C.lilac }}>
      <HeroBlobs appear={0.55} scale={1.1} skip={[0]} />

      <div style={{ position: "absolute", ...browserPos, transform: `translateY(${(1 - enter) * 60}px)`, opacity: enter }}>
        {/* hranice zařízení */}
        <svg
          width={bw + pad * 2}
          height={bh + pad * 2}
          style={{ position: "absolute", left: -pad, top: -pad, overflow: "visible" }}
        >
          <rect
            x={2}
            y={2}
            width={bw + pad * 2 - 4}
            height={bh + pad * 2 - 4}
            rx={44}
            fill="none"
            stroke={C.green}
            strokeWidth={5}
            strokeDasharray={ring < 1 ? `${perim * ring} ${perim}` : "16 12"}
            strokeDashoffset={ring < 1 ? 0 : -frame * 0.8}
          />
        </svg>
        <div
          style={{
            position: "absolute",
            left: 40,
            top: -pad - 22,
            padding: "6px 16px",
            borderRadius: 999,
            background: C.green,
            color: "#06321f",
            fontFamily: FONT_TEXT,
            fontWeight: 800,
            fontSize: 22,
            opacity: ring,
          }}
        >
          {COPY.privacy.deviceLabel}
        </div>

        <BrowserWindow width={bw} height={bh} url={<span style={{ color: C.ink }}>{DOMAIN}</span>}>
          <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", background: C.bg }}>
            <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
              {/* záře štítu */}
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: 140,
                  width: 420,
                  height: 420,
                  transform: `translate(-50%,-50%) scale(${shieldPop})`,
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(63,212,150,0.22) 0%, rgba(63,212,150,0) 68%)",
                }}
              />
              <FileDoc name={COPY.hook.fileName} size={COPY.hook.fileSize} scale={1.2} />
              <div
                style={{
                  position: "absolute",
                  right: -64,
                  top: -40,
                  width: 104,
                  height: 104,
                  borderRadius: 30,
                  background: "#188A4A",
                  color: "#fff",
                  display: "grid",
                  placeItems: "center",
                  transform: `scale(${shieldPop}) rotate(${(1 - shieldPop) * -30}deg)`,
                  boxShadow: "0 14px 30px rgba(24,138,74,.35)",
                }}
              >
                <ToolIcon name="ShieldCheck" size={58} />
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 18px",
                  borderRadius: 999,
                  background: "rgb(63 212 150 / 0.14)",
                  color: C.greenText,
                  fontFamily: FONT_TEXT,
                  fontWeight: 700,
                  fontSize: 22,
                  opacity: shieldPop,
                }}
              >
                <ToolIcon name="Check" size={22} />
                {COPY.privacy.fileStatus}
              </div>
            </div>
            {/* indikátor sítě */}
            <div
              style={{
                position: "absolute",
                right: 24,
                bottom: 24,
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 20px",
                borderRadius: 16,
                background: C.ink,
                color: "#fff",
                fontFamily: FONT_TEXT,
                fontSize: 22,
                fontWeight: 600,
                transform: `scale(${netPop})`,
                transformOrigin: "100% 100%",
              }}
            >
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: C.green, boxShadow: `0 0 12px ${C.green}` }} />
              <span style={{ color: "#b9bbcc" }}>{COPY.privacy.networkLabel}</span>
              <span style={{ fontVariantNumeric: "tabular-nums", fontWeight: 800 }}>{COPY.privacy.network}</span>
            </div>
          </AbsoluteFill>
        </BrowserWindow>
      </div>

      {/* počítadlo + claim */}
      <div
        style={{
          position: "absolute",
          ...(vertical ? { left: 70, right: 70, top: safeTop + 40 + bh + 90 } : { left: 1090, right: 90, top: 250 }),
          display: "flex",
          flexDirection: "column",
          alignItems: vertical ? "center" : "flex-start",
          textAlign: vertical ? "center" : "left",
          opacity: claimIn,
          transform: `translateY(${(1 - claimIn) * 30}px)`,
          color: C.ink,
        }}
      >
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: vertical ? 62 : 60, letterSpacing: -1.5 }}>{above}</div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 800,
            fontSize: vertical ? 250 : 260,
            lineHeight: 0.95,
            letterSpacing: -8,
            color: C.accent,
            fontVariantNumeric: "tabular-nums",
            margin: "6px 0 10px",
          }}
        >
          {count}
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: vertical ? 52 : 50, lineHeight: 1.15, letterSpacing: -1, textWrap: "balance", maxWidth: 760 }}>
          {below}
        </div>
      </div>

      <Caption at={P.lineIn} text={COPY.privacy.line} position="bottom" size={vertical ? 56 : 54} />
    </AbsoluteFill>
  );
};

export const PRIVACY_DUR = SCENES.privacy.dur;
