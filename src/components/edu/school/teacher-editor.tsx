"use client";

// Editor vlastního obsahu učitele (U2 cvičení, U5 teorie, U6 kurz). Formulář místo JSON: kvíz,
// třídění karet a semafor, oddíly teorie, moduly kurzu. Náhled cvičení je stejná komponenta,
// jakou uvidí žák. Server obsah znovu zkontroluje (cleanItem) a vrátí chyby česky.

import { useRouter } from "next/navigation";
import { useMemo, useState, type ReactNode } from "react";
import { useEduLang } from "../i18n";
import { PupilLayerView } from "../aifb/interactive/pupil-layer";
import { schoolCreatePath, schoolItemEditPath } from "@/lib/edu/school/school";
import {
  canShare, cleanExercise, emptyBody, emptyExercise, exerciseLayer, EXERCISE_COMPONENTS, ITEM_CATEGORIES, newItemId as nid, newQuestion,
  type ExerciseComponent, type ItemCategory, type ShareState, type TeacherItemKind,
} from "@/lib/edu/school/teacher-content";
import { postSchool } from "./api-client";

/* eslint-disable @typescript-eslint/no-explicit-any -- formulář pracuje s volným tvarem, tvar hlídá cleanItem */
type Any = any;

export type LessonOption = { id: string; label: string; group: string };
export type EditorGroup = { id: string; name: string; category: string };
export type EditorItem = {
  id: string | null;
  kind: TeacherItemKind;
  category: ItemCategory;
  title: string;
  body: Any;
  source: "manual" | "workbook" | "community";
  shared: ShareState;
  reviewNote: string | null;
};

/** Před odesláním: prázdné nepovinné části pryč (hlavička bez názvu, prázdný úvod). */
function forSave(kind: TeacherItemKind, body: Any): Any {
  if (kind !== "exercise") return body;
  const out: Any = { ...body };
  if (!out.theme?.title?.trim()) delete out.theme;
  out.text = (out.text ?? []).filter((t: string) => t.trim());
  if (out.text.length === 0) delete out.text;
  return out;
}

function Field({ label, children, wide }: { label: string; children: ReactNode; wide?: boolean }) {
  return (
    <label className="aifb-form__field" style={wide ? { flexBasis: "100%" } : undefined}>
      <span>{label}</span>
      {children}
    </label>
  );
}

function ListTools({ onRemove, onUp, index }: { onRemove?: () => void; onUp?: () => void; index: number }) {
  const { t } = useEduLang();
  return (
    <span className="school-actions">
      {onUp && index > 0 ? <button type="button" className="btn btn-ghost aifb-btn-sm" onClick={onUp} aria-label={t("school.tc.up")}>↑</button> : null}
      {onRemove ? <button type="button" className="btn btn-ghost aifb-btn-sm" onClick={onRemove}>{t("school.tc.remove")}</button> : null}
    </span>
  );
}

function move<T>(list: T[], index: number): T[] {
  const next = [...list];
  [next[index - 1], next[index]] = [next[index], next[index - 1]];
  return next;
}

// ── Cvičení ────────────────────────────────────────────────────────────────

