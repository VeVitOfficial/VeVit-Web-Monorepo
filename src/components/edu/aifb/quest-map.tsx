"use client";

// Mapa kurzu podle motivu: ostrovy (piráti), planety (vesmírná expedice), spisy na nástěnce
// (agentura). Zastávky jsou skutečné odkazy umístěné v % plochy; mezi nimi vede cesta.
// Vozidlo (loď, raketa, špendlík agenta) stojí u aktuální zastávky. Když žák od poslední návštěvy
// dokončil level, vozidlo po cestě animovaně přejede na další zastávku a průvodce to ohlásí
// (pozice se pamatuje v localStorage). Bez animace při prefers-reduced-motion a na úzkém displeji,
// kde se zastávky skládají pod sebe. Kresby jsou dekorace (aria-hidden); stejná data má seznam.

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useEduLang } from "../i18n";
import { levelProgress } from "@/lib/edu/aifb/progress";
import { levelPath } from "@/lib/edu/aifb/routes";
import type { CategoryId } from "@/lib/edu/aifb/types";
import type { MotifId } from "@/lib/edu/aifb/voice";
import type { EduLocale } from "@/lib/edu/i18n-data";
import { LockBadge } from "./access-ui";
import { GuidePortrait } from "./guide-character";
import type { LevelSummary } from "./level-card";
import { CertificateBadge } from "./certificate";
import { ProgressBadge } from "./shared";
import { getProgressNow } from "./use-progress";

export type LevelProgress = Record<string, { done: number; total: number }>;
type Point = { x: number; y: number };

const VOYAGE_KEY = "vevit.edu.aifb.voyage.v1";
const VIEW_W = 1000;
const WIDE_QUERY = "(min-width: 900px)";

/** Výška plochy (viewBox) podle motivu a počtu zastávek. */
export function viewHeight(motif: MotifId, count: number): number {
  if (motif === "pirate") return 600;
  // Řada musí pojmout planetu s popiskem (space), nebo kartu spisu (agency).
  return Math.ceil(count / 4) * (motif === "space" ? 360 : 300);
}

/** Rozmístění zastávek v % plochy: piráti podle level.visual, ostatní hadovitě po čtyřech. */
export function stopPoints(motif: MotifId, levels: Pick<LevelSummary, "visual">[]): Point[] {
  if (motif === "pirate") {
    return levels.map((level, index) => ({
      x: level.visual?.x ?? ((index + 0.5) / levels.length) * 100,
      y: level.visual?.y ?? (index % 2 === 0 ? 62 : 36),
    }));
  }
  const cols = 4;
  const rows = Math.ceil(levels.length / cols);
  return levels.map((_, index) => {
    const row = Math.floor(index / cols);
    const col = index % cols;
    const x = ((row % 2 === 0 ? col : cols - 1 - col) + 0.5) / cols * 100;
    const wobble = motif === "space" ? (col % 2 === 0 ? -5 : 5) : 0;
    return { x, y: ((row + 0.5) / rows) * 100 + wobble / rows };
  });
}

/** Kontrolní body kubické křivky mezi dvěma zastávkami (vodorovné tečny, svislé přechody řad). */
function controls(a: Point, b: Point): [Point, Point] {
  const dx = (b.x - a.x) / 2;
  if (Math.abs(dx) < 1) {
    const dy = (b.y - a.y) / 2;
    const bulge = a.x > 50 ? 9 : -9;
    return [{ x: a.x + bulge, y: a.y + dy }, { x: b.x + bulge, y: b.y - dy }];
  }
  return [{ x: a.x + dx, y: a.y }, { x: b.x - dx, y: b.y }];
}

/** Cesta mezi zastávkami jako SVG path (souřadnice viewBoxu). */
export function routePath(points: Point[], height: number): string {
  const s = (p: Point) => `${((p.x / 100) * VIEW_W).toFixed(1)} ${((p.y / 100) * height).toFixed(1)}`;
  return points
    .map((point, index) => {
      if (index === 0) return `M ${s(point)}`;
      const [c1, c2] = controls(points[index - 1], point);
      return `C ${s(c1)} ${s(c2)} ${s(point)}`;
    })
    .join(" ");
}

