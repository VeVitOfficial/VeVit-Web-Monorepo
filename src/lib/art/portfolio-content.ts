// src/lib/art/portfolio-content.ts: obsah portfolia umělce (typy, limity, validace).
//
// KOPIE: vevit-art/lib/portfolio/content.ts (stránka portfolia na vevit.art). Měňte obě
// kopie naráz a se stejnou verzí `v`. Soubor je záměrně bez importů, aby šel použít na serveru,
// v editoru i v testech (node --test).
//
// Dva režimy:
//   - "strict": při uložení z editoru. První chyba vrátí { field, message } pro formulář.
//   - "lenient": při vykreslení stránky. Neplatné části se vynechají, stránka nikdy nespadne.

export type DesignKey = "art3mis" | "anelly";
export const DESIGN_KEYS: readonly DesignKey[] = ["art3mis", "anelly"];

export type Platform = "spotify" | "applemusic" | "youtube" | "instagram" | "tiktok" | "pinterest";

export type PortfolioImage = { path: string; alt: string; width: number; height: number };
export type PortfolioLink = { platform: Platform; url: string };
export type PortfolioExperience = { title: string; text?: string };
export type PortfolioRelease = {
  title: string;
  label?: string;
  spotifyUrl: string;
  previous?: { title: string; url: string };
};

export type PortfolioContent = {
  v: 1;
  name: string;
  tagline?: string;
  intro?: string;
  heroImage?: PortfolioImage;
  aboutHeading?: string;
  aboutText?: string;
  aboutHighlight?: string;
  inspirations?: string;
  aboutImage?: PortfolioImage;
  gallery: PortfolioImage[];
  release?: PortfolioRelease;
  links: PortfolioLink[];
  bandImage?: PortfolioImage;
  experiencesHeading?: string;
  experiences: PortfolioExperience[];
  contactHeading?: string;
  contactText?: string;
  contactInstagram?: string;
};

export type FieldKey = Exclude<keyof PortfolioContent, "v">;

export const PLATFORMS: Record<Platform, { label: string; hosts: readonly string[] }> = {
  spotify: { label: "Spotify", hosts: ["open.spotify.com"] },
  applemusic: { label: "Apple Music", hosts: ["music.apple.com"] },
  youtube: { label: "YouTube", hosts: ["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"] },
  instagram: { label: "Instagram", hosts: ["instagram.com", "www.instagram.com"] },
  tiktok: { label: "TikTok", hosts: ["tiktok.com", "www.tiktok.com"] },
  pinterest: { label: "Pinterest", hosts: ["pinterest.com", "*.pinterest.com"] },
};

/** Pole, která design vykresluje (a editor ukazuje), v pořadí na stránce. */
export const DESIGN_FIELDS: Record<DesignKey, readonly FieldKey[]> = {
  art3mis: [
    "name", "tagline", "intro", "heroImage", "gallery", "aboutHeading", "aboutText",
    "experiencesHeading", "experiences", "links", "contactHeading", "contactText",
  ],
  anelly: [
    "name", "tagline", "intro", "heroImage", "aboutHeading", "aboutText", "aboutHighlight", "inspirations",
    "aboutImage", "release", "links", "bandImage", "experiencesHeading", "experiences",
    "contactHeading", "contactText", "contactInstagram",
  ],
};

export const LIMITS = {
  name: 60,
  tagline: 80,
  intro: 400,
  heading: 120,
  aboutText: 3000,
  paragraph: 1500,
  aboutHighlight: 200,
  inspirations: 300,
  expTitle: 80,
  expText: 600,
  experiences: 20,
  gallery: 60,
  links: 10,
  contactText: 1000,
  releaseTitle: 80,
  releaseLabel: 40,
  alt: 200,
  url: 500,
} as const;

export type ParseResult =
  | { ok: true; content: PortfolioContent }
  | { ok: false; error: { field: string; message: string } };

type Mode = "strict" | "lenient";

class Invalid extends Error {
  field: string;
  constructor(field: string, message: string) {
    super(message);
    this.field = field;
  }
}

const SPOTIFY_TRACK = /^\/(?:intl-[a-z]{2}(?:-[a-z]{2})?\/)?track\/([A-Za-z0-9]{22})\/?$/;
const CONTROL = /[\u0000-\u0008\u000B-\u001F\u007F]/g;