function QuizFields({ config, set }: { config: Any; set: (c: Any) => void }) {
  const { t } = useEduLang();
  const questions: Any[] = config.questions ?? [];
  const put = (i: number, q: Any) => set({ ...config, questions: questions.map((x, j) => (j === i ? q : x)) });
  return (
    <>
      {questions.map((q, i) => (
        <fieldset key={q.id} className="aifb-unlock tc-block">
          <legend className="school-row">{t("school.tc.question", { n: i + 1 })}
            <ListTools index={i} onUp={() => set({ ...config, questions: move(questions, i) })} onRemove={questions.length > 1 ? () => set({ ...config, questions: questions.filter((_, j) => j !== i) }) : undefined} />
          </legend>
          <div className="aifb-form">
            <Field label={t("school.tc.prompt")} wide><input type="text" value={q.prompt} maxLength={400} onChange={(e) => put(i, { ...q, prompt: e.target.value })} /></Field>
          </div>
          <ul className="tc-options">
            {q.options.map((o: Any, k: number) => (
              <li key={o.id} className="tc-option">
                <label className="aifb-unlock__item">
                  <input type="radio" name={`correct-${q.id}`} checked={q.correct === o.id} onChange={() => put(i, { ...q, correct: o.id })} />
                  <span className="aifb-muted">{t("school.tc.correct")}</span>
                </label>
                <input type="text" aria-label={t("school.tc.option", { n: k + 1 })} placeholder={t("school.tc.option", { n: k + 1 })} value={o.text} maxLength={300}
                  onChange={(e) => put(i, { ...q, options: q.options.map((x: Any) => (x.id === o.id ? { ...x, text: e.target.value } : x)) })} />
                {q.options.length > 2 ? (
                  <button type="button" className="btn btn-ghost aifb-btn-sm" onClick={() => put(i, { ...q, options: q.options.filter((x: Any) => x.id !== o.id), correct: q.correct === o.id ? q.options[0].id : q.correct })}>{t("school.tc.remove")}</button>
                ) : null}
              </li>
            ))}
          </ul>
          {q.options.length < 6 ? (
            <button type="button" className="btn btn-ghost aifb-btn-sm" onClick={() => put(i, { ...q, options: [...q.options, { id: "abcdef".split("").find((c) => !q.options.some((o: Any) => o.id === c))!, text: "" }] })}>{t("school.tc.addOption")}</button>
          ) : null}
          <div className="aifb-form">
            <Field label={t("school.tc.explanation")} wide><textarea rows={2} value={q.explanation} maxLength={600} onChange={(e) => put(i, { ...q, explanation: e.target.value })} /></Field>
          </div>
        </fieldset>
      ))}
      {questions.length < 30 ? <button type="button" className="btn btn-ghost" onClick={() => set({ ...config, questions: [...questions, newQuestion()] })}>{t("school.tc.addQuestion")}</button> : null}
    </>
  );
}

function SortFields({ config, set }: { config: Any; set: (c: Any) => void }) {
  const { t } = useEduLang();
  const graded = config.expected !== undefined;
  const named = (key: "piles" | "cards", label: string, add: string, max: number, prefix: string) => (
    <fieldset className="aifb-unlock tc-block">
      <legend>{t(key === "piles" ? "school.tc.piles" : "school.tc.cards")}</legend>
      <ul className="tc-options">
        {config[key].map((x: Any, i: number) => (
          <li key={x.id} className="tc-option">
            <input type="text" aria-label={t(label, { n: i + 1 })} placeholder={t(label, { n: i + 1 })} value={x.label} maxLength={200}
              onChange={(e) => set({ ...config, [key]: config[key].map((y: Any) => (y.id === x.id ? { ...y, label: e.target.value } : y)) })} />
            {key === "cards" && graded ? (
              <select aria-label={t("school.tc.belongs")} value={config.expected[x.id] ?? ""} onChange={(e) => set({ ...config, expected: { ...config.expected, [x.id]: e.target.value } })}>
                <option value="">{t("school.tc.belongs")}…</option>
                {config.piles.map((p: Any, k: number) => <option key={p.id} value={p.id}>{p.label || t("school.tc.pile", { n: k + 1 })}</option>)}
              </select>
            ) : null}
            {config[key].length > 2 ? (
              <button type="button" className="btn btn-ghost aifb-btn-sm" onClick={() => {
                const expected = { ...(config.expected ?? {}) };
                if (key === "cards") delete expected[x.id];
                else for (const [card, pile] of Object.entries(expected)) if (pile === x.id) delete expected[card];
                set({ ...config, [key]: config[key].filter((y: Any) => y.id !== x.id), ...(graded ? { expected } : {}) });
              }}>{t("school.tc.remove")}</button>
            ) : null}
          </li>
        ))}
      </ul>
      {config[key].length < max ? <button type="button" className="btn btn-ghost aifb-btn-sm" onClick={() => set({ ...config, [key]: [...config[key], { id: nid(prefix), label: "" }] })}>{t(add)}</button> : null}
    </fieldset>
  );
  return (
    <>
      {named("piles", "school.tc.pile", "school.tc.addPile", 4, "p")}
      <label className="aifb-unlock__item">
        <input type="checkbox" checked={graded} onChange={(e) => {
          const next = { ...config };
          if (e.target.checked) next.expected = {};
          else delete next.expected;
          set(next);
        }} />
        <span>{t("school.tc.grade")}</span>
      </label>
      {named("cards", "school.tc.card", "school.tc.addCard", 24, "c")}
      <div className="aifb-form">
        <Field label={`${t("school.tc.hint")} ${t("school.tc.optional")}`} wide><input type="text" value={config.hint ?? ""} maxLength={300} onChange={(e) => set({ ...config, hint: e.target.value || undefined })} /></Field>
      </div>
    </>
  );
}

