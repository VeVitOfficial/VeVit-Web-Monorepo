"use client";

// Akce u položky komunity (U3): převzít do svého obsahu, nahlásit; správce VeVit schvaluje,
// zamítá, stahuje nahlášené. Žádná nativní dialogová okna: důvod se píše přímo pod položku.

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useEduLang } from "../i18n";
import { schoolItemEditPath } from "@/lib/edu/school/school";
import { postSchool } from "./api-client";

type Mode = "browse" | "review" | "reported";

export function CommunityActions({ locale, id, mode, own, csrfToken, version }: { locale: string; id: string; mode: Mode; own: boolean; csrfToken: string | null; version?: string }) {
  const { t } = useEduLang();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [writing, setWriting] = useState<"" | "report" | "reject" | "takedown">("");
  const [reason, setReason] = useState("");

  async function call(payload: Record<string, unknown>, success: string, refresh = true): Promise<Record<string, unknown> | null> {
    setBusy(true);
    const result = await postSchool("obsah", { id, ...payload }, csrfToken);
    setBusy(false);
    if (!result.ok) {
      const { errors, error } = result as { errors?: string[]; error?: string };
      setMessage(error === "changed" ? t("school.cm.changed") : errors?.join(" ") || t("school.failed"));
      return null;
    }
    setMessage(success);
    setWriting("");
    setReason("");
    if (refresh) router.refresh();
    return result as Record<string, unknown>;
  }

  const reasonField = (label: string, submit: () => void) => (
    <span className="tc-option">
      <input type="text" aria-label={label} placeholder={label} value={reason} maxLength={500} onChange={(e) => setReason(e.target.value)} />
      <button type="button" className="btn btn-primary aifb-btn-sm" disabled={busy || (writing === "report" && !reason.trim())} onClick={submit}>{t("school.tc.save")}</button>
      <button type="button" className="btn btn-ghost aifb-btn-sm" onClick={() => setWriting("")}>{t("school.cancel")}</button>
    </span>
  );

  return (
    <div className="school-actions">
      {mode === "browse" ? (
        <>
          <button type="button" className="btn btn-primary aifb-btn-sm" disabled={busy} onClick={async () => {
            const result = await call({ action: "copy" }, t("school.cm.copied"), false);
            if (result && typeof result.id === "string") router.push(schoolItemEditPath(locale, result.id));
          }}>{t("school.cm.copy")}</button>
          {!own ? <button type="button" className="btn btn-ghost aifb-btn-sm" disabled={busy} onClick={() => setWriting("report")}>{t("school.cm.report")}</button> : null}
          {writing === "report" ? reasonField(t("school.cm.reportReason"), () => call({ action: "report", reason }, t("school.cm.reported"), false)) : null}
        </>
      ) : null}
      {mode === "review" ? (
        <>
          <button type="button" className="btn btn-primary aifb-btn-sm" disabled={busy} onClick={() => call({ action: "review", decision: "approve", seen: version }, t("school.tc.saved"))}>{t("school.cm.approve")}</button>
          <button type="button" className="btn btn-ghost aifb-btn-sm" disabled={busy} onClick={() => setWriting("reject")}>{t("school.cm.reject")}</button>
          {writing === "reject" ? reasonField(t("school.cm.rejectNote"), () => call({ action: "review", decision: "reject", note: reason, seen: version }, t("school.tc.saved"))) : null}
        </>
      ) : null}
      {mode === "reported" ? (
        <>
          <button type="button" className="btn btn-primary aifb-btn-sm" disabled={busy} onClick={() => setWriting("takedown")}>{t("school.cm.takedown")}</button>
          <button type="button" className="btn btn-ghost aifb-btn-sm" disabled={busy} onClick={() => call({ action: "dismiss_reports" }, t("school.tc.saved"))}>{t("school.cm.dismiss")}</button>
          {writing === "takedown" ? reasonField(t("school.cm.rejectNote"), () => call({ action: "takedown", note: reason }, t("school.tc.saved"))) : null}
        </>
      ) : null}
      <span className="aifb-status" role="status" aria-live="polite">{message}</span>
    </div>
  );
}
