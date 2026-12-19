"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AccountApiError, useAccountApi } from "../api";
import { useSession } from "../session";
import { ART_SITE_URL } from "@/lib/art/types";
import type { OwnedPortfolio } from "@/lib/art/portfolio";
import {
  DESIGN_FIELDS,
  LIMITS,
  PLATFORMS,
  type FieldKey,
  type Platform,
  type PortfolioContent,
  type PortfolioExperience,
  type PortfolioImage,
  type PortfolioLink,
  type PortfolioRelease,
} from "@/lib/art/portfolio-content";

/**
 * Úprava portfolia na vevit.art (vevit.art/portfolios/<nick>). Pole se řídí designem portfolia
 * (DESIGN_FIELDS), seznamy jdou přidávat, mazat a řadit. Obrázky se nahrají a zpracují hned,
 * do portfolia se ale dostanou až uložením. Uložené změny jsou na webu vidět okamžitě.
 */

// Stejné jako PORTFOLIO_UPLOAD_MIME / PORTFOLIO_MAX_BYTES v src/lib/art/portfolio-images.ts
// (ten modul používá node:crypto, do prohlížeče ho nenačítáme).
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const IMAGE_MAX_BYTES = 10 * 1024 * 1024;
const BAD_FILE = "Nahrajte obrázek JPG, PNG nebo WEBP do 10 MB.";

type FieldError = { field: string; message: string };
type Uploaded = { path: string; width: number; height: number };

const len = (s: string | undefined) => Array.from(s ?? "").length;
const idFor = (field: string) => `pf-${field.replace(/\./g, "-")}`;
const imageSrc = (path: string) => `/account/api/art/portfolio/image?path=${encodeURIComponent(path)}`;

function move<T>(list: T[], i: number, by: -1 | 1): T[] {
  const j = i + by;
  if (j < 0 || j >= list.length) return list;
  const next = [...list];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}

