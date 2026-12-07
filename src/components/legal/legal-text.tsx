// Vykreslení textu právních dokumentů: **tučně** a [odkaz](/cesta). Interní odkazy
// (začínají „/“) dostanou prefix jazyka, ať nevedou přes přesměrování v proxy.
import type { ReactNode } from "react";

const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

export function LegalText({ text, locale }: { text: string; locale: string }): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(TOKEN)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    if (m[1] !== undefined) {
      out.push(<strong key={key++}>{m[1]}</strong>);
    } else {
      const href = m[3].startsWith("/") ? `/${locale}${m[3]}` : m[3];
      const external = /^https?:/.test(href);
      out.push(
        <a key={key++} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {m[2]}
        </a>,
      );
    }
    last = at + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
