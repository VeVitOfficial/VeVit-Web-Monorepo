"use client";

// Přehled levelů kategorie podle motivu (piráti / vesmír / agentura). Komponenty dostávají stejná
// data (LevelSummary[]); motiv řeší jen vzhled a texty. Každé zobrazení má seznamovou variantu
// (Mapa/Seznam, u SŠ i Karty/Tabulka), kterou čtečka i klávesnice projdou stejně dobře.

import { useState } from "react";
import { useEduLang } from "../i18n";
import type { CategoryId } from "@/lib/edu/aifb/types";
import type { MotifId } from "@/lib/edu/aifb/voice";
import { computeXp, levelProgress } from "@/lib/edu/aifb/progress";
import { gemsFromXp, maxXpForLevel } from "@/lib/edu/aifb/xp";
import { CleanOverview } from "./clean-overview";
import { LevelCard, type LevelSummary } from "./level-card";
import { QuestMap, XpMeter, type LevelProgress } from "./quest-map";
import { ProgressBadge } from "./shared";
import { useAifbProgress } from "./use-progress";
import { ViewToggle } from "./view-toggle";

export function LevelsOverview({
  categoryId, motif, levels, guide,
}: { categoryId: CategoryId; motif: MotifId; levels: LevelSummary[]; guide?: { name: string; finale: string } }) {
  const { t, lang } = useEduLang();
  const stored = useAifbProgress();
  const progress: LevelProgress = Object.fromEntries(levels.map((level) => [level.id, levelProgress(stored, level.lessonIds)]));
  const xp = computeXp(stored, levels);
  const [view, setView] = useState<string>("map");
  const options = [
    { value: "map", label: t(`aifb.motif.${motif}.map`) },
    ...(motif === "agency"
      ? [{ value: "cards", label: t("aifb.view.cards") }, { value: "table", label: t("aifb.view.table") }]
      : [{ value: "list", label: t("aifb.view.list") }]),
  ];
  const xpMax = levels.reduce(
    (sum, level) => sum + maxXpForLevel(level.lessonIds.map((id) => (id.endsWith("-teorie") ? "theory" : "exercise"))),
    0,
  );

  let body;
  if (view === "map") {
    body = <QuestMap motif={motif} locale={lang} categoryId={categoryId} levels={levels} progress={progress} guide={guide} />;
  } else if (view === "list") {
    body = (
      <ol className="aifb-level-list">
        {levels.map((level) => {
          const p = progress[level.id];
          return (
            <LevelCard
              key={level.id}
              locale={lang}
              categoryId={categoryId}
              level={level}
              progress={p ? <ProgressBadge done={p.done} total={p.total} label={t("aifb.progress.label")} /> : undefined}
            />
          );
        })}
      </ol>
    );
  } else {
    body = <CleanOverview locale={lang} categoryId={categoryId} levels={levels} progress={progress} view={view === "table" ? "table" : "cards"} />;
  }

  return (
    <div className={`aifb-overview aifb-overview--${motif}`}>
      <ViewToggle options={options} value={view} onChange={setView} label={t("aifb.view.label")} />
      {motif === "pirate"
        ? <p className="aifb-gems" role="status">{t("aifb.progress.gems", { gems: gemsFromXp(xp) })}</p>
        : <XpMeter label={t(`aifb.motif.${motif}.xp`)} value={xp} max={xpMax} unit={t("aifb.xp.unit")} />}
      {body}
    </div>
  );
}
