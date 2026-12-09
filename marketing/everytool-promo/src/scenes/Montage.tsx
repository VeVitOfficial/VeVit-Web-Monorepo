// Scéna 5 (20–30 s): vyhledávání s našeptávačem, rytmická montáž karet nástrojů (jen client + working)
// a mřížka kategorií bez počtů.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CATEGORY_DESCRIPTIONS, CATEGORY_LABELS } from "../../../../src/components/tools/registry/data.ts";
import { COPY, GRID_CATEGORIES, MONTAGE_NEW_BADGE, MONTAGE_SLUGS } from "../copy";
import { CategoryTile, LocalBadge, ToolCard, ToolIcon, clamp, usePop } from "../components/ui";
import { STATS, type PromoTool } from "../stats";
import { C, CAT_COLORS, FONT_DISPLAY, FONT_TEXT, useLayout } from "../theme";
import { T } from "../timeline";

const M = T.montage;

/** Nástroje montáže: jen ty z copy.ts, které v registru opravdu jsou client + working. */
export const MONTAGE_TOOLS: PromoTool[] = MONTAGE_SLUGS.map((slug) => STATS.montagePool.find((t) => t.slug === slug)).filter(
  (t): t is PromoTool => Boolean(t),
);

const SEARCH_RESULTS = ["pdf-compress", "img-compress"]
  .map((slug) => STATS.montagePool.find((t) => t.slug === slug))
  .filter((t): t is PromoTool => Boolean(t));

