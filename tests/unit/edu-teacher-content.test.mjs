import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  canShare, cleanItem, courseLessons, exerciseLayer, isClassLessonId, isTeacherItemId, personalDataIn, teacherItemId, theoryBlocks,
} from "../../src/lib/edu/school/teacher-content.ts";
import { validatePupilLayer } from "../../src/lib/edu/aifb/pupil.ts";

const ID = "t-0b6f2c1e-8a2d-4c7b-9e1f-3a4b5c6d7e8f";

const quiz = {
  component: "QuizCard",
  theme: { emoji: "🧠", title: "Malý kvíz" },
  config: {
    questions: [
      { id: "q1", prompt: "Co je halucinace?", options: [{ id: "a", text: "Vymyšlená odpověď" }, { id: "b", text: "Virus" }], correct: "a", explanation: "Model si fakt vymyslel." },
    ],
  },
};

test("id vlastní položky a lekce třídy", () => {
  assert.equal(teacherItemId("0b6f2c1e-8a2d-4c7b-9e1f-3a4b5c6d7e8f"), ID);
  assert.ok(isTeacherItemId(ID));
  assert.ok(!isTeacherItemId("t-123"));
  assert.ok(isClassLessonId(ID));
  assert.ok(isClassLessonId("zs2-level-3-cv1"));
  assert.ok(!isClassLessonId("kurz-m1-cv1"));
  assert.ok(!isClassLessonId("drop table"));
});

test("migrace 032 a kód mají stejný tvar id", () => {
  const sql = readFileSync(new URL("../../supabase/sql/account/032_edu_teacher_content.sql", import.meta.url), "utf8");
  assert.ok(sql.includes("'^t-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'"));
  for (const table of ["edu_class_unlocks", "edu_class_assignments", "edu_lesson_progress"]) assert.ok(sql.includes(`alter table public.${table} add constraint`));
});

test("kvíz projde a vznikne platná žákovská vrstva", () => {
  const result = cleanItem({ kind: "exercise", category: "zs1", title: "  Kvíz o AI ", body: quiz });
  assert.ok(result.ok, JSON.stringify(result));
  assert.equal(result.value.title, "Kvíz o AI");
  assert.deepEqual(validatePupilLayer("x", exerciseLayer(result.value.body)), []);
});

test("kvíz bez správné odpovědi nebo vysvětlení neprojde a chyby jsou česky", () => {
  const broken = structuredClone(quiz);
  broken.config.questions[0].correct = "z";
  broken.config.questions[0].explanation = "";
  const result = cleanItem({ kind: "exercise", category: "zs2", title: "K", body: broken });
  assert.ok(!result.ok);
  assert.ok(result.errors.some((e) => e.includes("správnou odpověď")));
  assert.ok(result.errors.some((e) => e.includes("vysvětlení")));
});

test("třídění: každá karta musí mít hromádku, když se hodnotí", () => {
  const body = {
    component: "CardSort",
    config: {
      piles: [{ id: "p1", label: "AI" }, { id: "p2", label: "Ne AI" }],
      cards: [{ id: "c1", label: "Chatbot" }, { id: "c2", label: "Kalkulačka" }],
      expected: { c1: "p1" },
    },
  };
  const result = cleanItem({ kind: "exercise", category: "zs1", title: "Třídění", body });
  assert.ok(!result.ok);
  assert.ok(result.errors[0].includes("Kalkulačka"));
  body.config.expected.c2 = "p2";
  assert.ok(cleanItem({ kind: "exercise", category: "zs1", title: "Třídění", body }).ok);
});

test("semafor potřebuje odpověď u každé situace; neznámé klíče se zahodí", () => {
  const body = { component: "TrafficLightCards", hack: "<script>", config: { situations: [{ id: "s1", text: "Jméno", answer: "red" }, { id: "s2", text: "Oblíbená barva", answer: "green", extra: 1 }] } };
  const result = cleanItem({ kind: "exercise", category: "zs1", title: "Semafor", body });
  assert.ok(result.ok);
  assert.equal("hack" in result.value.body, false);
  assert.equal("extra" in result.value.body.config.situations[1], false);
  body.config.situations[0].answer = "blue";
  assert.ok(!cleanItem({ kind: "exercise", category: "zs1", title: "Semafor", body }).ok);
});

test("AI komponenty si učitel ve formuláři nesestaví", () => {
  const result = cleanItem({ kind: "exercise", category: "ss", title: "Lab", body: { component: "PromptLab", config: {} } });
  assert.ok(!result.ok);
});

test("osobní údaje v obsahu se neuloží (R2)", () => {
  const body = structuredClone(quiz);
  body.config.questions[0].explanation = "Napiš mi na jana.novak@example.com";
  const result = cleanItem({ kind: "exercise", category: "zs2", title: "K", body });
  assert.ok(!result.ok);
  assert.ok(result.errors[0].includes("e-mail"));
  assert.equal(personalDataIn("Kvíz", { a: ["volej 123 456 789"] }), "telefonní číslo");
});

test("teorie: oddíly, odstavce a odrážky", () => {
  const result = cleanItem({ kind: "theory", category: "zs2", title: "Tokeny", body: { sections: [{ heading: "Co je token", text: "Kousek textu.\n\n- slovo\n- část slova" }] } });
  assert.ok(result.ok);
  assert.deepEqual(theoryBlocks(result.value.body.sections[0].text), [{ type: "p", text: "Kousek textu." }, { type: "ul", items: ["slovo", "část slova"] }]);
  assert.ok(!cleanItem({ kind: "theory", category: "zs2", title: "T", body: { sections: [] } }).ok);
});

