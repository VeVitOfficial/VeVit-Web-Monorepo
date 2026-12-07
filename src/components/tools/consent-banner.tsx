"use client";

// Lišta cookies je od 12/2026 společná pro celý web (src/components/consent/site-consent.tsx,
// vykresluje ji kořenový layout). Tady zůstává jen odkaz do patiček EveryTool.
import type { Locale } from "@/components/tools/registry/data";
import { CookieSettingsButton } from "@/components/consent/site-consent";

/** Odkaz v patičce, který lištu znovu otevře (změna nebo odvolání souhlasu). */
export function ConsentSettingsButton({ locale }: { locale: Locale }) {
  return <CookieSettingsButton locale={locale} />;
}
