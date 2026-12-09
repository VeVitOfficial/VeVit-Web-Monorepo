// /edu/school/tvorba → vlastní obsah učitele (U2 cvičení, U5 teorie, U6 kurzy): seznam a nové položky.
import { connection } from "next/server";
import Link from "next/link";
import type { Metadata } from "next";
import { readEduLocale } from "@/lib/edu/locale";
import type { LocaleParams } from "@/lib/edu/locale";
import { aifbT } from "@/lib/edu/aifb/i18n";
import { gateTeacher } from "@/lib/edu/school/gate";
import { NEW_ITEM_SLUG, schoolCreatePath, schoolItemEditPath, schoolItemPath } from "@/lib/edu/school/school";
import { ITEM_KINDS, teacherItemId } from "@/lib/edu/school/teacher-content";
import { listOwnItems } from "@/lib/edu/school/teacher-store";
import { getSchoolViewer } from "@/lib/edu/school/viewer";
import { SchoolFrame } from "@/components/edu/school/frame";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const t = aifbT(await readEduLocale(params));
  return { title: `${t("school.nav.create")} – ${t("school.title")}`, robots: { index: false } };
}

export default async function SchoolCreateRoute({ params }: LocaleParams) {
  await connection();
  const [locale, viewer] = await Promise.all([readEduLocale(params), getSchoolViewer()]);
  gateTeacher(viewer, locale, schoolCreatePath(locale));
  const t = aifbT(locale);
  const items = await listOwnItems(viewer.userId!);
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium" });
  return (
    <SchoolFrame locale={locale} viewer={viewer} active="create">
      <header className="aifb-head">
        <h1>{t("school.nav.create")}</h1>
        <p className="aifb-lead">{t("school.tc.lead")}</p>
        <p className="school-actions">
          {ITEM_KINDS.map((kind) => (
            <Link key={kind} className={kind === "exercise" ? "btn btn-primary" : "btn btn-ghost"} href={schoolItemEditPath(locale, NEW_ITEM_SLUG[kind])}>
              {t(kind === "exercise" ? "school.tc.newExercise" : kind === "theory" ? "school.tc.newTheory" : "school.tc.newCourse")}
            </Link>
          ))}
        </p>
      </header>
      {items === null ? <p className="aifb-callout" role="alert">{t("school.loadFailed")}</p> : null}
      {ITEM_KINDS.map((kind) => {
        const list = (items ?? []).filter((item) => item.kind === kind);
        return (
          <section key={kind} className="aifb-section" aria-labelledby={`tc-${kind}`}>
            <h2 className="eh-h2" id={`tc-${kind}`}><span className="eh-bullet" aria-hidden="true" />{t(`school.tc.kinds.${kind}`)} <span className="aifb-badge">{list.length}</span></h2>
            {list.length === 0 ? <p className="aifb-muted">{t("school.tc.none")}</p> : (
              <ul className="tc-list">
                {list.map((item) => (
                  <li key={item.id} className="tc-item">
                    <span className="school-row">
                      <Link href={schoolItemEditPath(locale, item.id)}><strong>{item.title}</strong></Link>
                      <span className="school-actions">
                        <span className="aifb-badge">{t(`school.tc.cat.${item.category}`)}</span>
                        <span className="aifb-badge">{t(`school.tc.share.${item.shared}`)}</span>
                      </span>
                    </span>
                    <p className="tc-item__meta">
                      {item.kind === "exercise" && "component" in item.body ? `${t(`school.tc.type.${item.body.component}`)} · ` : ""}
                      {item.source !== "manual" ? `${t(`school.tc.source.${item.source}`)} · ` : ""}
                      {t("school.tc.updated", { date: date.format(new Date(item.updatedAt)) })}
                      {" · "}<Link className="aifb-textlink" href={schoolItemPath(locale, teacherItemId(item.id))}>{t("school.tc.view")}</Link>
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </SchoolFrame>
  );
}