test("kurz: jen lekce stejného stupně a vlastní položky", () => {
  const body = { modules: [{ title: "Začátek", items: ["zs2-level-1-teorie", ID, "zs2-level-1-teorie"] }] };
  const result = cleanItem({ kind: "course", category: "zs2", title: "Můj kurz", body });
  assert.ok(result.ok);
  assert.deepEqual(courseLessons(result.value.body), ["zs2-level-1-teorie", ID]);
  const wrong = cleanItem({ kind: "course", category: "zs2", title: "Můj kurz", body: { modules: [{ title: "M", items: ["ss-level-1-teorie"] }] } });
  assert.ok(!wrong.ok);
});

test("sdílet jde vlastní cvičení a teorii, ne kurz ani převzatý obsah", () => {
  assert.ok(canShare({ kind: "exercise", source: "manual", shared: "private" }));
  assert.ok(canShare({ kind: "theory", source: "workbook", shared: "rejected" }));
  assert.ok(!canShare({ kind: "course", source: "manual", shared: "private" }));
  assert.ok(!canShare({ kind: "exercise", source: "community", shared: "private" }));
  assert.ok(!canShare({ kind: "exercise", source: "manual", shared: "pending" }));
});

import { extractJson, isImageDataUrl, parseWorkbookReply, workbookSystemPrompt } from "../../src/lib/edu/school/workbook.ts";

test("sešit: prompt popisuje tvar JSON a cílovou skupinu", () => {
  const prompt = workbookSystemPrompt("QuizCard", "zs1");
  assert.ok(prompt.includes("1. stupně"));
  assert.ok(prompt.includes('"correct": 0'));
  assert.ok(workbookSystemPrompt("TrafficLightCards", "ss").includes('"answer": "green"'));
});

test("sešit: odpověď modelu s blokem kódu → platný kvíz", () => {
  const reply = "Tady je:\n```json\n" + JSON.stringify({
    title: "Sopky", intro: "Odpověz na otázky.",
    questions: [{ prompt: "Co chrlí sopka?", options: ["Lávu", "Vodu z moře", "Písek z pouště"], correct: 0, explanation: "Sopka chrlí lávu a popel." }],
  }) + "\n```";
  const draft = parseWorkbookReply(reply, "QuizCard");
  assert.ok(draft.ok, JSON.stringify(draft));
  assert.equal(draft.body.config.questions[0].correct, "a");
  assert.equal(draft.title, "Sopky");
});

test("sešit: třídění a semafor z odpovědi", () => {
  const sort = parseWorkbookReply(JSON.stringify({ title: "Živé", piles: ["Živé", "Neživé"], cards: [{ label: "Pes", pile: 0 }, { label: "Kámen", pile: 1 }] }), "CardSort");
  assert.ok(sort.ok, JSON.stringify(sort));
  assert.deepEqual(sort.body.config.expected, { c1: "p1", c2: "p2" });
  const light = parseWorkbookReply(JSON.stringify({ title: "Pravda?", green: "Pravda", red: "Nepravda", situations: [{ text: "Země je kulatá.", answer: "green" }, { text: "Slunce obíhá Zemi.", answer: "red" }] }), "TrafficLightCards");
  assert.ok(light.ok, JSON.stringify(light));
  assert.deepEqual(light.body.config.labels, { green: "Pravda", red: "Nepravda" });
});

test("sešit: odmítnutí, nesmysl a neúplné cvičení", () => {
  assert.deepEqual(parseWorkbookReply('{"error": "Fotka je rozmazaná."}', "QuizCard"), { ok: false, error: "model_refused", details: ["Fotka je rozmazaná."] });
  assert.equal(parseWorkbookReply("nevím", "QuizCard").ok, false);
  const broken = parseWorkbookReply(JSON.stringify({ title: "X", questions: [{ prompt: "?", options: ["a"], correct: 3, explanation: "" }] }), "QuizCard");
  assert.equal(broken.ok, false);
  assert.equal(broken.error, "invalid");
  assert.equal(extractJson("{bad json}"), null);
});

test("sešit: přijme jen obrázek jako data URL", () => {
  assert.ok(isImageDataUrl("data:image/jpeg;base64,/9j/4AAQ=="));
  assert.ok(!isImageDataUrl("data:text/html;base64,PGgxPg=="));
  assert.ok(!isImageDataUrl("https://example.com/a.jpg"));
});

test("kurz: číslice v id vlastní položky nejsou telefonní číslo", async () => {
  const { cleanItem: clean } = await import("../../src/lib/edu/school/teacher-content.ts");
  const id = "t-12345678-1234-4123-8123-123456789012";
  const result = clean({ kind: "course", category: "zs2", title: "Kurz", body: { modules: [{ title: "Začínáme", items: [id] }] } });
  assert.ok(result.ok, JSON.stringify(result));
  const phone = clean({ kind: "course", category: "zs2", title: "Kurz", body: { description: "Volej 777 123 456", modules: [{ title: "M", items: [id] }] } });
  assert.equal(phone.ok, false);
});
