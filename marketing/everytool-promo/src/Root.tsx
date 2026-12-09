import React from "react";
import { Composition } from "remotion";
import { Main } from "./Main";
import { MONTAGE_TOOLS } from "./scenes/Montage";
import { MONTAGE_SLUGS } from "./copy";
import { STATS } from "./stats";
import { FPS, TOTAL_FRAMES } from "./timeline";

// Výpis čísel z registru i v prohlížeči (Studio / render log).
const logStats = async () => {
  const dropped = MONTAGE_SLUGS.filter((s) => !MONTAGE_TOOLS.some((t) => t.slug === s));
  console.log(
    `[everytool] TOTAL=${STATS.total} LOCAL=${STATS.local} claim=${STATS.fullClaim ? "plné" : `Přes ${STATS.localFloor10}`}` +
      (dropped.length ? ` | z montáže vyřazeno: ${dropped.join(", ")}` : ""),
  );
  return {};
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="everytool-16x9" component={Main} width={1920} height={1080} fps={FPS} durationInFrames={TOTAL_FRAMES} calculateMetadata={logStats} />
    <Composition id="everytool-9x16" component={Main} width={1080} height={1920} fps={FPS} durationInFrames={TOTAL_FRAMES} calculateMetadata={logStats} />
  </>
);
