// /edu/school/ukol/[id] → vlastní položka učitele (id „t-<uuid>“). Žák jen odemčenou nebo zadanou
// ve své třídě, učitel svou (náhled) nebo sdílenou z komunity, správce VeVit vše.
import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { readEduLocale } from "@/lib/edu/locale";
import type { LocaleParams } from "@/lib/edu/locale";
import { aifbT } from "@/lib/edu/aifb/i18n";
import { getViewer } from "@/lib/edu/aifb/viewer";
import { gateSchool } from "@/lib/edu/school/gate";
import { schoolCourse, lessonIndex } from "@/lib/edu/school/lessons";
import { schoolCreatePath, schoolItemEditPath, schoolItemPath } from "@/lib/edu/school/school";
import { progressOf } from "@/lib/edu/school/store";
import { courseLessons, isTeacherItemId, type CourseBody } from "@/lib/edu/school/teacher-content";
import { getItem, itemsByLessonIds } from "@/lib/edu/school/teacher-store";
import { getSchoolViewer, isSchoolTeacher } from "@/lib/edu/school/viewer";
import { SchoolFrame } from "@/components/edu/school/frame";
import { SchoolProgressSync } from "@/components/edu/school/progress-sync";
import { TeacherItemView, type CourseLink } from "@/components/edu/school/teacher-item-view";
import { CommunityActions } from "@/components/edu/school/community-actions";

type Props = { params: Promise<{ locale: string; id: string }> };

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const t = aifbT(await readEduLocale(params));
  return { title: t("school.title"), robots: { index: false } };
}

export default async function SchoolItemRoute({ params }: Props) {
  await connection();
  const [{ id }, locale, viewer] = await Promise.all([params, readEduLocale(params), getSchoolViewer()]);
  if (!isTeacherItemId(id)) notFound();
  gateSchool(viewer, locale, schoolItemPath(locale, id));
  const t = aifbT(locale);
  const item = await getItem(id);
  const teacher = isSchoolTeacher(viewer);
  const owner = item !== null && (item.ownerId === viewer.userId || viewer.isAdmin);
  let allowed = owner || (teacher && item?.shared === "shared");
  let unlocked: ReadonlySet<string> = new Set<string>();
  if (!allowed && item && viewer.student) {
    unlocked = (await getViewer()).unlocked;
    allowed = unlocked.has(id);
  }
  if (!item || !allowed) {
    return (
      <SchoolFrame locale={locale} viewer={viewer} active="home">
        <p className="aifb-callout" role="alert">{t("school.tc.notFound")}</p>
      </SchoolFrame>
    );
  }

  // Kurz: odkazy na lekce (žák jen na odemčené / zadané).
  let courseLinks: Map<string, CourseLink> | undefined;
  if (item.kind === "course") {
    const ids = courseLessons(item.body as CourseBody);
    const [course, custom] = await Promise.all([schoolCourse(item.category, locale, t), itemsByLessonIds(ids)]);
    const index = lessonIndex([course]);
    courseLinks = new Map(ids.map((lessonId) => {
      const aifb = index.get(lessonId);
      const mine = custom.get(lessonId);
      const label = aifb ? `${aifb.levelCode}: ${aifb.kind}${aifb.title ? ` – ${aifb.title}` : ""}` : mine ? `${t(`school.tc.kind.${mine.kind}`)}: ${mine.title}` : lessonId;
      const href = aifb ? aifb.href : mine ? schoolItemPath(locale, lessonId) : null;
      return [lessonId, { id: lessonId, label, href: viewer.student && !owner && !unlocked.has(lessonId) ? null : href }];
    }));
  }

  const sync = viewer.student && viewer.userId ? await progressOf([viewer.userId]) : null;
  return (
    <SchoolFrame locale={locale} viewer={viewer} active={owner ? "create" : teacher ? "community" : "home"}>
      {sync ? <SchoolProgressSync csrfToken={viewer.csrfToken} server={sync.map((row) => ({ lessonId: row.lessonId, status: row.status, at: row.updatedAt }))} /> : null}
      {owner ? (
        <p className="aifb-callout" role="note">
          {t("school.tc.teacherPreview")} <Link className="aifb-textlink" href={schoolItemEditPath(locale, item.id)}>{t("school.tc.edit")}</Link>
          {" · "}<Link className="aifb-textlink" href={schoolCreatePath(locale)}>{t("school.tc.back")}</Link>
        </p>
      ) : null}
      {viewer.isAdmin && item.shared === "pending" ? (
        // Schválení u obsahu, který správce právě čte (vázané na tuto verzi).
        <div className="aifb-callout" role="note">
          <p>{t("school.cm.queue")}</p>
          <CommunityActions locale={locale} id={item.id} mode="review" own={false} csrfToken={viewer.csrfToken} version={item.updatedAt} />
        </div>
      ) : null}
      <TeacherItemView t={t} locale={locale} item={item} courseLinks={courseLinks} progress={!owner || viewer.student !== null} />
    </SchoolFrame>
  );
}