export function PortfolioEditor({ portfolio }: { portfolio: OwnedPortfolio }) {
  const run = useAccountApi();
  const router = useRouter();
  const { showToast } = useSession();
  const [content, setContent] = useState<PortfolioContent>(portfolio.content);
  const [updatedAt, setUpdatedAt] = useState(portfolio.updatedAt);
  const [error, setError] = useState<FieldError | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const url = `${ART_SITE_URL}/portfolios/${portfolio.nick}`;

  // Po chybě uložení skočit na pole (nebo nejbližší nadřazený prvek, např. kartu obrázku).
  useEffect(() => {
    if (!error) return;
    const parts = error.field.split(".");
    for (let n = parts.length; n > 0; n--) {
      const el = document.getElementById(idFor(parts.slice(0, n).join(".")));
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.focus({ preventScroll: true });
        break;
      }
    }
  }, [error]);

  const set = <K extends keyof PortfolioContent>(key: K, value: PortfolioContent[K]) => {
    setContent((prev) => ({ ...prev, [key]: value }));
    if (error?.field.split(".")[0] === key) setError(null);
  };
  const msg = (field: string) => (error?.field === field ? error.message : null);

  async function upload(slot: string, file: File | undefined): Promise<Uploaded | null> {
    if (!file) return null;
    if (!IMAGE_TYPES.includes(file.type) || file.size > IMAGE_MAX_BYTES) {
      showToast(BAD_FILE, "error");
      return null;
    }
    setUploading(slot);
    try {
      const { tmpPath, signedUrl } = await run<{ tmpPath: string; signedUrl: string }>("art/portfolio/upload", {
        method: "POST",
        body: { type: file.type, size: file.size },
      });
      const put = await fetch(signedUrl, { method: "PUT", headers: { "Content-Type": file.type, "x-upsert": "false" }, body: file });
      if (!put.ok) throw new Error("Obrázek se nepodařilo nahrát. Zkuste to prosím znovu.");
      // Zpracování na vevit.art (zmenšení, metadata, případně vodoznak) může trvat déle.
      return await run<Uploaded>("art/portfolio/process", { method: "POST", body: { tmpPath }, timeoutMs: 45_000 });
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Obrázek se nepodařilo nahrát.", "error");
      return null;
    } finally {
      setUploading(null);
    }
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving || uploading) return;
    setSaving(true);
    setError(null);
    try {
      const res = await run<{ updatedAt: string }>("art/portfolio", { method: "PUT", body: { content, updatedAt } });
      setUpdatedAt(res.updatedAt);
      showToast("Uloženo. Změny jsou na vevit.art vidět hned.");
      router.refresh();
    } catch (e) {
      if (e instanceof AccountApiError && e.field) setError({ field: e.field, message: e.message });
      showToast(e instanceof Error ? e.message : "Změny se nepodařilo uložit.", "error");
    } finally {
      setSaving(false);
    }
  }

  const imageProps = (key: "heroImage" | "aboutImage" | "bandImage") => ({
    field: key,
    image: content[key],
    busy: uploading === key,
    disabled: uploading !== null,
    error: msg(key) ?? msg(`${key}.alt`),
    onUpload: async (file: File | undefined) => {
      const up = await upload(key, file);
      if (up) set(key, { ...up, alt: content[key]?.alt ?? "" });
    },
    onAlt: (alt: string) => content[key] && set(key, { ...(content[key] as PortfolioImage), alt }),
    onRemove: () => set(key, undefined),
  });

  function field(key: FieldKey) {
    switch (key) {
      case "name":
        return <Text key={key} field="name" label="Jméno na stránce" max={LIMITS.name} value={content.name} onChange={(v) => set("name", v)} error={msg("name")} />;
      case "tagline":
        return <Text key={key} field="tagline" label="Podtitul (nepovinné)" hint="Např. obor nebo žánr." max={LIMITS.tagline} value={content.tagline} onChange={(v) => set("tagline", v)} error={msg("tagline")} />;
      case "intro":
        return <Text key={key} field="intro" label="Úvodní text (nepovinné)" multiline rows={3} max={LIMITS.intro} value={content.intro} onChange={(v) => set("intro", v)} error={msg("intro")} />;
      case "heroImage":
        return <ImageCard key={key} label="Úvodní fotka (nepovinné)" {...imageProps("heroImage")} />;
      case "aboutImage":
        return <ImageCard key={key} label="Fotka u textu O mně (nepovinné)" {...imageProps("aboutImage")} />;
      case "bandImage":
        return <ImageCard key={key} label="Široká fotka nad zkušenostmi (nepovinné)" {...imageProps("bandImage")} />;
      case "aboutHeading":
        return <Text key={key} field="aboutHeading" label="Nadpis O mně (nepovinné)" max={LIMITS.heading} value={content.aboutHeading} onChange={(v) => set("aboutHeading", v)} error={msg("aboutHeading")} />;
      case "aboutText":
        return <Text key={key} field="aboutText" label="Text O mně (nepovinné)" hint="Odstavce oddělte prázdným řádkem." multiline rows={7} max={LIMITS.aboutText} value={content.aboutText} onChange={(v) => set("aboutText", v)} error={msg("aboutText")} />;
      case "aboutHighlight":
        return <Text key={key} field="aboutHighlight" label="Zvýrazněná věta (nepovinné)" max={LIMITS.aboutHighlight} value={content.aboutHighlight} onChange={(v) => set("aboutHighlight", v)} error={msg("aboutHighlight")} />;
      case "inspirations":
        return <Text key={key} field="inspirations" label="Největší inspirace (nepovinné)" hint="Na stránce: „Největší inspirace: …“" max={LIMITS.inspirations} value={content.inspirations} onChange={(v) => set("inspirations", v)} error={msg("inspirations")} />;
      case "experiencesHeading":
        return <Text key={key} field="experiencesHeading" label="Nadpis zkušeností (nepovinné)" max={LIMITS.heading} value={content.experiencesHeading} onChange={(v) => set("experiencesHeading", v)} error={msg("experiencesHeading")} />;
      case "contactHeading":
        return <Text key={key} field="contactHeading" label="Nadpis kontaktu (nepovinné)" max={LIMITS.heading} value={content.contactHeading} onChange={(v) => set("contactHeading", v)} error={msg("contactHeading")} />;
      case "contactText":
        return <Text key={key} field="contactText" label="Text u kontaktu (nepovinné)" multiline rows={3} max={LIMITS.contactText} value={content.contactText} onChange={(v) => set("contactText", v)} error={msg("contactText")} />;
      case "contactInstagram":
        return <Text key={key} field="contactInstagram" label="Instagram pro zprávy (nepovinné)" hint="Odkaz na profil, na stránce jako „Napsat na Instagramu“." max={LIMITS.url} value={content.contactInstagram} onChange={(v) => set("contactInstagram", v)} error={msg("contactInstagram")} />;
      case "gallery":
        return <Gallery key={key} images={content.gallery} onChange={(v) => set("gallery", v)} upload={upload} uploading={uploading} msg={msg} />;
      case "experiences":
        return <Experiences key={key} items={content.experiences} onChange={(v) => set("experiences", v)} msg={msg} />;
      case "links":
        return <Links key={key} items={content.links} onChange={(v) => set("links", v)} msg={msg} />;
      case "release":
        return <Release key={key} release={content.release} onChange={(v) => set("release", v)} msg={msg} />;
      default:
        return null;
    }
  }

  return (
    <form className="card profile-form" onSubmit={save} aria-busy={saving} noValidate>
      <div className="card-heading card-heading--split">
        <div>
          <h2>Portfolio na vevit.art</h2>
          <p>Co tady uložíte, je na vašem portfoliu vidět hned. Prázdná pole se na stránce nezobrazí.</p>
        </div>
        <a className="btn btn--ghost btn--sm" href={url} target="_blank" rel="noopener noreferrer">
          Zobrazit portfolio<span className="sr-only"> (otevře se v novém okně)</span>
        </a>
      </div>

      <div className="form-grid">{DESIGN_FIELDS[portfolio.design].map(field)}</div>

      <div className="form-actions">
        <span className="field-hint" aria-live="polite" role={error ? "alert" : undefined}>
          {uploading ? "Zpracovávám obrázek…" : error ? error.message : ""}
        </span>
        <button className="btn btn--primary" type="submit" disabled={saving || uploading !== null}>
          {saving ? "Ukládám…" : "Uložit portfolio"}
        </button>
      </div>
    </form>
  );
}

