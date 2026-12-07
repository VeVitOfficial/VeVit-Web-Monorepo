"use client";

// Sdílené burger menu aplikací VeVit pro mobil (≤ 640 px), viz
// src/styles/mobile-menu.css. Hlavička obalí odkazy a ovládání do
// <div className="vv-mm-panel" id=…>: na desktopu je obal `display: contents`
// (rozložení se nemění), na mobilu z něj je vysouvací panel. Slotové widgety
// (jazyk, účet, přepínač aplikací) se tak neduplikují.

import { useEffect, useState } from "react";
import "@/styles/mobile-menu.css";

const LABELS: Record<string, [string, string]> = {
  cs: ["Otevřít menu", "Zavřít menu"],
  sk: ["Otvoriť menu", "Zavrieť menu"],
  en: ["Open menu", "Close menu"],
  de: ["Menü öffnen", "Menü schließen"],
  es: ["Abrir menú", "Cerrar menú"],
  fr: ["Ouvrir le menu", "Fermer le menu"],
  uk: ["Відкрити меню", "Закрити меню"],
};

/** Musí odpovídat breakpointu v mobile-menu.css. */
const DESKTOP = "(min-width: 641px)";

export function MobileMenuButton({ controls, locale = "cs", className }: { controls: string; locale?: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const [openLabel, closeLabel] = LABELS[locale] ?? LABELS.en;

  useEffect(() => {
    const panel = document.getElementById(controls);
    const header = panel?.closest("header") ?? panel?.parentElement;
    if (!panel || !header) return;
    header.toggleAttribute("data-mm-open", open);
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onDown = (e: PointerEvent) => !header.contains(e.target as Node) && close();
    // Výběr odkazu v panelu menu zavře (i u klientské navigace Next.js).
    const onClick = (e: MouseEvent) => (e.target as Element).closest("a[href]") && close();
    const mq = window.matchMedia(DESKTOP);
    const onWide = () => mq.matches && close();
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    panel.addEventListener("click", onClick);
    mq.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      panel.removeEventListener("click", onClick);
      mq.removeEventListener("change", onWide);
    };
  }, [open, controls]);

  return (
    <button
      type="button"
      className={className ? `vv-mm-btn ${className}` : "vv-mm-btn"}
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
