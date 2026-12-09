// Materiály pro učitele k jednomu cvičení nebo k teorii (opakovací test k tisku): příprava, karty k vystřižení, pravidla hry, pracovní
// listy, tabulky a řešení. Obrazovka i tisk (A4): karty mají čárkovaný okraj na stříhání a každý
// materiál začíná na nové straně, aby šel tisknout samostatně.

import Link from "next/link";
import { aifbT, type AifbT } from "@/lib/edu/aifb/i18n";
import type { LessonMaterials, Material } from "@/lib/edu/aifb/materials";
import { categoryPath, hubPath, lessonPath, lessonSlug, levelPath, levelSlug } from "@/lib/edu/aifb/routes";
import type { AifbContent, ExerciseLesson, Level, TheoryLesson } from "@/lib/edu/aifb/types";
import type { EduLocale } from "@/lib/edu/i18n-data";
import { Crumbs } from "./crumbs";
import { PrintButton } from "./print-button";
import { RichText, type RichTextContext } from "./rich-text";

/** „Teorie“, nebo „Lekce n“. */
function lessonLabel(lesson: { type: string; order: number }, t: AifbT): string {
  return lesson.type === "theory" ? t("aifb.lesson.theory") : t("aifb.lesson.exercise", { n: lesson.order });
}

