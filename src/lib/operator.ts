// Identifikace provozovatele (jediný zdroj pravdy pro patičky, podmínky a PDF).
// OSVČ: obchodní firma = jméno a příjmení, „VeVit“ je značka. DIČ se na webu
// záměrně neuvádí (u fyzické osoby vychází z rodného čísla); zákon ho na webu
// nevyžaduje, na daňových dokladech ano (nastavuje se ve fakturaci / Stripe).
// Texty ve scripts/events-pdf/decks.mjs (CONTACT) udržuj shodné s touto konstantou.
export const OPERATOR = {
  name: "Vít Vedral",
  brand: "VeVit",
  ico: "30320941",
  address: "Slepá 64, 250 63 Čakovičky",
  register: "Fyzická osoba zapsaná v živnostenském rejstříku",
  vatPayer: false,
  email: "info@vevit.cz",
} as const;

/** „Vít Vedral, IČO 30320941, Slepá 64, 250 63 Čakovičky“ */
export const OPERATOR_LINE = `${OPERATOR.name}, IČO ${OPERATOR.ico}, ${OPERATOR.address}`;
/** Delší věta do patičky a podmínek. */
export const OPERATOR_FULL = `${OPERATOR_LINE}. ${OPERATOR.register}. ${OPERATOR.vatPayer ? "Plátce DPH." : "Nejsem plátce DPH."}`;
