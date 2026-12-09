// Vlastní obsah učitele (U2 cvičení, U5 teorie, U6 kurzy; sdílení U3, AI ze sešitu U4).
// Čistá logika bez serveru (server, klient, testy): id, kontrola a očištění obsahu před uložením.
// Uložení: tabulka edu_teacher_items (migrace 032). V zadání třídě a v průběhu žáka má položka id
// „t-<uuid>“, stejně jako lekce AIFB mají „zs2-level-3-cv1“.

import { detectPersonalData } from "../aifb/pii.ts";
import { validatePupilLayer, type CardSortConfig, type PupilLayer, type QuizConfig, type TrafficLightConfig } from "../aifb/pupil.ts";

export type TeacherItemKind = "exercise" | "theory" | "course";
export type ItemCategory = "zs1" | "zs2" | "ss";
export type ShareState = "private" | "pending" | "shared" | "rejected";

export const ITEM_KINDS: readonly TeacherItemKind[] = ["exercise", "theory", "course"];
export const ITEM_CATEGORIES: readonly ItemCategory[] = ["zs1", "zs2", "ss"];

/** Komponenty, které učitel skládá ve formuláři (bez AI, takže i pro 1. stupeň, pravidlo R1). */
export const EXERCISE_COMPONENTS = ["QuizCard", "CardSort", "TrafficLightCards"] as const;
export type ExerciseComponent = (typeof EXERCISE_COMPONENTS)[number];

export type ExerciseBody = {
  component: ExerciseComponent;
  theme?: { emoji: string; title: string };
  text?: string[];
  config: QuizConfig | CardSortConfig | TrafficLightConfig;
};
export type TheoryBody = { intro?: string; sections: { heading: string; text: string }[] };
export type CourseBody = { description?: string; modules: { title: string; items: string[] }[] };
export type ItemBody = ExerciseBody | TheoryBody | CourseBody;

export type TeacherItem = {
  id: string;
  ownerId: string;
  ownerName?: string;
  schoolId: string | null;
  kind: TeacherItemKind;
  category: ItemCategory;
  title: string;
  body: ItemBody;
  source: "manual" | "workbook" | "community";
  shared: ShareState;
  reviewNote: string | null;
  copiedFrom: string | null;
  createdAt: string;
  updatedAt: string;
};

export const LIMITS = {
  title: 120,
  bodyBytes: 60_000,
  theorySections: 20,
  heading: 120,
  sectionText: 4_000,
  intro: 1_000,
  modules: 12,
  moduleItems: 30,
  description: 1_000,
} as const;

const UUID = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
const TEACHER_ITEM_ID = new RegExp(`^t-${UUID}$`);
const AIFB_LESSON_ID = /^(zs1|zs2|ss)-[a-z0-9-]+-(teorie|cv[1-5])$/;

/** Id položky v zadání a průběhu: „t-<uuid>“. */
export const teacherItemId = (uuid: string) => `t-${uuid}`;
export const isTeacherItemId = (value: unknown): value is string => typeof value === "string" && TEACHER_ITEM_ID.test(value);
export const uuidOfItem = (lessonId: string) => lessonId.slice(2);

/** Lekce, kterou lze zadat třídě: lekce AIFB nebo položka učitele. Stejná kontrola je v migraci 032. */
export function isClassLessonId(value: unknown): value is string {
  return typeof value === "string" && value.length <= 80 && (AIFB_LESSON_ID.test(value) || TEACHER_ITEM_ID.test(value));
}

export const isItemKind = (value: unknown): value is TeacherItemKind => ITEM_KINDS.includes(value as TeacherItemKind);
export const isItemCategory = (value: unknown): value is ItemCategory => ITEM_CATEGORIES.includes(value as ItemCategory);

// ── Kontrola ───────────────────────────────────────────────────────────────

type Result<T> = { ok: true; value: T } | { ok: false, errors: string[] };

const str = (value: unknown, max: number): string | null => {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 && trimmed.length <= max ? trimmed : null;
};
const optStr = (value: unknown, max: number): string | undefined | null =>
  value === undefined || value === null || value === "" ? undefined : str(value, max);
