// /edu/school/sesit → Ze sešitu přes AI (U4): fotka nebo text úlohy, AI připraví návrh cvičení,
// učitel ho zkontroluje a uloží ve stejném editoru jako ruční cvičení.
import { connection } from "next/server";
import type { Metadata } from "next";
import { readEduLocale } from "@/lib/edu/locale";
import type { LocaleParams } from "@/lib/edu/locale";
import { aifbT } from "@/lib/edu/aifb/i18n";
import { gateTeacher } from "@/lib/edu/school/gate";
import { schoolWorkbookPath } from "@/lib/edu/school/school";
import { getSchoolViewer } from "@/lib/edu/school/viewer";
import { SchoolFrame } from "@/components/edu/school/frame";
import { WorkbookConverter } from "@/components/edu/school/workbook-converter";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const t = aifbT(await readEduLocale(params));
  return { title: `${t("school.nav.workbook")} – ${t("school.title")}`, robots: { index: false } };
}

export default async function SchoolWorkbookRoute({ params }: LocaleParams) {
  await connection();
  const [locale, viewer] = await Promise.all([readEduLocale(params), getSchoolViewer()]);
  gateTeacher(viewer, locale, schoolWorkbookPath(locale));
  const t = aifbT(locale);
  return (
    <SchoolFrame locale={locale} viewer={viewer} active="workbook">
      <header className="aifb-head">
        <h1>{t("school.nav.workbook")}</h1>
        <p className="aifb-lead">{t("school.wb.lead")}</p>
      </header>
      <WorkbookConverter locale={locale} csrfToken={viewer.csrfToken} />
    </SchoolFrame>
  );
}
