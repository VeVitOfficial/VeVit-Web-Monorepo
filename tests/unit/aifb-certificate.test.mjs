import { test } from "node:test";
import assert from "node:assert/strict";
import { certificateAvailable, cleanHolderName, levelCompletion } from "../../src/lib/edu/aifb/certificate.ts";

const ids = ["zs2-level-1-teorie", "zs2-level-1-cv1", "zs2-level-1-cv2"];
const done = (at) => ({ status: "done", at });

test("osvědčení jen pro 2. stupeň a SŠ", () => {
  assert.equal(certificateAvailable("zs2"), true);
  assert.equal(certificateAvailable("ss"), true);
  assert.equal(certificateAvailable("zs1"), false);
  assert.equal(certificateAvailable("kurz"), false);
});

test("level je hotový až se všemi lekcemi, datum je poslední dokončení", () => {
  const partial = { version: 1, lessons: { [ids[0]]: done("2026-12-01T10:00:00Z"), [ids[1]]: { status: "started", at: "2026-12-02T10:00:00Z" } } };
  assert.deepEqual(levelCompletion(partial, ids), { complete: false, done: 1, total: 3, completedAt: null });
  const full = { version: 1, lessons: { [ids[0]]: done("2026-12-01T10:00:00Z"), [ids[1]]: done("2026-12-05T10:00:00Z"), [ids[2]]: done("2026-12-03T10:00:00Z") } };
  assert.deepEqual(levelCompletion(full, ids), { complete: true, done: 3, total: 3, completedAt: "2026-12-05T10:00:00Z" });
  assert.equal(levelCompletion(full, []).complete, false);
});

test("jméno se čistí a zkracuje", () => {
  assert.equal(cleanHolderName("  Jana   Nováková \n"), "Jana Nováková");
  assert.equal(cleanHolderName("x".repeat(100)).length, 60);
});
