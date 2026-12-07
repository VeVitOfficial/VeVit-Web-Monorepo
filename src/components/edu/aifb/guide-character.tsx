// Průvodce kurzu (motiv): SVG portrét a bublina s replikou. Portrét je dekorace (aria-hidden),
// replika je běžný text s označením, kdo mluví, takže ji čtečka přečte jako citaci.
// Komponenty jsou bez hooků: použijí se na serveru i v klientských přehledech.

import type { ReactNode } from "react";
import type { MotifId } from "@/lib/edu/aifb/voice";
import { RichText, type RichTextContext } from "./rich-text";

function PirateFace() {
  return (
    <>
      <circle className="gc-bg" cx="60" cy="60" r="58" />
      <path className="gc-skin" d="M32 58 C32 38 88 38 88 58 L88 70 C88 90 32 90 32 70Z" />
      <path className="gc-beard" d="M30 66 C34 100 86 100 90 66 C84 78 74 80 60 80 C46 80 36 78 30 66Z" />
      <path className="gc-smile" d="M50 74 Q60 82 70 74" fill="none" />
      <circle className="gc-eye" cx="70" cy="60" r="4" />
      <path className="gc-patch-band" d="M30 50 L88 64" fill="none" />
      <ellipse className="gc-patch" cx="49" cy="60" rx="8" ry="6.5" />
      <path className="gc-nose" d="M60 62 Q64 68 59 70" fill="none" />
      <path className="gc-hat" d="M16 46 C30 40 40 18 60 18 C80 18 90 40 104 46 C92 50 76 44 60 44 C44 44 28 50 16 46Z" />
      <path className="gc-hat-trim" d="M18 46 C34 50 46 46 60 46 C74 46 86 50 102 46" fill="none" />
      <g className="gc-badge" transform="translate(60 31)">
        <circle r="7.5" />
        <path d="M0 -6 L2 0 L0 6 L-2 0Z M-6 0 L0 -2 L6 0 L0 2Z" />
      </g>
      <circle className="gc-earring" cx="31" cy="72" r="3" fill="none" />
    </>
  );
}

function SpaceFace() {
  return (
    <>
      <circle className="gc-bg" cx="60" cy="60" r="58" />
      <path className="gc-suit" d="M22 112 C24 92 40 86 60 86 C80 86 96 92 98 112Z" />
      <circle className="gc-helmet" cx="60" cy="56" r="34" />
      <path className="gc-hair" d="M36 52 C36 32 84 30 84 52 C80 44 70 40 60 40 C50 40 40 44 36 52Z" />
      <path className="gc-skin" d="M38 56 C38 40 82 40 82 56 L82 62 C82 80 38 80 38 62Z" />
      <circle className="gc-eye gc-blink" cx="51" cy="58" r="3.4" />
      <circle className="gc-eye gc-blink" cx="69" cy="58" r="3.4" />
      <path className="gc-smile" d="M52 70 Q60 76 68 70" fill="none" />
      <path className="gc-visor" d="M30 50 C34 28 86 28 90 50 C86 40 74 34 60 34 C46 34 34 40 30 50Z" />
      <path className="gc-antenna" d="M86 30 L96 14" fill="none" />
      <circle className="gc-light" cx="96" cy="13" r="4" />
      <path className="gc-star" d="M60 94 L62.4 99 L68 99.6 L63.8 103.2 L65 108.6 L60 105.8 L55 108.6 L56.2 103.2 L52 99.6 L57.6 99Z" />
    </>
  );
}

function AgencyFace() {
  return (
    <>
      <circle className="gc-bg" cx="60" cy="60" r="58" />
      <path className="gc-coat" d="M18 116 C20 92 38 84 60 84 C82 84 100 92 102 116Z" />
      <path className="gc-collar" d="M44 86 L60 104 L76 86 L68 84 L60 94 L52 84Z" />
      <path className="gc-skin" d="M38 54 C38 34 82 34 82 54 L82 64 C82 84 38 84 38 64Z" />
      <path className="gc-hair" d="M36 52 C34 26 86 24 84 50 C80 40 70 34 58 36 C48 38 40 42 36 52Z" />
      <rect className="gc-glasses" x="41" y="52" width="16" height="10" rx="3" />
      <rect className="gc-glasses" x="63" y="52" width="16" height="10" rx="3" />
      <path className="gc-glasses-bridge" d="M57 56 L63 56" fill="none" />
      <path className="gc-glint" d="M45 54 L50 54" fill="none" />
      <path className="gc-mouth" d="M53 73 L67 72" fill="none" />
      <path className="gc-headset" d="M36 58 C34 30 86 30 84 58" fill="none" />
      <rect className="gc-earpiece" x="31" y="54" width="8" height="14" rx="3" />
      <path className="gc-mic" d="M35 68 C36 76 44 78 50 77" fill="none" />
    </>
  );
}

export function GuidePortrait({ motif, size = "md" }: { motif: MotifId; size?: "sm" | "md" | "lg" }) {
  return (
    <svg className={`gc-portrait gc-portrait--${motif} gc-portrait--${size}`} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      {motif === "pirate" ? <PirateFace /> : motif === "space" ? <SpaceFace /> : <AgencyFace />}
    </svg>
  );
}

/**
 * Replika průvodce. `variant`: hero (úvod kategorie / levelu), say (zadání lekce),
 * note (poznámka v teorii, užší, s nadpisem).
 */
export function GuideSays({
  motif, name, role, text, ctx, variant = "say", label, children,
}: {
  motif: MotifId; name: string; role?: string; text: string; ctx: RichTextContext;
  variant?: "hero" | "say" | "note"; label?: string; children?: ReactNode;
}) {
  return (
    <figure className={`gc gc--${variant} gc--${motif}`}>
      <GuidePortrait motif={motif} size={variant === "hero" ? "lg" : variant === "note" ? "sm" : "md"} />
      <div className="gc-bubble">
        <figcaption className="gc-who">
          {label ? <span className="gc-label">{label}</span> : null}
          <span className="gc-name">{name}</span>
          {role ? <span className="gc-role">{role}</span> : null}
        </figcaption>
        <blockquote className="gc-text"><p><RichText text={text} ctx={ctx} /></p></blockquote>
        {children}
      </div>
    </figure>
  );
}
