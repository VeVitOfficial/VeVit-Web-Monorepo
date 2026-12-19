import "server-only";

import { randomUUID } from "node:crypto";
import { ArtUnavailableError, artClient, getArtProfile } from "./store";
import { isDesignKey, parsePortfolioContent, type DesignKey, type PortfolioContent } from "./portfolio-content";
import {
  PORTFOLIO_MAX_BYTES,
  PORTFOLIO_UPLOAD_MIME,
  imagePaths,
  isEditorImage,
  ownedNick,
  removedImages,
  signProcessRequest,
} from "./portfolio-images";

/**
 * Portfolio umělce na vevit.art (tabulka `portfolios` v projektu vevit-art), úpravy z VeVit účtu.
 * Uložení platí hned: stránka vevit.art/portfolios/<nick> čte databázi při každém zobrazení.
 *
 * Obrázky: prohlížeč nahraje soubor podepsanou URL do applications/portfolio-tmp/<nick>/,
 * vevit.art ho zpracuje (zmenšení, bez EXIF, metadata se zákazem AI, vodoznak podle
 * `protected`) a uloží do art/<nick>/<id>.webp. Do portfolia se dostane až uložením obsahu.
 */

const ART_BUCKET = "art";
const ORIGINALS_BUCKET = "art-originals";
const TMP_BUCKET = "applications";
const PROCESS_TIMEOUT_MS = 25_000;
const UUID = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";

export const PORTFOLIO_MISSING = "K vašemu účtu zatím není připojené portfolio.";
export const PORTFOLIO_BAD_FILE = "Nahrajte obrázek JPG, PNG nebo WEBP do 10 MB.";
export const PORTFOLIO_PROCESS_DOWN = "Obrázek se teď nepodařilo zpracovat. Zkuste to prosím znovu.";

/** Chyba pro uživatele: route ji vrátí jako { error, field } se stavem `status`. */
export class PortfolioError extends Error {
  readonly status: 404 | 409 | 422 | 503;
  readonly field?: string;
  constructor(message: string, status: 404 | 409 | 422 | 503, field?: string) {
    super(message);
    this.status = status;
    this.field = field;
  }
}

export type OwnedPortfolio = {
  nick: string;
  design: DesignKey;
  protected: boolean;
  content: PortfolioContent;
  updatedAt: string;
};

type Row = { nick: string; design: string; protected: boolean; content: unknown; updated_at: string };

async function ownedRow(uid: string): Promise<(Row & { design: DesignKey }) | null> {
  const nick = ownedNick(await getArtProfile(uid));
  if (!nick) return null;
  const { data, error } = await artClient()
    .from("portfolios")
    .select("nick,design,protected,content,updated_at")
    .eq("nick", nick)
    .maybeSingle();
  if (error) throw new ArtUnavailableError(error.message);
  const row = data as Row | null;
  if (!row || !isDesignKey(row.design)) return null;
  return row as Row & { design: DesignKey };
}

async function requireRow(uid: string) {
  const row = await ownedRow(uid);
  if (!row) throw new PortfolioError(PORTFOLIO_MISSING, 404);
  return row;
}

function readable(row: Row): PortfolioContent {
  const parsed = parsePortfolioContent(row.content, row.nick, "lenient");
  return parsed.ok ? parsed.content : { v: 1, name: "", gallery: [], links: [], experiences: [] };
}

export async function getOwnedPortfolio(uid: string): Promise<OwnedPortfolio | null> {
  const row = await ownedRow(uid);
  if (!row) return null;
  return { nick: row.nick, design: row.design, protected: row.protected, content: readable(row), updatedAt: row.updated_at };
}

/** Pole, ve kterém je obrázek (pro zvýraznění chyby ve formuláři). */
function imageField(c: PortfolioContent, path: string): string {
  if (c.heroImage?.path === path) return "heroImage";
  if (c.aboutImage?.path === path) return "aboutImage";
  if (c.bandImage?.path === path) return "bandImage";
  const i = c.gallery.findIndex((g) => g.path === path);
  return i >= 0 ? `gallery.${i}` : "gallery";
}

/**
 * Uloží obsah (strict validace). `updatedAt` je verze, ze které editor vycházel: když se
 * portfolio mezitím změnilo (jiné okno), uložení se odmítne, aby nezmizely nové obrázky.
 */
export async function savePortfolio(uid: string, raw: unknown, updatedAt: string): Promise<{ updatedAt: string }> {
  const row = await requireRow(uid);
  const parsed = parsePortfolioContent(raw, row.nick, "strict");
  if (!parsed.ok) throw new PortfolioError(parsed.error.message, 422, parsed.error.field);
  const before = readable(row);
  const after = parsed.content;

  // Nové obrázky musí v úložišti opravdu být (cesta se dá podvrhnout, obrázek ne).
  const added = [...imagePaths(after)].filter((p) => !imagePaths(before).has(p));
  if (added.length) {
    const { data, error } = await artClient().storage.from(ART_BUCKET).list(row.nick, { limit: 1000 });
    if (error) throw new ArtUnavailableError(error.message);
    const present = new Set((data ?? []).map((o) => `${row.nick}/${o.name}`));
    const missing = added.find((p) => !present.has(p));
    if (missing) throw new PortfolioError("Obrázek se nenašel. Nahrajte ho prosím znovu.", 422, imageField(after, missing));
  }

  const now = new Date().toISOString();
  const { data: updated, error } = await artClient()
    .from("portfolios")
    .update({ content: after, updated_at: now })
    .eq("nick", row.nick)
    .eq("updated_at", updatedAt)
    .select("updated_at");
  if (error) throw new ArtUnavailableError(error.message);
  if (!updated?.length) {
    throw new PortfolioError("Portfolio se mezitím změnilo v jiném okně. Načtěte stránku znovu.", 409);
  }

  await deleteImages(row.nick, removedImages(before, after).filter((p) => isEditorImage(row.nick, p)));
  return { updatedAt: (updated[0] as { updated_at: string }).updated_at };
}

