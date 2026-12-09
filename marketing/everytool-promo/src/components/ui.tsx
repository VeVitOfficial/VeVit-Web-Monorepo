// UI prvky ve stylu stránky EveryTool (repliky komponent z hub-app.tsx / tools.css).
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
// Ikony nástrojů se berou přímo z aplikace (jen import, nic se v ní nemění).
import { ToolIcon } from "../../../../src/components/tools/tool-icons.tsx";
import { C, CAT_COLORS, FONT_DISPLAY, FONT_TEXT, tint } from "../theme";

export { ToolIcon };

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Pružinový nástup (0→1) od snímku `at`. */
export function usePop(at: number, opts: { damping?: number; stiffness?: number; mass?: number } = {}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - at, fps, config: { damping: opts.damping ?? 12, stiffness: opts.stiffness ?? 170, mass: opts.mass ?? 0.8 } });
}

/** Lineární 0→1 mezi snímky a–b. */
export function useRamp(a: number, b: number) {
  const frame = useCurrentFrame();
  return interpolate(frame, [a, b], [0, 1], clamp);
}

// ── Značka EveryTool (public/brand/everytool/everytool-mark.svg) ──────────
export const Mark: React.FC<{ size: number; rotate?: number }> = ({ size, rotate = -6 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ transform: `rotate(${rotate}deg)`, flex: "none" }}>
    <rect width="100" height="100" rx="31" fill="#1A1A2E" />
    <rect x="19" y="19" width="26.25" height="26.25" rx="9.5" fill="#FF5A5F" />
    <circle cx="67.875" cy="32.125" r="13.125" fill="#FFD23F" />
    <circle cx="32.125" cy="67.875" r="13.125" fill="#2EC4B6" />
    <rect x="54.75" y="54.75" width="26.25" height="26.25" rx="9.5" fill="#8B5CF6" />
  </svg>
);

/** Wordmark EveryTool.cz + byline jako v logu (everytool-logo.svg). */
export const Wordmark: React.FC<{ scale?: number; byline?: boolean; dark?: boolean; markRotate?: number }> = ({
  scale = 1,
  byline = true,
  dark = false,
  markRotate = -6,
}) => (
  <div style={{ display: "flex", alignItems: "center", gap: 26 * scale }}>
    <Mark size={124 * scale} rotate={markRotate} />
    <div style={{ display: "flex", flexDirection: "column", gap: 6 * scale }}>
      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontWeight: 800,
          fontSize: 92 * scale,
          letterSpacing: -2.8 * scale,
          lineHeight: 1,
          color: dark ? C.darkInk : C.ink,
        }}
      >
        EveryTool<span style={{ color: dark ? "#7a6cff" : C.accent }}>.cz</span>
      </div>
      {byline ? (
        <div style={{ fontFamily: FONT_TEXT, fontWeight: 600, fontSize: 31 * scale, color: dark ? C.darkMuted : C.muted2 }}>
          by <span style={{ color: dark ? "#6ee6b4" : C.vevitGreen, fontWeight: 700 }}>VeVit</span> web applications
        </div>
      ) : null}
    </div>
  </div>
);

// ── Štítky ─────────────────────────────────────────────────────────────────
export const LocalBadge: React.FC<{ label: string; scale?: number }> = ({ label, scale = 1 }) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 6 * scale,
      height: 30 * scale,
      padding: `0 ${12 * scale}px`,
      borderRadius: 999,
      fontFamily: FONT_TEXT,
      fontSize: 16 * scale,
      fontWeight: 700,
      whiteSpace: "nowrap",
      background: "rgb(63 212 150 / 0.12)",
      color: C.greenText,
      border: `${1.5 * scale}px solid rgb(63 212 150 / 0.35)`,
    }}
  >
    <span style={{ width: 8 * scale, height: 8 * scale, borderRadius: "50%", background: C.green }} />
    {label}
  </span>
);

