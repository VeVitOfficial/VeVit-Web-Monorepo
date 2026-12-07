// Kontrola obsahu AIFB (CI i build): bez externích závislostí.
//   node scripts/aifb-validate.mjs
// 1) každý obsahový soubor proti aifb-content.schema.json (podmnožina JSON Schema 2020-12),
// 2) invarianty z plánu: 3 kategorie s obsahem, 24 levelů (4 + 10 + 10), 144 lekcí, unikátní id,
//    shoda katalogu s obsahem, tvar id lekcí, odkazy „kapitola/oddíl" vedou na existující oddíl,
//    certifikace jen jako „planned", text pro žáky jen ve stavu todo/draft.
// Obsahové soubory se nikdy nepřepisují ani nepřeformátovávají.

import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { AI_LESSONS } from "../src/lib/edu/aifb/ai-config.ts";
import { validatePupilLayer } from "../src/lib/edu/aifb/pupil.ts";
import { resolveTheory, validateTheory } from "../src/lib/edu/aifb/theory.ts";
import { validateVoice } from "../src/lib/edu/aifb/voice.ts";
import { validateMaterials } from "../src/lib/edu/aifb/materials.ts";
import { validateCourse } from "../src/lib/edu/aifb/course.ts";
import { DATA_PROTECTION_ANCHOR, PRINTABLE_SECTIONS } from "../src/lib/edu/aifb/guide.ts";
import { guideRefsIn } from "../src/lib/edu/aifb/markdown.ts";
import { validateAgainstSchema } from "../src/lib/edu/aifb/schema-check.ts";

export { validateAgainstSchema };

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const defaultDir = join(repoRoot, "src/content/aifb");
const CATEGORY_FILES = { zs1: "aifb-content-zs1.json", zs2: "aifb-content-zs2.json", ss: "aifb-content-ss.json" };
const EXPECTED = { categories: 3, levels: 24, lessons: 144 };

// ── Invarianty obsahu ───────────────────────────────────────────────────────

const levelSlug = (categoryId, levelId) => levelId.slice(categoryId.length + 1);

function collectStrings(value, out = []) {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((item) => collectStrings(item, out));
  else if (value && typeof value === "object") Object.values(value).forEach((item) => collectStrings(item, out));
  return out;
}

