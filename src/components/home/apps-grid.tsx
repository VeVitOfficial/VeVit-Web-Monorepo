// Aplikace VeVit ve stylu proton.me: střídavé řádky — vlevo nadpis skupiny
// a u každé aplikace ikona, název, popis a tlačítko; vpravo velký náhled.
// Každá skupina má vlastní téma (hravá, školní, firemní, kreativní).
// Server component bez JS; nespuštěné aplikace vedou na „Připravuje se".

import type { ReactNode } from "react";
import { appById, appHref, type AppId } from "./scene-data";
import { SceneIcon } from "./scene-icon";
import { sceneStrings, type SceneStrings } from "./scene-i18n";
import { START_ICONS } from "@/components/start/start-data";
import { VEVIT_PLATINUM } from "@/lib/premium-tiers";

type Shot = "fun" | "edu" | "account" | "market" | "biz" | "creative";
type Extra = "eduSchools" | "platinum" | "studios" | "events" | "art";
type Item = AppId | Extra;

const GROUPS: readonly { key: keyof SceneStrings["groups"]; shot: Shot; items: readonly Item[] }[] = [
  { key: "tools", shot: "fun", items: ["tools", "games"] },
  { key: "edu", shot: "edu", items: ["edu", "eduSchools"] },
  { key: "account", shot: "account", items: ["account", "mail", "office"] },
  { key: "market", shot: "market", items: ["services", "search", "store"] },
  { key: "biz", shot: "biz", items: ["platinum", "studios"] },
  { key: "creative", shot: "creative", items: ["events", "art"] },
];

const CROWN = '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>';
const EXTRAS: Record<Extra, { color: string; icon: string; href: (L: string) => string }> = {
  eduSchools: { color: "#2563eb", icon: START_ICONS.school, href: (L) => `${L}/edu/skoly` },
  platinum: { color: "#aab4c4", icon: CROWN, href: () => VEVIT_PLATINUM.ctaHref },
  studios: { color: "#ef4444", icon: START_ICONS.code, href: () => "https://www.vevit.space" },
  events: { color: "#f59e0b", icon: START_ICONS.calendar, href: (L) => `${L}/events` },
  art: { color: "#ec4899", icon: START_ICONS.palette, href: () => "https://vevit.art" },
};

function RawIcon({ html, size }: { html: string; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} />
  );
}

function Skel({ w }: { w: number }) {
  return <i className="hs-sk" style={{ width: `${w}%` }} />;
}

function Win({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={className ? `hs-win ${className}` : "hs-win"}>
      <div className="hs-win-bar"><i /><i /><i /></div>
      <div className="hs-win-body">{children}</div>
    </div>
  );
}

function Blobs() {
  return (
    <>
      <i className="hs-blob b1" /><i className="hs-blob b2" /><i className="hs-blob b3" /><i className="hs-blob b4" />
    </>
  );
}

