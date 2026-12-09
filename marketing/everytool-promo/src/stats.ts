// Čísla pro reklamu se počítají při každém renderu přímo z registru aplikace.
// Registr se jen čte, nikdy neupravuje.
import {
  TOOLS,
  type Category,
  type Tool,
} from "../../../src/components/tools/registry/data.ts";

/** Statusy, které se počítají jako funkční nástroj. */
const COUNTED_STATUSES = new Set<Tool["status"]>(["working", "limited"]);

/** Cílový počet nástrojů. Dokud ho funkční nástroje nedosáhnou, video ukazuje jen zaokrouhlené „Přes N“. */
export const TARGET_TOTAL = 172;

export type PromoTool = Pick<Tool, "slug" | "name" | "description" | "category" | "icon" | "new"> & {
  local: boolean;
};

export type Stats = {
  /** Funkční nástroje (working + limited). */
  total: number;
  /** Z funkčních jen ty se zpracováním v prohlížeči (processing_location = client). */
  local: number;
  /** LOCAL zaokrouhlené dolů na desítky (pro „Přes N“). */
  localFloor10: number;
  /** true = celé znění „{TOTAL} nástrojů. {LOCAL} z nich…“; false = „Přes {N}…“. */
  fullClaim: boolean;
  /** Nástroje vyřazené z TOTAL kvůli statusu. */
  excluded: { slug: string; name: string; status: Tool["status"]; location: Tool["processing_location"] }[];
  /** Nástroje vhodné do montáže: client + working, mimo kategorii AI. */
  montagePool: PromoTool[];
  allCategories: readonly Category[];
};

export function computeStats(): Stats {
  const counted = TOOLS.filter((t) => COUNTED_STATUSES.has(t.status));
  const local = counted.filter((t) => t.processing_location === "client").length;
  const excluded = TOOLS.filter((t) => !COUNTED_STATUSES.has(t.status)).map((t) => ({
    slug: t.slug,
    name: t.name,
    status: t.status,
    location: t.processing_location,
  }));
  const montagePool = TOOLS.filter(
    (t) => t.processing_location === "client" && t.status === "working" && t.category !== "ai",
  ).map((t) => ({
    slug: t.slug,
    name: t.name,
    description: t.description,
    category: t.category,
    icon: t.icon,
    new: t.new,
    local: true,
  }));
  return {
    total: counted.length,
    local,
    localFloor10: Math.floor(local / 10) * 10,
    fullClaim: counted.length >= TARGET_TOTAL,
    excluded,
    montagePool,
    allCategories: ["pdf", "image", "media", "text", "ai", "dev", "security", "calc"],
  };
}

export const STATS = computeStats();
