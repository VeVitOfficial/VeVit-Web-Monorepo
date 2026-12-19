import "server-only";

import { randomUUID } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { mailFromEnv } from "@/lib/office/mail";
import {
  ART_ALLOWED_MIME,
  ART_MAX_FILE_BYTES,
  ART_MAX_WORK_FILES,
  ARTIST_TYPE_IDS,
  ARTIST_TYPES,
  type ArtFile,
  type ArtOffer,
  type ArtProfileData,
  type ArtProfileView,
} from "./types";

/**
 * VeVit Art: profily umělců a nabídky leží v samostatném Supabase projektu vevit-art
 * (tabulky artist_profiles, artist_offers, bucket applications), ne v hlavní databázi.
 * Klíč ART_SUPABASE_SECRET_KEY má jen server; tabulky tam mají RLS bez politik.
 * Profil se páruje přes vevit_user_id = users.id z hlavní databáze (přihláška na vevit.art
 * se podává přihlášením VeVit účtem).
 */

const BUCKET = "applications";
const LINK_DAYS = 30;

export class ArtUnavailableError extends Error {}

let cached: SupabaseClient | null = null;
/** Klient projektu vevit-art (jen server). Používá ho i src/lib/art/portfolio.ts. */
export function artClient(): SupabaseClient {
  return art();
}
function art(): SupabaseClient {
  if (cached) return cached;
  const url = process.env.ART_SUPABASE_URL?.trim();
  const key = process.env.ART_SUPABASE_SECRET_KEY?.trim();
  if (!url || !key) throw new ArtUnavailableError("ART_SUPABASE_URL / ART_SUPABASE_SECRET_KEY nejsou nastavené");
  cached = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
  return cached;
}

type ProfileRow = {
  status: ArtProfileView["status"];
  public_nick: string | null;
  email: string;
  data: ArtProfileData;
  files: ArtFile[];
  created_at: string;
  updated_at: string;
};

