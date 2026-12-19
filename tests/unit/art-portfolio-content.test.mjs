// Schéma obsahu portfolia (kopie z vevit-art/lib/portfolio/content.ts): klíčové kontroly
// a hlídání, že se obě kopie nerozešly.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parsePortfolioContent, spotifyTrackId } from "../../src/lib/art/portfolio-content.ts";

const img = (path, alt = "Popis") => ({ path, alt, width: 1067, height: 1600 });
const base = () => ({
  v: 1,
  name: "Anelly",
  heroImage: img("anelly/img_5636.webp"),
  links: [{ platform: "instagram", url: "https://www.instagram.com/_anelly_music" }],
});
const strict = (c) => parsePortfolioContent(c, "anelly", "strict");

test("portfolio: základní obsah projde", () => {
  assert.equal(strict(base()).ok, true);
});

test("portfolio: strict odmítne obrázek cizího umělce, s .. i s jinou příponou", () => {
  for (const path of ["art3mis/x.webp", "anelly/../x.webp", "anelly/x.png", "anelly/sub/x.webp"]) {
    const r = strict({ ...base(), heroImage: img(path) });
    assert.equal(r.ok, false, path);
    assert.equal(r.error.field, "heroImage", path);
  }
});

test("portfolio: strict odmítne odkaz jiné domény, javascript: i http", () => {
  for (const url of ["https://evil.com/x", "javascript:alert(1)", "http://instagram.com/x", "https://instagram.com.evil.com/x"]) {
    const r = strict({ ...base(), links: [{ platform: "instagram", url }] });
    assert.equal(r.ok, false, url);
    assert.equal(r.error.field, "links.0.url", url);
  }
});

test("portfolio: spotifyTrackId jen z adresy skladby na open.spotify.com", () => {
  assert.equal(spotifyTrackId("https://open.spotify.com/track/0pExs8qAnAcmwP2Vl29ps4?si=abc"), "0pExs8qAnAcmwP2Vl29ps4");
  assert.equal(spotifyTrackId("https://evil.com/track/0pExs8qAnAcmwP2Vl29ps4"), null);
  assert.equal(spotifyTrackId("https://open.spotify.com/album/0pExs8qAnAcmwP2Vl29ps4"), null);
});

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const artCopy = here("../../../vevit-art/lib/portfolio/content.ts");
const dropHeader = (s) => s.slice(s.indexOf("\n// kopie naráz"));

test("portfolio: kopie se shoduje s vevit-art až na hlavičku", { skip: !existsSync(artCopy) && "vevit-art vedle není" }, () => {
  const mine = readFileSync(here("../../src/lib/art/portfolio-content.ts"), "utf8");
  const theirs = readFileSync(artCopy, "utf8");
  assert.equal(dropHeader(mine), dropHeader(theirs));
});