function bezier(a: Point, c1: Point, c2: Point, b: Point, t: number): Point {
  const u = 1 - t;
  return {
    x: u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x,
    y: u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y,
  };
}

/** Vzorky cesty z `from` do `to` (přes mezilehlé zastávky) pro animaci vozidla. */
export function voyageSamples(points: Point[], from: number, to: number, height: number, perSegment = 18): { p: Point; angle: number }[] {
  const out: { p: Point; angle: number }[] = [];
  for (let i = from; i < to; i++) {
    const a = points[i];
    const b = points[i + 1];
    const [c1, c2] = controls(a, b);
    for (let step = i === from ? 0 : 1; step <= perSegment; step++) {
      const t = step / perSegment;
      const p = bezier(a, c1, c2, b, t);
      const q = bezier(a, c1, c2, b, Math.min(1, t + 0.02));
      const r = bezier(a, c1, c2, b, Math.max(0, t - 0.02));
      const angle = (Math.atan2(((q.y - r.y) / 100) * height, ((q.x - r.x) / 100) * VIEW_W) * 180) / Math.PI;
      out.push({ p, angle });
    }
  }
  return out;
}

function readVoyage(): Record<string, number> {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(VOYAGE_KEY) ?? "{}");
    return parsed && typeof parsed === "object" ? (parsed as Record<string, number>) : {};
  } catch {
    return {};
  }
}

function writeVoyage(categoryId: string, index: number) {
  try {
    window.localStorage.setItem(VOYAGE_KEY, JSON.stringify({ ...readVoyage(), [categoryId]: index }));
  } catch {
    // bez úložiště se plavba jen neopakuje správně, nic se nerozbije
  }
}

const isDone = (p: { done: number; total: number } | undefined) => p !== undefined && p.total > 0 && p.done >= p.total;

/** Index zastávky, kde vozidlo stojí: první nedokončený level, po dokončení všech poslední. */
export function anchorIndex(levels: Pick<LevelSummary, "id">[], progress: LevelProgress): number {
  const first = levels.findIndex((level) => !isDone(progress[level.id]));
  return first === -1 ? levels.length - 1 : first;
}

// ── Kresby ──────────────────────────────────────────────────────────────────

function IslandArt({ flip }: { flip: boolean }) {
  return (
    <svg className="qm-art__svg" viewBox="0 0 120 92" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path className="qm-island__sand" d="M8 56 C4 32 28 12 58 14 C88 10 116 28 112 54 C110 76 80 86 56 84 C28 86 10 78 8 56Z" />
      <path className="qm-island__grass" d="M24 52 C22 36 42 24 60 26 C80 24 98 36 96 52 C94 66 76 72 58 70 C40 72 26 64 24 52Z" />
      <path className="qm-island__palm" d="M64 52 C64 44 66 36 70 28" fill="none" />
      <path className="qm-island__leaf" d="M70 28 C60 22 52 26 48 32 C56 28 62 28 70 28Z M70 28 C80 20 90 24 92 32 C84 26 78 26 70 28Z M70 28 C66 18 72 12 80 12 C76 18 74 22 70 28Z" />
    </svg>
  );
}

function PlanetArt({ index, ring }: { index: number; ring: boolean }) {
  return (
    <svg className="qm-art__svg" viewBox="0 0 120 120" aria-hidden="true" style={{ "--hue": `${(index * 47 + 190) % 360}` } as React.CSSProperties}>
      <circle className="qm-planet__glow" cx="60" cy="60" r="44" />
      <circle className="qm-planet__body" cx="60" cy="60" r="34" />
      <path className="qm-planet__band" d="M30 52 C46 46 74 46 90 54" fill="none" />
      <path className="qm-planet__band" d="M28 68 C48 62 72 64 92 70" fill="none" />
      <circle className="qm-planet__crater" cx="48" cy="44" r="4" />
      {ring ? <ellipse className="qm-planet__ring" cx="60" cy="62" rx="54" ry="12" transform="rotate(-16 60 62)" fill="none" /> : null}
    </svg>
  );
}

