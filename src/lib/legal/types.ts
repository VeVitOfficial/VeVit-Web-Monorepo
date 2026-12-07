// Datový model právních dokumentů VeVit (src/lib/legal/docs.ts).
// Text odstavce podporuje dvě značky: **tučně** a [odkaz](/cesta).

export type LegalTable = { head: string[]; rows: string[][] };

export type LegalSection = {
  id: string;
  h: string;
  /** Odstavce. */
  p?: string[];
  /** Odrážky (za odstavci). */
  list?: string[];
  table?: LegalTable;
  /** Odstavce za tabulkou / odrážkami. */
  after?: string[];
};

export type LegalDoc = {
  slug: string;
  title: string;
  /** Krátký popis do přehledu a metadat. */
  lead: string;
  /** „Účinné od 1. 1. 2027 · verze 1.0“ */
  version: string;
  sections: LegalSection[];
};
