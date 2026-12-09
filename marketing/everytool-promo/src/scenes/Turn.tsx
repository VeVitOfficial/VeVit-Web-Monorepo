// Scéna 3 (8–11 s): upload se zastaví a přeškrtne, prudký střih na wordmark EveryTool.cz.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COPY } from "../copy";
import { HeroBlobs, Wordmark, clamp, usePop } from "../components/ui";
import { UploadHud } from "../components/text";
import { C, useLayout } from "../theme";
import { T } from "../timeline";

export const Turn: React.FC = () => {
  const frame = useCurrentFrame();
  const { vertical } = useLayout();
  const pop = usePop(T.turn.cut, { damping: 11, stiffness: 160 });

  if (frame < T.turn.cut) {
    const strike = interpolate(frame, [T.turn.strike, T.turn.strike + 6], [0, 1], clamp);
    const shake = frame < 8 ? Math.sin(frame * 3.1) * (8 - frame) * 1.6 : 0;
    return (
      <AbsoluteFill style={{ background: C.darkDeep }}>
        <UploadHud
          progress={0.92}
          label={COPY.hook.upload}
          frozen
          strike={strike}
          scale={vertical ? 1.5 : 1.6}
          style={{ bottom: "auto", top: "50%", transform: `translate(calc(-50% + ${shake}px), -50%)` }}
        />
      </AbsoluteFill>
    );
  }

  const rot = interpolate(pop, [0, 1], [-96, -6]);
  return (
    <AbsoluteFill style={{ background: C.lilac, alignItems: "center", justifyContent: "center" }}>
      <HeroBlobs appear={pop} scale={vertical ? 1.2 : 1.4} />
      <div style={{ transform: `scale(${0.6 + 0.4 * pop})`, opacity: Math.min(1, pop * 1.6) }}>
        <Wordmark scale={vertical ? 1.05 : 1.45} markRotate={rot} />
      </div>
    </AbsoluteFill>
  );
};