const obj = (value: unknown): Record<string, unknown> | null =>
  typeof value === "object" && value !== null && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
const shortId = (value: unknown): string | null => (typeof value === "string" && /^[a-z0-9-]{1,30}$/.test(value) ? value : null);

/** Všechny texty obsahu (pro kontrolu osobních údajů). */
export function textsOf(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) for (const item of value) textsOf(item, out);
  else if (value && typeof value === "object") for (const item of Object.values(value)) textsOf(item, out);
  return out;
}

const PII_LABEL = { email: "e-mail", birthNumber: "rodné číslo", phone: "telefonní číslo", url: "odkaz s osobními údaji" } as const;

/** Osobní údaje v obsahu (pravidlo R2): e-mail, telefon, rodné číslo. Obsah s nimi se neuloží. */
export function personalDataIn(title: string, body: unknown): string | null {
  for (const text of [title, ...textsOf(body)]) {
    // Id lekcí v kurzu (t-<uuid>) nejsou text: číslice v UUID by vypadaly jako telefonní číslo.
    if (isClassLessonId(text)) continue;
    const kind = detectPersonalData(text);
    if (kind && kind !== "url") return PII_LABEL[kind];
  }
  return null;
}

function cleanTheme(raw: unknown, errors: string[]): ExerciseBody["theme"] {
  if (raw === undefined || raw === null) return undefined;
  const theme = obj(raw);
  const emoji = str(theme?.emoji, 16);
  const title = str(theme?.title, 80);
  if (!emoji || !title) {
    errors.push("Hlavička cvičení potřebuje emoji i název (do 80 znaků).");
    return undefined;
  }
  return { emoji, title };
}

function cleanQuiz(raw: Record<string, unknown>, errors: string[]): QuizConfig {
  const questions = Array.isArray(raw.questions) ? raw.questions.slice(0, 30) : [];
  if (questions.length === 0) errors.push("Kvíz potřebuje aspoň jednu otázku.");
  return {
    questions: questions.map((q, index) => {
      const item = obj(q) ?? {};
      const n = index + 1;
      const options = (Array.isArray(item.options) ? item.options.slice(0, 6) : []).map((o, i) => {
        const option = obj(o) ?? {};
        const text = str(option.text, 300);
        if (!text) errors.push(`Otázka ${n}: možnost ${i + 1} je prázdná nebo delší než 300 znaků.`);
        const emoji = optStr(option.emoji, 16);
        return { id: shortId(option.id) ?? `o${i + 1}`, text: text ?? "", ...(emoji ? { emoji } : {}) };
      });
      if (options.length < 2) errors.push(`Otázka ${n}: potřebuje aspoň dvě možnosti.`);
      const prompt = str(item.prompt, 400);
      if (!prompt) errors.push(`Otázka ${n}: chybí znění (nejvýš 400 znaků).`);
      const correct = shortId(item.correct);
      if (!correct || !options.some((o) => o.id === correct)) errors.push(`Otázka ${n}: označ správnou odpověď.`);
      const explanation = str(item.explanation, 600);
      if (!explanation) errors.push(`Otázka ${n}: doplň vysvětlení (nejvýš 600 znaků).`);
      const emoji = optStr(item.emoji, 16);
      return { id: shortId(item.id) ?? `q${n}`, prompt: prompt ?? "", ...(emoji ? { emoji } : {}), options, correct: correct ?? "", explanation: explanation ?? "" };
    }),
  };
}