export const NewBadge: React.FC<{ label: string; scale?: number }> = ({ label, scale = 1 }) => (
  <span
    style={{
      background: C.yellow,
      color: C.ink,
      fontFamily: FONT_TEXT,
      fontSize: 15 * scale,
      fontWeight: 800,
      padding: `${5 * scale}px ${12 * scale}px`,
      borderRadius: 999,
      letterSpacing: 0.3,
    }}
  >
    {label}
  </span>
);

// ── Karta nástroje (.tools-app .tool-card) ───────────────────────────────────
export type CardTool = { slug: string; name: string; description: string; category: keyof typeof CAT_COLORS; icon: string };

export const ToolCard: React.FC<{
  tool: CardTool;
  localLabel: string;
  newLabel?: string;
  width: number;
  compact?: boolean;
  scale?: number;
  height?: number;
}> = ({ tool, localLabel, newLabel, width, compact = false, scale = 1, height }) => {
  const color = CAT_COLORS[tool.category];
  return (
    <div
      style={{
        width,
        height,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        borderRadius: 26 * scale,
        border: `${2 * scale}px solid ${C.line}`,
        background: C.bg,
        padding: 22 * scale,
        boxShadow: `0 ${16 * scale}px ${36 * scale}px ${C.shadow}`,
        fontFamily: FONT_TEXT,
        color: C.ink,
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 * scale }}>
        <span
          style={{
            width: 60 * scale,
            height: 60 * scale,
            borderRadius: 18 * scale,
            display: "grid",
            placeItems: "center",
            background: `color-mix(in srgb, ${color} 10%, transparent)`,
            color,
          }}
        >
          <ToolIcon name={tool.icon} size={30 * scale} />
        </span>
        <span style={{ display: "flex", gap: 8 * scale, alignItems: "center" }}>
          {newLabel ? <NewBadge label={newLabel} scale={scale} /> : null}
          <LocalBadge label={localLabel} scale={scale} />
        </span>
      </div>
      <div style={{ fontSize: 25 * scale, fontWeight: 800, lineHeight: 1.25, marginBottom: compact ? 0 : 6 * scale }}>{tool.name}</div>
      {compact ? null : (
        <div
          style={{
            fontSize: 17 * scale,
            lineHeight: 1.45,
            color: C.muted2,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {tool.description}
        </div>
      )}
    </div>
  );
};

// ── Ikony kategorií (CATEGORY_ICON_PATH z hub-app.tsx) ───────────────────────
export const CATEGORY_ICON_PATH: Record<keyof typeof CAT_COLORS, string> = {
  pdf: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8",
  image: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM11 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM21 15l-3.1-3.1a2 2 0 0 0-2.8 0L6 21",
  media: "M16 10.5l5.2-3a.5.5 0 0 1 .8.4v8.2a.5.5 0 0 1-.8.4L16 13.5zM4 5.5h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z",
  text: "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2M9 20h6M12 4v16",
  ai: "M11.5 3.2a.5.5 0 0 1 1 0l1.6 5.3 5.3 1.6a.5.5 0 0 1 0 1l-5.3 1.6-1.6 5.3a.5.5 0 0 1-1 0l-1.6-5.3-5.3-1.6a.5.5 0 0 1 0-1l5.3-1.6zM19 16v4M21 18h-4M5 4v3M6.5 5.5h-3",
  dev: "M16 18l6-6-6-6M8 6l-6 6 6 6",
  security: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
  calc: "M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM8 6h8M8 10h8M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01",
};

/** Dlaždice kategorie (.et-tile) — bez počtu nástrojů. */
export const CategoryTile: React.FC<{
  cat: keyof typeof CAT_COLORS;
  label: string;
  desc: string;
  width: number;
  height: number;
  scale?: number;
}> = ({ cat, label, desc, width, height, scale = 1 }) => {
  const c = CAT_COLORS[cat];
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        width,
        height,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        gap: 14 * scale,
        padding: 24 * scale,
        borderRadius: 26 * scale,
        background: tint(c),
        color: C.ink,
        fontFamily: FONT_TEXT,
      }}
    >
      <span style={{ width: 58 * scale, height: 58 * scale, borderRadius: 17 * scale, background: "#fff", color: c, display: "grid", placeItems: "center" }}>
        <svg width={28 * scale} height={28 * scale} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d={CATEGORY_ICON_PATH[cat]} />
        </svg>
      </span>
      <b style={{ fontFamily: FONT_DISPLAY, fontSize: 30 * scale, fontWeight: 700, letterSpacing: -0.3 }}>{label}</b>
      <span style={{ fontSize: 17 * scale, lineHeight: 1.45, color: C.muted }}>{desc}</span>
      <span
        style={{
          position: "absolute",
          right: -30 * scale,
          bottom: -30 * scale,
          width: 110 * scale,
          height: 110 * scale,
          borderRadius: "50%",
          background: c,
          opacity: 0.08,
        }}
      />
    </div>
  );
};