function MaterialBlock({ item, ctx, t, index }: { item: Material; ctx: RichTextContext; t: AifbT; index: number }) {
  const intro = "intro" in item && item.intro ? <p className="mt-intro"><RichText text={item.intro} ctx={ctx} /></p> : null;
  const kind = t(`aifb.materials.kind.${item.type}`);
  return (
    <section className={`mt-item mt-item--${item.type}`} aria-labelledby={`mt-${index}`}>
      <p className="mt-kind">{kind}</p>
      <h2 className="aifb-h2" id={`mt-${index}`}>{item.title}</h2>
      {intro}
      {item.type === "cards" ? (
        <ul className="mt-cards">
          {item.cards.map((card, i) => (
            <li key={i} className="mt-card">
              {card.tag ? <span className="mt-card__tag">{card.tag}</span> : null}
              {card.emoji ? <span className="mt-card__emoji" aria-hidden="true">{card.emoji}</span> : null}
              <span className="mt-card__title">{card.title}</span>
              {card.text ? <span className="mt-card__text"><RichText text={card.text} ctx={ctx} /></span> : null}
            </li>
          ))}
        </ul>
      ) : null}
      {item.type === "rules" ? (
        <>
          {item.meta?.length ? <p className="aifb-chips">{item.meta.map((m, i) => <span key={i} className="aifb-badge">{m}</span>)}</p> : null}
          <ol className="aifb-list mt-steps">{item.steps.map((step, i) => <li key={i}><RichText text={step} ctx={ctx} /></li>)}</ol>
          {item.tips?.length ? (
            <aside className="aifb-callout" aria-label={t("aifb.materials.tips")}>
              <p className="aifb-callout__title">{t("aifb.materials.tips")}</p>
              <ul className="aifb-list">{item.tips.map((tip, i) => <li key={i}><RichText text={tip} ctx={ctx} /></li>)}</ul>
            </aside>
          ) : null}
        </>
      ) : null}
      {item.type === "worksheet" ? (
        <>
          <p className="mt-name">{t("aifb.materials.nameLine")}</p>
          <ol className="mt-tasks">
            {item.tasks.map((task, i) => (
              <li key={i}>
                <RichText text={task.text} ctx={ctx} />
                {Array.from({ length: task.lines ?? 2 }, (_, line) => <span key={line} className="mt-line" aria-hidden="true" />)}
              </li>
            ))}
          </ol>
        </>
      ) : null}
      {item.type === "table" ? (
        <div className="aifb-table-wrap">
          <table className="aifb-table mt-table">
            <thead><tr>{item.header.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {item.rows.map((row, r) => <tr key={r}>{row.map((cell, c) => <td key={c}><RichText text={cell} ctx={ctx} /></td>)}</tr>)}
              {Array.from({ length: item.blankRows ?? 0 }, (_, r) => (
                <tr key={`b${r}`} className="mt-blank">{item.header.map((_, c) => <td key={c}>&nbsp;</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {item.type === "list" ? (
        <>
          {item.teacherOnly ? <p className="aifb-badge mt-teacher">{t("aifb.materials.teacherOnly")}</p> : null}
          {item.ordered
            ? <ol className="aifb-list">{item.items.map((text, i) => <li key={i}><RichText text={text} ctx={ctx} /></li>)}</ol>
            : <ul className="aifb-list">{item.items.map((text, i) => <li key={i}><RichText text={text} ctx={ctx} /></li>)}</ul>}
        </>
      ) : null}
      {item.type === "code" ? (
        <>
          {item.teacherOnly ? <p className="aifb-badge mt-teacher">{t("aifb.materials.teacherOnly")}</p> : null}
          <pre className="mt-code">{item.code}</pre>
        </>
      ) : null}
    </section>
  );
}

export function MaterialsView({
  locale, content, level, lesson, materials,
}: { locale: EduLocale; content: AifbContent; level: Level; lesson: ExerciseLesson | TheoryLesson; materials: LessonMaterials }) {
  const t = aifbT(locale);
  const { category } = content;
  const ctx: RichTextContext = { locale, categoryId: category.id };
  const lvl = levelSlug(category.id, level.id);
  const lessonHref = lessonPath(locale, category.id, lvl, lessonSlug(level.id, lesson.id));
  return (
    <>
      <Crumbs
        label={t("aifb.crumbs.label")}
        items={[
          { label: t("aifb.crumbs.edu"), href: `/${locale}/edu` },
          { label: t("aifb.crumbs.hub"), href: hubPath(locale) },
          { label: category.title, href: categoryPath(locale, category.id) },
          { label: `${level.code}: ${level.title}`, href: levelPath(locale, category.id, lvl) },
          { label: lesson.title, href: lessonHref },
          { label: t("aifb.materials.title") },
        ]}
      />
      <article className="aifb-prose mt">
        <header className="aifb-head">
          <p className="aifb-eyebrow">{level.code} · {lessonLabel(lesson, t)} · {t("aifb.materials.title")}</p>
          <h1>{lesson.type === "theory" ? level.title : lesson.title}</h1>
          <p className="aifb-lead"><RichText text={materials.summary} ctx={ctx} /></p>
          <p className="aifb-chips aifb-noprint">
            {lesson.type === "exercise" ? <span className="aifb-badge">{t("aifb.lesson.time")}: {lesson.teacher.time}</span> : null}
            <PrintButton label={t("aifb.materials.print")} />
            <Link className="aifb-textlink" href={lessonHref}>{t("aifb.materials.back")}</Link>
          </p>
        </header>
        <section className="mt-prep" aria-labelledby="mt-prep">
          <h2 className="aifb-h2" id="mt-prep">{t("aifb.materials.prep")}</h2>
          <ul className="aifb-list mt-checklist">{materials.prep.map((step, i) => <li key={i}><RichText text={step} ctx={ctx} /></li>)}</ul>
        </section>
        {materials.items.map((item, index) => <MaterialBlock key={index} item={item} ctx={ctx} t={t} index={index} />)}
      </article>
    </>
  );
}

/** Přehled materiálů kategorie pro průvodce učitele: level → cvičení s odkazem. */
export function MaterialsIndex({
  locale, content, ids,
}: { locale: EduLocale; content: AifbContent; ids: Set<string> }) {
  const t = aifbT(locale);
  const { category } = content;
  const levels = content.levels
    .map((level) => ({ level, lessons: level.lessons.filter((lesson) => ids.has(lesson.id)) }))
    .filter((entry) => entry.lessons.length > 0);
  if (levels.length === 0) return null;
  return (
    <section id="materialy" className="aifb-section aifb-guide-chapter mt-index" aria-labelledby="materialy-title">
      <h2 className="aifb-h2" id="materialy-title">{t("aifb.materials.indexTitle")}</h2>
      <p>{t("aifb.materials.indexLead")}</p>
      {levels.map(({ level, lessons }) => {
        const lvl = levelSlug(category.id, level.id);
        return (
          <div key={level.id}>
            <h3 className="aifb-h3">{level.code}: {level.title}</h3>
            <ul className="aifb-link-list">
              {lessons.map((lesson) => (
                <li key={lesson.id}>
                  <Link href={`${lessonPath(locale, category.id, lvl, lessonSlug(level.id, lesson.id))}/materialy`}>
                    {lesson.type === "theory" ? t("aifb.lesson.theory") : `${lessonLabel(lesson, t)}: ${lesson.title}`}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