function cleanSort(raw: Record<string, unknown>, errors: string[]): CardSortConfig {
  const named = (list: unknown, max: number, what: string) => (Array.isArray(list) ? list.slice(0, max) : []).map((x, i) => {
    const item = obj(x) ?? {};
    const label = str(item.label, 200);
    if (!label) errors.push(`${what} ${i + 1}: chybí text (nejvýš 200 znaků).`);
    const emoji = optStr(item.emoji, 16);
    return { id: shortId(item.id) ?? `${what === "Hromádka" ? "p" : "c"}${i + 1}`, label: label ?? "", ...(emoji ? { emoji } : {}) };
  });
  const piles = named(raw.piles, 4, "Hromádka");
  const cards = named(raw.cards, 24, "Karta");
  if (piles.length < 2) errors.push("Třídění potřebuje aspoň dvě hromádky.");
  if (cards.length < 2) errors.push("Třídění potřebuje aspoň dvě karty.");
  const expectedRaw = obj(raw.expected);
  const pileIds = new Set(piles.map((p) => p.id));
  const expected: Record<string, string> = {};
  if (expectedRaw) {
    for (const card of cards) {
      const pile = expectedRaw[card.id];
      if (typeof pile === "string" && pileIds.has(pile)) expected[card.id] = pile;
      else errors.push(`Karta „${card.label || card.id}“: vyber hromádku, kam patří.`);
    }
  }
  const hint = optStr(raw.hint, 300);
  return { piles, cards, ...(expectedRaw ? { expected } : {}), ...(hint ? { hint } : {}) };
}

function cleanLight(raw: Record<string, unknown>, errors: string[]): TrafficLightConfig {
  const situations = (Array.isArray(raw.situations) ? raw.situations.slice(0, 24) : []).map((x, i) => {
    const item = obj(x) ?? {};
    const text = str(item.text, 300);
    if (!text) errors.push(`Situace ${i + 1}: chybí text (nejvýš 300 znaků).`);
    const answer: "green" | "red" | undefined = item.answer === "green" || item.answer === "red" ? item.answer : undefined;
    if (!answer) errors.push(`Situace ${i + 1}: vyber, jestli je zelená, nebo červená.`);
    const feedback = optStr(item.feedback, 400);
    const emoji = optStr(item.emoji, 16);
    return { id: shortId(item.id) ?? `s${i + 1}`, text: text ?? "", ...(answer ? { answer } : {}), ...(feedback ? { feedback } : {}), ...(emoji ? { emoji } : {}) };
  });
  if (situations.length < 2) errors.push("Semafor potřebuje aspoň dvě situace.");
  const labelsRaw = obj(raw.labels);
  const green = optStr(labelsRaw?.green, 40);
  const red = optStr(labelsRaw?.red, 40);
  return { situations, ...(green && red ? { labels: { green, red } } : {}) };
}

function uniqueIds(ids: string[], what: string, errors: string[]) {
  if (new Set(ids).size !== ids.length) errors.push(`${what}: id se opakují.`);
}

export function cleanExercise(raw: unknown): Result<ExerciseBody> {
  const errors: string[] = [];
  const body = obj(raw);
  const component = body?.component;
  if (!body || !EXERCISE_COMPONENTS.includes(component as ExerciseComponent)) return { ok: false, errors: ["Vyber typ cvičení (kvíz, třídění, semafor)."] };
  const theme = cleanTheme(body.theme, errors);
  const text = (Array.isArray(body.text) ? body.text.slice(0, 4) : []).map((t) => str(t, 600)).filter((t): t is string => t !== null);
  const configRaw = obj(body.config) ?? {};
  let config: ExerciseBody["config"];
  if (component === "QuizCard") {
    config = cleanQuiz(configRaw, errors);
    uniqueIds((config as QuizConfig).questions.map((q) => q.id), "Otázky", errors);
    for (const q of (config as QuizConfig).questions) uniqueIds(q.options.map((o) => o.id), `Možnosti otázky „${q.prompt.slice(0, 30)}“`, errors);
  } else if (component === "CardSort") {
    config = cleanSort(configRaw, errors);
    uniqueIds([...(config as CardSortConfig).piles.map((p) => p.id), ...(config as CardSortConfig).cards.map((c) => c.id)], "Hromádky a karty", errors);
  } else {
    config = cleanLight(configRaw, errors);
    uniqueIds((config as TrafficLightConfig).situations.map((s) => s.id), "Situace", errors);
  }
  const value: ExerciseBody = { component: component as ExerciseComponent, ...(theme ? { theme } : {}), ...(text.length ? { text } : {}), config };
  if (errors.length === 0) {
    const layer: PupilLayer = { status: "reviewed", component: value.component, config: value.config, ...(value.theme ? { theme: value.theme } : {}), ...(value.text ? { text: value.text } : {}) };
    errors.push(...validatePupilLayer("vlastni", layer).map((e) => e.replace("pupil-pilots vlastni: ", "")));
  }
  return errors.length ? { ok: false, errors } : { ok: true, value };
}

