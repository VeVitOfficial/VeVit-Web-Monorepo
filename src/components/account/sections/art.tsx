"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAccountApi } from "../api";
import { useSession } from "../session";
import { StateEmpty } from "../ui";
import { PortfolioEditor } from "./art-portfolio";
import type { OwnedPortfolio } from "@/lib/art/portfolio";
import {
  ART_ALLOWED_MIME,
  ART_DISCORD_URL,
  ART_MAX_FILE_BYTES,
  ART_MAX_WORK_FILES,
  ART_SITE_URL,
  ARTIST_TYPES,
  artBioTag,
  type ArtOffer,
  type ArtProfileData,
  type ArtProfileView,
} from "@/lib/art/types";

/**
 * VeVit Art (jen rank artist): stav, požadavky komunity, nabídky spolupráce a úprava
 * uměleckého profilu. Data přichází ze serveru (page.tsx), po uložení se stránka obnoví.
 * Sekce je jen česky, stejně jako celý VeVit Art.
 */

const dateFmt = new Intl.DateTimeFormat("cs-CZ", { day: "numeric", month: "numeric", year: "numeric" });
const MB = 1024 * 1024;

export function ArtSection({
  profile,
  offers,
  portfolio,
  unavailable,
}: {
  profile: ArtProfileView | null;
  offers: ArtOffer[];
  portfolio: OwnedPortfolio | null;
  unavailable: boolean;
}) {
  const router = useRouter();

  if (unavailable) {
    return (
      <div className="state-card state-card--error" data-state="error">
        <span className="state-card__icon" aria-hidden="true">!</span>
        <div>
          <strong>Data se nepodařilo načíst.</strong>
          <p>VeVit Art je teď nedostupný. Zkuste to prosím za chvíli.</p>
        </div>
        <button className="btn btn--ghost btn--sm" type="button" onClick={() => router.refresh()}>Zkusit znovu</button>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="card">
        <StateEmpty
          title="K vašemu účtu zatím nemáme umělecký profil"
          detail="Profil vzniká z přihlášky na vevit.art. Pokud jste ji posílali z jiného VeVit účtu, napište nám na info@vevit.art."
        />
        <div className="form-actions">
          <a className="btn btn--primary" href={`${ART_SITE_URL}/stat-se-umelcem`}>Vyplnit přihlášku</a>
        </div>
      </div>
    );
  }

  return (
    <>
      <StatusCard profile={profile} portfolioNick={portfolio?.nick ?? null} />
      <OffersCard profile={profile} offers={offers} />
      {portfolio && <PortfolioEditor key={portfolio.updatedAt} portfolio={portfolio} />}
      <ProfileForm profile={profile} />
    </>
  );
}

// Rank artist účet dostane hned po odeslání přihlášky, proto sekci vidí i ti, o kom se teprve rozhoduje.
const STATUS: Record<ArtProfileView["status"], { label: string; badge: string; detail: (date: string) => string }> = {
  pending: {
    label: "Posuzujeme",
    badge: "badge",
    detail: (date) => `Přihlášku jste poslali ${date}. Ozveme se vám na e-mail.`,
  },
  accepted: { label: "Umělec", badge: "badge badge--ok", detail: (date) => `Člen VeVit Art od ${date}.` },
  rejected: {
    label: "Nepřijato",
    badge: "badge",
    detail: () => "Přihlášku jsme tentokrát nepřijali. Podrobnosti máte v e-mailu.",
  },
};