function ChestIcon() {
  return (
    <svg className="qm-badge-icon" viewBox="0 0 40 32" aria-hidden="true">
      <path className="qm-chest__lid" d="M4 12 C4 4 36 4 36 12 L30 4 H10Z" />
      <rect className="qm-chest__body" x="6" y="14" width="28" height="14" rx="3" />
      <circle className="qm-chest__gem" cx="20" cy="12" r="4" />
    </svg>
  );
}

function FlagIcon() {
  return (
    <svg className="qm-badge-icon" viewBox="0 0 32 40" aria-hidden="true">
      <path className="qm-flag__pole" d="M8 4 V38" fill="none" />
      <path className="qm-flag__cloth" d="M9 5 H28 L23 11 L28 17 H9Z" />
    </svg>
  );
}

function Vehicle({ motif }: { motif: MotifId }) {
  if (motif === "pirate") {
    return (
      <svg className="qm-vehicle__svg" viewBox="0 0 64 56" aria-hidden="true">
        <path className="qm-ship__flag" d="M31 3 L31 9 L40 6Z" />
        <path className="qm-ship__mast" d="M31 4 V40" fill="none" />
        <path className="qm-ship__sail" d="M30 10 C18 16 18 30 30 36Z" />
        <path className="qm-ship__sail" d="M33 12 C46 18 46 30 33 36Z" />
        <path className="qm-ship__hull" d="M6 40 H58 L50 52 H14Z" />
        <circle className="qm-ship__port" cx="22" cy="45" r="2" />
        <circle className="qm-ship__port" cx="32" cy="45" r="2" />
        <circle className="qm-ship__port" cx="42" cy="45" r="2" />
      </svg>
    );
  }
  if (motif === "space") {
    return (
      <svg className="qm-vehicle__svg" viewBox="0 0 64 40" aria-hidden="true">
        <path className="qm-rocket__flame" d="M10 20 L0 14 L4 20 L0 26Z" />
        <path className="qm-rocket__body" d="M10 12 H40 C52 12 60 20 60 20 C60 20 52 28 40 28 H10Z" />
        <circle className="qm-rocket__window" cx="40" cy="20" r="4.5" />
        <path className="qm-rocket__fin" d="M14 12 L8 2 H20 L26 12Z M14 28 L8 38 H20 L26 28Z" />
      </svg>
    );
  }
  return (
    <svg className="qm-vehicle__svg" viewBox="0 0 48 56" aria-hidden="true">
      <circle className="qm-agent__lens" cx="20" cy="20" r="13" />
      <circle className="qm-agent__glass" cx="20" cy="20" r="9" />
      <path className="qm-agent__handle" d="M29 29 L42 44" fill="none" />
    </svg>
  );
}

// ── Mapa ────────────────────────────────────────────────────────────────────

