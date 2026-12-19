// Obrázky portfolia ve VeVit účtu: co se po uložení maže, kdo smí portfolio upravit
// a podpis požadavku na zpracování (musí sedět s vevit-art/lib/portfolio/process-request.ts).
import test from "node:test";
import assert from "node:assert/strict";
import { imagePaths, isEditorImage, ownedNick, removedImages, signProcessRequest } from "../../src/lib/art/portfolio-images.ts";

const img = (path) => ({ path, alt: "Popis", width: 1000, height: 1500 });
const content = () => ({
  v: 1,
  name: "Anelly",
  heroImage: img("anelly/hero.webp"),
  aboutImage: img("anelly/about.webp"),
  bandImage: img("anelly/band.webp"),
  gallery: [img("anelly/a.webp"), img("anelly/b.webp")],
});

test("portfolio images: imagePaths sebere všechna místa s obrázkem", () => {
  assert.deepEqual(
    [...imagePaths(content())].sort(),
    ["anelly/a.webp", "anelly/about.webp", "anelly/b.webp", "anelly/band.webp", "anelly/hero.webp"],
  );
  assert.equal(imagePaths({ v: 1, name: "X" }).size, 0);
});

test("portfolio images: removedImages vrátí vyměněný hero a smazané dílo", () => {
  const before = content();
  const after = { ...content(), heroImage: img("anelly/hero2.webp"), gallery: [img("anelly/b.webp")] };
  assert.deepEqual(removedImages(before, after).sort(), ["anelly/a.webp", "anelly/hero.webp"]);
});

test("portfolio images: removedImages beze změny nic nemaže", () => {
  assert.deepEqual(removedImages(content(), content()), []);
});

test("portfolio images: removedImages nesmaže obrázek, který se jen přesunul", () => {
  const after = { ...content(), heroImage: img("anelly/a.webp"), gallery: [img("anelly/hero.webp"), img("anelly/b.webp")] };
  assert.deepEqual(removedImages(content(), after), []);
});

test("portfolio images: ownedNick jen u přijatého profilu s nickem", () => {
  assert.equal(ownedNick(null), null);
  assert.equal(ownedNick({ status: "pending", publicNick: "anelly" }), null);
  assert.equal(ownedNick({ status: "accepted", publicNick: null }), null);
  assert.equal(ownedNick({ status: "accepted", publicNick: "  " }), null);
  assert.equal(ownedNick({ status: "accepted", publicNick: "anelly" }), "anelly");
});

test("portfolio images: podpis sedí s vevit-art (pevný vektor)", () => {
  const body = '{"nick":"anelly","tmpPath":"portfolio-tmp/anelly/00000000-0000-0000-0000-000000000000.jpg","exp":1}';
  assert.equal(signProcessRequest(body, "x".repeat(32)), "jWC0v5cm6WFUpZ_mgWRNKIp7kTx-UIpug1Hy3sgtxkQ");
});

test("portfolio images: mazat jde jen obrázek nahraný editorem (ne ručně publikovaný)", () => {
  assert.equal(isEditorImage("anelly", "anelly/0f8fad5bd9cb469fa16570867728950e.webp"), true);
  // ručně publikované (scripts/publish-art.mjs) používá i karta na vevit.art: nikdy nemazat
  assert.equal(isEditorImage("anelly", "anelly/img_5636.webp"), false);
  assert.equal(isEditorImage("anelly", "art3mis/0f8fad5bd9cb469fa16570867728950e.webp"), false);
  assert.equal(isEditorImage("anelly", "anelly/0f8fad5bd9cb469fa16570867728950e.png"), false);
});
