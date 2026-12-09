// Scény 1–2 (0–8 s): soubor odlétá na anonymní server, pak se ukáží další servery a otazníky.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { COPY } from "../copy";
import { FileDoc, ServerBox, clamp } from "../components/ui";
import { Caption, UploadHud } from "../components/text";
import { C, useLayout } from "../theme";
import { SCENES, T } from "../timeline";

const HOOK = SCENES.hook.dur;

export const Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const { vertical, width, height } = useLayout();

  // Pozice: soubor → hlavní server.
  const start = vertical ? { x: width / 2, y: 1240 } : { x: 470, y: 600 };
  const server = vertical ? { x: width / 2, y: 760 } : { x: 1480, y: 520 };

  const fly = interpolate(frame, [T.hook.flyStart, HOOK - 8], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const arc = Math.sin(fly * Math.PI) * (vertical ? 140 : -160);
  const fx = interpolate(fly, [0, 1], [start.x, server.x]) + (vertical ? arc : 0);
  const fy = interpolate(fly, [0, 1], [start.y, server.y]) + (vertical ? 0 : arc);
  const fScale = interpolate(fly, [0, 1], [1, 0.18]);
  const fOpacity = interpolate(fly, [0.85, 1], [1, 0], clamp);

  // Oddálení kamery ve scéně 2.
  const zoomP = interpolate(frame, [HOOK, HOOK + 50], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const zoom = 1 - zoomP * (vertical ? 0.22 : 0.3);
  // Ve 16:9 se shluk serverů posune na střed obrazu (pod titulek).
  const panX = vertical ? 0 : zoomP * (width / 2 - server.x);
  const panY = vertical ? 0 : zoomP * (600 - server.y);

  // Další servery (scéna 2): pozice relativně k hlavnímu serveru.
  const others = vertical
    ? [
        { dx: -340, dy: -230, s: 0.6 },
        { dx: 340, dy: -250, s: 0.62 },
        { dx: -360, dy: 250, s: 0.55 },
        { dx: 360, dy: 260, s: 0.58 },
        { dx: 0, dy: 470, s: 0.5 },
      ]
    : [
        { dx: -560, dy: -250, s: 0.6 },
        { dx: 420, dy: -300, s: 0.55 },
        { dx: -460, dy: 300, s: 0.58 },
        { dx: 380, dy: 290, s: 0.62 },
        { dx: -40, dy: -380, s: 0.5 },
        { dx: 40, dy: 400, s: 0.5 },
      ];

  const progress = interpolate(frame, [T.hook.flyStart, HOOK + SCENES.problem.dur], [0, 0.92], clamp);

  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, #17172a 0%, ${C.darkDeep} 70%)` }}>
      <AbsoluteFill style={{ transform: `translate(${panX}px, ${panY}px) scale(${zoom})`, transformOrigin: `${server.x}px ${server.y}px` }}>
        {/* spojnice k dalším serverům */}
        <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
          {others.map((o, i) => {
            const p = interpolate(frame, [HOOK + 10 + i * 8, HOOK + 40 + i * 8], [0, 1], clamp);
            return (
              <line
                key={i}
                x1={server.x}
                y1={server.y}
                x2={server.x + o.dx * p}
                y2={server.y + o.dy * p}
                stroke="#ff5a5f"
                strokeOpacity={0.45}
                strokeWidth={3}
                strokeDasharray="10 12"
                strokeDashoffset={-frame * 2}
              />
            );
          })}
        </svg>

        {/* hlavní server */}
        <div style={{ position: "absolute", left: server.x, top: server.y, transform: "translate(-50%,-50%)", opacity: interpolate(frame, [0, 20], [0.0, 1], clamp) }}>
          <ServerBox scale={vertical ? 1.15 : 1.25} blink={frame} />
        </div>

        {/* další servery s otazníky */}
        {others.map((o, i) => {
          const at = HOOK + 18 + i * 8;
          const a = interpolate(frame, [at, at + 12], [0, 1], clamp);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: server.x + o.dx,
                top: server.y + o.dy,
                transform: `translate(-50%,-50%) scale(${o.s * (0.7 + 0.3 * a)})`,
                opacity: a,
              }}
            >
              <ServerBox blink={frame + i * 5} tone="#30304a" />
              <div
                style={{
                  position: "absolute",
                  right: -50,
                  top: -70,
                  width: 84,
                  height: 84,
                  borderRadius: "50%",
                  background: "#ff5a5f",
                  color: "#fff",
                  display: "grid",
                  placeItems: "center",
                  fontFamily: "sans-serif",
                  fontWeight: 900,
                  fontSize: 56,
                  transform: `translateY(${Math.sin((frame + i * 9) / 7) * 6}px)`,
                }}
              >
                ?
              </div>
            </div>
          );
        })}
      </AbsoluteFill>

      {/* letící soubor */}
      <div
        style={{
          position: "absolute",
          left: fx,
          top: fy,
          transform: `translate(-50%,-50%) scale(${fScale}) rotate(${fly * 14}deg)`,
          opacity: fOpacity,
        }}
      >
        <FileDoc name={COPY.hook.fileName} size={COPY.hook.fileSize} scale={vertical ? 1.4 : 1.25} dark />
      </div>

      <UploadHud progress={progress} label={COPY.hook.upload} />

      <Caption at={T.hook.lineIn} until={HOOK - 4} dark text={COPY.hook.line} />
      <Caption at={HOOK + T.problem.lineIn} dark text={COPY.problem.line} />
    </AbsoluteFill>
  );
};
