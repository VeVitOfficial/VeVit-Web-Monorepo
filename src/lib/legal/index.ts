// Rejstřík právních dokumentů VeVit (/<locale>/pravni/<slug>).
import { COOKIES } from "./cookies";
import { PRIVACY } from "./privacy";
import { SCHOOL_DPA } from "./schools";
import { COMPLAINTS, STORE_TERMS, WITHDRAWAL_FORM } from "./store";
import { TERMS } from "./terms";
import type { LegalDoc } from "./types";

export type { LegalDoc, LegalSection, LegalTable } from "./types";

export const LEGAL_DOCS: readonly LegalDoc[] = [
  TERMS,
  PRIVACY,
  COOKIES,
  STORE_TERMS,
  COMPLAINTS,
  WITHDRAWAL_FORM,
  SCHOOL_DPA,
];

export const legalDoc = (slug: string): LegalDoc | undefined => LEGAL_DOCS.find((d) => d.slug === slug);

/** Dokumenty, které žijí mimo /pravni (vlastní stránky aplikací), pro přehled. */
export const EXTERNAL_LEGAL_LINKS: readonly { title: string; lead: string; href: string }[] = [
  { title: "Podmínky užití EveryTool", lead: "Pravidla pro nástroje EveryTool a předplatné EveryTool Premium.", href: "/tools/podminky-uziti" },
  { title: "Ochrana soukromí EveryTool", lead: "Jak nástroje EveryTool zacházejí se soubory a údaji.", href: "/tools/ochrana-soukromi" },
  { title: "Obchodní podmínky VeVit Events", lead: "Podmínky plánování, produkce a koordinace akcí.", href: "/events/podminky" },
  { title: "Ochrana osobních údajů VeVit Events", lead: "Poptávky a zakázky VeVit Events.", href: "/events/ochrana-osobnich-udaju" },
];

export { COOKIES, PRIVACY, SCHOOL_DPA, COMPLAINTS, STORE_TERMS, WITHDRAWAL_FORM, TERMS };
