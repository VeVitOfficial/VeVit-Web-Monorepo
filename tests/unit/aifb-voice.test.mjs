import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { MOTIF_BY_CATEGORY, motifOf, notesBySection, validateVoice } from "../../src/lib/edu/aifb/voice.ts";
import { validateMaterials } from "../../src/lib/edu/aifb/materials.ts";
import { resolveTheory } from "../../src/lib/edu/aifb/theory.ts";

const read = (name) => JSON.parse(readFileSync(new URL(`../../src/content/aifb/${name}`, import.meta.url), "utf8"));
const voice = read("aifb-guide-voice.json");
const materials = read("aifb-materials.json");
const theory = read("aifb-theory.json");
const categories = {
  zs1: read("aifb-content-zs1.json").levels,
  zs2: read("aifb-content-zs2.json").levels,
  ss: read("aifb-content-ss.json").levels,
};
const sections = (levelId) => resolveTheory(theory, levelId)?.sections.map((s) => s.id) ?? [];
const exerciseIds = new Set(Object.values(categories).flat().flatMap((l) => l.lessons).filter((l) => l.type === "exercise").map((l) => l.id));

test("každý kurz má vlastní motiv", () => {
  assert.deepEqual(MOTIF_BY_CATEGORY, { zs1: "pirate", zs2: "space", ss: "agency" });
  assert.equal(motifOf("zs2"), "space");
  assert.equal(motifOf("neznamy"), null);
});

test("hlas průvodce pokrývá všechny kategorie, levely a lekce", () => {
  assert.deepEqual(validateVoice(voice, categories, sections), []);
  for (const levels of Object.values(categories)) {
    const theoryLessons = levels.map((l) => l.lessons.find((x) => x.type === "theory").id);
    for (const id of theoryLessons) assert.ok(voice.lessons[id].notes?.length >= 3, `${id}: aspoň 3 poznámky`);
  }
});

test("validace hlasu odhalí chybějící lekci, cizí sekci a poznámky u cvičení", () => {
  const broken = structuredClone(voice);
  delete broken.lessons["zs2-level-1-cv1"];
  broken.lessons["zs2-level-1-teorie"].notes.push({ after: "neexistuje", text: "x" });
  broken.lessons["ss-level-1-cv1"].notes = [{ after: "llm", text: "x" }];
  const errors = validateVoice(broken, categories, sections);
  assert.ok(errors.some((e) => e.includes("zs2-level-1-cv1: chybí")));
  assert.ok(errors.some((e) => e.includes('"neexistuje"')));
  assert.ok(errors.some((e) => e.includes("ss-level-1-cv1: poznámky")));
});

test("notesBySection seskupí poznámky podle sekce", () => {
  const grouped = notesBySection({ say: "", notes: [{ after: "a", text: "1" }, { after: "a", text: "2" }, { after: "b", text: "3" }] });
  assert.deepEqual(grouped, { a: ["1", "2"], b: ["3"] });
  assert.deepEqual(notesBySection(undefined), {});
});

test("materiály patří k existujícím cvičením a mají platný tvar", () => {
  assert.deepEqual(validateMaterials(materials, exerciseIds), []);
  assert.ok(Object.keys(materials.lessons).length >= 20);
  const broken = { ...materials, lessons: { "zs1-blok-a-teorie": { summary: "", prep: [], items: [{ type: "table", title: "t", header: ["a", "b"], rows: [["1"]] }] } } };
  const errors = validateMaterials(broken, exerciseIds);
  assert.ok(errors.some((e) => e.includes("neexistuje")));
  assert.ok(errors.some((e) => e.includes("summary")));
  assert.ok(errors.some((e) => e.includes("2 buněk")));
});