function LightFields({ config, set }: { config: Any; set: (c: Any) => void }) {
  const { t } = useEduLang();
  const list: Any[] = config.situations ?? [];
  const put = (id: string, patch: Any) => set({ ...config, situations: list.map((s) => (s.id === id ? { ...s, ...patch } : s)) });
  return (
    <>
      <fieldset className="aifb-unlock tc-block">
        <legend>{t("school.tc.situations")}</legend>
        {list.map((s, i) => (
          <div key={s.id} className="tc-situation">
            <div className="aifb-form">
              <Field label={t("school.tc.situation", { n: i + 1 })} wide><input type="text" value={s.text} maxLength={300} onChange={(e) => put(s.id, { text: e.target.value })} /></Field>
            </div>
            <div className="school-actions" role="radiogroup" aria-label={t("school.tc.situation", { n: i + 1 })}>
              <label className="aifb-unlock__item"><input type="radio" name={`light-${s.id}`} checked={s.answer === "green"} onChange={() => put(s.id, { answer: "green" })} /><span>🟢 {t("school.tc.green")}</span></label>
              <label className="aifb-unlock__item"><input type="radio" name={`light-${s.id}`} checked={s.answer === "red"} onChange={() => put(s.id, { answer: "red" })} /><span>🔴 {t("school.tc.red")}</span></label>
              <ListTools index={i} onRemove={list.length > 2 ? () => set({ ...config, situations: list.filter((x) => x.id !== s.id) }) : undefined} />
            </div>
            <div className="aifb-form">
              <Field label={`${t("school.tc.feedback")} ${t("school.tc.optional")}`} wide><input type="text" value={s.feedback ?? ""} maxLength={400} onChange={(e) => put(s.id, { feedback: e.target.value || undefined })} /></Field>
            </div>
          </div>
        ))}
        {list.length < 24 ? <button type="button" className="btn btn-ghost aifb-btn-sm" onClick={() => set({ ...config, situations: [...list, { id: nid("s"), text: "", answer: "green" }] })}>{t("school.tc.addSituation")}</button> : null}
      </fieldset>
      <div className="aifb-form">
        <Field label={t("school.tc.labelGreen")}><input type="text" value={config.labels?.green ?? ""} maxLength={40} onChange={(e) => set({ ...config, labels: { green: e.target.value, red: config.labels?.red ?? "" } })} /></Field>
        <Field label={t("school.tc.labelRed")}><input type="text" value={config.labels?.red ?? ""} maxLength={40} onChange={(e) => set({ ...config, labels: { red: e.target.value, green: config.labels?.green ?? "" } })} /></Field>
      </div>
    </>
  );
}

function ExerciseFields({ body, set, locked }: { body: Any; set: (b: Any) => void; locked: boolean }) {
  const { t } = useEduLang();
  const setConfig = (config: Any) => set({ ...body, config });
  return (
    <>
      <div className="aifb-form">
        <Field label={t("school.tc.type")}>
          <select value={body.component} disabled={locked} onChange={(e) => set(emptyExercise(e.target.value as ExerciseComponent))}>
            {EXERCISE_COMPONENTS.map((c) => <option key={c} value={c}>{t(`school.tc.type.${c}`)}</option>)}
          </select>
        </Field>
        <Field label={t("school.tc.missionEmoji")}><input type="text" value={body.theme?.emoji ?? ""} maxLength={16} onChange={(e) => set({ ...body, theme: { emoji: e.target.value, title: body.theme?.title ?? "" } })} /></Field>
        <Field label={`${t("school.tc.missionTitle")} ${t("school.tc.optional")}`}><input type="text" value={body.theme?.title ?? ""} maxLength={80} onChange={(e) => set({ ...body, theme: { emoji: body.theme?.emoji || "⭐", title: e.target.value } })} /></Field>
        <Field label={`${t("school.tc.intro")} ${t("school.tc.optional")}`} wide><textarea rows={2} value={body.text?.[0] ?? ""} maxLength={600} onChange={(e) => set({ ...body, text: [e.target.value] })} /></Field>
      </div>
      <p className="aifb-muted">{t("school.tc.typeHint")}</p>
      {body.component === "QuizCard" ? <QuizFields config={body.config} set={setConfig} /> : null}
      {body.component === "CardSort" ? <SortFields config={body.config} set={setConfig} /> : null}
      {body.component === "TrafficLightCards" ? <LightFields config={body.config} set={setConfig} /> : null}
    </>
  );
}