/** `portfolioNick`: portfolio z databáze, které umělec upravuje; jeho veřejná adresa je vevit.art/<nick>. */
function StatusCard({ profile, portfolioNick }: { profile: ArtProfileView; portfolioNick: string | null }) {
  const tag = artBioTag(profile.data.typy);
  const portfolioUrl = portfolioNick ? `${ART_SITE_URL}/${portfolioNick}` : null;
  const [copied, setCopied] = useState<"tag" | "link" | null>(null);
  const { showToast } = useSession();

  async function copy(text: string, which: "tag" | "link") {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(which);
      window.setTimeout(() => setCopied(null), 2500);
    } catch {
      showToast("Text se nepodařilo zkopírovat.", "error");
    }
  }

  return (
    <section className="card" aria-labelledby="artStatusTitle">
      <div className="card-heading card-heading--split">
        <div>
          <h2 id="artStatusTitle">{profile.data.nick}</h2>
          <p>{STATUS[profile.status].detail(dateFmt.format(new Date(profile.createdAt)))}</p>
        </div>
        <span className={STATUS[profile.status].badge}>{STATUS[profile.status].label}</span>
      </div>
      <div className="rows">
        <div className="row">
          <div>
            <div className="row-title">Portfolio</div>
            <div className="row-sub">
              {portfolioUrl ? (
                <a className="link-quiet" href={portfolioUrl}>{`vevit.art/${portfolioNick}`}</a>
              ) : profile.publicNick ? (
                <a className="link-quiet" href={`${ART_SITE_URL}/artist?nick=${encodeURIComponent(profile.publicNick)}`}>
                  {`vevit.art/artist?nick=${profile.publicNick}`}
                </a>
              ) : (
                "Portfolio pro vás připravujeme. Jakmile bude hotové, objeví se tady."
              )}
            </div>
          </div>
        </div>
        <div className="row">
          <div>
            <div className="row-title">Discord komunita</div>
            <div className="row-sub">Novinky a domluva s ostatními umělci.</div>
          </div>
          <a className="btn btn--ghost btn--sm" href={ART_DISCORD_URL} target="_blank" rel="noopener noreferrer">
            Připojit se<span className="sr-only"> (otevře se v novém okně)</span>
          </a>
        </div>
        <div className="row">
          <div>
            <div className="row-title">Text do bia</div>
            <div className="row-sub">Přidejte si ho na svůj umělecký profil (Instagram, TikTok, Spotify…).</div>
            <code className="art-bio">{tag}</code>
          </div>
          <button className="btn btn--ghost btn--sm" type="button" onClick={() => copy(tag, "tag")} aria-live="polite">
            {copied === "tag" ? "Zkopírováno" : "Zkopírovat"}
          </button>
        </div>
        <div className="row">
          <div>
            <div className="row-title">Odkaz na portfolio</div>
            {portfolioUrl ? (
              <>
                <div className="row-sub">
                  Dejte si ho jako odkaz na svém uměleckém profilu (odkaz v biu na Instagramu, TikToku, Spotify…).
                </div>
                <code className="art-bio">{`vevit.art/${portfolioNick}`}</code>
              </>
            ) : (
              <div className="row-sub">
                Až bude vaše portfolio hotové, dejte si odkaz na něj jako odkaz na svém uměleckém profilu (Instagram,
                TikTok, Spotify…). Adresa se objeví tady.
              </div>
            )}
          </div>
          {portfolioUrl && (
            <button
              className="btn btn--ghost btn--sm"
              type="button"
              onClick={() => copy(portfolioUrl, "link")}
              aria-live="polite"
            >
              {copied === "link" ? "Zkopírováno" : "Zkopírovat"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function OffersCard({ profile, offers }: { profile: ArtProfileView; offers: ArtOffer[] }) {
  return (
    <section className="card" aria-labelledby="artOffersTitle">
      <div className="card-heading">
        <div>
          <h2 id="artOffersTitle">Nabídky spolupráce</h2>
          <p>Poptávky od firem a dotazy z vašeho portfolia na vevit.art.</p>
        </div>
      </div>
      {!profile.publicNick ? (
        <StateEmpty title="Zatím bez nabídek" detail="Nabídky se tu objeví, jakmile propojíme váš účet s portfoliem na vevit.art." />
      ) : offers.length === 0 ? (
        <StateEmpty title="Zatím bez nabídek" detail="Jakmile vám někdo napíše, najdete to tady." />
      ) : (
        <ul className="rows art-offers">
          {offers.map((o) => (
            <li className="row art-offer" key={o.id}>
              <div>
                <div className="row-title">
                  {o.company || o.contact_name}
                  <span className="badge badge--purple">{o.source === "partner" ? o.collab_type || "Spolupráce" : "Dotaz z portfolia"}</span>
                </div>
                <div className="row-sub">{dateFmt.format(new Date(o.created_at))}</div>
                <p className="art-offer__message">{o.message}</p>
                <div className="row-sub">
                  {o.company ? `${o.contact_name} · ` : ""}
                  <a className="link-quiet" href={`mailto:${o.contact_email}`}>{o.contact_email}</a>
                  {o.phone ? ` · ${o.phone}` : ""}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

type PickedFile = { file: File; kind: "profile" | "work" };

function checkFiles(files: File[], max: number): string | null {
  if (files.length > max) return `Vyberte nejvýš ${max} ${max === 1 ? "soubor" : "souborů"}.`;
  for (const f of files) {
    if (!(f.type in ART_ALLOWED_MIME)) return `Soubor „${f.name}“ má nepodporovaný formát.`;
    if (f.size > ART_MAX_FILE_BYTES) return `Soubor „${f.name}“ je větší než ${ART_MAX_FILE_BYTES / MB} MB.`;
  }
  return null;
}

function ProfileForm({ profile }: { profile: ArtProfileView }) {
  const run = useAccountApi();
  const router = useRouter();
  const { user, showToast } = useSession();
  const d = profile.data;
  const [types, setTypes] = useState<string[]>(d.typy);
  const [photo, setPhoto] = useState<File[]>([]);
  const [works, setWorks] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [progress, setProgress] = useState("");
  const firstTypeRef = useRef<HTMLInputElement>(null);
  const v = (key: keyof ArtProfileData) => {
    const value = d[key];
    return typeof value === "string" ? value : "";
  };

  function onFiles(kind: "profile" | "work", list: FileList | null) {
    const files = Array.from(list ?? []);
    const err = checkFiles(files, kind === "profile" ? 1 : ART_MAX_WORK_FILES);
    setFileError(err);
    if (err) return;
    if (kind === "profile") setPhoto(files);
    else setWorks(files);
  }

  async function uploadFiles(): Promise<{ applicationId: string | null; files: { path: string; name: string; kind: string }[] }> {
    const all: PickedFile[] = [...photo.map((file) => ({ file, kind: "profile" as const })), ...works.map((file) => ({ file, kind: "work" as const }))];
    if (all.length === 0) return { applicationId: null, files: [] };
    const { applicationId, uploads } = await run<{ applicationId: string; uploads: { path: string; signedUrl: string }[] }>(
      "art/upload",
      { method: "POST", body: { files: all.map(({ file, kind }) => ({ kind, type: file.type, size: file.size })) } },
    );
    for (let i = 0; i < all.length; i++) {
      setProgress(`Nahrávám soubory (${i + 1}/${all.length})…`);
      const res = await fetch(uploads[i].signedUrl, {
        method: "PUT",
        headers: { "Content-Type": all[i].file.type, "x-upsert": "false" },
        body: all[i].file,
      });
      if (!res.ok) throw new Error("Soubor se nepodařilo nahrát. Zkuste to prosím znovu.");
    }
    return { applicationId, files: all.map(({ file, kind }, i) => ({ path: uploads[i].path, name: file.name, kind })) };
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    const form = event.currentTarget;
    if (types.length === 0) {
      firstTypeRef.current?.setCustomValidity("Zaškrtněte alespoň jeden obor.");
      firstTypeRef.current?.reportValidity();
      return;
    }
    if (fileError || !form.reportValidity()) return;
    const fd = new FormData(form);
    const text = (name: string) => String(fd.get(name) ?? "");
    setSaving(true);
    try {
      const uploaded = await uploadFiles();
      setProgress("Ukládám změny…");
      await run("art/profile", {
        method: "PUT",
        body: {
          nick: text("nick"), jmeno: text("jmeno"), lokalita: text("lokalita"), discord: text("discord"),
          typy: types, jiny_obor: text("jiny_obor"), styl: text("styl"),
          kratce: text("kratce"), o_mne: text("o_mne"), jak_tvorim: text("jak_tvorim"),
          zkusenosti: text("zkusenosti"), plany: text("plany"),
          instagram: text("instagram"), tiktok: text("tiktok"), youtube: text("youtube"),
          spotify: text("spotify"), dalsi_odkazy: text("dalsi_odkazy"),
          applicationId: uploaded.applicationId, files: uploaded.files,
        },
      });
      showToast("Změny jsme uložili a dali o nich vědět týmu VeVit Art.");
      setPhoto([]);
      setWorks([]);
      form.querySelectorAll<HTMLInputElement>('input[type="file"]').forEach((input) => (input.value = ""));
      router.refresh();
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Změny se nepodařilo uložit.", "error");
    } finally {
      setSaving(false);
      setProgress("");
    }
  }

  return (
    <form className="card profile-form" onSubmit={save} aria-busy={saving}>
      <div className="card-heading">
        <div>
          <h2>Umělecký profil</h2>
          <p>Podle těchto údajů připravujeme vaše portfolio na vevit.art. Pole bez „nepovinné“ jsou povinná.</p>
        </div>
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="artNick">Umělecké jméno</label>
          <input id="artNick" className="input" name="nick" maxLength={80} required defaultValue={v("nick")} />
        </div>
        <div className="form-field">
          <label htmlFor="artName">Jméno a příjmení</label>
          <input id="artName" className="input" name="jmeno" maxLength={120} autoComplete="name" required defaultValue={v("jmeno")} />
        </div>
        <div className="form-field">
          <label htmlFor="artEmail">E-mail</label>
          <input id="artEmail" className="input input--mono" type="email" readOnly value={String(user.email ?? "")} aria-describedby="artEmailHint" />
          <span className="field-hint" id="artEmailHint">E-mail VeVit účtu, změníte ho v sekci Profil.</span>
        </div>
        <div className="form-field">
          <label htmlFor="artLocation">Odkud jste</label>
          <input id="artLocation" className="input" name="lokalita" maxLength={120} required defaultValue={v("lokalita")} />
        </div>
        <div className="form-field form-field--wide">
          <label htmlFor="artDiscord">Přezdívka na Discordu (nepovinné)</label>
          <input id="artDiscord" className="input" name="discord" maxLength={60} defaultValue={v("discord")} />
        </div>

        <fieldset className="form-field form-field--wide art-fieldset">
          <legend>Obory (1 až 6)</legend>
          <div className="art-types">
            {ARTIST_TYPES.map((type, i) => (
              <label className="settings-toggle" key={type.id}>
                <input
                  ref={i === 0 ? firstTypeRef : undefined}
                  type="checkbox"
                  value={type.id}
                  checked={types.includes(type.id)}
                  onChange={(event) => {
                    firstTypeRef.current?.setCustomValidity("");
                    const checked = event.target.checked;
                    setTypes((prev) => (checked ? [...prev, type.id] : prev.filter((t) => t !== type.id)));
                  }}
                />
                <span>{type.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {types.includes("other") && (
          <div className="form-field form-field--wide">
            <label htmlFor="artOther">Jaký jiný obor?</label>
            <input id="artOther" className="input" name="jiny_obor" maxLength={60} required defaultValue={v("jiny_obor")} />
          </div>
        )}
        <div className="form-field form-field--wide">
          <label htmlFor="artStyle">Styl nebo žánr</label>
          <input id="artStyle" className="input" name="styl" maxLength={120} required defaultValue={v("styl")} />
        </div>
        <div className="form-field form-field--wide">
          <label htmlFor="artShort">Krátké představení</label>
          <input id="artShort" className="input" name="kratce" maxLength={220} required defaultValue={v("kratce")} aria-describedby="artShortHint" />
          <span className="field-hint" id="artShortHint">Objeví se v úvodu portfolia, max. 220 znaků.</span>
        </div>
        <div className="form-field form-field--wide">
          <label htmlFor="artAbout">O mně</label>
          <textarea id="artAbout" className="input" name="o_mne" rows={6} maxLength={3000} required defaultValue={v("o_mne")} />
        </div>
        <div className="form-field form-field--wide">
          <label htmlFor="artHow">Jak tvořím (nepovinné)</label>
          <textarea id="artHow" className="input" name="jak_tvorim" rows={4} maxLength={2000} defaultValue={v("jak_tvorim")} />
        </div>
        <div className="form-field form-field--wide">
          <label htmlFor="artExp">Zkušenosti (nepovinné)</label>
          <textarea id="artExp" className="input" name="zkusenosti" rows={4} maxLength={2000} defaultValue={v("zkusenosti")} />
        </div>
        <div className="form-field form-field--wide">
          <label htmlFor="artPlans">Plány (nepovinné)</label>
          <textarea id="artPlans" className="input" name="plany" rows={3} maxLength={2000} defaultValue={v("plany")} />
        </div>
        <div className="form-field">
          <label htmlFor="artIg">Instagram (nepovinné)</label>
          <input id="artIg" className="input" name="instagram" maxLength={300} defaultValue={v("instagram")} />
        </div>
        <div className="form-field">
          <label htmlFor="artTt">TikTok (nepovinné)</label>
          <input id="artTt" className="input" name="tiktok" maxLength={300} defaultValue={v("tiktok")} />
        </div>
        <div className="form-field">
          <label htmlFor="artYt">YouTube (nepovinné)</label>
          <input id="artYt" className="input" name="youtube" maxLength={300} defaultValue={v("youtube")} />
        </div>
        <div className="form-field">
          <label htmlFor="artSp">Spotify (nepovinné)</label>
          <input id="artSp" className="input" name="spotify" maxLength={300} defaultValue={v("spotify")} />
        </div>
        <div className="form-field form-field--wide">
          <label htmlFor="artLinks">Další odkazy (nepovinné)</label>
          <textarea id="artLinks" className="input" name="dalsi_odkazy" rows={3} maxLength={1000} defaultValue={v("dalsi_odkazy")} />
        </div>

        <div className="form-field form-field--wide">
          <span className="art-label">Soubory</span>
          {profile.files.length > 0 ? (
            <ul className="rows">
              {profile.files.map((f) => (
                <li className="row" key={f.path}>
                  <span className="row-title">{f.name}</span>
                  <span className="row-sub">{f.kind === "profile" ? "profilová fotka" : "ukázka"}</span>
                </li>
              ))}
            </ul>
          ) : (
            <span className="field-hint">Zatím žádné soubory.</span>
          )}
          <span className="field-hint">Nová profilová fotka nahradí stávající, nové ukázky se přidají. Smazání souboru zařídíme na info@vevit.art.</span>
        </div>
        <div className="form-field">
          <label htmlFor="artPhoto">Nová profilová fotka (nepovinné)</label>
          <input id="artPhoto" className="input" type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={(e) => onFiles("profile", e.target.files)} />
        </div>
        <div className="form-field">
          <label htmlFor="artWorks">Další ukázky (nepovinné)</label>
          <input id="artWorks" className="input" type="file" multiple accept={Object.keys(ART_ALLOWED_MIME).join(",")} onChange={(e) => onFiles("work", e.target.files)} />
          <span className="field-hint">Obrázky, PDF nebo zvuk, každý max. 10 MB.</span>
        </div>
        {fileError && <p className="field-message form-field--wide" role="alert">{fileError}</p>}
      </div>

      <div className="form-actions">
        <span className="field-hint" aria-live="polite">{progress}</span>
        <button className="btn btn--primary" type="submit" disabled={saving}>{saving ? "Ukládám…" : "Uložit změny"}</button>
      </div>
    </form>
  );
}
