// /edu/ai-gramotnost/aifb/[category]/[level]/[lesson]/materialy → materiály pro učitele k cvičení
// (karty k vystřižení, pravidla her, pracovní listy). Jen učitel a admin.
import { connection } from "next/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { readEduLocale } from "@/lib/edu/locale";
import { aifbT } from "@/lib/edu/aifb/i18n";
import { findLesson, findLevel, getMaterials, requireCategory } from "@/lib/edu/aifb/content";
import { gateStaff } from "@/lib/edu/aifb/gate";
import { prepareAifb } from "@/lib/edu/aifb/viewer";
import { AifbFrame } from "@/components/edu/aifb/frame";
import { MaterialsView } from "@/components/edu/aifb/materials-view";

type Props = { params: Promise<{ locale: string; category: string; level: string; lesson: string }> };

async function resolve(params: Props["params"]) {
  const { category, level: levelSlug, lesson: lessonSlug } = await params;
  const content = await requireCategory(category);
  const level = findLevel(content, levelSlug);
  const lesson = level ? findLesson(level, lessonSlug) : undefined;
  const materials = lesson ? getMaterials(lesson.id) : undefined;
  if (!level || !lesson || lesson.type !== "exercise" || !materials) notFound();
  return { content, level, lesson, materials };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = aifbT(await readEduLocale(params));
  const { lesson } = await resolve(params);
  return { title: `${t("aifb.materials.title")}: ${lesson.title}`, robots: { index: false } };
}

export default async function AifbMaterialsRoute({ params }: Props) {
  await connection();
  const [locale, viewer] = await Promise.all([readEduLocale(params), prepareAifb()]);
  gateStaff(viewer, locale);
  const { content, level, lesson, materials } = await resolve(params);
  return (
    <AifbFrame locale={locale} theme={content.category.theme}>
      <MaterialsView locale={locale} content={content} level={level} lesson={lesson} materials={materials} />
    </AifbFrame>
  );
}
