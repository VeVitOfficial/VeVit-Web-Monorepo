// Design tokeny převzaté ze stránky EveryTool (src/styles/tools.css `.tools-app`,
// src/components/tools/et-colors.ts, src/components/tools/fonts.ts, logo SVG v public/brand/everytool).
import { loadFont as loadBricolage } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { useVideoConfig } from "remotion";

const bricolage = loadBricolage("normal", { weights: ["700", "800"], subsets: ["latin", "latin-ext"] });
const jakarta = loadJakarta("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin", "latin-ext"] });

export const FONT_DISPLAY = `${bricolage.fontFamily}, 'Plus Jakarta Sans', sans-serif`;
export const FONT_TEXT = `${jakarta.fontFamily}, system-ui, sans-serif`;

export const C = {
  // světlé téma stránky
  bg: "#ffffff",
  soft: "#fafafd",
  lilac: "#f5f3ff", // pozadí hero
  ink: "#1a1a2e",
  muted: "#4a4f66",
  muted2: "#5b6075",
  line: "#ececf4",
  line2: "#e4e4ee",
  accent: "#5546ff",
  accentInk: "#4335e8",
  yellow: "#ffd23f",
  chip: "#f3f3f8",
  shadow: "rgba(26, 26, 46, 0.09)",
  // tmavé téma stránky
  darkBg: "#12121f",
  darkDeep: "#0b0b14",
  darkSurface: "#1b1b2c",
  darkLine: "#2a2a3f",
  darkInk: "#f2f2f7",
  darkMuted: "#b9bbcc",
  // značka (mark) a dekory hero
  coral: "#FF5A5F",
  sun: "#FFD23F",
  teal: "#2EC4B6",
  violet: "#8B5CF6",
  pink: "#FFB4C6",
  blue: "#2F6BFF",
  // štítek Lokálně (badge-loc-local na světlém pozadí)
  green: "#3fd496",
  greenText: "#0a6a46",
  vevitGreen: "#0A7D54",
  danger: "#eb4b4b",
} as const;

export const CAT_COLORS = {
  pdf: "#E5383B",
  image: "#7B3FF2",
  media: "#D42A80",
  text: "#B27600",
  ai: "#2F6BFF",
  dev: "#0B8A7B",
  security: "#188A4A",
  calc: "#DA5A0F",
} as const;

/** Barevný tón jako `.et-tint` (color-mix 11 % s bílou). */
export const tint = (c: string, pct = 11) => `color-mix(in srgb, ${c} ${pct}%, #ffffff)`;

/** Layout podle orientace. Ve 9:16 drží text mimo horních/dolních 250 px (UI Instagramu). */
export function useLayout() {
  const { width, height } = useVideoConfig();
  const vertical = height > width;
  return {
    vertical,
    width,
    height,
    safeTop: vertical ? 250 : 0,
    safeBottom: vertical ? 250 : 0,
  };
}