// ── Teorie a kurz ──────────────────────────────────────────────────────────

function TheoryFields({ body, set }: { body: Any; set: (b: Any) => void }) {
  const { t } = useEduLang();
  const sections: Any[] = body.sections ?? [];
  const put = (i: number, patch: Any) => set({ ...body, sections: sections.map((s, j) => (j === i ? { ...s, ...patch } : s)) });
  return (
    <>
      <div className="aifb-form">
        <Field label={`${t("school.tc.theoryIntro")} ${t("school.tc.optional")}`} wide><textarea rows={2} value={body.intro ?? ""} maxLength={1000} onChange={(e) => set({ ...body, intro: e.target.value })} /></Field>
      </div>
      <p className="aifb-muted">{t("school.tc.sectionHint")}</p>
      {sections.map((s, i) => (
        <fieldset key={i} className="aifb-unlock tc-block">
          <legend className="school-row">{t("school.tc.section", { n: i + 1 })}
            <ListTools index={i} onUp={() => set({ ...body, sections: move(sections, i) })} onRemove={sections.length > 1 ? () => set({ ...body, sections: sections.filter((_, j) => j !== i) }) : undefined} />
          </legend>
          <div className="aifb-form">
            <Field label={t("school.tc.heading")} wide><input type="text" value={s.heading} maxLength={120} onChange={(e) => put(i, { heading: e.target.value })} /></Field>
            <Field label={t("school.tc.sectionText")} wide><textarea rows={8} value={s.text} maxLength={4000} onChange={(e) => put(i, { text: e.target.value })} /></Field>
          </div>
        </fieldset>
      ))}
      {sections.length < 20 ? <button type="button" className="btn btn-ghost" onClick={() => set({ ...body, sections: [...sections, { heading: "", text: "" }] })}>{t("school.tc.addSection")}</button> : null}
    </>
  );
}