export const Montage: React.FC = () => {
  const frame = useCurrentFrame();
  const { vertical, safeTop, width } = useLayout();

  // ── fáze A: vyhledávání ──
  const typed = Math.max(0, Math.min(COPY.montage.searchQuery.length, Math.floor((frame - M.typeStart) / M.typePerChar)));
  const searchOut = interpolate(frame, [M.gridStart - 10, M.gridStart], [1, 0], clamp);
  const drop = usePop(M.dropdown, { damping: 14, stiffness: 200 });

  // ── fáze C: kategorie ──
  const catIn = interpolate(frame, [M.categoriesStart - 8, M.categoriesStart], [0, 1], clamp);
  const gridOut = 1 - catIn;

  const sw = vertical ? 940 : 1040;

  return (
    <AbsoluteFill style={{ background: C.lilac, fontFamily: FONT_TEXT }}>
      {/* A: vyhledávací pole s našeptávačem */}
      {searchOut > 0 ? (
        <div
          style={{
            position: "absolute",
            left: (width - sw) / 2,
            top: vertical ? safeTop + 300 : 360,
            width: sw,
            opacity: searchOut,
            transform: `translateY(${(1 - searchOut) * -40}px)`,
          }}
        >
          <div
            style={{
              height: 100,
              borderRadius: 999,
              background: "#fff",
              border: `3px solid ${C.accent}`,
              boxShadow: "0 0 0 7px rgba(85,70,255,0.16)",
              display: "flex",
              alignItems: "center",
              padding: "0 14px 0 34px",
              gap: 18,
              color: C.muted2,
            }}
          >
            <ToolIcon name="Search" size={34} />
            <span style={{ flex: 1, fontSize: 32, color: C.ink, fontWeight: 600 }}>
              {COPY.montage.searchQuery.slice(0, typed)}
              <span style={{ display: "inline-block", width: 3, height: 38, marginLeft: 3, verticalAlign: "middle", background: C.ink, opacity: Math.floor(frame / 8) % 2 ? 1 : 0 }} />
            </span>
            <span style={{ height: 72, padding: "0 34px", borderRadius: 999, background: C.accent, color: "#fff", fontWeight: 700, fontSize: 26, display: "flex", alignItems: "center" }}>
              {COPY.montage.searchCta}
            </span>
          </div>
          {/* našeptávač */}
          <div
            style={{
              marginTop: 14,
              borderRadius: 30,
              border: `2px solid ${C.line}`,
              background: "#fff",
              boxShadow: "0 24px 48px rgba(26,26,46,0.09)",
              padding: 12,
              transformOrigin: "50% 0",
              transform: `translateY(${(1 - drop) * -10}px) scale(${0.97 + 0.03 * drop})`,
              opacity: drop,
            }}
          >
            {SEARCH_RESULTS.map((t, i) => {
              const c = CAT_COLORS[t.category];
              return (
                <div
                  key={t.slug}
                  style={{ display: "flex", alignItems: "center", gap: 18, padding: "16px 18px", borderRadius: 18, background: i === 0 ? C.chip : "transparent" }}
                >
                  <span style={{ width: 52, height: 52, borderRadius: 15, display: "grid", placeItems: "center", background: `color-mix(in srgb, ${c} 12%, #fff)`, color: c }}>
                    <ToolIcon name={t.icon} size={26} />
                  </span>
                  <span style={{ flex: 1, fontSize: 28, fontWeight: 700, color: C.ink }}>
                    <mark style={{ background: "rgba(255,210,63,0.55)", borderRadius: 5, padding: "0 3px", color: "inherit" }}>Komprese</mark>
                    {t.name.slice("Komprese".length)}
                  </span>
                  <LocalBadge label={COPY.montage.localBadge} scale={1.1} />
                  <span style={{ fontSize: 18, fontWeight: 700, color: C.muted, background: C.chip, padding: "6px 14px", borderRadius: 999 }}>
                    {CATEGORY_LABELS[t.category]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* B: mřížka karet */}
      {frame >= M.gridStart - 4 && gridOut > 0 ? <CardsGrid gridOut={gridOut} /> : null}

      {/* C: kategorie */}
      {catIn > 0 ? <Categories appear={catIn} /> : null}
    </AbsoluteFill>
  );
};

const CardsGrid: React.FC<{ gridOut: number }> = ({ gridOut }) => {
  const frame = useCurrentFrame();
  const { vertical, safeTop, width } = useLayout();
  const cols = vertical ? 2 : 3;
  const gap = vertical ? 22 : 28;
  const cw = vertical ? (width - 100 - gap) / 2 : 540;
  const gridW = cols * cw + (cols - 1) * gap;
  const scale = vertical ? 1.02 : 1;
  const ch = (vertical ? 222 : 212);
  const headerIn = interpolate(frame, [M.gridStart - 4, M.gridStart + 6], [0, 1], clamp);

  return (
    <div
      style={{
        position: "absolute",
        left: (width - gridW) / 2,
        top: vertical ? safeTop + 10 : 110,
        width: gridW,
        opacity: gridOut,
        transform: `scale(${0.96 + 0.04 * gridOut})`,
      }}
    >
      {/* filtrové štítky */}
      <div style={{ display: "flex", gap: 14, marginBottom: 26, opacity: headerIn }}>
        <span style={{ height: 52, padding: "0 22px", borderRadius: 999, border: `2px solid ${C.line2}`, background: "#fff", display: "flex", alignItems: "center", fontSize: 22, fontWeight: 700, color: C.muted }}>
          {COPY.montage.filterAll}
        </span>
        <span
          style={{
            height: 52,
            padding: "0 22px",
            borderRadius: 999,
            border: `2px solid ${C.ink}`,
            background: C.ink,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: C.green }} />
          {COPY.montage.filterLabel}
        </span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap, justifyContent: "center" }}>
        {MONTAGE_TOOLS.map((tool, i) => (
          <PopIn key={tool.slug} at={M.gridStart + i * M.cardEvery} rotate={i % 2 ? 2.5 : -2.5}>
            <ToolCard
              tool={tool}
              width={cw}
              height={ch}
              scale={scale}
              localLabel={COPY.montage.localBadge}
              newLabel={(MONTAGE_NEW_BADGE as readonly string[]).includes(tool.slug) ? COPY.montage.newBadge : undefined}
            />
          </PopIn>
        ))}
      </div>
    </div>
  );
};

const Categories: React.FC<{ appear: number }> = ({ appear }) => {
  const { vertical, safeTop, width } = useLayout();
  const cols = vertical ? 2 : 4;
  const gap = 24;
  const tw = vertical ? (width - 100 - gap) / 2 : 390;
  const th = vertical ? 250 : 260;
  const gridW = cols * tw + (cols - 1) * gap;
  return (
    <div style={{ position: "absolute", left: (width - gridW) / 2, top: vertical ? safeTop + 10 : 120, width: gridW, opacity: appear }}>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: vertical ? 60 : 66, letterSpacing: -2, color: C.ink, textAlign: "center", marginBottom: 34 }}>
        {COPY.montage.categoriesTitle}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap, justifyContent: "center" }}>
        {GRID_CATEGORIES.map((cat, i) => (
          <PopIn key={cat} at={M.categoriesStart + i * M.tileEvery} rotate={i % 2 ? 1.5 : -1.5}>
            <CategoryTile cat={cat} label={CATEGORY_LABELS[cat]} desc={CATEGORY_DESCRIPTIONS[cat]} width={tw} height={th} scale={vertical ? 0.92 : 1} />
          </PopIn>
        ))}
      </div>
    </div>
  );
};

const PopIn: React.FC<{ at: number; rotate?: number; children: React.ReactNode }> = ({ at, rotate = 0, children }) => {
  const p = usePop(at, { damping: 11, stiffness: 190 });
  return (
    <div style={{ transform: `translateY(${(1 - p) * 50}px) scale(${0.7 + 0.3 * p}) rotate(${(1 - p) * rotate * 3}deg)`, opacity: Math.min(1, p * 1.8) }}>
      {children}
    </div>
  );
};
