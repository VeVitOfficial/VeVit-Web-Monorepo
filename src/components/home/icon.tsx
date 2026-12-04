"use client";

import { useEffect, useRef, type CSSProperties } from "react";

// Lucide ikona — legacy <i data-lucide="...">. Po načtení lucide.min.js
// volá window.lucide.createIcons() <i> nahrazuje za <svg> se stejnými
// rozměry. React nerenderuje tyto uzly znovu (žádný state na subtree),
// takže imperativní mutace lucide zůstane zachovaná.
//
// Před odpojením komponenty vrátíme původní <i> na místo lucide svg —
// React při mazání volá parent.removeChild(svoje <i>) a po výměně lucide
// by to hodilo „NotFoundError: The node to be removed is not a child“.
export function Icon({
  name,
  size = 20,
  className,
  style,
}: {
  name: string;
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentNode;
    if (!el || !parent) return;

    let replacement: Element | null = null;
    const findReplacement = () => {
      if (replacement || el.isConnected) return;
      // lucide svg kopíruje atributy <i> vč. data-lucide; pokud jich je v
      // jednom rodiči víc se stejným jménem, párovat neumíme — necháme být.
      const matches = Array.from(parent.children).filter(
        (c) => c !== el && c.tagName === "svg" && c.getAttribute("data-lucide") === name,
      );
      if (matches.length === 1) replacement = matches[0];
    };

    // createIcons může proběhnout před i po tomhle efektu — hned zkusíme,
    // zda výměna už nastala, a pak hlídáme další.
    findReplacement();
    const observer = new MutationObserver(findReplacement);
    observer.observe(parent, { childList: true });

    return () => {
      observer.disconnect();
      if (replacement && replacement.parentNode === parent && !el.isConnected) {
        parent.replaceChild(el, replacement);
      }
    };
  }, [name]);

  return (
    <i
      ref={ref}
      data-lucide={name}
      className={className}
      style={{ width: size, height: size, ...style }}
    />
  );
}
