// Vypíše čísla, která video použije (spouští se před každým renderem/studiem).
import { MONTAGE_SLUGS } from "../src/copy.ts";
import { STATS, TARGET_TOTAL } from "../src/stats.ts";

const s = STATS;
console.log("── EveryTool promo: čísla z registru ─────────────────────────");
console.log(`TOTAL (working + limited):          ${s.total}`);
console.log(`LOCAL (z toho processing = client): ${s.local}`);
console.log(
  s.fullClaim
    ? `Claim: „${s.total} nástrojů. ${s.local} z nich běží přímo ve tvém prohlížeči.“`
    : `TOTAL < ${TARGET_TOTAL} → claim: „Přes ${s.localFloor10} nástrojů běží přímo ve tvém prohlížeči.“ (počítadlo → ${s.localFloor10})`,
);
console.log(`\nVyřazené nástroje (${s.excluded.length}):`);
for (const t of s.excluded) console.log(`  - ${t.slug.padEnd(26)} ${t.status.padEnd(12)} ${t.location}  (${t.name})`);

const dropped = MONTAGE_SLUGS.filter((slug) => !s.montagePool.some((t) => t.slug === slug));
console.log(`\nMontáž: ${MONTAGE_SLUGS.length - dropped.length}/${MONTAGE_SLUGS.length} nástrojů je client + working`);
if (dropped.length) console.log(`  vyřazeno z montáže: ${dropped.join(", ")}`);
console.log("──────────────────────────────────────────────────────────────");
