// Ze sešitu přes AI (U4): zadání pro model a kontrola jeho odpovědi. Čistá logika (server, testy).
// Model dostane fotku nebo text úlohy a vrátí JSON cvičení. Výsledek je vždy jen návrh: projde
// stejnou kontrolou jako ruční cvičení (cleanExercise) a učitel ho před uložením zkontroluje.

import { cleanExercise, personalDataIn, type ExerciseBody, type ExerciseComponent, type ItemCategory } from "./teacher-content.ts";

export const WORKBOOK_MAX_TEXT = 4_000;
/** Fotka po zmenšení v prohlížeči (JPEG, nejvýš 1600 px); base64 data URL. Vercel bere těla do 4,5 MB. */
export const WORKBOOK_MAX_IMAGE_CHARS = 3_000_000;
const IMAGE_DATA_URL = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/;

export const isImageDataUrl = (value: unknown): value is string =>
  typeof value === "string" && value.length <= WORKBOOK_MAX_IMAGE_CHARS && IMAGE_DATA_URL.test(value);

const AUDIENCE: Record<ItemCategory, string> = {
  zs1: "žáky 1. stupně ZŠ (6–10 let): krátké věty, jednoduchá slova",
  zs2: "žáky 2. stupně ZŠ (11–15 let)",
  ss: "studenty střední školy (15–19 let)",
};

const SHAPE: Record<ExerciseComponent, string> = {
  QuizCard: `{"title": "…", "intro": "…", "questions": [{"prompt": "…", "options": ["…", "…", "…"], "correct": 0, "explanation": "…"}]}
- 3 až 10 otázek, každá 2–4 možnosti, "correct" je index správné možnosti (od 0), jen jedna správná.
- Špatné možnosti ať jsou věrohodné a podobně dlouhé jako správná.`,
  CardSort: `{"title": "…", "intro": "…", "piles": ["…", "…"], "cards": [{"label": "…", "pile": 0}]}
- 2–4 hromádky, 4–16 karet, "pile" je index hromádky, kam karta patří.`,
  TrafficLightCards: `{"title": "…", "intro": "…", "green": "…", "red": "…", "situations": [{"text": "…", "answer": "green", "feedback": "…"}]}
- 4–12 situací, "answer" je "green" (v pořádku / ano) nebo "red" (pozor / ne). "green" a "red" jsou krátké popisky tlačítek (např. „Pravda“ a „Nepravda“).`,
};

/** Systémový prompt: role, cílová skupina, přesný tvar JSON a pravidla. */
export function workbookSystemPrompt(component: ExerciseComponent, category: ItemCategory): string {
  return [
    "Jsi pomocník učitele. Z úlohy z pracovního sešitu (fotka nebo text) připrav online cvičení v češtině",
    `pro ${AUDIENCE[category]}.`,
    "Drž se obsahu úlohy: nic nevymýšlej navíc a nepřidávej fakta, která v úloze nejsou.",
    "Nepoužívej jména skutečných lidí ani žádné osobní údaje. Když je na fotce jméno žáka, vynech ho.",
    "Odpověz jen jedním objektem JSON, bez dalšího textu a bez bloku kódu, v tomto tvaru:",
    SHAPE[component],
    'Když z úlohy takové cvičení udělat nejde (nečitelná fotka, nejde o úlohu), odpověz {"error": "krátký důvod česky"}.',
  ].join("\n");
}

/** Text odpovědi → objekt JSON (snese blok kódu nebo text kolem). */
export function extractJson(reply: string): Record<string, unknown> | null {
  const start = reply.indexOf("{");
  const end = reply.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    const value = JSON.parse(reply.slice(start, end + 1)) as unknown;
    return value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

const s = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const list = (value: unknown) => (Array.isArray(value) ? value : []);
const EMOJI: Record<ExerciseComponent, string> = { QuizCard: "🧠", CardSort: "🗂️", TrafficLightCards: "🚦" };

export type WorkbookDraft = { ok: true; title: string; body: ExerciseBody } | { ok: false; error: string; details?: string[] };

/** Odpověď modelu → návrh cvičení, nebo důvod, proč ne. */
export function parseWorkbookReply(reply: string, component: ExerciseComponent): WorkbookDraft {
  const data = extractJson(reply);
  if (!data) return { ok: false, error: "no_json" };
  if (typeof data.error === "string") return { ok: false, error: "model_refused", details: [data.error.slice(0, 300)] };
  const title = s(data.title).slice(0, 120) || "Cvičení ze sešitu";
  const intro = s(data.intro).slice(0, 600);
  let config: Record<string, unknown>;
  if (component === "QuizCard") {
    config = {
      questions: list(data.questions).slice(0, 10).map((q, i) => {
        const item = (q ?? {}) as Record<string, unknown>;
        const options = list(item.options).slice(0, 4).map((o, k) => ({ id: "abcd"[k], text: s(o) }));
        const index = typeof item.correct === "number" ? item.correct : Number(item.correct);
        return { id: `q${i + 1}`, prompt: s(item.prompt), options, correct: options[index]?.id ?? "", explanation: s(item.explanation) };
      }),
    };
  } else if (component === "CardSort") {
    const piles = list(data.piles).slice(0, 4).map((p, i) => ({ id: `p${i + 1}`, label: s(p) }));
    const cards = list(data.cards).slice(0, 16).map((c, i) => ({ id: `c${i + 1}`, label: s((c as Record<string, unknown>)?.label), pile: (c as Record<string, unknown>)?.pile }));
    config = {
      piles,
      cards: cards.map(({ id, label }) => ({ id, label })),
      expected: Object.fromEntries(cards.map((c) => [c.id, piles[Number(c.pile)]?.id ?? ""])),
    };
  } else {
    const green = s(data.green).slice(0, 40);
    const red = s(data.red).slice(0, 40);
    config = {
      situations: list(data.situations).slice(0, 12).map((x, i) => {
        const item = (x ?? {}) as Record<string, unknown>;
        return { id: `s${i + 1}`, text: s(item.text), answer: item.answer === "red" ? "red" : item.answer === "green" ? "green" : "", ...(s(item.feedback) ? { feedback: s(item.feedback) } : {}) };
      }),
      ...(green && red ? { labels: { green, red } } : {}),
    };
  }
  const cleaned = cleanExercise({ component, theme: { emoji: EMOJI[component], title: title.slice(0, 80) }, ...(intro ? { text: [intro] } : {}), config });
  if (!cleaned.ok) return { ok: false, error: "invalid", details: cleaned.errors.slice(0, 8) };
  if (personalDataIn(title, cleaned.value)) return { ok: false, error: "personal_data" };
  return { ok: true, title, body: cleaned.value };
}
