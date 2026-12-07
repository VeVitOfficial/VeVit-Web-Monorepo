// Osvědčení o absolvování levelu AIFB (2. stupeň ZŠ a SŠ). Žák ho získá, když má hotové všechny
// lekce levelu (teorii i cvičení). Není to zkouška ani ověřovaný certifikát: vychází z průběhu
// uloženého v prohlížeči. Na 1. stupni se nevydává, výuku tam vede učitel s celou třídou.
// Soubor je bez importů kromě typu průběhu, aby šel testovat mimo prohlížeč.

import type { AifbProgress } from "./progress.ts";

export const CERTIFICATE_SEGMENT = "osvedceni";
const CERTIFICATE_CATEGORIES = new Set(["zs2", "ss"]);

export function certificateAvailable(categoryId: string): boolean {
  return CERTIFICATE_CATEGORIES.has(categoryId);
}

/** Hotovo = všechny lekce levelu „done“; datum dokončení = poslední označená lekce. */
export function levelCompletion(
  progress: AifbProgress,
  lessonIds: readonly string[],
): { complete: boolean; done: number; total: number; completedAt: string | null } {
  let latest: string | null = null;
  let done = 0;
  for (const id of lessonIds) {
    const entry = progress.lessons[id];
    if (entry?.status !== "done") continue;
    done += 1;
    if (latest === null || Date.parse(entry.at) > Date.parse(latest)) latest = entry.at;
  }
  const complete = lessonIds.length > 0 && done === lessonIds.length;
  return { complete, done, total: lessonIds.length, completedAt: complete ? latest : null };
}

/** Jméno na osvědčení: jen to, co žák napíše, oříznuté a zkrácené; nikam se neukládá. */
export function cleanHolderName(raw: string): string {
  return raw.replace(/\s+/g, " ").trim().slice(0, 60);
}