function ShotArt({ shot }: { shot: Shot }) {
  if (shot === "fun")
    return (
      <div className="hs-fun">
        <Blobs />
        <Win className="hs-win--fun">
          <div className="hs-search"><SceneIcon name="search" size={14} /><Skel w={42} /><span className="hs-chip">172</span></div>
          <div className="hs-tiles">
            {(["#ff5a5f", "#8b5cf6", "#ec4899", "#f59e0b", "#2f6bff", "#2ec4b6"] as const).map((c, i) => (
              <span key={c} className="hs-tile hs-tile--fun" style={{ ["--c" as string]: c, ["--r" as string]: `${i % 2 ? 2 : -2}deg` }}>
                <SceneIcon name={(["file", "layers", "gamepad", "sparkles", "wrench", "search"] as const)[i]} size={20} />
                <Skel w={60} />
              </span>
            ))}
          </div>
        </Win>
      </div>
    );
  if (shot === "edu")
    return (
      <div className="hs-edu">
        <div className="hs-note">
          <div className="hs-row-head"><Skel w={46} /><span className="hs-chip">+120 XP</span></div>
          <div className="hs-progress"><b /></div>
          {[80, 64, 72, 50].map((w, i) => (
            <div key={i} className="hs-line"><span className={`hs-dot${i < 2 ? " on" : ""}`} /><Skel w={w} /></div>
          ))}
        </div>
        <div className="hs-class">
          <div className="hs-avatars"><i /><i /><i /><i /></div>
          <div className="hs-bars"><b style={{ height: "42%" }} /><b style={{ height: "68%" }} /><b style={{ height: "55%" }} /><b style={{ height: "90%" }} /></div>
        </div>
        <span className="hs-sticker s1">A+</span>
        <span className="hs-sticker s2"><SceneIcon name="sparkles" size={18} /></span>
      </div>
    );
  if (shot === "account")
    return (
      <Win>
        <div className="hs-profile"><span className="hs-avatar"><SceneIcon name="user" size={26} /></span><div><Skel w={70} /><Skel w={45} /></div></div>
        <div className="hs-tiles two">
          {(["mail", "file", "graduation", "gamepad"] as const).map((n) => (
            <span key={n} className="hs-tile"><SceneIcon name={n} size={20} /><Skel w={55} /></span>
          ))}
        </div>
      </Win>
    );
  if (shot === "biz")
    return (
      <div className="hs-biz">
        <Win className="hs-win--code">
          {[[30, "#7dd3fc"], [58, "#c4b5fd"], [44, "#fca5a5"], [66, "#86efac"], [38, "#7dd3fc"]].map(([w, c], i) => (
            <div key={i} className="hs-code" style={{ paddingLeft: `${(i % 3) * 14}px` }}><i style={{ width: `${w}%`, background: c as string }} /></div>
          ))}
        </Win>
        <div className="hs-card">
          <span className="hs-card-chip" />
          <svg className="hs-card-crown" width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" dangerouslySetInnerHTML={{ __html: CROWN }} />
          <b>VeVit Platinum</b>
          <small>for Business</small>
        </div>
      </div>
    );
  if (shot === "creative")
    return (
      <div className="hs-creative">
        <Blobs />
        <div className="hs-ticket">
          <div className="hs-ticket-main"><Skel w={70} /><Skel w={45} /><div className="hs-stripes" /></div>
          <div className="hs-ticket-stub"><SceneIcon name="sparkles" size={22} /></div>
        </div>
        <div className="hs-canvas">
          <i className="p1" /><i className="p2" /><i className="p3" /><i className="p4" />
        </div>
        {Array.from({ length: 10 }, (_, i) => <span key={i} className={`hs-conf c${i}`} />)}
      </div>
    );
  return (
    <Win>
      <div className="hs-search"><SceneIcon name="search" size={14} /><Skel w={55} /><span className="hs-chip">⌘K</span></div>
      {[78, 62, 70].map((w, i) => (
        <div key={i} className="hs-line"><span className="hs-sq"><SceneIcon name={(["layers", "bag", "search"] as const)[i]} size={16} /></span><Skel w={w} /></div>
      ))}
    </Win>
  );
}

export function AppsGrid({ locale }: { locale: string }) {
  const S: SceneStrings = sceneStrings(locale);
  const L = `/${locale}`;

  const entry = (item: Item) => {
    if (item in EXTRAS) {
      const x = EXTRAS[item as Extra];
      const href = x.href(L);
      const isPlat = item === "platinum";
      const desc =
        item === "studios" ? S.studiosText : item === "events" ? S.eventsText : item === "art" ? S.artText : S.more.desc[item as "eduSchools" | "platinum"];
      return {
        id: item,
        name: S.more.names[item as Extra],
        color: x.color,
        icon: <RawIcon html={x.icon} size={22} />,
        desc,
        href,
        external: href.startsWith("http") || href.startsWith("mailto:"),
        label: isPlat ? S.more.contact : S.open,
        ghost: false,
      };
    }
    const a = appById(item)!;
    return {
      id: a.id,
      name: a.id === "tools" ? "EveryTool (VeVit Tools)" : `VeVit ${a.name}`,
      color: a.color,
      icon: <SceneIcon name={a.icon} size={22} />,
      desc: S.card[a.id],
      href: appHref(a, locale),
      external: a.href.startsWith("http"),
      label: a.live ? S.open : S.status[a.status],
      ghost: !a.live,
      tools: a.id === "tools",
    };
  };

  return (
    <div className="hs-showcase">
      {GROUPS.map((g, i) => {
        const items = g.items.map(entry);
        return (
          <div key={g.key} className={`hs-group hs-g-${g.shot}${i % 2 ? " flip" : ""}`} style={{ ["--c" as string]: items[0].color }}>
            <div className="hs-group-text">
              <h3 className="hs-group-title">{S.groups[g.key]}</h3>
              {items.map((a) => (
                <div key={a.id} className="hs-ga" style={{ ["--c" as string]: a.color }}>
                  <div className="hs-ga-head">
                    {"tools" in a && a.tools ? (
                      <span className="hs-et-mark" aria-hidden="true"><i /><i /><i /><i /></span>
                    ) : (
                      <span className="hs-app-ico" aria-hidden="true">{a.icon}</span>
                    )}
                    <span className="hs-app-name">{a.name}</span>
                  </div>
                  <p className="hs-app-desc">{a.desc}</p>
                  <a
                    className={`hs-btn${a.ghost ? " ghost" : ""}`}
                    href={a.href}
                    rel={a.external ? "noopener" : undefined}
                    target={a.href.startsWith("http") ? "_blank" : undefined}
                    data-track={`apps:${a.id}`}
                  >
                    {a.label}
                    <SceneIcon name="arrow" size={16} />
                  </a>
                </div>
              ))}
            </div>
            <div className="hs-shot" aria-hidden="true"><ShotArt shot={g.shot} /></div>
          </div>
        );
      })}
    </div>
  );
}
