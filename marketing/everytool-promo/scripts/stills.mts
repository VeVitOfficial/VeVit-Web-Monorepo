// Kontrolní snímky: jeden (či víc) z každé scény v obou orientacích → out/stills/.
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { SCENES, T } from "../src/timeline.ts";

const root = path.resolve(import.meta.dirname, "..");
const FRAMES: [string, number][] = [
  ["1-hook", SCENES.hook.from + 75],
  ["2-problem", SCENES.problem.from + 90],
  ["3a-zlom-stop", SCENES.turn.from + 12],
  ["3b-zlom-wordmark", SCENES.turn.from + 60],
  ["4-soukromi", SCENES.privacy.from + 220],
  ["5a-hledani", SCENES.montage.from + T.montage.dropdown + 25],
  ["5b-karty", SCENES.montage.from + T.montage.categoriesStart - 12],
  ["5c-kategorie", SCENES.montage.from + SCENES.montage.dur - 10],
  ["6-benefity", SCENES.benefits.from + SCENES.benefits.dur - 10],
  ["7-cta", SCENES.cta.from + T.cta.click + 2],
  ["8a-sting-shimmer", SCENES.sting.from + T.sting.shimmer + 17],
  ["8-sting", SCENES.sting.from + T.sting.voice + 70],
];

const only = process.argv[2];
const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts") });
for (const id of ["everytool-16x9", "everytool-9x16"]) {
  const composition = await selectComposition({ serveUrl, id, inputProps: {} });
  for (const [name, frame] of FRAMES) {
    if (only && !name.startsWith(only)) continue;
    const output = path.join(root, "out/stills", `${id.replace("everytool-", "")}-${name}.png`);
    await renderStill({ composition, serveUrl, output, frame, inputProps: {} });
    console.log("✓", path.relative(root, output));
  }
}
