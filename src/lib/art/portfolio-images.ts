import { createHmac } from "node:crypto";
import type { PortfolioContent } from "./portfolio-content";

/**
 * Obrázky portfolia VeVit Art (čisté funkce bez úložiště, testuje je tests/unit).
 * Obrázky leží v soukromém bucketu `art` projektu vevit-art jako `<nick>/<id>.webp`,
 * originály v `art-originals/<nick>/<id>.<přípona>`.
 */

export const PORTFOLIO_UPLOAD_MIME: Record<string, "jpg" | "png" | "webp"> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
export const PORTFOLIO_MAX_BYTES = 10 * 1024 * 1024;

type WithImages = Pick<PortfolioContent, "heroImage" | "aboutImage" | "bandImage"> & {
  gallery?: PortfolioContent["gallery"];
};

/** Všechny cesty obrázků, které obsah používá. */
export function imagePaths(c: WithImages): Set<string> {
  const out = new Set<string>();
  for (const image of [c.heroImage, c.aboutImage, c.bandImage, ...(c.gallery ?? [])]) {
    if (image?.path) out.add(image.path);
  }
  return out;
}

/** Obrázky, které po uložení už obsah nepoužívá (smažou se z úložiště). */
export function removedImages(before: WithImages, after: WithImages): string[] {
  const kept = imagePaths(after);
  return [...imagePaths(before)].filter((path) => !kept.has(path));
}

/**
 * Obrázek nahraný editorem (vevit.art/api/portfolio/process: `<nick>/<32 hex>.webp`). Jen takové
 * se po uložení mažou. Ručně publikované díla (scripts/publish-art.mjs) může používat i jiná
 * část webu, např. karta umělce na vevit.art, a ty zůstávají.
 */
export function isEditorImage(nick: string, path: string): boolean {
  return path.startsWith(`${nick}/`) && /^[0-9a-f]{32}\.webp$/.test(path.slice(nick.length + 1));
}

/** Nick portfolia, které smí účet upravit: jen přijatý umělec s veřejným nickem. */
export function ownedNick(profile: { status: string; publicNick: string | null } | null): string | null {
  if (!profile || profile.status !== "accepted") return null;
  const nick = profile.publicNick?.trim() ?? "";
  return nick ? nick : null;
}

/**
 * Podpis požadavku na vevit.art/api/portfolio/process. Stejná funkce je ve vevit-art
 * (lib/portfolio/process-request.ts), shodu hlídá pevný testovací vektor v obou repozitářích.
 */
export function signProcessRequest(body: string, secret: string): string {
  return createHmac("sha256", secret).update(`portfolio-process.v1.${body}`).digest("base64url");
}
