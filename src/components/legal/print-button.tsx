"use client";

/** Tisk / uložení do PDF (formulář pro odstoupení, smlouva pro školy). */
export function PrintButton() {
  return (
    <button type="button" className="vl-print" onClick={() => window.print()}>
      Vytisknout nebo uložit jako PDF
    </button>
  );
}
