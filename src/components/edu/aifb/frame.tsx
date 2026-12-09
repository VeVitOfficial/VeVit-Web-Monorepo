// Serverový rámec stránek AIFB: Edu shell + obsahová plocha ve stylu .aigram (stejné tokeny
// jako zbytek sekce, světlý i tmavý režim) + upozornění, že obsah je zatím jen česky.
// Žákovi ve škole navíc synchronizuje průběh se serverem (vidí ho učitel).

import type { ReactNode } from "react";
import { EduRoot } from "../edu-root";
import { SchoolProgressSync } from "../school/progress-sync";
import { aifbT } from "@/lib/edu/aifb/i18n";
import { MOTIF_BY_THEME } from "@/lib/edu/aifb/voice";
import { MotifBackdrop } from "./motif-backdrop";
import type { EduLocale } from "@/lib/edu/i18n-data";
import { progressOf } from "@/lib/edu/school/store";
import { getSchoolViewer } from "@/lib/edu/school/viewer";

async function StudentSync() {
  const viewer = await getSchoolViewer();
  if (!viewer.student || !viewer.userId) return null;
  const rows = await progressOf([viewer.userId]);
  return (
    <SchoolProgressSync
      csrfToken={viewer.csrfToken}
      server={rows.map((row) => ({ lessonId: row.lessonId, status: row.status, at: row.updatedAt }))}
    />
  );
}

export function AifbFrame({ locale, theme, children }: { locale: EduLocale; theme?: string; children: ReactNode }) {
  const t = aifbT(locale);
  // Motiv kurzu (piráti / vesmír / agentura) podle tématu kategorie; hub a ukázky jsou bez motivu.
  const motif = theme ? MOTIF_BY_THEME[theme] : undefined;
  return (
    <EduRoot locale={locale}>
      <StudentSync />
      <div className={`aigram aifb${theme ? ` aifb--${theme}` : ""}${motif ? ` aifb--motif aifb--motif-${motif}` : ""}`}>
        {motif ? <MotifBackdrop motif={motif} /> : null}
        <main className="aigram-main aifb-main">
          {locale !== "cs" ? <p className="aifb-notice" role="note">{t("aifb.langNotice")}</p> : null}
          {children}
        </main>
      </div>
    </EduRoot>
  );
}
