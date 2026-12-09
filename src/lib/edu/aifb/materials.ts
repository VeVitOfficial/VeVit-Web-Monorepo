// Materiály pro učitele: hotové podklady ke cvičením (karty k vystřižení, pravidla her, pracovní
// listy, tabulky, texty k přečtení, řešení, kostry kódu). Obsah je v src/content/aifb/aifb-materials.json podle
// id lekce; autorský popis cvičení (aifb-content-*.json) zůstává beze změny.
// Soubor je bez importů (server, klient, testy, validace).

export type MaterialCard = { emoji?: string; title: string; text?: string; tag?: string };

export type Material =
  | { type: "cards"; title: string; intro?: string; cards: MaterialCard[] }
  | { type: "rules"; title: string; intro?: string; meta?: string[]; steps: string[]; tips?: string[] }
  | { type: "worksheet"; title: string; intro?: string; tasks: { text: string; lines?: number }[] }
  | { type: "table"; title: string; intro?: string; header: string[]; rows: string[][]; blankRows?: number }
  | { type: "list"; title: string; intro?: string; ordered?: boolean; items: string[]; teacherOnly?: boolean }
  | { type: "code"; title: string; intro?: string; code: string; teacherOnly?: boolean };

export type LessonMaterials = {
  /** Jedna věta: co v balíčku je. */
  summary: string;
  /** Příprava před hodinou (tisk, stříhání, pomůcky). */
  prep: string[];
  items: Material[];
};

export type MaterialsFile = {
  version: string;
  note: string;
  lessons: Record<string, LessonMaterials>;
};

const TYPES = new Set(["cards", "rules", "worksheet", "table", "list", "code"]);

/** Kontrola souboru materiálů: klíče jsou existující lekce (cvičení nebo teorie), každý materiál má očekávaný tvar. */
export function validateMaterials(file: MaterialsFile, lessonIds: Set<string>): string[] {
  const errors: string[] = [];
  for (const [lessonId, entry] of Object.entries(file.lessons)) {
    const where = `materials.${lessonId}`;
    if (!lessonIds.has(lessonId)) errors.push(`${where}: lekce neexistuje`);
    if (!entry.summary?.trim()) errors.push(`${where}.summary: chybí`);
    if (!Array.isArray(entry.prep) || entry.prep.length === 0) errors.push(`${where}.prep: chybí příprava`);
    if (!Array.isArray(entry.items) || entry.items.length === 0) errors.push(`${where}.items: prázdné`);
    (entry.items ?? []).forEach((item, index) => {
      const at = `${where}.items[${index}]`;
      if (!TYPES.has(item.type)) return errors.push(`${at}: neznámý typ "${(item as { type: string }).type}"`);
      if (!item.title?.trim()) errors.push(`${at}.title: chybí`);
      if (item.type === "cards" && (!item.cards?.length || item.cards.some((card) => !card.title?.trim()))) errors.push(`${at}.cards: prázdné nebo karta bez názvu`);
      if (item.type === "rules" && !item.steps?.length) errors.push(`${at}.steps: prázdné`);
      if (item.type === "worksheet" && !item.tasks?.length) errors.push(`${at}.tasks: prázdné`);
      if (item.type === "list" && !item.items?.length) errors.push(`${at}.items: prázdné`);
      if (item.type === "code" && !item.code?.trim()) errors.push(`${at}.code: prázdné`);
      if (item.type === "table") {
        if (!item.header?.length) errors.push(`${at}.header: prázdné`);
        else if (item.rows.some((row) => row.length !== item.header.length)) errors.push(`${at}.rows: řádek nemá ${item.header.length} buněk`);
      }
    });
  }
  return errors;
}
