// /edu/school/tvorba/[id] → editor vlastní položky učitele: nove-cviceni | nova-teorie | novy-kurz | <uuid>.
import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { readEduLocale } from "@/lib/edu/locale";
import type { LocaleParams } from "@/lib/edu/locale";
import { aifbT } from "@/lib/edu/aifb/i18n";
import { gateTeacher } from "@/lib/edu/school/gate";
import { schoolCourse } from "@/lib/edu/school/lessons";
import { NEW_ITEM_SLUG, schoolCreatePath, schoolItemEditPath } from "@/lib/edu/school/school";
import { listGroups } from "@/lib/edu/school/store";
import { emptyBody, ITEM_CATEGORIES, teacherItemId, type TeacherItemKind } from "@/lib/edu/school/teacher-content";
import { getItem, listOwnItems } from "@/lib/edu/school/teacher-store";
import { getSchoolViewer } from "@/lib/edu/school/viewer";
import { SchoolFrame } from "@/components/edu/school/frame";
import { TeacherEditor, type EditorItem, type LessonOption } from "@/components/edu/school/teacher-editor";

type Props = { params: Promise<{ locale: string; id: string }> };

const NEW_KIND = new Map<string, TeacherItemKind>(Object.entries(NEW_ITEM_SLUG).map(([kind, slug]) => [slug, kind as TeacherItemKind]));

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const t = aifbT(await readEduLocale(params));
  return { title: `${t("school.nav.create")} – ${t("school.title")}`, robots: { index: false } };
}

export default async function SchoolItemEditRoute({ params }: Props) {
  await connection();
  const [{ id }, locale, viewer] = await Promise.all([params, readEduLocale(params), getSchoolViewer()]);
  gateTeacher(viewer, locale, schoolItemEditPath(locale, id));
  const t = aifbT(locale);
  const userId = viewer.userId!;

  let item: EditorItem;
  const newKind = NEW_KIND.get(id);
  if (newKind) {
    item = { id: null, kind: newKind, category: "zs2", title: "", body: emptyBody(newKind), source: "manual", shared: "private", reviewNote: null };
  } else {
    const found = await getItem(id);
    if (!found || (found.ownerId !== userId && !viewer.isAdmin)) notFound();
    item = { id: found.id, kind: found.kind, category: found.category, title: found.title, body: found.body, source: found.source, shared: found.shared, reviewNote: found.reviewNote };
  }

  const [courses, own, groups] = await Promise.all([
    item.kind === "course" ? Promise.all(ITEM_CATEGORIES.map((c) => schoolCourse(c, locale, t))) : Promise.resolve([]),
    item.kind === "course" ? listOwnItems(userId) : Promise.resolve([]),
    item.kind === "course" ? listGroups(userId) : Promise.resolve([]),
  ]);
  const lessonOptions: Record<string, LessonOption[]> = {};
  for (const course of courses) {
    lessonOptions[course.category] = [
      ...(own ?? []).filter((o) => o.category === course.category && o.kind !== "course")
        .map((o) => ({ id: teacherItemId(o.id), label: `${t(`school.tc.kind.${o.kind}`)}: ${o.title}`, group: t("school.tc.ownItems") })),
      ...course.levels.flatMap((level) => level.lessons.map((lesson) => ({
        id: lesson.id, label: `${level.code}: ${lesson.kind}${lesson.title ? ` – ${lesson.title}` : ""}`, group: `${level.code}: ${level.title}`,
      }))),
    ];
  }

  return (
    <SchoolFrame locale={locale} viewer={viewer} active="create">
      <header className="aifb-head">
        <p><Link className="aifb-textlink" href={schoolCreatePath(locale)}>← {t("school.tc.back")}</Link></p>
        <h1>{item.id ? item.title : t(item.kind === "exercise" ? "school.tc.newExercise" : item.kind === "theory" ? "school.tc.newTheory" : "school.tc.newCourse")}</h1>
      </header>
      <TeacherEditor
        locale={locale}
        csrfToken={viewer.csrfToken}
        item={item}
        lessonOptions={lessonOptions}
        groups={(groups ?? []).map((g) => ({ id: g.id, name: g.name, category: g.category }))}
      />
    </SchoolFrame>
  );
}