export function cleanTheory(raw: unknown): Result<TheoryBody> {
  const errors: string[] = [];
  const body = obj(raw) ?? {};
  const intro = optStr(body.intro, LIMITS.intro);
  if (intro === null) errors.push(`Úvod je delší než ${LIMITS.intro} znaků.`);
  const sections = (Array.isArray(body.sections) ? body.sections.slice(0, LIMITS.theorySections) : []).map((x, i) => {
    const item = obj(x) ?? {};
    const heading = str(item.heading, LIMITS.heading);
    const text = str(item.text, LIMITS.sectionText);
    if (!heading) errors.push(`Oddíl ${i + 1}: chybí nadpis (nejvýš ${LIMITS.heading} znaků).`);
    if (!text) errors.push(`Oddíl ${i + 1}: chybí text (nejvýš ${LIMITS.sectionText} znaků).`);
    return { heading: heading ?? "", text: text ?? "" };
  });
  if (sections.length === 0) errors.push("Teorie potřebuje aspoň jeden oddíl.");
  return errors.length ? { ok: false, errors } : { ok: true, value: { ...(intro ? { intro } : {}), sections } };
}

/** Kurz: moduly s lekcemi AIFB stejné kategorie nebo s vlastními položkami (cvičení, teorie). */
export function cleanCourse(raw: unknown, category: ItemCategory): Result<CourseBody> {
  const errors: string[] = [];
  const body = obj(raw) ?? {};
  const description = optStr(body.description, LIMITS.description);
  if (description === null) errors.push(`Popis je delší než ${LIMITS.description} znaků.`);
  const modules = (Array.isArray(body.modules) ? body.modules.slice(0, LIMITS.modules) : []).map((x, i) => {
    const item = obj(x) ?? {};
    const title = str(item.title, LIMITS.heading);
    if (!title) errors.push(`Modul ${i + 1}: chybí název.`);
    const items = [...new Set((Array.isArray(item.items) ? item.items : []).filter((id): id is string => typeof id === "string"))].slice(0, LIMITS.moduleItems);
    const bad = items.filter((id) => !TEACHER_ITEM_ID.test(id) && !(AIFB_LESSON_ID.test(id) && id.startsWith(`${category}-`)));
    if (bad.length) errors.push(`Modul ${i + 1}: lekce ${bad.join(", ")} nepatří do tohoto kurzu.`);
    if (items.length === 0) errors.push(`Modul ${i + 1}: přidej aspoň jednu lekci.`);
    return { title: title ?? "", items };
  });
  if (modules.length === 0) errors.push("Kurz potřebuje aspoň jeden modul.");
  return errors.length ? { ok: false, errors } : { ok: true, value: { ...(description ? { description } : {}), modules } };
}

