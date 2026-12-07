// Motivy kurzů pro školy a hlas průvodce. Každá kategorie má vlastní příběh:
//   zs1 → Piráti (Kapitán Kompas), zs2 → Vesmírná expedice (velitelka Nova),
//   ss  → Tajná agentura (operátorka K.).
// Repliky průvodce jsou v src/content/aifb/aifb-guide-voice.json, odděleně od autorského obsahu
// (aifb-content-*.json se nemění). Soubor je bez importů (server, klient, testy, validace).

export type MotifId = "pirate" | "space" | "agency";

export const MOTIF_BY_CATEGORY: Record<string, MotifId> = { zs1: "pirate", zs2: "space", ss: "agency" };

/** Motiv podle tématu kategorie (pirate-map / trail / clean), např. pro rámec stránky. */
export const MOTIF_BY_THEME: Record<string, MotifId> = { "pirate-map": "pirate", trail: "space", clean: "agency" };

export function motifOf(categoryId: string): MotifId | null {
  return MOTIF_BY_CATEGORY[categoryId] ?? null;
}

export type VoiceNote = { after: string; text: string };

export type VoiceLesson = {
  /** Úvodní replika nad zadáním (lekce) nebo nad textem (teorie). */
  say: string;
  /** Jen teorie: poznámky průvodce za sekcí s daným id. */
  notes?: VoiceNote[];
};

export type VoiceLevel = {
  /** Název místa na mapě (ostrov, planeta, operace). U zs1 ho dává i obsah (visual.islandName). */
  place: string;
  icon: string;
  /** Replika na stránce levelu. */
  arrive: string;
  /** Replika po dokončení levelu (při přesunu na další místo). */
  done: string;
};

export type VoiceCategory = {
  name: string;
  role: string;
  welcome: string;
  finale: string;
};

export type VoiceFile = {
  version: string;
  status: "draft" | "ready" | "reviewed";
  note: string;
  categories: Record<string, VoiceCategory>;
  levels: Record<string, VoiceLevel>;
  lessons: Record<string, VoiceLesson>;
};

type LevelShape = { id: string; lessons: { id: string; type: string }[] };

/**
 * Kontrola souboru s hlasem průvodce proti obsahu: každá kategorie, level a lekce má repliku,
 * klíče odpovídají existujícím id a poznámky v teorii míří na existující sekce.
 */
export function validateVoice(
  voice: VoiceFile,
  categories: Record<string, LevelShape[]>,
  theorySections: (levelId: string) => string[],
): string[] {
  const errors: string[] = [];
  const known = new Set<string>();
  const nonEmpty = (value: unknown, where: string) => {
    if (typeof value !== "string" || value.trim() === "") errors.push(`${where}: chybí text`);
  };
  if (!["draft", "ready", "reviewed"].includes(voice.status)) errors.push(`voice.status: neznámý stav "${voice.status}"`);
  for (const [categoryId, levels] of Object.entries(categories)) {
    const category = voice.categories[categoryId];
    if (!category) errors.push(`voice.categories.${categoryId}: chybí`);
    else for (const key of ["name", "role", "welcome", "finale"] as const) nonEmpty(category[key], `voice.categories.${categoryId}.${key}`);
    for (const level of levels) {
      known.add(level.id);
      const entry = voice.levels[level.id];
      if (!entry) errors.push(`voice.levels.${level.id}: chybí`);
      else for (const key of ["place", "icon", "arrive", "done"] as const) nonEmpty(entry[key], `voice.levels.${level.id}.${key}`);
      for (const lesson of level.lessons) {
        known.add(lesson.id);
        const line = voice.lessons[lesson.id];
        if (!line) {
          errors.push(`voice.lessons.${lesson.id}: chybí`);
          continue;
        }
        nonEmpty(line.say, `voice.lessons.${lesson.id}.say`);
        if (line.notes && lesson.type !== "theory") errors.push(`voice.lessons.${lesson.id}: poznámky (notes) patří jen k teorii`);
        if (line.notes) {
          const sections = new Set(theorySections(level.id));
          line.notes.forEach((note, index) => {
            if (!sections.has(note.after)) errors.push(`voice.lessons.${lesson.id}.notes[${index}]: sekce "${note.after}" v teorii neexistuje`);
            nonEmpty(note.text, `voice.lessons.${lesson.id}.notes[${index}].text`);
          });
        }
      }
    }
  }
  for (const id of [...Object.keys(voice.levels), ...Object.keys(voice.lessons)]) {
    if (!known.has(id)) errors.push(`voice: neznámé id "${id}"`);
  }
  return errors;
}

/** Poznámky průvodce seskupené podle sekce teorie, za kterou patří. */
export function notesBySection(line: VoiceLesson | undefined): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const note of line?.notes ?? []) (out[note.after] ??= []).push(note.text);
  return out;
}
