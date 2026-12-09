"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { HOME_FADE_KEY } from "./start-data";

/** Délka roztáhnutí náhledu (viz vv-start-enter v start.css); pak teprve navigace. */
const ENTER_MS = 460;

/**
 * Náhled home stránky. Klik okno roztáhne přes celou obrazovku a pak teprve
 * naviguje — home pak naskočí se fade-in (HOME_FADE_SCRIPT) ve stejném záběru,
 * takže to působí jako vstup do stránky.
 */
export function HomePreview({ href, text }: { href: string; text: string }) {
  const frameRef = useRef<HTMLSpanElement>(null);
  const [enter, setEnter] = useState<CSSProperties | null>(null);

  const onEnter = (event: MouseEvent<HTMLAnchorElement>) => {
    try {
      sessionStorage.setItem(HOME_FADE_KEY, "1");
    } catch {
      /* soukromý režim: home se otevře bez animace */
    }
    const frame = frameRef.current;
    // Nová záložka, upravený klik a omezený pohyb: jen navigace bez animace.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !frame) return;
    if (enter || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    event.preventDefault();
    // Okno vyplní obrazovku: škálování středem, posun do středu viewportu.
    const rect = frame.getBoundingClientRect();
    const scale = Math.max(window.innerWidth / rect.width, window.innerHeight / rect.height);
    setEnter({
      "--enter-scale": scale,
      "--enter-x": `${window.innerWidth / 2 - rect.left - rect.width / 2}px`,
      "--enter-y": `${window.innerHeight / 2 - rect.top - rect.height / 2}px`,
    } as CSSProperties);
    window.setTimeout(() => window.location.assign(href), ENTER_MS);
  };

  return (
    <a
      className={`vv-start__preview${enter ? " is-entering" : ""}`}
      href={href}
      style={enter ?? undefined}
      onClick={onEnter}
    >
      <span className="vv-start__window" ref={frameRef}>
        <span className="vv-start__bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span className="vv-start__url">vevit.cz</span>
        </span>
        <span className="vv-start__screen">
          <Image
            className="vv-start__shot vv-start__shot--dark"
            src="/home/images/home-preview-dark.webp"
            alt=""
            fill
            priority
            // Statický webp snímek — optimalizace přes _next/image na něj
            // zbytečně čerpá Vercel image limit (402 po vyčerpání).
            unoptimized
            sizes="(max-width: 40rem) 100vw, 40rem"
          />
          <Image
            className="vv-start__shot vv-start__shot--light"
            src="/home/images/home-preview-light.webp"
            alt=""
            fill
            priority
            unoptimized
            sizes="(max-width: 40rem) 100vw, 40rem"
          />
        </span>
      </span>
      <span className="vv-start__caption">
        <span>
          <strong>Home</strong>
          <span className="vv-start__caption-text">{text}</span>
        </span>
        <svg className="vv-start__arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      </span>
    </a>
  );
}