/** Celá položka: název, druh, kategorie a obsah. Vrací očištěný obsah, nebo seznam chyb česky. */
export function cleanItem(input: { kind: unknown; category: unknown; title: unknown; body: unknown }): Result<{ kind: TeacherItemKind; category: ItemCategory; title: string; body: ItemBody }> {
  if (!isItemKind(input.kind)) return { ok: false, errors: ["Neznámý druh obsahu."] };
  if (!isItemCategory(input.category)) return { ok: false, errors: ["Vyber stupeň (1. stupeň, 2. stupeň, SŠ)."] };
  const title = str(input.title, LIMITS.title);
  const errors: string[] = [];
  if (!title) errors.push(`Doplň název (nejvýš ${LIMITS.title} znaků).`);
  if (JSON.stringify(input.body ?? null).length > LIMITS.bodyBytes) return { ok: false, errors: ["Obsah je příliš dlouhý."] };
  const result = input.kind === "exercise" ? cleanExercise(input.body) : input.kind === "theory" ? cleanTheory(input.body) : cleanCourse(input.body, input.category);
  if (!result.ok) errors.push(...result.errors);
  if (errors.length || !result.ok) return { ok: false, errors };
  const pii = personalDataIn(title!, result.value);
  if (pii) return { ok: false, errors: [`Obsah obsahuje osobní údaj (${pii}). Nahraď ho vymyšleným nebo ho vynech.`] };
  return { ok: true, value: { kind: input.kind, category: input.category, title: title!, body: result.value } };
}

/** Žákovská vrstva z vlastního cvičení (pro PupilLayerView). */
export function exerciseLayer(body: ExerciseBody): PupilLayer {
  return { status: "reviewed", component: body.component, config: body.config, ...(body.theme ? { theme: body.theme } : {}), ...(body.text ? { text: body.text } : {}) };
}

/** Lekce kurzu v pořadí (bez opakování). */
export function courseLessons(body: CourseBody): string[] {
  return [...new Set(body.modules.flatMap((m) => m.items))];
}

// ── Sdílení (U3) ───────────────────────────────────────────────────────────

/** Sdílet lze vlastní cvičení a teorii, ne kurz (odkazuje na cizí položky) ani obsah převzatý od jiných. */
export function canShare(item: Pick<TeacherItem, "kind" | "source" | "shared">): boolean {
  return item.kind !== "course" && item.source !== "community" && (item.shared === "private" || item.shared === "rejected");
}

/** Odstavce teorie: prázdný řádek odděluje odstavce, řádky „- “ tvoří odrážky. */
export function theoryBlocks(text: string): ({ type: "p"; text: string } | { type: "ul"; items: string[] })[] {
  return text.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean).map((block) => {
    const lines = block.split("\n").map((l) => l.trim());
    return lines.every((l) => /^[-•*]\s+/.test(l))
      ? { type: "ul" as const, items: lines.map((l) => l.replace(/^[-•*]\s+/, "")) }
      : { type: "p" as const, text: lines.join(" ") };
  });
}

// ── Prázdné položky pro editor ─────────────────────────────────────────────

let seq = 0;
/** Krátké id prvku formuláře (otázka, karta, situace); tvar projde kontrolou shortId. */
export const newItemId = (prefix: string) => `${prefix}${Date.now().toString(36).slice(-4)}${(seq++).toString(36)}`;

export const newQuestion = () => ({ id: newItemId("q"), prompt: "", options: [{ id: "a", text: "" }, { id: "b", text: "" }], correct: "a", explanation: "" });

/** Rozpracované cvičení (prázdné texty projdou až po vyplnění). */
export function emptyExercise(component: ExerciseComponent): Record<string, unknown> {
  if (component === "CardSort") {
    return { component, theme: { emoji: "🗂️", title: "" }, text: [""], config: { piles: [{ id: "p1", label: "" }, { id: "p2", label: "" }], cards: [{ id: "c1", label: "" }, { id: "c2", label: "" }], expected: {} } };
  }
  if (component === "TrafficLightCards") {
    return { component, theme: { emoji: "🚦", title: "" }, text: [""], config: { situations: [{ id: "s1", text: "", answer: "green" }, { id: "s2", text: "", answer: "red" }] } };
  }
  return { component: "QuizCard", theme: { emoji: "🧠", title: "" }, text: [""], config: { questions: [newQuestion()] } };
}

export function emptyBody(kind: TeacherItemKind, component: ExerciseComponent = "QuizCard"): Record<string, unknown> {
  if (kind === "theory") return { intro: "", sections: [{ heading: "", text: "" }] };
  if (kind === "course") return { description: "", modules: [{ title: "", items: [] }] };
  return emptyExercise(component);
}
