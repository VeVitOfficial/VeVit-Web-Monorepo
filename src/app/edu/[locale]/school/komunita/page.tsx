// /edu/school/komunita → cvičení a teorie sdílené učiteli (U3). Učitel prohlíží, převezme do svého
// obsahu, nahlásí. Správce VeVit navíc schvaluje sdílení (R7) a řeší nahlášení.
import { connection } from "next/server";
import Link from "next/link";
import type { Metadata } from "next";
import { readEduLocale } from "@/lib/edu/locale";
import type { LocaleParams } from "@/lib/edu/locale";
import { aifbT } from "@/lib/edu/aifb/i18n";
import { gateTeacher } from "@/lib/edu/school/gate";
import { schoolCommunityPath, schoolItemPath } from "@/lib/edu/school/school";
import { ITEM_CATEGORIES, isItemCategory, isItemKind, teacherItemId, type ItemCategory, type TeacherItemKind } from "@/lib/edu/school/teacher-content";
import { listCommunity, listReported, type CommunityItem } from "@/lib/edu/school/teacher-store";
import { getSchoolViewer } from "@/lib/edu/school/viewer";
import { SchoolFrame } from "@/components/edu/school/frame";
import { CommunityActions } from "@/components/edu/school/community-actions";

type Props = LocaleParams & { searchParams: Promise<{ stupen?: string; druh?: string }> };

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const t = aifbT(await readEduLocale(params));
  return { title: `${t("school.nav.community")} – ${t("school.title")}`, robots: { index: false } };
}

export default async function SchoolCommunityRoute({ params, searchParams }: Props) {
  await connection();
  const [locale, viewer, query] = await Promise.all([readEduLocale(params), getSchoolViewer(), searchParams]);
  gateTeacher(viewer, locale, schoolCommunityPath(locale));
  const t = aifbT(locale);
  const category: ItemCategory | undefined = isItemCategory(query.stupen) ? query.stupen : undefined;
  const kind: TeacherItemKind | undefined = isItemKind(query.druh) && query.druh !== "course" ? query.druh : undefined;
  const [shared, pending, reported] = await Promise.all([
    listCommunity("shared", { category, kind }),
    viewer.isAdmin ? listCommunity("pending") : Promise.resolve([]),
    viewer.isAdmin ? listReported() : Promise.resolve([]),
  ]);

  const card = (item: CommunityItem, mode: "browse" | "review" | "reported", extra?: string) => (
    <li key={`${mode}-${item.id}`} className="tc-item">
      <span className="school-row">
        <Link href={schoolItemPath(locale, teacherItemId(item.id))}><strong>{item.title}</strong></Link>
        <span className="school-actions">
          <span className="aifb-badge">{t(`school.tc.kind.${item.kind}`)}</span>
          <span className="aifb-badge">{t(`school.tc.cat.${item.category}`)}</span>
          {item.reports && viewer.isAdmin ? <span className="aifb-badge">{t("school.cm.reports", { n: item.reports })}</span> : null}
          {/* Správce při schvalování vidí, že obsah vznikl z fotky sešitu (možná cizí autorská práva). */}
          {item.source === "workbook" && viewer.isAdmin ? <span className="aifb-badge">{t("school.tc.source.workbook")}</span> : null}
        </span>
      </span>
      <p className="tc-item__meta">
        {t("school.cm.by", { name: item.ownerName })}
        {item.kind === "exercise" && "component" in item.body ? ` · ${t(`school.tc.type.${item.body.component}`)}` : ""}
      </p>
      {extra ? <p className="tc-item__meta">{extra}</p> : null}
      <CommunityActions locale={locale} id={item.id} mode={mode} own={item.ownerId === viewer.userId} csrfToken={viewer.csrfToken} version={item.updatedAt} />
    </li>
  );

  return (
    <SchoolFrame locale={locale} viewer={viewer} active="community">
      <header className="aifb-head">
        <h1>{t("school.nav.community")}</h1>
        <p className="aifb-lead">{t("school.cm.lead")}</p>
        <p className="aifb-muted">{t("school.cm.license")}</p>
      </header>

      {viewer.isAdmin ? (
        <>
          <section className="aifb-section" aria-labelledby="cm-queue">
            <h2 className="eh-h2" id="cm-queue"><span className="eh-bullet" aria-hidden="true" />{t("school.cm.queue")} <span className="aifb-badge">{pending?.length ?? 0}</span></h2>
            {!pending?.length ? <p className="aifb-muted">{t("school.cm.queueNone")}</p> : <ul className="tc-list">{pending.map((item) => card(item, "review"))}</ul>}
          </section>
          {reported.length ? (
            <section className="aifb-section" aria-labelledby="cm-reported">
              <h2 className="eh-h2" id="cm-reported"><span className="eh-bullet" aria-hidden="true" />{t("school.cm.reportedTitle")} <span className="aifb-badge">{reported.length}</span></h2>
              <ul className="tc-list">{reported.map((item) => card(item, "reported", t("school.cm.reportedReasons", { reasons: item.reasons.join(" · ") })))}</ul>
            </section>
          ) : null}
        </>
      ) : null}

      <section className="aifb-section" aria-labelledby="cm-shared">
        <h2 className="eh-h2" id="cm-shared"><span className="eh-bullet" aria-hidden="true" />{t("school.nav.community")}</h2>
        <form className="aifb-form" method="get">
          <label className="aifb-form__field">
            <span>{t("school.tc.category")}</span>
            <select name="stupen" defaultValue={category ?? ""}>
              <option value="">{t("school.cm.allCats")}</option>
              {ITEM_CATEGORIES.map((c) => <option key={c} value={c}>{t(`school.tc.cat.${c}`)}</option>)}
            </select>
          </label>
          <label className="aifb-form__field">
            <span>{t("school.tc.type")}</span>
            <select name="druh" defaultValue={kind ?? ""}>
              <option value="">{t("school.cm.allKinds")}</option>
              <option value="exercise">{t("school.tc.kinds.exercise")}</option>
              <option value="theory">{t("school.tc.kinds.theory")}</option>
            </select>
          </label>
          <button type="submit" className="btn btn-ghost">{t("school.cm.filter")}</button>
        </form>
        {shared === null ? <p className="aifb-callout" role="alert">{t("school.loadFailed")}</p> : null}
        {shared?.length === 0 ? <p className="aifb-muted">{t("school.cm.none")}</p> : <ul className="tc-list">{(shared ?? []).map((item) => card(item, "browse"))}</ul>}
      </section>
    </SchoolFrame>
  );
}
