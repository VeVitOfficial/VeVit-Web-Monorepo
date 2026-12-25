import type { ReactNode } from "react";

// Vyznačení v textu lekcí: `kód` a **tučně**. Vše ostatní je prostý text.
export function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((p, i) => {
    if (p.length > 2 && p.startsWith("`") && p.endsWith("`")) {
      return <code key={i} className="rounded bg-[var(--color-input-bg)] px-1.5 py-0.5 font-mono text-[0.9em] text-[var(--color-text-primary)] break-words">{p.slice(1, -1)}</code>;
    }
    if (p.length > 4 && p.startsWith("**") && p.endsWith("**")) return <strong key={i} className="font-semibold text-[var(--color-text-primary)]">{p.slice(2, -2)}</strong>;
    return p;
  });
  return <>{parts}</>;
}