function Text({
  field,
  label,
  hint,
  max,
  value,
  onChange,
  error,
  multiline,
  rows = 4,
  wide = true,
}: {
  field: string;
  label: string;
  hint?: string;
  max: number;
  value: string | undefined;
  onChange: (v: string) => void;
  error: string | null;
  multiline?: boolean;
  rows?: number;
  wide?: boolean;
}) {
  const id = idFor(field);
  const count = len(value);
  const props = {
    id,
    className: "input",
    value: value ?? "",
    "aria-invalid": error ? true : undefined,
    "aria-describedby": `${id}-hint`,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
  };
  return (
    <div className={wide ? "form-field form-field--wide" : "form-field"}>
      <label htmlFor={id}>{label}</label>
      {multiline ? <textarea rows={rows} {...props} /> : <input {...props} />}
      <span className="field-hint" id={`${id}-hint`}>
        {error ? <span className="pf-error">{error}</span> : hint}
        <span className={count > max ? "pf-count pf-count--over" : "pf-count"}>{`${count}/${max}`}</span>
      </span>
    </div>
  );
}

function ImageCard({
  field,
  label,
  image,
  busy,
  disabled,
  error,
  onUpload,
  onAlt,
  onRemove,
  actions,
}: {
  field: string;
  label: string;
  image: PortfolioImage | undefined;
  busy: boolean;
  disabled: boolean;
  error: string | null;
  onUpload: (file: File | undefined) => void;
  onAlt: (alt: string) => void;
  onRemove: () => void;
  actions?: React.ReactNode;
}) {
  const id = idFor(field);
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="form-field form-field--wide pf-image" id={id} tabIndex={-1}>
      <span className="art-label">{label}</span>
      <div className="pf-image__body">
        <div className="pf-image__preview">
          {image ? (
            // Soukromý obrázek přes přihlášenou API routu: optimalizace next/image by šla bez cookies.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imageSrc(image.path)} alt="" />
          ) : (
            <span>Bez obrázku</span>
          )}
        </div>
        <div className="pf-image__side">
          {image && (
            <>
              <label htmlFor={`${id}-alt`}>Popis obrázku (co na něm je)</label>
              <input
                id={`${id}-alt`}
                className="input"
                value={image.alt}
                maxLength={LIMITS.alt}
                aria-invalid={error ? true : undefined}
                onChange={(e) => onAlt(e.target.value)}
              />
            </>
          )}
          {error && <span className="field-hint pf-error" role="alert">{error}</span>}
          <div className="pf-actions">
            <button className="btn btn--ghost btn--sm" type="button" disabled={disabled} onClick={() => input.current?.click()}>
              {busy ? "Zpracovávám…" : image ? "Vyměnit" : "Nahrát obrázek"}
            </button>
            {image && (
              <button className="btn btn--ghost btn--sm" type="button" disabled={disabled} onClick={onRemove}>Odebrat</button>
            )}
            {actions}
          </div>
          <input
            ref={input}
            type="file"
            hidden
            accept={IMAGE_TYPES.join(",")}
            onChange={(e) => {
              onUpload(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
      </div>
    </div>
  );
}

function ItemActions({ i, count, onMove, onRemove, label }: {
  i: number;
  count: number;
  onMove: (by: -1 | 1) => void;
  onRemove: () => void;
  label: string;
}) {
  return (
    <>
      <button className="btn btn--ghost btn--sm" type="button" disabled={i === 0} onClick={() => onMove(-1)} aria-label={`Posunout ${label} výš`}>↑</button>
      <button className="btn btn--ghost btn--sm" type="button" disabled={i === count - 1} onClick={() => onMove(1)} aria-label={`Posunout ${label} níž`}>↓</button>
      <button className="btn btn--ghost btn--sm" type="button" onClick={onRemove}>Smazat</button>
    </>
  );
}

function Gallery({ images, onChange, upload, uploading, msg }: {
  images: PortfolioImage[];
  onChange: (v: PortfolioImage[]) => void;
  upload: (slot: string, file: File | undefined) => Promise<Uploaded | null>;
  uploading: string | null;
  msg: (field: string) => string | null;
}) {
  const add = useRef<HTMLInputElement>(null);
  return (
    <fieldset className="form-field form-field--wide art-fieldset pf-list" id={idFor("gallery")} tabIndex={-1}>
      <legend>{`Galerie (${images.length}/${LIMITS.gallery})`}</legend>
      {msg("gallery") && <span className="field-hint pf-error" role="alert">{msg("gallery")}</span>}
      {images.map((image, i) => (
        <ImageCard
          key={image.path}
          field={`gallery.${i}`}
          label={`Obrázek ${i + 1}`}
          image={image}
          busy={uploading === `gallery.${i}`}
          disabled={uploading !== null}
          error={msg(`gallery.${i}`) ?? msg(`gallery.${i}.alt`)}
          onUpload={async (file) => {
            const up = await upload(`gallery.${i}`, file);
            if (up) onChange(images.map((g, j) => (j === i ? { ...up, alt: g.alt } : g)));
          }}
          onAlt={(alt) => onChange(images.map((g, j) => (j === i ? { ...g, alt } : g)))}
          onRemove={() => onChange(images.filter((_, j) => j !== i))}
          actions={
            <>
              <button className="btn btn--ghost btn--sm" type="button" disabled={i === 0} onClick={() => onChange(move(images, i, -1))} aria-label={`Posunout obrázek ${i + 1} dopředu`}>↑</button>
              <button className="btn btn--ghost btn--sm" type="button" disabled={i === images.length - 1} onClick={() => onChange(move(images, i, 1))} aria-label={`Posunout obrázek ${i + 1} dozadu`}>↓</button>
            </>
          }
        />
      ))}
      <div className="pf-actions">
        <button
          className="btn btn--ghost btn--sm"
          type="button"
          disabled={uploading !== null || images.length >= LIMITS.gallery}
          onClick={() => add.current?.click()}
        >
          {uploading === "gallery.new" ? "Zpracovávám…" : "Přidat obrázek"}
        </button>
        <input
          ref={add}
          type="file"
          hidden
          accept={IMAGE_TYPES.join(",")}
          onChange={async (e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            const up = await upload("gallery.new", file);
            if (up) onChange([...images, { ...up, alt: "" }]);
          }}
        />
        <span className="field-hint">Ke každému obrázku doplňte krátký popis.</span>
      </div>
    </fieldset>
  );
}

function Experiences({ items, onChange, msg }: {
  items: PortfolioExperience[];
  onChange: (v: PortfolioExperience[]) => void;
  msg: (field: string) => string | null;
}) {
  const update = (i: number, patch: Partial<PortfolioExperience>) => onChange(items.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  return (
    <fieldset className="form-field form-field--wide art-fieldset pf-list" id={idFor("experiences")} tabIndex={-1}>
      <legend>{`Zkušenosti (${items.length}/${LIMITS.experiences})`}</legend>
      {msg("experiences") && <span className="field-hint pf-error" role="alert">{msg("experiences")}</span>}
      {items.map((item, i) => (
        <div className="pf-item" key={i}>
          <Text field={`experiences.${i}.title`} label="Název" max={LIMITS.expTitle} value={item.title} onChange={(v) => update(i, { title: v })} error={msg(`experiences.${i}.title`)} />
          <Text field={`experiences.${i}.text`} label="Popis (nepovinné)" multiline rows={2} max={LIMITS.expText} value={item.text} onChange={(v) => update(i, { text: v })} error={msg(`experiences.${i}.text`)} />
          <div className="pf-actions">
            <ItemActions i={i} count={items.length} label={`zkušenost ${i + 1}`} onMove={(by) => onChange(move(items, i, by))} onRemove={() => onChange(items.filter((_, j) => j !== i))} />
          </div>
        </div>
      ))}
      <div className="pf-actions">
        <button className="btn btn--ghost btn--sm" type="button" disabled={items.length >= LIMITS.experiences} onClick={() => onChange([...items, { title: "" }])}>
          Přidat zkušenost
        </button>
      </div>
    </fieldset>
  );
}

function Links({ items, onChange, msg }: {
  items: PortfolioLink[];
  onChange: (v: PortfolioLink[]) => void;
  msg: (field: string) => string | null;
}) {
  const update = (i: number, patch: Partial<PortfolioLink>) => onChange(items.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const unused = (Object.keys(PLATFORMS) as Platform[]).find((p) => !items.some((l) => l.platform === p)) ?? "instagram";
  return (
    <fieldset className="form-field form-field--wide art-fieldset pf-list" id={idFor("links")} tabIndex={-1}>
      <legend>{`Odkazy na sítě a platformy (${items.length}/${LIMITS.links})`}</legend>
      {msg("links") && <span className="field-hint pf-error" role="alert">{msg("links")}</span>}
      {items.map((item, i) => {
        const id = idFor(`links.${i}`);
        const err = msg(`links.${i}.url`) ?? msg(`links.${i}.platform`);
        return (
          <div className="pf-item pf-item--link" key={i}>
            <div className="form-field">
              <label htmlFor={`${id}-platform`}>Platforma</label>
              <select id={`${id}-platform`} className="input" value={item.platform} onChange={(e) => update(i, { platform: e.target.value as Platform })}>
                {(Object.keys(PLATFORMS) as Platform[]).map((p) => (
                  <option key={p} value={p}>{PLATFORMS[p].label}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor={`${id}-url`}>Odkaz</label>
              <input
                id={`${id}-url`}
                className="input"
                inputMode="url"
                placeholder="https://"
                value={item.url}
                maxLength={LIMITS.url}
                aria-invalid={err ? true : undefined}
                onChange={(e) => update(i, { url: e.target.value })}
              />
              {err && <span className="field-hint pf-error" role="alert">{err}</span>}
            </div>
            <div className="pf-actions">
              <ItemActions i={i} count={items.length} label={`odkaz ${i + 1}`} onMove={(by) => onChange(move(items, i, by))} onRemove={() => onChange(items.filter((_, j) => j !== i))} />
            </div>
          </div>
        );
      })}
      <div className="pf-actions">
        <button className="btn btn--ghost btn--sm" type="button" disabled={items.length >= LIMITS.links} onClick={() => onChange([...items, { platform: unused, url: "" }])}>
          Přidat odkaz
        </button>
      </div>
    </fieldset>
  );
}

function Release({ release, onChange, msg }: {
  release: PortfolioRelease | undefined;
  onChange: (v: PortfolioRelease | undefined) => void;
  msg: (field: string) => string | null;
}) {
  if (!release) {
    return (
      <div className="form-field form-field--wide" id={idFor("release")} tabIndex={-1}>
        <span className="art-label">Písnička ze Spotify</span>
        <div className="pf-actions">
          <button className="btn btn--ghost btn--sm" type="button" onClick={() => onChange({ title: "", spotifyUrl: "" })}>Přidat písničku</button>
        </div>
      </div>
    );
  }
  const prev = release.previous ?? { title: "", url: "" };
  const setPrev = (patch: Partial<typeof prev>) => {
    const next = { ...prev, ...patch };
    onChange({ ...release, previous: next.title || next.url ? next : undefined });
  };
  return (
    <fieldset className="form-field form-field--wide art-fieldset pf-list" id={idFor("release")} tabIndex={-1}>
      <legend>Písnička ze Spotify</legend>
      <div className="pf-item">
        <Text field="release.title" label="Název" max={LIMITS.releaseTitle} value={release.title} onChange={(v) => onChange({ ...release, title: v })} error={msg("release.title")} wide={false} />
        <Text field="release.label" label="Štítek (nepovinné)" hint="Např. nový singl." max={LIMITS.releaseLabel} value={release.label} onChange={(v) => onChange({ ...release, label: v })} error={msg("release.label")} wide={false} />
        <Text field="release.spotifyUrl" label="Odkaz na skladbu" hint="Zkopírujte odkaz na skladbu ze Spotify (Sdílet → Kopírovat odkaz)." max={LIMITS.url} value={release.spotifyUrl} onChange={(v) => onChange({ ...release, spotifyUrl: v })} error={msg("release.spotifyUrl")} />
        <Text field="release.previous.title" label="Předchozí singl (nepovinné)" max={LIMITS.releaseTitle} value={prev.title} onChange={(v) => setPrev({ title: v })} error={msg("release.previous.title")} wide={false} />
        <Text field="release.previous.url" label="Odkaz na předchozí singl" hint="Spotify, Apple Music nebo YouTube." max={LIMITS.url} value={prev.url} onChange={(v) => setPrev({ url: v })} error={msg("release.previous.url")} wide={false} />
        <div className="pf-actions">
          <button className="btn btn--ghost btn--sm" type="button" onClick={() => onChange(undefined)}>Odebrat písničku</button>
        </div>
      </div>
    </fieldset>
  );
}
