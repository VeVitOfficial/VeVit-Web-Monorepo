"use client";

// Burger menu úvodní stránky pro mobil (≤ 640 px). Panelem je samotný blok
// ovládání hlavičky (.vv-start__actions) — přepínač tématu, jazyka a účet se
// neduplikují, jen se na mobilu přestylují do vysouvacího panelu (start.css).

import { useEffect, useState } from "react";

const LABELS: Record<string, [string, string]> = {
  cs: ["Otevřít menu", "Zavřít menu"],
  sk: ["Otvoriť menu", "Zavrieť menu"],
  en: ["Open menu", "Close menu"],
  de: ["Menü öffnen", "Menü schließen"],
  es: ["Abrir menú", "Cerrar menú"],
  fr: ["Ouvrir le menu", "Fermer le menu"],
  uk: ["Відкрити меню", "Закрити меню"],
};

export function StartMenu({ locale, controls }: { locale: string; controls: string }) {
  const [open, setOpen] = useState(false);
  const [openLabel, closeLabel] = LABELS[locale] ?? LABELS.en;

  useEffect(() => {
    const header = document.getElementById(controls)?.closest("header");
    if (!header) return;
    header.toggleAttribute("data-menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => !header.contains(e.target as Node) && setOpen(false);
    const mq = window.matchMedia("(min-width: 641px)");
    const onWide = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    mq.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      mq.removeEventListener("change", onWide);
    };
  }, [open, controls]);

  return (
    <button
      type="button"
      className="vv-start__burger"
      aria-expanded={open}
      aria-controls={controls}
      aria-label={open ? closeLabel : openLabel}
      onClick={() => setOpen((v) => !v)}
    >
      <span aria-hidden="true" />
      <span aria-hidden="true" />
      <span aria-hidden="true" />
    </button>
  );
}
