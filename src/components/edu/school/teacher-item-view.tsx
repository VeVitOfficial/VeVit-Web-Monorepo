// Vlastní položka učitele tak, jak ji vidí žák: cvičení (stejné komponenty jako kurzy), teorie
// (oddíly s odstavci a odrážkami) nebo osnova kurzu. Serverová komponenta; cvičení a stav lekce
// jsou klientské.

import Link from "next/link";
import type { AifbT } from "@/lib/edu/aifb/i18n";
import { RichText } from "../aifb/rich-text";
import { PupilLayerView } from "../aifb/interactive/pupil-layer";
import { LessonProgressControls } from "../aifb/lesson-progress";
import {
  exerciseLayer, teacherItemId, theoryBlocks, type CourseBody, type ExerciseBody, type TeacherItem, type TheoryBody,
} from "@/lib/edu/school/teacher-content";

export type CourseLink = { id: string; label: string; href: string | null };

export function TeacherItemView({
  t, locale, item, courseLinks, progress,
}: {
  t: AifbT;
  locale: string;
  item: TeacherItem;
  /** Kurz: lekce s odkazem (null = žák k ní nemá přístup). */
  courseLinks?: Map<string, CourseLink>;
  /** Stav lekce se ukazuje a ukládá jen u cvičení a teorie. */
  progress: boolean;
}) {
  const ctx = { locale, categoryId: item.category };
  const lessonId = teacherItemId(item.id);
  return (
    <>
      <header className="aifb-head">
        <p className="aifb-eyebrow">{t(`school.tc.kind.${item.kind}`)} · {t(`school.tc.cat.${item.category}`)}</p>
        <h1>{item.title}</h1>
      </header>
      {item.kind === "exercise" ? (
        <section className="aifb-section">
          <PupilLayerView lessonId={lessonId} categoryId={item.category} layer={exerciseLayer(item.body as ExerciseBody)} ctx={ctx} />
        </section>
      ) : null}
      {item.kind === "theory" ? (
        <article className="aifb-section tc-theory">
          {(item.body as TheoryBody).intro ? <p className="aifb-lead"><RichText text={(item.body as TheoryBody).intro!} ctx={ctx} /></p> : null}
          {(item.body as TheoryBody).sections.map((section, i) => (
            <section key={i}>
              <h2>{section.heading}</h2>
              {theoryBlocks(section.text).map((block, k) => block.type === "p"
                ? <p key={k}><RichText text={block.text} ctx={ctx} /></p>
                : <ul key={k}>{block.items.map((li, n) => <li key={n}><RichText text={li} ctx={ctx} /></li>)}</ul>)}
            </section>
          ))}
        </article>
      ) : null}
      {item.kind === "course" ? (
        <section className="aifb-section">
          {(item.body as CourseBody).description ? <p className="aifb-lead">{(item.body as CourseBody).description}</p> : null}
          {(item.body as CourseBody).modules.map((module, i) => (
            <div key={i} className="aifb-class-card school-card">
              <p className="aifb-class-card__title">{module.title}</p>
              <ol className="tc-options">
                {module.items.map((id) => {
                  const link = courseLinks?.get(id);
                  return <li key={id}>{link?.href ? <Link href={link.href}>{link.label}</Link> : <span className="aifb-muted">{link?.label ?? id}</span>}</li>;
                })}
              </ol>
            </div>
          ))}
        </section>
      ) : null}
      {progress && item.kind !== "course" ? <LessonProgressControls lessonId={lessonId} autoStart /> : null}
    </>
  );
}
