// Titulky a HUD uploadu.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { clamp } from "./ui";
import { C, FONT_DISPLAY, FONT_TEXT, useLayout } from "../theme";

/** Hlavní titulek scény. Ve 16:9 nahoře, v 9:16 nahoře uvnitř bezpečné zóny (≥ 250 px od kraje). */
export const Caption: React.FC<{
  text: string;
  at: number;
  until?: number;
  dark?: boolean;
  position?: "top" | "bottom";
  size?: number;
}> = ({ text, at, until, dark = false, position = "top", size }) => {
  const frame = useCurrentFrame();
  const { vertical, safeTop, safeBottom } = useLayout();
  const inA = interpolate(frame, [at, at + 10], [0, 1], clamp);
  const outA = until === undefined ? 1 : interpolate(frame, [until - 6, until], [1, 0], clamp);
  const a = Math.min(inA, outA);
  if (a <= 0) return null;
  const fontSize = size ?? (vertical ? 66 : 70);
  const pos: React.CSSProperties =
    position === "top"
      ? { top: vertical ? safeTop + 30 : 90 }
      : { bottom: vertical ? safeBottom + 40 : 80 };
  return (
    <div
      style={{
        position: "absolute",
        left: vertical ? 70 : 160,
        right: vertical ? 70 : 160,
        ...pos,
        textAlign: "center",
        fontFamily: FONT_DISPLAY,
        fontWeight: 800,
        fontSize,
        lineHeight: 1.12,
        letterSpacing: -fontSize * 0.03,
        color: dark ? C.darkInk : C.ink,
        opacity: a,
        transform: `translateY(${(1 - inA) * 24}px)`,
        textWrap: "balance",
      }}
    >
      {text}
    </div>
  );
};

/** Lišta „Nahrávání na server…“ s průběhem. */
export const UploadHud: React.FC<{ progress: number; label: string; frozen?: boolean; strike?: number; scale?: number; style?: React.CSSProperties }> = ({
  progress,
  label,
  frozen = false,
  strike = 0,
  scale,
  style,
}) => {
  const { vertical } = useLayout();
  const s = scale ?? (vertical ? 1.15 : 1);
  const w = 620 * s;
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        bottom: vertical ? 300 : 70,
        transform: "translateX(-50%)",
        width: w,
        padding: `${18 * s}px ${24 * s}px`,
        borderRadius: 22 * s,
        background: "rgba(27,27,44,0.92)",
        border: `${1.5 * s}px solid ${C.darkLine}`,
        fontFamily: FONT_TEXT,
        color: C.darkInk,
        boxSizing: "border-box",
        ...style,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22 * s, fontWeight: 600, marginBottom: 12 * s, color: C.darkMuted }}>
        <span>{label}</span>
        <span style={{ fontVariantNumeric: "tabular-nums", color: frozen ? "#ff8a8d" : C.darkInk }}>{Math.round(progress * 100)} %</span>
      </div>
      <div style={{ position: "relative", height: 12 * s, borderRadius: 999, background: "#2a2a3f", overflow: "hidden" }}>
        <div style={{ width: `${progress * 100}%`, height: "100%", borderRadius: 999, background: frozen ? "#ff5a5f" : "linear-gradient(90deg,#7a6cff,#5546ff)" }} />
      </div>
      {strike > 0 ? (
        <div
          style={{
            position: "absolute",
            left: -16 * s,
            top: "50%",
            height: 8 * s,
            width: `calc(${strike * 100}% + ${32 * s * strike}px)`,
            background: "#ff5a5f",
            borderRadius: 999,
            transform: "rotate(-6deg)",
            boxShadow: "0 0 18px rgba(255,90,95,.7)",
          }}
        />
      ) : null}
    </div>
  );
};