export function QuestMap({
  motif, locale, categoryId, levels, progress, guide,
}: {
  motif: MotifId; locale: EduLocale; categoryId: CategoryId; levels: LevelSummary[]; progress: LevelProgress;
  guide?: { name: string; finale: string };
}) {
  const { t } = useEduLang();
  const height = viewHeight(motif, levels.length);
  const points = stopPoints(motif, levels);
  const anchor = anchorIndex(levels, progress);
  const allDone = levels.length > 0 && levels.every((level) => isDone(progress[level.id]));
  const [shown, setShown] = useState<number | null>(null);
  const [news, setNews] = useState<string | null>(null);
  const [heading, setHeading] = useState<"left" | "right">("right");
  const [sailing, setSailing] = useState(false);
  const voyagerRef = useRef<HTMLDivElement>(null);
  const vehicleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Cíl se počítá z úložiště, ne z renderu: při hydrataci je render ještě s prázdným průběhem.
    const stored = getProgressNow();
    const real: LevelProgress = Object.fromEntries(levels.map((level) => [level.id, levelProgress(stored, level.lessonIds)]));
    const target = anchorIndex(levels, real);
    const previous = readVoyage()[categoryId];
    const canAnimate = typeof previous === "number" && previous >= 0 && previous < target
      && window.matchMedia(WIDE_QUERY).matches
      && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (typeof previous === "number" && previous < target) {
      const finished = levels[target - 1];
      // eslint-disable-next-line react-hooks/set-state-in-effect -- stav plavby je jen v localStorage prohlížeče, server ho nezná
      setNews(finished?.doneLine ?? null);
    }
    if (!canAnimate || !voyagerRef.current) {
      writeVoyage(categoryId, target);
      setShown(target);
      return;
    }
    const from = Math.max(previous, target - 3);
    const samples = voyageSamples(points, from, target, height);
    const offsets = samples.map((_, i) => i / (samples.length - 1));
    setShown(from);
    setSailing(true);
    setHeading(points[target].x >= points[from].x ? "right" : "left");
    const duration = 1700 * (target - from);
    const move = voyagerRef.current.animate(
      samples.map((s, i) => ({ left: `${s.p.x}%`, top: `${s.p.y}%`, offset: offsets[i] })),
      { duration, easing: "ease-in-out", fill: "both", delay: 450 },
    );
    const turn = motif === "space" && vehicleRef.current
      ? vehicleRef.current.animate(samples.map((s, i) => ({ transform: `rotate(${s.angle}deg)`, offset: offsets[i] })), { duration, easing: "ease-in-out", fill: "both", delay: 450 })
      : null;
    // Pozice se uloží až po doplutí: přerušená plavba (odchod, nový render) se příště zopakuje.
    move.onfinish = () => {
      writeVoyage(categoryId, target);
      setShown(target);
      setSailing(false);
      move.cancel();
      turn?.cancel();
    };
    return () => {
      move.onfinish = null;
      move.cancel();
      turn?.cancel();
      setSailing(false);
    };
    // Plavba se vyhodnocuje při vstupu na mapu a při změně dokončených levelů.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryId, anchor, allDone]);

  const at = shown ?? anchor;
  const stopLabel = t(`aifb.motif.${motif}.stop`);
  const traveled = routePath(points.slice(0, at + 1), height);

  return (
    <div className={`qm qm--${motif}${sailing ? " is-sailing" : ""}`}>
      {news || (allDone && guide) ? (
        <div className="qm-news" role="status">
          <GuidePortrait motif={motif} size="sm" />
          <p>
            {guide ? <strong>{guide.name}: </strong> : null}
            {news ?? guide?.finale}
          </p>
        </div>
      ) : null}
      <div className="qm-board" style={{ aspectRatio: `${VIEW_W} / ${height}` }}>
        <svg className="qm-backdrop" viewBox={`0 0 ${VIEW_W} ${height}`} preserveAspectRatio="none" aria-hidden="true">
          {motif === "pirate" ? (
            <>
              <defs>
                <pattern id="qm-waves" width="90" height="46" patternUnits="userSpaceOnUse">
                  <path d="M0 23 q22 -16 45 0 t45 0" fill="none" />
                </pattern>
              </defs>
              <rect className="qm-sea" width={VIEW_W} height={height} fill="url(#qm-waves)" />
              <g className="qm-compass" transform={`translate(920 ${height - 70})`}>
                <circle r="34" fill="none" />
                <path d="M0 -30 L7 0 L0 30 L-7 0Z M-30 0 L0 -7 L30 0 L0 7Z" />
              </g>
            </>
          ) : motif === "space" ? (
            <g className="qm-starfield">
              {Array.from({ length: 60 }, (_, i) => (
                <circle key={i} cx={(i * 163.3) % VIEW_W} cy={(i * 97.7) % height} r={i % 6 === 0 ? 2.2 : 1.2} />
              ))}
            </g>
          ) : (
            <>
              <defs>
                <pattern id="qm-cork" width="22" height="22" patternUnits="userSpaceOnUse">
                  <circle cx="5" cy="6" r="1.4" />
                  <circle cx="15" cy="16" r="1" />
                </pattern>
              </defs>
              <rect className="qm-cork" width={VIEW_W} height={height} fill="url(#qm-cork)" />
            </>
          )}
          <path className="qm-route" d={routePath(points, height)} fill="none" />
          {at > 0 ? <path className="qm-route qm-route--done" d={traveled} fill="none" /> : null}
        </svg>

        <ol className="qm-stops">
          {levels.map((level, index) => {
            const p = progress[level.id];
            const done = isDone(p);
            const current = index === anchor && !done;
            const state = done ? "done" : current ? "current" : "todo";
            return (
              <li key={level.id} className="qm-stop" style={{ "--x": `${points[index].x}%`, "--y": `${points[index].y}%`, "--i": index } as React.CSSProperties}>
                <Link
                  href={levelPath(locale, categoryId, level.slug)}
                  className="qm-link"
                  data-state={state}
                  data-locked={level.unlocked === 0 ? "true" : undefined}
                >
                  {motif === "agency" ? (
                    <>
                      <span className="qm-pin" aria-hidden="true" />
                      <span className="qm-file__tab">{stopLabel} {level.order}</span>
                      <span className="qm-name">{level.place ?? level.title}</span>
                      <span className="qm-sub">{level.title}</span>
                      {done ? <span className="qm-stamp" aria-hidden="true">{t("aifb.motif.agency.stamp")}</span> : null}
                    </>
                  ) : (
                    <>
                      <span className="qm-art">
                        {motif === "pirate" ? <IslandArt flip={index % 2 === 1} /> : <PlanetArt index={index} ring={index % 3 === 1} />}
                        {level.placeIcon ? <span className="qm-art__icon" aria-hidden="true">{level.placeIcon}</span> : null}
                        {done ? (motif === "pirate" ? <ChestIcon /> : <FlagIcon />) : null}
                        {current ? <span className="qm-inline-vehicle" aria-hidden="true"><Vehicle motif={motif} /></span> : null}
                      </span>
                      <span className="qm-name">{level.place ?? level.title}</span>
                      <span className="qm-sub">{level.code}: {level.title}</span>
                    </>
                  )}
                  <span className="qm-tags">
                    {current ? <span className="qm-tag">{t(`aifb.motif.${motif}.current`)}</span> : null}
                    {done ? <span className="qm-tag">{t(`aifb.motif.${motif}.done`)}</span> : null}
                    {level.advanced ? <span className="aifb-badge">{t("aifb.level.advanced")}</span> : null}
                    <CertificateBadge categoryId={categoryId} lessonIds={level.lessonIds} />
                    {level.unlocked !== undefined ? <LockBadge unlocked={level.unlocked} total={level.lessonCount} t={t} /> : null}
                  </span>
                  {p ? <ProgressBadge done={p.done} total={p.total} label={t("aifb.progress.label")} /> : null}
                </Link>
              </li>
            );
          })}
        </ol>

        <div
          ref={voyagerRef}
          className="qm-voyager"
          data-heading={heading}
          style={{ left: `${points[at]?.x ?? 0}%`, top: `${points[at]?.y ?? 0}%` }}
          aria-hidden="true"
        >
          <span className="qm-vehicle" ref={vehicleRef}><span className="qm-bob"><Vehicle motif={motif} /></span></span>
        </div>
      </div>
    </div>
  );
}

export function XpMeter({ label, value, max, unit }: { label: string; value: number; max: number; unit: string }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className="aifb-xp" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={`${value} / ${max} ${unit}`}>
      <span className="aifb-xp__label">{label}</span>
      <span className="aifb-xp__bar" aria-hidden="true"><span style={{ width: `${pct}%` }} /></span>
      <span className="aifb-xp__value">{value} / {max} {unit}</span>
    </div>
  );
}
