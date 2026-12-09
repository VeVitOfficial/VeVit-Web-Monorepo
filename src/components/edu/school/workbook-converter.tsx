"use client";

// Ze sešitu přes AI (U4): fotka, PDF nebo text úlohy → návrh cvičení od AI → stejný editor jako
// u ručně psaného cvičení. Fotka se zmenší v prohlížeči (JPEG, nejvýš 1600 px); z PDF se v prohlížeči
// vykreslí jen vybraná strana (vendorovaný pdf.js bez skriptů) a pošle se jako obrázek. Nic se neukládá.

import { useState } from "react";
import { useEduLang } from "../i18n";
import { EXERCISE_COMPONENTS, ITEM_CATEGORIES, type ExerciseComponent, type ItemCategory } from "@/lib/edu/school/teacher-content";
import { postSchool } from "./api-client";
import { TeacherEditor, type EditorItem } from "./teacher-editor";

const MAX_FILE = 4 * 1024 * 1024;
const MAX_PDF = 10 * 1024 * 1024;
const MAX_SIDE = 1600;

/** Vykreslí jednu stranu PDF do JPEG (delší strana MAX_SIDE). pdf.js se načte až tady. */
async function renderPdfPage(file: File, pageNo: number): Promise<{ image: string; pages: number }> {
  const { loadPdfjs, pdfjsDocumentParams } = await import("@/lib/converter/preview");
  const pdfjs = await loadPdfjs();
  const task = pdfjs.getDocument(pdfjsDocumentParams(new Uint8Array(await file.arrayBuffer())));
  const doc = await task.promise;
  try {
    const page = await doc.getPage(Math.min(Math.max(1, pageNo), doc.numPages));
    const base = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({ scale: MAX_SIDE / Math.max(base.width, base.height) });
    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    await page.render({ canvas, viewport }).promise;
    return { image: canvas.toDataURL("image/jpeg", 0.85), pages: doc.numPages };
  } finally {
    await task.destroy();
  }
}

async function shrink(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", 0.85);
}

export function WorkbookConverter({ locale, csrfToken }: { locale: string; csrfToken: string | null }) {
  const { t } = useEduLang();
  const [component, setComponent] = useState<ExerciseComponent>("QuizCard");
  const [category, setCategory] = useState<ItemCategory>("zs2");
  const [image, setImage] = useState<string | null>(null);
  const [pdf, setPdf] = useState<{ file: File; pages: number; page: number } | null>(null);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [details, setDetails] = useState<string[]>([]);
  const [draft, setDraft] = useState<EditorItem | null>(null);

  async function showPdfPage(file: File, page: number) {
    try {
      const result = await renderPdfPage(file, page);
      setPdf({ file, pages: result.pages, page: Math.min(page, result.pages) });
      setImage(result.image);
    } catch {
      setPdf(null);
      setImage(null);
      setMessage(t("school.wb.pdfFailed"));
    }
  }

  async function pick(file: File | undefined) {
    setMessage("");
    setPdf(null);
    if (!file) return setImage(null);
    if (file.type === "application/pdf") {
      if (file.size > MAX_PDF) {
        setImage(null);
        return setMessage(t("school.wb.pdfTooBig"));
      }
      return showPdfPage(file, 1);
    }
    if (file.size > MAX_FILE) {
      setImage(null);
      return setMessage(t("school.wb.tooBig"));
    }
    try {
      setImage(await shrink(file));
    } catch {
      setImage(null);
      setMessage(t("school.wb.failed"));
    }
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!image && !text.trim()) return setMessage(t("school.wb.needInput"));
    setBusy(true);
    setMessage(t("school.wb.working"));
    setDetails([]);
    const result = await postSchool("sesit", { component, category, text: text.trim(), image }, csrfToken) as Record<string, unknown>;
    setBusy(false);
    if (result.ok && result.body) {
      setMessage(t("school.wb.ready"));
      setDraft({ id: null, kind: "exercise", category, title: String(result.title ?? ""), body: result.body, source: "workbook", shared: "private", reviewNote: null });
      return;
    }
    const error = String(result.error ?? "");
    setMessage(
      error === "not_configured" ? t("school.wb.notConfigured")
        : error === "rate_limited" ? t("school.wb.limit")
          : error === "personal_data" ? t("school.wb.pii", { kind: String(result.kind ?? "") })
            : error === "too_big" ? t("school.wb.tooBig")
              : t("school.wb.failed"),
    );
    if (Array.isArray(result.errors)) setDetails(result.errors as string[]);
  }

  if (draft) {
    return (
      <>
        <p className="aifb-callout" role="status">{t("school.wb.ready")}</p>
        <TeacherEditor locale={locale} csrfToken={csrfToken} item={draft} lessonOptions={{}} groups={[]} />
      </>
    );
  }

  return (
    <form className="aifb-class-card tc-editor" onSubmit={submit}>
      <div className="aifb-form">
        <label className="aifb-form__field">
          <span>{t("school.wb.type")}</span>
          <select value={component} onChange={(e) => setComponent(e.target.value as ExerciseComponent)}>
            {EXERCISE_COMPONENTS.map((c) => <option key={c} value={c}>{t(`school.tc.type.${c}`)}</option>)}
          </select>
        </label>
        <label className="aifb-form__field">
          <span>{t("school.tc.category")}</span>
          <select value={category} onChange={(e) => setCategory(e.target.value as ItemCategory)}>
            {ITEM_CATEGORIES.map((c) => <option key={c} value={c}>{t(`school.tc.cat.${c}`)}</option>)}
          </select>
        </label>
        <label className="aifb-form__field" style={{ flexBasis: "100%" }}>
          <span>{t("school.wb.photo")}</span>
          <input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={(e) => pick(e.target.files?.[0])} />
        </label>
        {pdf && pdf.pages > 1 ? (
          <label className="aifb-form__field">
            <span>{t("school.wb.page", { n: pdf.pages })}</span>
            <input type="number" min={1} max={pdf.pages} value={pdf.page}
              onChange={(e) => { const n = Number(e.target.value); if (n >= 1 && n <= pdf.pages) void showPdfPage(pdf.file, n); }} />
          </label>
        ) : null}
        {/* eslint-disable-next-line @next/next/no-img-element -- náhled zmenšené fotky (data URL), nic se nestahuje */}
        {image ? <div className="tc-wb-preview"><img src={image} alt="" /></div> : null}
        <label className="aifb-form__field" style={{ flexBasis: "100%" }}>
          <span>{t("school.wb.text")}</span>
          <textarea rows={6} value={text} maxLength={4000} onChange={(e) => setText(e.target.value)} />
        </label>
      </div>
      <p className="aifb-muted">{t("school.wb.rights")}</p>
      <p className="aifb-muted">{t("school.wb.privacy")}</p>
      <p className="aifb-unlock__actions">
        <button type="submit" className="btn btn-primary" disabled={busy}>{t("school.wb.make")}</button>
      </p>
      <p className="aifb-status" role="status" aria-live="polite">{message}</p>
      {details.length ? <ul className="aifb-callout">{details.map((d) => <li key={d}>{d}</li>)}</ul> : null}
    </form>
  );
}