/** Smaže webovou verzi i originál. Selhání uložení neblokuje (zůstane jen nepoužitý soubor). */
async function deleteImages(nick: string, paths: string[]) {
  if (!paths.length) return;
  const storage = artClient().storage;
  const { error } = await storage.from(ART_BUCKET).remove(paths);
  if (error) console.error("[art-portfolio] remove art failed", error.message);
  const ids = new Set(paths.map((p) => p.slice(nick.length + 1, -".webp".length)));
  const { data, error: listError } = await storage.from(ORIGINALS_BUCKET).list(nick, { limit: 1000 });
  if (listError) return console.error("[art-portfolio] list originals failed", listError.message);
  const originals = (data ?? []).filter((o) => ids.has(o.name.slice(0, o.name.lastIndexOf(".")))).map((o) => `${nick}/${o.name}`);
  if (!originals.length) return;
  const { error: origError } = await storage.from(ORIGINALS_BUCKET).remove(originals);
  if (origError) console.error("[art-portfolio] remove originals failed", origError.message);
}

/** Podepsaná URL pro nahrání jednoho obrázku z prohlížeče (obejde limit těla funkce). */
export async function createPortfolioUpload(uid: string, type: string, size: number) {
  const row = await requireRow(uid);
  const ext = PORTFOLIO_UPLOAD_MIME[type];
  if (!ext || !Number.isFinite(size) || size <= 0 || size > PORTFOLIO_MAX_BYTES) {
    throw new PortfolioError(PORTFOLIO_BAD_FILE, 422);
  }
  const tmpPath = `portfolio-tmp/${row.nick}/${randomUUID()}.${ext}`;
  const { data, error } = await artClient().storage.from(TMP_BUCKET).createSignedUploadUrl(tmpPath);
  if (error || !data) throw new ArtUnavailableError(error?.message ?? "upload url");
  return { tmpPath, signedUrl: data.signedUrl };
}

/** Nechá vevit.art zpracovat nahraný soubor. Vrátí cestu a rozměry hotového obrázku. */
export async function processPortfolioUpload(uid: string, tmpPath: string) {
  const row = await requireRow(uid);
  if (!new RegExp(`^portfolio-tmp/${row.nick}/${UUID}\\.(jpg|png|webp)$`).test(tmpPath)) {
    throw new PortfolioError(PORTFOLIO_BAD_FILE, 422);
  }
  const secret = process.env.ART_SSO_SECRET?.trim() ?? "";
  if (secret.length < 32) {
    console.error("[art-portfolio] ART_SSO_SECRET chybí nebo je kratší než 32 znaků");
    throw new PortfolioError(PORTFOLIO_PROCESS_DOWN, 503);
  }
  const base = (process.env.ART_URL?.trim() || "https://vevit.art").replace(/\/+$/, "");
  const body = JSON.stringify({ nick: row.nick, tmpPath, exp: Date.now() + 60_000 });

  let res: Response;
  try {
    res = await fetch(`${base}/api/portfolio/process`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        // vevit.art blokuje požadavky bez běžného User-Agent (ochrana proti AI robotům).
        "user-agent": "VeVit-Account/1.0",
        "x-art-signature": signProcessRequest(body, secret),
      },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(PROCESS_TIMEOUT_MS),
    });
  } catch (error) {
    console.error("[art-portfolio] process request failed", error instanceof Error ? error.message : error);
    throw new PortfolioError(PORTFOLIO_PROCESS_DOWN, 503);
  }
  if (res.status === 413 || res.status === 422) throw new PortfolioError(PORTFOLIO_BAD_FILE, 422);
  if (res.status === 404) throw new PortfolioError("Nahraný soubor se nenašel. Zkuste ho nahrát znovu.", 422);
  if (!res.ok) {
    console.error("[art-portfolio] process failed", res.status);
    throw new PortfolioError(PORTFOLIO_PROCESS_DOWN, 503);
  }
  const out = (await res.json().catch(() => null)) as { path?: unknown; width?: unknown; height?: unknown } | null;
  const { path, width, height } = out ?? {};
  if (
    typeof path !== "string" ||
    !isEditorImage(row.nick, path) ||
    !Number.isInteger(width) ||
    !Number.isInteger(height)
  ) {
    console.error("[art-portfolio] unexpected process response");
    throw new PortfolioError(PORTFOLIO_PROCESS_DOWN, 503);
  }
  return { path, width: width as number, height: height as number };
}

/** Obrázek z vlastní složky portfolia (náhled v editoru). Cizí nebo neplatná cesta = null. */
export async function readPortfolioImage(uid: string, path: string): Promise<Blob | null> {
  const row = await requireRow(uid);
  if (!new RegExp(`^${row.nick}/[a-z0-9_-]+\\.webp$`).test(path)) return null;
  const { data, error } = await artClient().storage.from(ART_BUCKET).download(path);
  if (error || !data) return null;
  return data;
}