export function isDesignKey(v: unknown): v is DesignKey {
  return typeof v === "string" && (DESIGN_KEYS as readonly string[]).includes(v);
}

/** ID skladby z adresy open.spotify.com/track/<id>. Přehrávač se skládá jen z něj. */
export function spotifyTrackId(url: string): string | null {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  if (u.protocol !== "https:" || u.hostname !== "open.spotify.com") return null;
  return SPOTIFY_TRACK.exec(u.pathname)?.[1] ?? null;
}

/** Odstavce oddělené prázdným řádkem. */
export function paragraphs(text: string | undefined): string[] {
  if (!text) return [];
  return text
    .replace(/\r\n?/g, "\n")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

function len(s: string): number {
  return Array.from(s).length;
}

function hostAllowed(host: string, hosts: readonly string[]): boolean {
  return hosts.some((h) => (h.startsWith("*.") ? host.endsWith(h.slice(1)) : host === h));
}

const ALL_HOSTS = Object.values(PLATFORMS).flatMap((p) => p.hosts);

export function parsePortfolioContent(raw: unknown, nick: string, mode: Mode): ParseResult {
  const strict = mode === "strict";

  // V lenient režimu chyba jen vyřadí danou část (vrátí undefined), ve strict ukončí parsování.
  function fail(field: string, message: string): undefined {
    if (strict) throw new Invalid(field, message);
    return undefined;
  }

  function text(v: unknown, field: string, max: number, required = false): string | undefined {
    if (v !== undefined && v !== null && typeof v !== "string") return fail(field, "Neplatná hodnota.");
    const s = (typeof v === "string" ? v : "").replace(/\r\n?/g, "\n").replace(CONTROL, "").trim();
    if (!s) return required ? fail(field, "Vyplňte prosím toto pole.") : undefined;
    if (len(s) > max) return fail(field, `Text je příliš dlouhý (nejvýš ${max} znaků).`);
    return s;
  }

  function url(v: unknown, field: string, hosts: readonly string[], what: string, required = false): string | undefined {
    const s = text(v, field, LIMITS.url, required);
    if (s === undefined) return undefined;
    let u: URL;
    try {
      u = new URL(s);
    } catch {
      return fail(field, `Vložte celý odkaz na ${what} (začíná https://).`);
    }
    if (u.protocol !== "https:" || !hostAllowed(u.hostname, hosts)) {
      return fail(field, `Odkaz musí vést na ${what} a začínat https://.`);
    }
    return u.toString();
  }

  const pathRe = /^[a-z0-9_-]{1,40}$/.test(nick) ? new RegExp(`^${nick}/[a-z0-9_-]+\\.webp$`) : null;

  function image(v: unknown, field: string): PortfolioImage | undefined {
    if (v === undefined || v === null) return undefined;
    if (typeof v !== "object") return fail(field, "Neplatný obrázek.");
    const o = v as Record<string, unknown>;
    if (typeof o.path !== "string" || !pathRe || !pathRe.test(o.path)) return fail(field, "Neplatný obrázek.");
    const dim = (n: unknown) => typeof n === "number" && Number.isInteger(n) && n >= 1 && n <= 20000;
    if (!dim(o.width) || !dim(o.height)) return fail(field, "Neplatný obrázek.");
    const alt = text(o.alt, `${field}.alt`, LIMITS.alt);
    if (alt === undefined) return fail(`${field}.alt`, "Doplňte popis obrázku.");
    return { path: o.path, alt, width: o.width as number, height: o.height as number };
  }

  function list<T>(v: unknown, field: string, max: number, item: (x: unknown, f: string) => T | undefined): T[] {
    if (v === undefined || v === null) return [];
    if (!Array.isArray(v)) return fail(field, "Neplatný seznam.") ?? [];
    if (v.length > max) {
      fail(field, `Nejvýš ${max} položek.`);
      v = v.slice(0, max);
    }
    const out: T[] = [];
    (v as unknown[]).forEach((x, i) => {
      const r = item(x, `${field}.${i}`);
      if (r !== undefined) out.push(r);
    });
    return out;
  }

  function obj(v: unknown): Record<string, unknown> | null {
    return v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : null;
  }

  function link(v: unknown, field: string): PortfolioLink | undefined {
    const o = obj(v);
    if (!o) return fail(field, "Neplatný odkaz.");
    const platform = o.platform;
    if (typeof platform !== "string" || !(platform in PLATFORMS)) return fail(`${field}.platform`, "Neznámá platforma.");
    const p = PLATFORMS[platform as Platform];
    const u = url(o.url, `${field}.url`, p.hosts, p.label, true);
    return u === undefined ? undefined : { platform: platform as Platform, url: u };
  }

  function experience(v: unknown, field: string): PortfolioExperience | undefined {
    const o = obj(v);
    if (!o) return fail(field, "Neplatná položka.");
    const title = text(o.title, `${field}.title`, LIMITS.expTitle, true);
    if (title === undefined) return undefined;
    const t = text(o.text, `${field}.text`, LIMITS.expText);
    return t === undefined ? { title } : { title, text: t };
  }

  function release(v: unknown): PortfolioRelease | undefined {
    if (v === undefined || v === null) return undefined;
    const o = obj(v);
    if (!o) return fail("release", "Neplatná písnička.");
    const title = text(o.title, "release.title", LIMITS.releaseTitle, true);
    const label = text(o.label, "release.label", LIMITS.releaseLabel);
    const spotify = text(o.spotifyUrl, "release.spotifyUrl", LIMITS.url, true);
    if (spotify !== undefined && spotifyTrackId(spotify) === null) {
      fail("release.spotifyUrl", "Vložte odkaz na skladbu ze Spotify (open.spotify.com/track/…).");
      return undefined;
    }
    if (title === undefined || spotify === undefined) return undefined;
    const out: PortfolioRelease = { title, spotifyUrl: spotify };
    if (label !== undefined) out.label = label;
    const prev = obj(o.previous);
    if (prev) {
      const pt = text(prev.title, "release.previous.title", LIMITS.releaseTitle, true);
      const pu = url(prev.url, "release.previous.url", ALL_HOSTS, "Spotify, Apple Music nebo YouTube", true);
      if (pt !== undefined && pu !== undefined) out.previous = { title: pt, url: pu };
    }
    return out;
  }

  try {
    const o = obj(raw);
    if (!o) {
      fail("content", "Neplatná data.");
      return { ok: true, content: { v: 1, name: "", gallery: [], links: [], experiences: [] } };
    }

    const content: PortfolioContent = {
      v: 1,
      name: text(o.name, "name", LIMITS.name, true) ?? "",
      gallery: [],
      links: [],
      experiences: [],
    };
    const set = <K extends FieldKey>(key: K, value: PortfolioContent[K] | undefined) => {
      if (value !== undefined) content[key] = value;
    };

    set("tagline", text(o.tagline, "tagline", LIMITS.tagline));
    set("intro", text(o.intro, "intro", LIMITS.intro));
    set("heroImage", image(o.heroImage, "heroImage"));
    set("aboutHeading", text(o.aboutHeading, "aboutHeading", LIMITS.heading));
    const about = text(o.aboutText, "aboutText", LIMITS.aboutText);
    if (about !== undefined && paragraphs(about).some((p) => len(p) > LIMITS.paragraph)) {
      fail("aboutText", `Jeden odstavec může mít nejvýš ${LIMITS.paragraph} znaků.`);
    } else {
      set("aboutText", about);
    }
    set("aboutHighlight", text(o.aboutHighlight, "aboutHighlight", LIMITS.aboutHighlight));
    set("inspirations", text(o.inspirations, "inspirations", LIMITS.inspirations));
    set("aboutImage", image(o.aboutImage, "aboutImage"));
    content.gallery = list(o.gallery, "gallery", LIMITS.gallery, image);
    set("release", release(o.release));
    content.links = list(o.links, "links", LIMITS.links, link);
    set("bandImage", image(o.bandImage, "bandImage"));
    set("experiencesHeading", text(o.experiencesHeading, "experiencesHeading", LIMITS.heading));
    content.experiences = list(o.experiences, "experiences", LIMITS.experiences, experience);
    set("contactHeading", text(o.contactHeading, "contactHeading", LIMITS.heading));
    set("contactText", text(o.contactText, "contactText", LIMITS.contactText));
    set("contactInstagram", url(o.contactInstagram, "contactInstagram", PLATFORMS.instagram.hosts, "Instagram"));

    return { ok: true, content };
  } catch (e) {
    if (e instanceof Invalid) return { ok: false, error: { field: e.field, message: e.message } };
    throw e;
  }
}
