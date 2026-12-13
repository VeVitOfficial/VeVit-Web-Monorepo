/**
 * VeVit Art – sdílené konstanty pro server i prohlížeč. Obory a limity souborů
 * musí odpovídat přihlášce na vevit.art (repo vevit-art, lib/apply.ts).
 */

export const ARTIST_TYPES = [
  { id: "illustration", label: "Ilustrace a kresba", bio: "Painter" },
  { id: "painting", label: "Malba", bio: "Painter" },
  { id: "singer", label: "Zpěv", bio: "Singer" },
  { id: "musician", label: "Hudba a skladba", bio: "Musician" },
  { id: "dancer", label: "Tanec", bio: "Dancer" },
  { id: "cosplay", label: "Cosplay", bio: "Cosplayer" },
  { id: "photo", label: "Fotografie", bio: "Photographer" },
  { id: "video", label: "Video a film", bio: "Filmmaker" },
  { id: "sculpture", label: "Sochařství", bio: "Sculptor" },
  { id: "writer", label: "Psaní a poezie", bio: "Writer" },
  { id: "tattoo", label: "Tetování", bio: "Tattoo Artist" },
  { id: "props", label: "Masky a rekvizity", bio: "Prop Maker" },
  { id: "other", label: "Jiný obor", bio: "Artist" },
] as const;

export type ArtistTypeId = (typeof ARTIST_TYPES)[number]["id"];
export const ARTIST_TYPE_IDS: readonly string[] = ARTIST_TYPES.map((t) => t.id);

export const ART_DISCORD_URL = "https://discord.gg/kPPNp4JVum";
export const ART_SITE_URL = "https://vevit.art";

/** Text do bia, např. „🟢 VeVit Art - Painter & Singer 🟢“. */
export function artBioTag(ids: readonly string[]): string {
  const labels = [...new Set(ids.map((id) => ARTIST_TYPES.find((t) => t.id === id)?.bio ?? "Artist"))];
  return `🟢 VeVit Art - ${labels.join(" & ") || "Artist"} 🟢`;
}

export const ART_MAX_FILE_BYTES = 10 * 1024 * 1024;
export const ART_MAX_WORK_FILES = 10;
export const ART_ALLOWED_MIME: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "application/pdf": "pdf",
  "audio/mpeg": "mp3",
  "audio/wav": "wav",
  "audio/x-wav": "wav",
};

/** Textové údaje profilu (stejná pole jako přihláška na vevit.art). */
export type ArtProfileData = {
  nick: string;
  jmeno: string;
  lokalita: string;
  discord: string | null;
  typy: string[];
  jiny_obor: string | null;
  styl: string;
  kratce: string;
  o_mne: string;
  jak_tvorim: string | null;
  zkusenosti: string | null;
  plany: string | null;
  instagram: string | null;
  tiktok: string | null;
  youtube: string | null;
  spotify: string | null;
  dalsi_odkazy: string | null;
};

export type ArtFile = { path: string; name: string; kind: "profile" | "work" };

export type ArtOffer = {
  id: string;
  source: "partner" | "portfolio";
  company: string | null;
  contact_name: string;
  contact_email: string;
  phone: string | null;
  collab_type: string | null;
  message: string;
  created_at: string;
};

export type ArtProfileView = {
  status: "pending" | "accepted" | "rejected";
  publicNick: string | null;
  data: ArtProfileData;
  files: ArtFile[];
  createdAt: string;
  updatedAt: string;
};