function CourseFields({ body, set, options }: { body: Any; set: (b: Any) => void; options: LessonOption[] }) {
  const { t } = useEduLang();
  const modules: Any[] = body.modules ?? [];
  const label = useMemo(() => new Map(options.map((o) => [o.id, o.label])), [options]);
  const groups = useMemo(() => [...new Set(options.map((o) => o.group))], [options]);
  const put = (i: number, patch: Any) => set({ ...body, modules: modules.map((m, j) => (j === i ? { ...m, ...patch } : m)) });
  return (
    <>
      <div className="aifb-form">
        <Field label={`${t("school.tc.description")} ${t("school.tc.optional")}`} wide><textarea rows={2} value={body.description ?? ""} maxLength={1000} onChange={(e) => set({ ...body, description: e.target.value })} /></Field>
      </div>
      <p className="aifb-muted">{t("school.tc.courseHint")}</p>
      {modules.map((m, i) => (
        <fieldset key={i} className="aifb-unlock tc-block">
          <legend className="school-row">{t("school.tc.module", { n: i + 1 })}
            <ListTools index={i} onUp={() => set({ ...body, modules: move(modules, i) })} onRemove={modules.length > 1 ? () => set({ ...body, modules: modules.filter((_, j) => j !== i) }) : undefined} />
          </legend>
          <div className="aifb-form">
            <Field label={t("school.tc.moduleTitle")} wide><input type="text" value={m.title} maxLength={120} onChange={(e) => put(i, { title: e.target.value })} /></Field>
          </div>
          <ol className="tc-options">
            {m.items.map((id: string, k: number) => (
              <li key={id} className="tc-option">
                <span>{label.get(id) ?? id}</span>
                <ListTools index={k} onUp={() => put(i, { items: move(m.items, k) })} onRemove={() => put(i, { items: m.items.filter((x: string) => x !== id) })} />
              </li>
            ))}
          </ol>
          <select aria-label={t("school.tc.addLesson")} value="" onChange={(e) => e.target.value && put(i, { items: [...m.items, e.target.value] })}>
            <option value="">{t("school.tc.pickLesson")}</option>
            {groups.map((g) => (
              <optgroup key={g} label={g}>
                {options.filter((o) => o.group === g && !m.items.includes(o.id)).map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
              </optgroup>
            ))}
          </select>
        </fieldset>
      ))}
      {modules.length < 12 ? <button type="button" className="btn btn-ghost" onClick={() => set({ ...body, modules: [...modules, { title: "", items: [] }] })}>{t("school.tc.addModule")}</button> : null}
    </>
  );
}

// ── Editor ─────────────────────────────────────────────────────────────────

export function TeacherEditor({
  locale, csrfToken, item, lessonOptions, groups,
}: {
  locale: string;
  csrfToken: string | null;
  item: EditorItem;
  /** Kurz: lekce podle stupně (AIFB i vlastní položky). */
  lessonOptions: Record<string, LessonOption[]>;
  /** Kurz: třídy učitele pro „Zadat kurz třídě“. */
  groups: EditorGroup[];
}) {
  const { t } = useEduLang();
  const router = useRouter();
  const [title, setTitle] = useState(item.title);
  const [category, setCategory] = useState<ItemCategory>(item.category);
  const [body, setBody] = useState<Any>(item.body);
  const [shared, setShared] = useState<ShareState>(item.shared);
  const [errors, setErrors] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [agree, setAgree] = useState(false);
  const [confirmArchive, setConfirmArchive] = useState(false);
  const [groupId, setGroupId] = useState("");
  const [due, setDue] = useState("");
  const [note, setNote] = useState("");
  const saved = item.id !== null;

  const preview = useMemo(() => (item.kind === "exercise" ? cleanExercise(forSave("exercise", body)) : null), [item.kind, body]);
  const myGroups = groups.filter((g) => g.category === category);

  async function call(payload: Record<string, unknown>): Promise<Record<string, unknown> | null> {
    setBusy(true);
    setMessage("");
    const result = await postSchool("obsah", payload, csrfToken);
    setBusy(false);
    if (result.ok) {
      setErrors([]);
      return result as Record<string, unknown>;
    }
    const list = Array.isArray((result as Any).errors) ? ((result as Any).errors as string[]) : [];
    setErrors(list);
    if (list.length === 0) setMessage(t("school.failed"));
    return null;
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    const result = await call({ action: "save", id: item.id, kind: item.kind, category, title, body: forSave(item.kind, body), source: item.source });
    if (!result) return;
    setMessage(t("school.tc.saved"));
    if (shared === "shared") setShared("pending");
    if (!saved && typeof result.id === "string") router.replace(schoolItemEditPath(locale, result.id));
    else router.refresh();
  }

  return (
    <>
      <form className="aifb-class-card tc-editor" onSubmit={save}>
        <div className="aifb-form">
          <Field label={t("school.tc.title")}><input type="text" value={title} maxLength={120} required onChange={(e) => setTitle(e.target.value)} /></Field>
          <Field label={t("school.tc.category")}>
            <select value={category} disabled={saved} onChange={(e) => { setCategory(e.target.value as ItemCategory); if (item.kind === "course") setBody(emptyBody("course")); }}>
              {ITEM_CATEGORIES.map((c) => <option key={c} value={c}>{t(`school.tc.cat.${c}`)}</option>)}
            </select>
          </Field>
        </div>
        {saved ? <p className="aifb-muted">{t("school.tc.categoryLocked")}</p> : null}

        {item.kind === "exercise" ? <ExerciseFields body={body} set={setBody} locked={saved} /> : null}
        {item.kind === "theory" ? <TheoryFields body={body} set={setBody} /> : null}
        {item.kind === "course" ? <CourseFields body={body} set={setBody} options={lessonOptions[category] ?? []} /> : null}

        {errors.length ? (
          <div className="aifb-callout" role="alert">
            <p>{t("school.tc.cannotSave")}</p>
            <ul>{errors.map((e) => <li key={e}>{e}</li>)}</ul>
          </div>
        ) : null}
        <p className="aifb-unlock__actions">
          <button type="submit" className="btn btn-primary" disabled={busy || !title.trim()}>{t("school.tc.save")}</button>
        </p>
        <p className="aifb-status" role="status" aria-live="polite">{message}</p>
      </form>

      {item.kind === "exercise" ? (
        <section className="aifb-section" aria-labelledby="tc-preview">
          <h2 className="eh-h2" id="tc-preview"><span className="eh-bullet" aria-hidden="true" />{t("school.tc.preview")}</h2>
          {preview?.ok ? (
            <div className="aifb-class-card" key={JSON.stringify(preview.value)}>
              <PupilLayerView lessonId="vlastni" categoryId={category} layer={exerciseLayer(preview.value)} ctx={{ locale, categoryId: category }} />
            </div>
          ) : <p className="aifb-muted">{t("school.tc.previewEmpty")}</p>}
        </section>
      ) : null}

      {saved && item.kind === "course" ? (
        <section className="aifb-class-card" aria-labelledby="tc-assign">
          <h2 className="aifb-class-card__title" id="tc-assign">{t("school.tc.assignTitle")}</h2>
          <p className="aifb-muted">{t("school.tc.assignLead")}</p>
          {myGroups.length === 0 ? <p className="aifb-muted">{t("school.tc.noGroups")}</p> : (
            <form className="aifb-form" onSubmit={async (e) => {
              e.preventDefault();
              const result = await call({ action: "assign_course", id: item.id, group_id: groupId, due_at: due ? new Date(`${due}T23:59:00`).toISOString() : null, note });
              if (result) setMessage(t("school.tc.assigned", { n: Number(result.count ?? 0) }));
            }}>
              <Field label={t("school.tc.group")}>
                <select value={groupId} required onChange={(e) => setGroupId(e.target.value)}>
                  <option value="">…</option>
                  {myGroups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
                </select>
              </Field>
              <Field label={`${t("school.tc.due")} ${t("school.tc.optional")}`}><input type="date" value={due} onChange={(e) => setDue(e.target.value)} /></Field>
              <Field label={`${t("school.tc.note")} ${t("school.tc.optional")}`}><input type="text" value={note} maxLength={500} onChange={(e) => setNote(e.target.value)} /></Field>
              <button type="submit" className="btn btn-primary" disabled={busy || !groupId}>{t("school.tc.assign")}</button>
            </form>
          )}
        </section>
      ) : null}

      {saved && item.kind !== "course" ? (
        <section className="aifb-class-card" aria-labelledby="tc-share">
          <h2 className="aifb-class-card__title" id="tc-share">{t("school.tc.shareTitle")} <span className="aifb-badge">{t(`school.tc.share.${shared}`)}</span></h2>
          <p className="aifb-muted">{t("school.tc.shareLead")}</p>
          {item.reviewNote && shared === "rejected" ? <p className="aifb-callout" role="note">{t("school.tc.reviewNote", { note: item.reviewNote })}</p> : null}
          {canShare({ kind: item.kind, source: item.source, shared }) ? (
            <>
              <label className="aifb-unlock__item"><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} /><span>{t("school.tc.agree")}</span></label>
              <p className="aifb-unlock__actions">
                <button type="button" className="btn btn-primary" disabled={busy || !agree} onClick={async () => { if (await call({ action: "share", id: item.id, agree })) setShared("pending"); }}>{t("school.tc.share")}</button>
              </p>
            </>
          ) : shared === "pending" || shared === "shared" ? (
            <p className="aifb-unlock__actions">
              <button type="button" className="btn btn-ghost" disabled={busy} onClick={async () => { if (await call({ action: "unshare", id: item.id })) setShared("private"); }}>{t("school.tc.unshare")}</button>
            </p>
          ) : <p className="aifb-muted">{t("school.tc.cannotShare")}</p>}
        </section>
      ) : null}

      {saved ? (
        <p className="aifb-unlock__actions">
          {confirmArchive ? (
            <>
              <span>{t("school.tc.archiveConfirm", { name: title })}</span>
              <button type="button" className="btn btn-primary" disabled={busy} onClick={async () => { if (await call({ action: "archive", id: item.id })) router.push(schoolCreatePath(locale)); }}>{t("school.tc.archive")}</button>
              <button type="button" className="btn btn-ghost" onClick={() => setConfirmArchive(false)}>{t("school.cancel")}</button>
            </>
          ) : <button type="button" className="btn btn-ghost" onClick={() => setConfirmArchive(true)}>{t("school.tc.archive")}</button>}
        </p>
      ) : null}
    </>
  );
}