export async function getArtProfile(uid: string): Promise<ArtProfileView | null> {
  const { data, error } = await art()
    .from("artist_profiles")
    .select("status,public_nick,email,data,files,created_at,updated_at")
    .eq("vevit_user_id", uid)
    .maybeSingle();
  if (error) throw new ArtUnavailableError(error.message);
  const row = data as ProfileRow | null;
  if (!row) return null;
  return {
    status: row.status,
    publicNick: row.public_nick,
    data: row.data,
    files: Array.isArray(row.files) ? row.files : [],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function getArtOffers(publicNick: string): Promise<ArtOffer[]> {
  const { data, error } = await art()
    .from("artist_offers")
    .select("id,source,company,contact_name,contact_email,phone,collab_type,message,created_at")
    .eq("artist_nick", publicNick)
    .order("created_at", { ascending: false })
    .limit(100);
  if (error) throw new ArtUnavailableError(error.message);
  return (data as ArtOffer[] | null) ?? [];
}

// ---------- Validace úprav (stejná pravidla jako přihláška na vevit.art) ----------

type FieldError = { field: string; message: string };

const REQUIRED: [keyof ArtProfileData, number][] = [
  ["nick", 80], ["jmeno", 120], ["lokalita", 120], ["styl", 120], ["kratce", 220], ["o_mne", 3000],
];
const OPTIONAL: [keyof ArtProfileData, number][] = [
  ["discord", 60], ["jiny_obor", 60], ["jak_tvorim", 2000], ["zkusenosti", 2000], ["plany", 2000],
  ["instagram", 300], ["tiktok", 300], ["youtube", 300], ["spotify", 300], ["dalsi_odkazy", 1000],
];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export function parseArtProfileUpdate(body: Record<string, unknown>):
  | { ok: true; data: ArtProfileData; applicationId: string | null; files: ArtFile[] }
  | { ok: false; error: FieldError } {
  const out: Record<string, unknown> = {};
  for (const [field, max] of REQUIRED) {
    const v = typeof body[field] === "string" ? (body[field] as string).trim() : "";
    if (!v) return { ok: false, error: { field, message: "Vyplňte prosím všechna povinná pole." } };
    if (Array.from(v).length > max) return { ok: false, error: { field, message: "Hodnota pole je příliš dlouhá." } };
    out[field] = v;
  }
  for (const [field, max] of OPTIONAL) {
    const raw = body[field];
    const v = typeof raw === "string" ? raw.trim() : "";
    if (Array.from(v).length > max) return { ok: false, error: { field, message: "Hodnota pole je příliš dlouhá." } };
    out[field] = v || null;
  }
  const typy = Array.isArray(body.typy) ? [...new Set(body.typy.filter((t): t is string => typeof t === "string"))] : [];
  if (typy.length < 1 || typy.length > 6 || typy.some((t) => !ARTIST_TYPE_IDS.includes(t))) {
    return { ok: false, error: { field: "typy", message: "Vyberte 1 až 6 oborů." } };
  }
  out.typy = typy;
  if (typy.includes("other") && !out.jiny_obor) {
    return { ok: false, error: { field: "jiny_obor", message: "Upřesněte jiný obor." } };
  }

  const applicationId = typeof body.applicationId === "string" && UUID.test(body.applicationId) ? body.applicationId : null;
  const rawFiles = Array.isArray(body.files) ? body.files : [];
  if (rawFiles.length > ART_MAX_WORK_FILES + 1) return { ok: false, error: { field: "files", message: "Příliš mnoho souborů." } };
  const files: ArtFile[] = [];
  for (const f of rawFiles) {
    const item = f as Record<string, unknown>;
    const path = typeof item?.path === "string" ? item.path : "";
    const name = typeof item?.name === "string" ? item.name.trim().slice(0, 200) : "";
    const kind = item?.kind === "profile" || item?.kind === "work" ? item.kind : null;
    if (!kind || !applicationId || !path.startsWith(`${applicationId}/`) || path.length > 200) {
      return { ok: false, error: { field: "files", message: "Soubory se nepodařilo ověřit." } };
    }
    files.push({ path, name: name || path, kind });
  }
  return { ok: true, data: out as ArtProfileData, applicationId, files };
}

// ---------- Soubory ----------

export function parseUploadRequest(body: Record<string, unknown>):
  | { ok: true; files: { kind: "profile" | "work"; type: string }[] }
  | { ok: false; error: string } {
  const raw = Array.isArray(body.files) ? body.files : [];
  const files: { kind: "profile" | "work"; type: string }[] = [];
  for (const f of raw) {
    const item = f as Record<string, unknown>;
    const kind = item?.kind === "profile" || item?.kind === "work" ? item.kind : null;
    const type = typeof item?.type === "string" ? item.type : "";
    const size = typeof item?.size === "number" ? item.size : -1;
    if (!kind || !(type in ART_ALLOWED_MIME)) return { ok: false, error: "Nepodporovaný formát souboru." };
    if (size <= 0 || size > ART_MAX_FILE_BYTES) return { ok: false, error: "Soubor je větší než 10 MB." };
    files.push({ kind, type });
  }
  if (files.length === 0) return { ok: false, error: "Nevybrali jste žádný soubor." };
  if (files.filter((f) => f.kind === "profile").length > 1) return { ok: false, error: "Jen jedna profilová fotka." };
  if (files.filter((f) => f.kind === "work").length > ART_MAX_WORK_FILES) return { ok: false, error: "Příliš mnoho ukázek." };
  return { ok: true, files };
}

/** Podepsané URL pro nahrání rovnou z prohlížeče do soukromého bucketu (obejde limit těla funkce). */
export async function createArtUploads(files: { kind: "profile" | "work"; type: string }[]) {
  const applicationId = randomUUID();
  const bucket = art().storage.from(BUCKET);
  let work = 0;
  const uploads: { path: string; signedUrl: string }[] = [];
  for (const f of files) {
    const ext = ART_ALLOWED_MIME[f.type];
    const path = f.kind === "profile" ? `${applicationId}/profile.${ext}` : `${applicationId}/work-${String(++work).padStart(2, "0")}.${ext}`;
    const { data, error } = await bucket.createSignedUploadUrl(path);
    if (error || !data) throw new ArtUnavailableError(error?.message ?? "upload url");
    uploads.push({ path, signedUrl: data.signedUrl });
  }
  return { applicationId, uploads };
}

/** Ověří, že nové soubory opravdu leží ve složce, kterou server vydal. */
export async function artFilesPresent(applicationId: string | null, files: ArtFile[]): Promise<boolean> {
  if (files.length === 0) return true;
  if (!applicationId) return false;
  const { data, error } = await art().storage.from(BUCKET).list(applicationId, { limit: 100 });
  if (error) throw new ArtUnavailableError(error.message);
  const present = new Set((data ?? []).map((o) => `${applicationId}/${o.name}`));
  return files.every((f) => present.has(f.path));
}

export async function updateArtProfile(uid: string, patch: { email: string; data: ArtProfileData; files: ArtFile[] }) {
  const { error } = await art()
    .from("artist_profiles")
    .update({ email: patch.email, data: patch.data, files: patch.files, updated_at: new Date().toISOString() })
    .eq("vevit_user_id", uid);
  if (error) throw new ArtUnavailableError(error.message);
}

/** Upozornění týmu (info@vevit.art) s aktuálním stavem profilu; selhání úpravu neblokuje. */
export async function notifyArtTeam(uid: string, email: string, data: ArtProfileData, files: ArtFile[]) {
  let links: string[] = [];
  try {
    const { data: signed } = await art().storage.from(BUCKET).createSignedUrls(files.map((f) => f.path), LINK_DAYS * 86400);
    links = files.map((f, i) => `- ${f.name} (${f.kind === "profile" ? "profilová fotka" : "ukázka"}): ${signed?.[i]?.signedUrl ?? f.path}`);
  } catch {
    links = files.map((f) => `- ${f.name}: ${f.path}`);
  }
  const typy = data.typy.map((id) =>
    id === "other" && data.jiny_obor ? `Jiný obor: ${data.jiny_obor}` : ARTIST_TYPES.find((t) => t.id === id)?.label ?? id,
  );
  const line = (label: string, value: string | null) => (value ? `${label}: ${value}` : null);
  const text = [
    `Umělec ${data.nick} upravil svůj profil ve VeVit účtu (vevit.cz/account/art).`,
    `VeVit účet: ${uid}, e-mail: ${email}`,
    "",
    line("Umělecké jméno", data.nick), line("Jméno", data.jmeno), line("Odkud", data.lokalita),
    line("Discord", data.discord), line("Obory", typy.join(", ")), line("Styl", data.styl),
    "", line("Krátké představení", data.kratce), "", line("O mně", data.o_mne),
    line("Jak tvoří", data.jak_tvorim), line("Zkušenosti", data.zkusenosti), line("Plány", data.plany),
    "", line("Instagram", data.instagram), line("TikTok", data.tiktok), line("YouTube", data.youtube),
    line("Spotify", data.spotify), line("Další odkazy", data.dalsi_odkazy),
    "", files.length ? `Soubory (odkazy platí ${LINK_DAYS} dní):\n${links.join("\n")}` : "Bez souborů.",
  ].filter((l) => l !== null).join("\n");
  try {
    await mailFromEnv(process.env).send({ to: "info@vevit.art", subject: `Umělec upravil profil: ${data.nick} | VeVit Art`, text });
  } catch (err) {
    console.error("[art] team notification failed", err instanceof Error ? err.message : err);
  }
}
