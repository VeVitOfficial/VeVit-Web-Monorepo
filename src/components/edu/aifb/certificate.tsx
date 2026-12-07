"use client";

// Osvědčení o absolvování levelu (2. stupeň ZŠ, SŠ): štítek „získáno“ v přehledech, karta na stránce
// levelu a samotné osvědčení k tisku. Vše se odvozuje z místního průběhu; jméno se nikam neukládá.

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { useEduLang } from "../i18n";
import { certificateAvailable, cleanHolderName, levelCompletion } from "@/lib/edu/aifb/certificate";
import { useAifbProgress } from "./use-progress";

const noop = () => () => {};
/** Průběh je jen v prohlížeči: do hydratace nic neukazovat, jinak by problikl stav „nehotovo“. */
function useMounted(): boolean {
  return useSyncExternalStore(noop, () => true, () => false);
}

function useCompletion(lessonIds: readonly string[]) {
  const progress = useAifbProgress();
  return levelCompletion(progress, lessonIds);
}

/** Štítek do přehledů (karty, mapa, tabulka): jen když je osvědčení získané. */
export function CertificateBadge({ categoryId, lessonIds }: { categoryId: string; lessonIds: readonly string[] }) {
  const { t } = useEduLang();
  const mounted = useMounted();
  const { complete } = useCompletion(lessonIds);
  if (!mounted || !certificateAvailable(categoryId) || !complete) return null;
  return <span className="aifb-badge aifb-badge--cert">{t("aifb.cert.earned")}</span>;
}

/** Karta na stránce levelu: kolik zbývá, nebo odkaz na osvědčení. */
export function LevelCertificateCard({ lessonIds, href }: { lessonIds: readonly string[]; href: string }) {
  const { t } = useEduLang();
  const mounted = useMounted();
  const { complete, done, total } = useCompletion(lessonIds);
  if (!mounted) return <div className="aifb-cert-card" aria-hidden="true" />;
  return (
    <div className={`aifb-cert-card${complete ? " aifb-cert-card--earned" : ""}`}>
      <span className="aifb-cert-card__icon" aria-hidden="true">{complete ? "🏅" : "🔒"}</span>
      <p>{complete ? t("aifb.cert.ready") : t("aifb.cert.locked", { done, total })}</p>
      {complete ? <Link href={href} className="btn btn-primary">{t("aifb.cert.open")}</Link> : null}
    </div>
  );
}

export type CertificateData = {
  levelCode: string;
  levelTitle: string;
  categoryTitle: string;
  hours: string;
  goals: string[];
  guideName?: string;
  guideRole?: string;
};

export function CertificateView({ data, lessonIds, levelHref }: { data: CertificateData; lessonIds: readonly string[]; levelHref: string }) {
  const { t, lang } = useEduLang();
  const mounted = useMounted();
  const { complete, done, total, completedAt } = useCompletion(lessonIds);
  const [name, setName] = useState("");
  if (!mounted) return null;

  if (!complete || !completedAt) {
    return (
      <section className="aifb-cert-page">
        <h1>{t("aifb.cert.notYet.title")}</h1>
        <p className="aifb-lead">{t("aifb.cert.notYet.body", { done, total })}</p>
        <p><Link href={levelHref} className="btn btn-primary">{t("aifb.cert.back")}</Link></p>
      </section>
    );
  }

  const holder = cleanHolderName(name);
  const date = new Date(completedAt).toLocaleDateString(lang === "cs" ? "cs-CZ" : lang, { day: "numeric", month: "long", year: "numeric" });
  return (
    <section className="aifb-cert-page">
      <div className="aifb-cert-controls aifb-noprint">
        <h1>{t("aifb.cert.pageTitle")}</h1>
        <label className="aifb-cert-name">
          <span>{t("aifb.cert.nameLabel")}</span>
          <input type="text" value={name} maxLength={60} autoComplete="off" placeholder={t("aifb.cert.namePlaceholder")} onChange={(event) => setName(event.target.value)} />
        </label>
        <p className="aifb-muted">{t("aifb.cert.nameHint")}</p>
        <p className="aifb-links">
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>{t("aifb.cert.print")}</button>
          <Link href={levelHref} className="aifb-textlink">{t("aifb.cert.back")}</Link>
        </p>
      </div>

      <article className="aifb-cert-sheet" aria-label={t("aifb.cert.pageTitle")}>
        <p className="aifb-cert-sheet__issuer">{t("aifb.cert.issuer")}</p>
        <h2 className="aifb-cert-sheet__title">{t("aifb.cert.heading")}</h2>
        <p className="aifb-cert-sheet__sub">{t("aifb.cert.subheading")}</p>
        <p className="aifb-cert-sheet__name">{holder || " "}</p>
        <p className="aifb-cert-sheet__text">{t("aifb.cert.completed")}</p>
        <p className="aifb-cert-sheet__level">{data.levelCode}: {data.levelTitle}</p>
        <p className="aifb-cert-sheet__meta">{data.categoryTitle} · {t("aifb.level.hours")}: {data.hours}</p>
        {data.goals.length ? (
          <div className="aifb-cert-sheet__goals">
            <p>{t("aifb.cert.skills")}</p>
            <ul>{data.goals.slice(0, 4).map((goal, index) => <li key={index}>{goal}</li>)}</ul>
          </div>
        ) : null}
        <div className="aifb-cert-sheet__foot">
          <div><span className="aifb-cert-sheet__line">{date}</span><span>{t("aifb.cert.date")}</span></div>
          {data.guideName ? <div><span className="aifb-cert-sheet__line">{data.guideName}</span><span>{data.guideRole}</span></div> : null}
        </div>
        <p className="aifb-cert-sheet__note">{t("aifb.cert.note")}</p>
      </article>
    </section>
  );
}
