// Karta levelu (seznamový pohled i podklad pro mapy): kód, název, podtitul, ročníky, hodiny,
// počet lekcí, označení rozšiřujících úrovní „Pro zájemce“ a štítek získaného osvědčení.
// Pracuje s LevelSummary (malý podstrom obsahu), aby se na klienta neposílal celý obsah.

import Link from "next/link";
import type { ReactNode } from "react";
import type { AifbT } from "@/lib/edu/aifb/i18n";
import { countWord } from "@/lib/edu/aifb/count-word";
import { useEduLang } from "../i18n";
import { levelPath, levelSlug } from "@/lib/edu/aifb/routes";
import type { Certification, CategoryId, Level, Visual } from "@/lib/edu/aifb/types";
import type { EduLocale } from "@/lib/edu/i18n-data";
import { LockBadge } from "./access-ui";
import { CertificateBadge } from "./certificate";

/** Co o levelu potřebují přehledy (karty, mapy, tabulka); posílá se do klientských komponent. */
export type LevelSummary = {
  id: string;
  slug: string;
  order: number;
  code: string;
  title: string;
  subtitle?: string;
  grades?: string;
  recommendedPlacement?: string;
  hours: string;
  lessonCount: number;
  certification: Certification;
  visual?: Visual;
  advanced: boolean;
  /** Id lekcí levelu (pro lokální průběh). */
  lessonIds: string[];
  /** Jen student: počet lekcí, které mu učitel odemkl (ostatní role vidí vše). */
  unlocked?: number;
  /** Motiv kurzu: název místa na mapě (ostrov, planeta, operace), ikona a replika po dokončení. */
  place?: string;
  placeIcon?: string;
  doneLine?: string;
};

/** Levely 1–6 (2. stupeň, SŠ) jsou praktické jádro pro všechny; levely 7–10 rozšíření pro zájemce (kroužky, semináře). */
export function isAdvanced(level: Pick<Level, "order">, categoryId: string): boolean {
  return categoryId !== "zs1" && level.order >= 7;
}

export function toLevelSummary(
  categoryId: CategoryId, level: Level, voice?: { place: string; icon: string; done: string },
): LevelSummary {
  return {
    id: level.id,
    slug: levelSlug(categoryId, level.id),
    order: level.order,
    code: level.code,
    title: level.title,
    subtitle: level.subtitle,
    grades: level.grades,
    recommendedPlacement: level.recommendedPlacement,
    hours: level.hours,
    lessonCount: level.lessons.length,
    certification: level.certification,
    visual: level.visual,
    advanced: isAdvanced(level, categoryId),
    lessonIds: level.lessons.map((lesson) => lesson.id),
    place: level.visual?.islandName ?? voice?.place,
    placeIcon: level.visual?.icon ?? voice?.icon,
    doneLine: voice?.done,
  };
}

export function LevelCard({
  locale, categoryId, level, progress,
}: { locale: EduLocale; categoryId: CategoryId; level: LevelSummary; progress?: ReactNode }) {
  // Renderuje se jen uvnitř klientské LevelsOverview: texty z kontextu (slovník jen pro aktuální jazyk).
  const { t, lessonsLabel } = useEduLang();
  return (
    <li className="aifb-level-card">
      <Link href={levelPath(locale, categoryId, level.slug)}>
        <span className="aifb-level-card__code">{level.code}</span>
        <span className="aifb-level-card__title">{level.title}</span>
        {level.subtitle ? <span className="aifb-level-card__sub">{level.subtitle}</span> : null}
        <span className="aifb-level-card__meta">
          {level.grades ?? level.recommendedPlacement ?? ""}
          {" · "}
          {level.hours}
          {" · "}
          {t("aifb.level.structure", { lessons: lessonsLabel(level.lessonCount - 1) })}
        </span>
        <span className="aifb-level-card__badges">
          {level.advanced ? <span className="aifb-badge">{t("aifb.level.advanced")}</span> : null}
          <CertificateBadge categoryId={categoryId} lessonIds={level.lessonIds} />
          {level.unlocked !== undefined ? <LockBadge unlocked={level.unlocked} total={level.lessonCount} t={t} /> : null}
        </span>
        {progress}
      </Link>
    </li>
  );
}

export function levelUnitCount(t: AifbT, unit: "Blok" | "Level", n: number): string {
  return countWord(t, `aifb.unit.${unit}`, n);
}
