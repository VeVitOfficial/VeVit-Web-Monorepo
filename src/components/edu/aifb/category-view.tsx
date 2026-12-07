// Přehled kategorie: výběr levelu. Motiv kurzu (piráti / vesmír / agentura) určuje mapu
// a průvodce, který kurz uvádí.

import Link from "next/link";
import { isStaff, unlockedCount, type AifbAccess } from "@/lib/edu/aifb/access";
import { getGuideVoice } from "@/lib/edu/aifb/content";
import { aifbT } from "@/lib/edu/aifb/i18n";
import { motifOf } from "@/lib/edu/aifb/voice";
import { categoryPath, guidePath, hubPath } from "@/lib/edu/aifb/routes";
import type { AifbContent } from "@/lib/edu/aifb/types";
import type { EduLocale } from "@/lib/edu/i18n-data";
import { EditLink } from "./access-ui";
import { Crumbs } from "./crumbs";
import { GuideSays } from "./guide-character";
import { levelUnitCount, toLevelSummary } from "./level-card";
import { LevelsOverview } from "./levels-overview";

export function CategoryView({ locale, content, viewer }: { locale: EduLocale; content: AifbContent; viewer: AifbAccess }) {
  const t = aifbT(locale);
  const { category } = content;
  const staff = isStaff(viewer);
  const motif = motifOf(category.id) ?? "pirate";
  const voice = getGuideVoice(category.id, viewer);
  const guide = voice.category;
  // Student: u každého levelu, kolik lekcí mu učitel odemkl.
  const levels = content.levels.map((level) => {
    const summary = toLevelSummary(category.id, level, voice.level(level.id));
    return staff ? summary : { ...summary, unlocked: unlockedCount(viewer, summary.lessonIds) };
  });
  const nothingUnlocked = !staff && levels.every((level) => level.unlocked === 0);
  return (
    <>
      <Crumbs
        label={t("aifb.crumbs.label")}
        items={[
          { label: t("aifb.crumbs.edu"), href: `/${locale}/edu` },
          { label: t("aifb.crumbs.hub"), href: hubPath(locale) },
          { label: category.title, href: categoryPath(locale, category.id) },
        ]}
      />
      <header className="aifb-head">
        <h1>{category.title} <EditLink role={viewer.role} locale={locale} doc={category.id} path="category" t={t} /></h1>
        <p className="aifb-lead">{category.subtitle}</p>
        <p className="aifb-chips">
          <span className="aifb-badge">{category.grades}</span>
          <span className="aifb-badge">{levelUnitCount(t, category.unit, content.levels.length)}</span>
          <span className="aifb-badge">{t(`aifb.usage.${category.usageMode}`)}</span>
        </p>
        <p className="aifb-muted">{category.audience}</p>
        {staff ? <p><Link href={guidePath(locale, category.id)} className="aifb-textlink">{t("aifb.category.guideLink")}</Link></p> : null}
        {nothingUnlocked ? <p className="aifb-muted" role="status">{t("aifb.access.lockedBody")}</p> : null}
      </header>
      {guide ? (
        <GuideSays motif={motif} variant="hero" name={guide.name} role={guide.role} text={guide.welcome} ctx={{ locale, categoryId: category.id }} />
      ) : null}
      <section className="aifb-section" aria-labelledby="aifb-levels-title">
        <h2 className="eh-h2" id="aifb-levels-title"><span className="eh-bullet" aria-hidden="true" />{t("aifb.category.levels")}</h2>
        <p className="aifb-muted">{t("aifb.category.order", { unit: category.unit.toLowerCase() === "blok" ? "blok" : "level" })}</p>
        <LevelsOverview categoryId={category.id} motif={motif} levels={levels} guide={guide ? { name: guide.name, finale: guide.finale } : undefined} />
      </section>
    </>
  );
}