export function validateAifb(dir = defaultDir, publicDir = join(repoRoot, "public")) {
  const errors = [];
  const warnings = [];
  const read = (name) => JSON.parse(readFileSync(join(dir, name), "utf8"));
  const schema = read("aifb-content.schema.json");
  const catalog = read("aifb-catalog.json");
  const seenIds = new Map();
  const claim = (id, where) => {
    if (seenIds.has(id)) errors.push(`duplicitní id "${id}" (${seenIds.get(id)} a ${where})`);
    else seenIds.set(id, where);
  };
  let levelTotal = 0;
  let lessonTotal = 0;

  const catalogWithContent = catalog.categories.filter((category) => category.contentFile);
  if (catalogWithContent.length !== EXPECTED.categories) {
    errors.push(`katalog má ${catalogWithContent.length} kategorií s obsahem, očekává se ${EXPECTED.categories}`);
  }

  for (const [categoryId, fileName] of Object.entries(CATEGORY_FILES)) {
    const content = read(fileName);
    errors.push(...validateAgainstSchema(schema, content, fileName));
    if (content.category?.id !== categoryId) errors.push(`${fileName}: category.id musí být "${categoryId}"`);
    const catalogCategory = catalog.categories.find((category) => category.id === categoryId);
    if (!catalogCategory) {
      errors.push(`katalog neobsahuje kategorii "${categoryId}"`);
      continue;
    }
    if (catalogCategory.contentFile !== fileName) errors.push(`katalog: contentFile kategorie ${categoryId} je "${catalogCategory.contentFile}"`);
    if (catalogCategory.theme !== content.category.theme) errors.push(`${categoryId}: téma v katalogu a obsahu se liší`);
    if (catalogCategory.unit !== content.category.unit) errors.push(`${categoryId}: jednotka v katalogu a obsahu se liší`);
    if (catalogCategory.levels.length !== content.levels.length) {
      errors.push(`${categoryId}: katalog má ${catalogCategory.levels.length} levelů, obsah ${content.levels.length}`);
    }

    // Průvodce: id kapitol/oddílů a množina kotev pro kontrolu odkazů.
    const anchors = new Set();
    for (const chapter of content.guide) {
      claim(`${categoryId}:${chapter.id}`, fileName);
      if (chapter.id !== `g${chapter.number}`) errors.push(`${fileName}: kapitola ${chapter.number} má id "${chapter.id}", očekává se "g${chapter.number}"`);
      anchors.add(chapter.id);
      for (const section of chapter.sections ?? []) {
        claim(`${categoryId}:${section.id}`, fileName);
        const expected = `g${section.number.replace(".", "-")}`;
        if (section.id !== expected) errors.push(`${fileName}: oddíl ${section.number} má id "${section.id}", očekává se "${expected}"`);
        anchors.add(section.id);
      }
    }

    content.levels.forEach((level, index) => {
      levelTotal += 1;
      claim(level.id, fileName);
      if (!level.id.startsWith(`${categoryId}-`)) errors.push(`${fileName}: id levelu "${level.id}" nezačíná "${categoryId}-"`);
      const catalogLevel = catalogCategory.levels[index];
      if (!catalogLevel || catalogLevel.id !== level.id) {
        errors.push(`${categoryId}: pořadí/id levelů v katalogu a obsahu se liší na pozici ${index + 1} (${level.id})`);
      } else {
        const expectedRoute = `/edu/ai-gramotnost/aifb/${categoryId}/${levelSlug(categoryId, level.id)}`;
        if (catalogLevel.route !== expectedRoute) errors.push(`${level.id}: route v katalogu je "${catalogLevel.route}", očekává se "${expectedRoute}"`);
        if (catalogLevel.title !== level.title) errors.push(`${level.id}: název v katalogu a obsahu se liší`);
        if (catalogLevel.code !== level.code) errors.push(`${level.id}: kód v katalogu a obsahu se liší`);
        if (catalogLevel.hours !== level.hours) errors.push(`${level.id}: hodiny v katalogu a obsahu se liší`);
        if (catalogLevel.lessonCount !== level.lessons.length) errors.push(`${level.id}: lessonCount v katalogu (${catalogLevel.lessonCount}) neodpovídá ${level.lessons.length} lekcím`);
      }
      if (level.lessonCount !== level.lessons.length) errors.push(`${level.id}: lessonCount ${level.lessonCount} ≠ ${level.lessons.length}`);
      if (level.certification && level.certification.status !== "planned") errors.push(`${level.id}: certifikace musí mít stav "planned"`);

      level.lessons.forEach((lesson, lessonIndex) => {
        lessonTotal += 1;
        claim(lesson.id, fileName);
        const expectedId = lesson.type === "theory" ? `${level.id}-teorie` : `${level.id}-cv${lesson.order}`;
        if (lesson.id !== expectedId) errors.push(`${lesson.id}: očekává se id "${expectedId}"`);
        const expectedOrder = lessonIndex;
        if (lesson.order !== expectedOrder) errors.push(`${lesson.id}: order ${lesson.order}, očekává se ${expectedOrder}`);
        if ((lessonIndex === 0) !== (lesson.type === "theory")) errors.push(`${lesson.id}: teorie musí být první a jediná`);
        const status = lesson.pupil?.status;
        if (status === "reviewed" || status === "published") {
          warnings.push(`${lesson.id}: pupil.status "${status}" smí nastavit jen vlastník`);
        }
      });
    });

    // Odkazy „kapitola N" / „oddíl N.M" musí vést na existující kotvu průvodce téže kategorie.
    for (const text of collectStrings([content.guide, content.levels])) {
      for (const ref of guideRefsIn(text)) {
        if (!anchors.has(ref.anchor)) errors.push(`${fileName}: odkaz „${ref.text}" vede na neexistující oddíl (#${ref.anchor})`);
      }
    }
    // Oddíly, na které odkazuje upozornění u lekcí s AI, a oddíly s tiskem/kopírováním, musí existovat.
    const needed = [DATA_PROTECTION_ANCHOR[categoryId], ...(PRINTABLE_SECTIONS[categoryId] ?? [])];
    for (const anchor of needed) {
      if (!anchors.has(anchor)) errors.push(`${fileName}: průvodce nemá oddíl "${anchor}" požadovaný aplikací`);
    }
  }

  // Soubory ke stažení: položka musí odpovídat skutečnému souboru (existence i velikost).
  const downloads = read("downloads.json");
  for (const item of downloads.files ?? []) {
    if (!CATEGORY_FILES[item.category]) errors.push(`downloads.json: neznámá kategorie "${item.category}"`);
    if (!String(item.path).endsWith(`/${item.file}`)) errors.push(`downloads.json: path "${item.path}" nekončí názvem souboru "${item.file}"`);
    const onDisk = join(publicDir, String(item.path));
    if (!existsSync(onDisk)) errors.push(`downloads.json: soubor ${item.path} neexistuje v public/`);
    else if (statSync(onDisk).size !== item.bytes) errors.push(`downloads.json: ${item.file} má ${statSync(onDisk).size} B, v manifestu ${item.bytes} B`);
  }

  // Žákovská vrstva (F6): jen existující lekce, stav draft nebo reviewed, platné konfigurace, AI jen mimo 1. stupeň.
  const overlay = read("pupil-pilots.json");
  const lessonIndex = new Map();
  for (const [categoryId, fileName] of Object.entries(CATEGORY_FILES)) {
    for (const level of read(fileName).levels) for (const lesson of level.lessons) lessonIndex.set(lesson.id, { categoryId, lesson });
  }
  for (const [lessonId, layer] of Object.entries(overlay.lessons ?? {})) {
    const entry = lessonIndex.get(lessonId);
    if (!entry) {
      errors.push(`pupil-pilots: lekce "${lessonId}" neexistuje`);
      continue;
    }
    errors.push(...validatePupilLayer(lessonId, layer));
    if (layer.component === "AiSandbox") {
      if (entry.categoryId === "zs1") errors.push(`pupil-pilots ${lessonId}: žáci 1. stupně AI nikdy nepíšou (R1)`);
      if (!AI_LESSONS[lessonId]) errors.push(`pupil-pilots ${lessonId}: chybí serverová konfigurace a uložená odpověď v ai-config.ts`);
    }
  }
  for (const lessonId of Object.keys(AI_LESSONS)) {
    if (!overlay.lessons?.[lessonId]) errors.push(`ai-config: lekce "${lessonId}" nemá žákovskou vrstvu`);
  }

  // Teorie: každý level má vlastní text před lekcemi (aifb-theory.json).
  const allLevelIds = [...lessonIndex.values()].map((entry) => entry.lesson.id.replace(/-(?:teorie|cv[1-5])$/, ""));
  errors.push(...validateTheory(read("aifb-theory.json"), [...new Set(allLevelIds)]));

  // Hlas průvodců motivů (aifb-guide-voice.json) a materiály pro učitele (aifb-materials.json).
  const theoryFile = read("aifb-theory.json");
  const levelsByCategory = Object.fromEntries(Object.entries(CATEGORY_FILES).map(([categoryId, fileName]) => [categoryId, read(fileName).levels]));
  const theorySections = (levelId) => resolveTheory(theoryFile, levelId)?.sections.map((section) => section.id) ?? [];
  errors.push(...validateVoice(read("aifb-guide-voice.json"), levelsByCategory, theorySections));
  const exerciseIds = new Set([...lessonIndex.values()].filter((entry) => entry.lesson.type === "exercise").map((entry) => entry.lesson.id));
  errors.push(...validateMaterials(read("aifb-materials.json"), exerciseIds));

  // Online kurz pro všechny (vlastní soubor aifb-kurz.json).
  errors.push(...validateCourse(read("aifb-kurz.json")));

  const totals = catalog.totals ?? {};
  if (totals.categoriesWithContent !== catalogWithContent.length) errors.push("katalog: totals.categoriesWithContent neodpovídá počtu kategorií s obsahem");
  if (totals.levels !== levelTotal) errors.push(`katalog: totals.levels ${totals.levels} ≠ ${levelTotal}`);
  if (totals.lessons !== lessonTotal) errors.push(`katalog: totals.lessons ${totals.lessons} ≠ ${lessonTotal}`);
  if (levelTotal !== EXPECTED.levels) errors.push(`celkem ${levelTotal} levelů, očekává se ${EXPECTED.levels}`);
  if (lessonTotal !== EXPECTED.lessons) errors.push(`celkem ${lessonTotal} lekcí, očekává se ${EXPECTED.lessons}`);
  return { errors, warnings, summary: { categories: catalogWithContent.length, levels: levelTotal, lessons: lessonTotal } };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { errors, warnings, summary } = validateAifb();
  for (const warning of warnings) console.warn(`VAROVÁNÍ ${warning}`);
  if (errors.length > 0) {
    console.error(`Obsah AIFB je neplatný (${errors.length} chyb):`);
    for (const error of errors) console.error(` - ${error}`);
    process.exit(1);
  }
  console.log(`Obsah AIFB je v pořádku: ${summary.categories} kategorie, ${summary.levels} levelů, ${summary.lessons} lekcí.`);
}