// ── Okno prohlížeče ─────────────────────────────────────────────────────────
export const BrowserWindow: React.FC<{
  width: number;
  height: number;
  url?: React.ReactNode;
  children?: React.ReactNode;
  scale?: number;
}> = ({ width, height, url, children, scale = 1 }) => (
  <div
    style={{
      width,
      height,
      borderRadius: 28 * scale,
      background: C.bg,
      border: `${2 * scale}px solid ${C.line}`,
      boxShadow: `0 ${30 * scale}px ${70 * scale}px rgba(26,26,46,0.14)`,
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      position: "relative",
    }}
  >
    <div style={{ height: 64 * scale, flex: "none", display: "flex", alignItems: "center", gap: 18 * scale, padding: `0 ${22 * scale}px`, borderBottom: `${1.5 * scale}px solid ${C.line}`, background: C.soft }}>
      <span style={{ display: "flex", gap: 9 * scale }}>
        {[C.coral, C.sun, C.teal].map((c) => (
          <span key={c} style={{ width: 14 * scale, height: 14 * scale, borderRadius: "50%", background: c }} />
        ))}
      </span>
      <div
        style={{
          flex: 1,
          height: 38 * scale,
          borderRadius: 999,
          background: C.chip,
          display: "flex",
          alignItems: "center",
          gap: 10 * scale,
          padding: `0 ${16 * scale}px`,
          fontFamily: FONT_TEXT,
          fontSize: 18 * scale,
          fontWeight: 600,
          color: C.muted,
        }}
      >
        <span style={{ color: C.greenText, display: "flex" }}>
          <ToolIcon name="Lock" size={16 * scale} />
        </span>
        {url}
      </div>
    </div>
    <div style={{ position: "relative", flex: 1 }}>{children}</div>
  </div>
);

// ── Soubor PDF ──────────────────────────────────────────────────────────────
export const FileDoc: React.FC<{ name: string; size?: string; scale?: number; dark?: boolean }> = ({ name, size, scale = 1, dark = false }) => (
  <div
    style={{
      width: 190 * scale,
      height: 236 * scale,
      position: "relative",
      borderRadius: 22 * scale,
      background: dark ? "#f2f2f7" : "#fff",
      border: `${2 * scale}px solid ${dark ? "#ffffff" : C.line2}`,
      boxShadow: dark ? `0 0 ${40 * scale}px rgba(255,90,95,0.25)` : `0 ${18 * scale}px ${40 * scale}px rgba(26,26,46,0.12)`,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-end",
      padding: 16 * scale,
      boxSizing: "border-box",
      fontFamily: FONT_TEXT,
    }}
  >
    {/* řádky textu */}
    <div style={{ position: "absolute", top: 28 * scale, left: 26 * scale, right: 26 * scale, display: "flex", flexDirection: "column", gap: 11 * scale }}>
      {[1, 0.8, 0.92, 0.6, 0.85].map((w, i) => (
        <span key={i} style={{ height: 8 * scale, width: `${w * 100}%`, borderRadius: 4, background: "#dcdce8" }} />
      ))}
    </div>
    <span
      style={{
        background: CAT_COLORS.pdf,
        color: "#fff",
        fontWeight: 800,
        fontSize: 20 * scale,
        padding: `${4 * scale}px ${12 * scale}px`,
        borderRadius: 8 * scale,
        marginBottom: 10 * scale,
      }}
    >
      PDF
    </span>
    <span style={{ fontSize: 19 * scale, fontWeight: 700, color: C.ink, whiteSpace: "nowrap" }}>{name}</span>
    {size ? <span style={{ fontSize: 15 * scale, fontWeight: 600, color: C.muted2 }}>{size}</span> : null}
  </div>
);

