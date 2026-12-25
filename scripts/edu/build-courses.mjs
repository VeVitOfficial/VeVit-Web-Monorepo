// Přeloží kurzy ze src/content/kurzy do public/edu/data/courses. Kurz, kterému chybí lekce, přeskočí.
//   node scripts/edu/build-courses.mjs [--check]
import fs from "node:fs";
import { allCourses, parseCourse } from "./parse.mjs";

const OUT = "public/edu/data/courses/";
const check = process.argv.includes("--check");
const indexPath = OUT + "index.json";
const index = JSON.parse(fs.readFileSync(indexPath, "utf8"));
let failed = false;

const strip = (k, v) => (k.startsWith("_") ? undefined : v);
function write(file, data) {
  const text = JSON.stringify(data, strip, 1) + "\n";
  if (!check) return fs.writeFileSync(file, text);
  if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== text) { console.error(`${file} neodpovídá zdroji, spusť npm run build:kurzy`); failed = true; }
}

for (const slug of allCourses()) {
  const { course, chapters, errors, missing } = parseCourse(slug);
  if (missing.length) { console.log(`${slug}: rozpracováno, chybí ${missing.length} lekcí`); if (errors.length) console.error(errors.join("\n")); continue; }
  if (errors.length) { console.error(errors.join("\n")); failed = true; continue; }
  const full = chapters.map((c, i) => ({ id: `${slug}-ch${i + 1}`, slug: `${slug}-kapitola-${i + 1}`, title: c.title, lessons: c.lessons }));
  const lessons = full.flatMap((c) => c.lessons);
  const meta = { ...course, totalXP: lessons.reduce((n, l) => n + l.xp, 0), totalLessons: lessons.length };
  write(`${OUT}${slug}.json`, { ...meta, chapters: full });
  const i = index.findIndex((c) => c.slug === slug);
  index[i] = { ...index[i], ...meta, chapterCount: full.length, chapters: full.map(({ id, slug: s, title }) => ({ id, slug: s, title })), lessons: lessons.map((l) => ({ slug: l.slug, title: l.title })) };
  console.log(`${slug}: ${lessons.length} lekcí, ${lessons.reduce((n, l) => n + l.exercises.length, 0)} cvičení`);
}
write(indexPath, index);

// Cizojazyčný rejstřík: kapitoly musí odpovídat kurzu, který se opravdu načte (bez vlastního překladu český).
const enPath = OUT + "en/index.json";
const en = JSON.parse(fs.readFileSync(enPath, "utf8")).map((c) => {
  const cs = index.find((x) => x.slug === c.slug);
  return !cs || fs.existsSync(`${OUT}en/${c.slug}.json`) ? c : { ...c, chapterCount: cs.chapterCount, chapters: cs.chapters };
});
write(enPath, en);
process.exit(failed ? 1 : 0);
