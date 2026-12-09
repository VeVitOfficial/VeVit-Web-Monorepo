// /edu/ai-gramotnost/aifb/[category]/[level]/osvedceni → osvědčení o absolvování levelu (2. stupeň ZŠ, SŠ).
// Stránka jen připraví texty; jestli je level hotový, rozhoduje klient podle místního průběhu.
import { connection } from "next/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { readEduLocale } from "@/lib/edu/locale";
import { aifbT } from "@/lib/edu/aifb/i18n";
import { certificateAvailable } from "@/lib/edu/aifb/certificate";
import { findLevel, getGuideVoice, requireCategory } from "@/lib/edu/aifb/content";
import { gateCategory } from "@/lib/edu/aifb/gate";
import { plainText } from "@/lib/edu/aifb/markdown";
import { levelPath, levelSlug } from "@/lib/edu/aifb/routes";
import { prepareAifb } from "@/lib/edu/aifb/viewer";
import { AifbFrame } from "@/components/edu/aifb/frame";
import { CertificateView } from "@/components/edu/aifb/certificate";

type Props = { params: Promise<{ locale: string; category: string; level: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, level: slug } = await params;
  const [t, content] = [aifbT(await readEduLocale(params)), await requireCategory(category)];
  const level = findLevel(content, slug);
  if (!level || !certificateAvailable(category)) notFound();
  return { title: `${t("aifb.cert.pageTitle")}: ${level.code} ${level.title}`, robots: { index: false } };
}

export default async function AifbCertificateRoute({ params }: Props) {
  await connection();
  const { category, level: slug } = await params;
  const [locale, viewer] = await Promise.all([readEduLocale(params), prepareAifb()]);
  gateCategory(viewer, locale, category);
  if (!certificateAvailable(category)) notFound();
  const content = await requireCategory(category);
  const level = findLevel(content, slug);
  if (!level) notFound();
  const guide = getGuideVoice(category, viewer).category;
  return (
    <AifbFrame locale={locale} theme={content.category.theme}>
      <CertificateView
        data={{
          levelCode: level.code,
          levelTitle: level.title,
          categoryTitle: content.category.title,
          hours: level.hours,
          goals: level.goals.map(plainText),
          guideName: guide?.name,
          guideRole: guide?.role,
        }}
        lessonIds={level.lessons.map((lesson) => lesson.id)}
        levelHref={levelPath(locale, category, levelSlug(category, level.id))}
      />
    </AifbFrame>
  );
}