// ── Server (anonymní, tmavý) ────────────────────────────────────────────────
export const ServerBox: React.FC<{ scale?: number; blink?: number; tone?: string }> = ({ scale = 1, blink = 0, tone = "#3a3a55" }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 10 * scale }}>
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        style={{
          width: 170 * scale,
          height: 48 * scale,
          borderRadius: 12 * scale,
          background: `linear-gradient(180deg, ${tone}, #23233a)`,
          border: `${1.5 * scale}px solid #4a4a6a`,
          display: "flex",
          alignItems: "center",
          gap: 10 * scale,
          padding: `0 ${16 * scale}px`,
          boxSizing: "border-box",
        }}
      >
        <span
          style={{
            width: 9 * scale,
            height: 9 * scale,
            borderRadius: "50%",
            background: Math.floor(blink / 6 + i) % 3 === 0 ? "#ff5a5f" : "#5d5d7d",
            boxShadow: Math.floor(blink / 6 + i) % 3 === 0 ? "0 0 10px #ff5a5f" : "none",
          }}
        />
        <span style={{ width: 9 * scale, height: 9 * scale, borderRadius: "50%", background: "#5d5d7d" }} />
        <span style={{ flex: 1 }} />
        {[0, 1, 2, 3].map((k) => (
          <span key={k} style={{ width: 4 * scale, height: 20 * scale, borderRadius: 2, background: "#45456a" }} />
        ))}
      </div>
    ))}
  </div>
);

// ── Kurzor myši ─────────────────────────────────────────────────────────────
export const Cursor: React.FC<{ scale?: number; pressed?: number }> = ({ scale = 1, pressed = 0 }) => (
  <svg width={44 * scale} height={52 * scale} viewBox="0 0 22 26" style={{ transform: `scale(${1 - pressed * 0.15})`, transformOrigin: "10% 10%", filter: "drop-shadow(0 6px 10px rgba(0,0,0,.25))" }}>
    <path d="M2 2 L2 21 L7 16.5 L10.5 24 L14 22.5 L10.6 15 L17.5 15 Z" fill={C.ink} stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);

// ── Dekorativní tvary z hero (et-blob) ──────────────────────────────────────
export const HeroBlobs: React.FC<{ appear?: number; scale?: number; skip?: number[] }> = ({ appear = 1, scale = 1, skip = [] }) => {
  const frame = useCurrentFrame();
  const f = (d: number) => Math.sin((frame + d * 40) / 30) * 8 * scale;
  const items: React.CSSProperties[] = [
    { left: "7%", top: "9%", width: 64, height: 64, borderRadius: "50%", background: C.sun },
    { left: "13%", top: "62%", width: 46, height: 46, borderRadius: 12, background: C.violet, rotate: "18deg" },
    { left: "4%", top: "82%", width: 30, height: 30, borderRadius: "50%", border: `6px solid ${C.coral}` },
    { right: "8%", top: "11%", width: 52, height: 52, borderRadius: 14, background: C.teal, rotate: "-14deg" },
    { right: "5%", top: "58%", width: 74, height: 74, borderRadius: "50%", border: `8px solid ${C.pink}` },
    { right: "15%", top: "86%", width: 26, height: 26, borderRadius: "50%", background: C.blue },
  ];
  return (
    <>
      {items.map((st, i) => skip.includes(i) ? null : (
        <span
          key={i}
          style={{
            position: "absolute",
            ...st,
            width: (st.width as number) * scale,
            height: (st.height as number) * scale,
            transform: `translateY(${f(i)}px) scale(${appear})`,
            opacity: appear,
          }}
        />
      ))}
    </>
  );
};
