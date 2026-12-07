// Sestaví klientské prezentace VeVit Events (6× PDF, 8 slidů 16:9) a náhledy
// obálek pro landing page /events:
//   node scripts/events-pdf/build.mjs
// Výstup: public/events/<slug>.pdf + public/events/<slug>.webp
// Obsah je v decks.mjs, vzhled v tomto souboru (HTML → Chromium → PDF).
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import { chromium } from "playwright-core";
import sharp from "sharp";
import { APPROACH, AUDIENCE_NOTE, CHANGE_NOTE, CONTACT, DECKS, INTRO, TRANSPARENCY } from "./decks.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, "../../public/events");
mkdirSync(outDir, { recursive: true });
const fontsCss = readFileSync(join(here, "fonts.css"), "utf8");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const nb = (s) => esc(s).replace(/ ([a-zA-ZáéíóúůýčďěňřšťžÁÉÍÓÚŮÝČĎĚŇŘŠŤŽ]) /g, " $1&nbsp;"); // předložky na konci řádku

const CHECK = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
const VMARK = '<svg viewBox="0 0 44 44" width="34" height="34"><path d="M5 8h8l9 22 9-22h8L26 36h-8L5 8Z" fill="currentColor"/><path d="M14 8h7l5 12-4 8-8-20Z" fill="#b8ddae"/></svg>';
const pad = (n) => String(n).padStart(2, "0");

const CSS = `
${fontsCss}
@page { size: 1280px 720px; margin: 0 }
* { box-sizing: border-box; margin: 0; padding: 0 }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact }
body { font-family: "DM Sans", system-ui, sans-serif; color: var(--ink); background: #fff }
:root { --ink: #0f1a12; --deep: #16301a; --green: #3b8538; --mint: #b8ddae; --paper: #f6f5f0; --paper2: #ebeae3; --muted: #4b524a }
.slide { position: relative; width: 1280px; height: 720px; overflow: hidden; break-after: page; page-break-after: always; background: var(--paper) }
.slide:last-child { break-after: auto; page-break-after: auto }
h1, h2, h3, .disp { font-family: "Space Grotesk", "DM Sans", sans-serif; letter-spacing: -0.02em }
.dark { background: var(--ink); color: #f3f6f1 }
.deep { background: var(--deep); color: #f3f6f1 }
.pad { position: absolute; inset: 0; padding: 56px 72px 64px; display: flex; flex-direction: column }
.eyebrow { font: 600 15px/1 "Space Grotesk", sans-serif; letter-spacing: .22em; text-transform: uppercase; color: var(--accent); margin-bottom: 18px; display: flex; align-items: center; gap: 12px }
.eyebrow::before { content: ""; width: 34px; height: 3px; border-radius: 2px; background: var(--accent) }
h2 { font-size: 50px; line-height: 1.04; font-weight: 700; max-width: 980px; text-wrap: balance }
.lead { font-size: 21px; line-height: 1.5; color: var(--muted); max-width: 900px; margin-top: 16px; text-wrap: pretty }
.dark .lead, .deep .lead { color: #b9c6b8 }
.foot { position: absolute; left: 72px; right: 72px; bottom: 26px; display: flex; justify-content: space-between; font: 500 13px/1 "Space Grotesk", sans-serif; letter-spacing: .08em; color: #8a928a }
.dark .foot, .deep .foot { color: #7f8f7f }
.foot b { color: var(--ink); font-weight: 700 } .dark .foot b, .deep .foot b { color: #e8efe6 }
.foot span:first-child { display: flex; align-items: center; gap: 8px }
.foot svg { width: 18px; height: 18px }

/* 1 · obálka */
.cover { background: radial-gradient(90% 120% at 85% -10%, #1f3d24 0%, var(--ink) 62%) }
.beam { position: absolute; top: -40px; width: 460px; height: 900px; transform-origin: 50% 0; background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 55%, transparent), transparent 78%); clip-path: polygon(46% 0, 54% 0, 100% 100%, 0 100%); filter: blur(2px); opacity: .5 }
.beam.b1 { left: 520px; transform: rotate(-26deg) } .beam.b2 { left: 700px; transform: rotate(4deg); opacity: .32 } .beam.b3 { left: 860px; transform: rotate(30deg); opacity: .42 }
.ring { position: absolute; border-radius: 50%; border: 2px solid rgba(184, 221, 174, .28) }
.cover .top { position: absolute; left: 72px; right: 72px; top: 52px; display: flex; justify-content: space-between; align-items: center; z-index: 2 }
.logo { display: flex; align-items: center; gap: 12px; font: 700 26px/1 "Space Grotesk", sans-serif; color: #fff; letter-spacing: -.01em } .logo em { font-style: normal; font-weight: 500; color: var(--mint); font-size: 22px }
.logo svg { color: #fff }
.tag { font: 600 14px/1 "Space Grotesk", sans-serif; letter-spacing: .22em; text-transform: uppercase; color: var(--mint) }
.cover .mid { position: absolute; left: 72px; bottom: 120px; width: 860px; z-index: 2 }
.cover h1 { font-size: 78px; line-height: 1; font-weight: 700; color: #fff; text-wrap: balance }
.cover h1 span { color: var(--accent) }
.cover .sub { font: 500 30px/1.25 "Space Grotesk", sans-serif; margin-top: 26px; color: #e5ece3; letter-spacing: -.01em; max-width: 800px; text-wrap: balance }
.cover .tagline { font-size: 19px; margin-top: 16px; color: #aebdad; max-width: 760px }
.cover .bar { width: 120px; height: 5px; border-radius: 3px; background: var(--accent); margin-top: 32px }
.cover .num { position: absolute; right: 72px; bottom: 96px; font: 700 168px/1 "Space Grotesk", sans-serif; letter-spacing: -.06em; color: transparent; -webkit-text-stroke: 2px color-mix(in srgb, var(--accent) 70%, transparent); z-index: 2 }
.cover .num small { font-size: 34px; letter-spacing: 0; -webkit-text-stroke: 0; color: #7f8f7f; margin-left: 6px }
.cover .base { position: absolute; left: 72px; right: 72px; bottom: 36px; display: flex; justify-content: space-between; font: 500 13px/1 "Space Grotesk", sans-serif; letter-spacing: .14em; text-transform: uppercase; color: #7f8f7f; z-index: 2 }

/* 2 · představení */
.intro .cols { display: grid; grid-template-columns: 1.05fr 1fr; gap: 56px; margin-top: 30px; flex: 1 }
.intro p.body { font-size: 22px; line-height: 1.55; color: #2a322b; text-wrap: pretty }
.intro h3.sm { font: 600 14px/1 "Space Grotesk", sans-serif; letter-spacing: .2em; text-transform: uppercase; color: var(--accent); margin: 30px 0 14px }
.pills { display: flex; flex-wrap: wrap; gap: 10px }
.pill { display: inline-flex; align-items: center; gap: 10px; padding: 11px 18px 11px 14px; border-radius: 999px; background: #fff; border: 1.5px solid #dcdad0; font-size: 18px; font-weight: 500 }
.pill i { display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: var(--accent); color: #fff } .pill svg { width: 14px; height: 14px }
.aud { border-radius: 26px; padding: 34px 36px; background: var(--ink); color: #eef3ec; position: relative; overflow: hidden; align-self: start }
.aud::after { content: ""; position: absolute; right: -60px; top: -60px; width: 200px; height: 200px; border-radius: 50%; border: 2px solid color-mix(in srgb, var(--accent) 55%, transparent) }
.aud h3 { font-size: 27px; line-height: 1.15; font-weight: 700; margin-bottom: 12px }
.aud .al { font-size: 18px; line-height: 1.5; color: #b9c6b8 }
.aud ul { list-style: none; margin: 20px 0 18px; display: grid; gap: 12px }
.aud li { display: flex; gap: 12px; align-items: center; font-size: 19px; font-weight: 500 } .aud li svg { color: var(--accent); flex: none }
.aud .note { font-size: 14.5px; line-height: 1.5; color: #8fa08e; border-top: 1px solid rgba(255,255,255,.14); padding-top: 14px }

/* 3 · smysl */
.goal h2 { color: #fff } .goal .cards { margin-top: auto; display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px }
.gcard { position: relative; border-radius: 24px; padding: 28px 28px 30px; background: rgba(255,255,255,.055); border: 1px solid rgba(255,255,255,.1); overflow: hidden }
.gcard::before { content: ""; position: absolute; left: 0; top: 0; right: 0; height: 5px; background: var(--accent) }
.gcard .n { font: 700 54px/1 "Space Grotesk", sans-serif; color: var(--accent); letter-spacing: -.04em; margin-bottom: 18px }
.gcard h3 { font-size: 26px; line-height: 1.15; font-weight: 700; margin-bottom: 10px; color: #fff } .gcard p { font-size: 18px; line-height: 1.5; color: #b9c6b8 }
.goal .glow { position: absolute; right: -120px; top: -140px; width: 520px; height: 520px; border-radius: 50%; background: radial-gradient(closest-side, color-mix(in srgb, var(--accent) 40%, transparent), transparent) }

/* 4 · služby */
.grid4 { margin-top: 30px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; flex: 1; align-content: start }
.card { border-radius: 20px; background: #fff; border: 1.5px solid #e1dfd5; padding: 20px 20px 22px; display: flex; flex-direction: column; gap: 8px }
.card .bn { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 12px; background: var(--accent); color: #fff; font: 700 17px/1 "Space Grotesk", sans-serif; margin-bottom: 6px }
.card:nth-child(4n+2) .bn { border-radius: 50% } .card:nth-child(4n+3) .bn { transform: rotate(8deg) } .card:nth-child(4n) .bn { border-radius: 50% 12px }
.card h3 { font-size: 20px; line-height: 1.15; font-weight: 700 } .card p { font-size: 16px; line-height: 1.45; color: var(--muted) }

/* 5 · průběh */
.proc h2 { color: #fff } .steps { margin-top: 40px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px 26px; flex: 1; align-content: start }
.step { position: relative; display: grid; grid-template-columns: 62px 1fr; gap: 18px; padding: 22px 22px 24px; border-radius: 22px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.1) }
.step .c { display: grid; place-items: center; width: 62px; height: 62px; border-radius: 50%; background: var(--accent); color: var(--ink); font: 700 28px/1 "Space Grotesk", sans-serif }
.step h3 { font-size: 23px; font-weight: 700; margin: 4px 0 8px; color: #fff } .step p { font-size: 17px; line-height: 1.45; color: #c2cfc0 }
.callout { margin-top: auto; display: flex; align-items: center; gap: 14px; padding: 16px 22px; border-radius: 16px; background: rgba(184, 221, 174, .13); border: 1px solid rgba(184, 221, 174, .3); font-size: 18px; color: #e5ece3 }
.callout i { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--accent); color: var(--ink); font: 700 16px/1 "Space Grotesk", sans-serif; font-style: normal; flex: none }
.callout.light { background: #fff; border: 1.5px solid #dcdad0; color: #2a322b }

/* 6 · specifika / typy */
.spec .list { margin-top: 28px; display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px 22px; align-content: start; flex: 1 }
.spec .it { display: grid; grid-template-columns: 38px 1fr; gap: 16px; padding: 16px 20px; border-radius: 18px; background: #fff; border: 1.5px solid #e1dfd5; align-items: start }
.spec .it i { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 50%; background: color-mix(in srgb, var(--accent) 18%, #fff); color: color-mix(in srgb, var(--accent) 70%, #000) } .spec .it svg { width: 20px; height: 20px }
.spec .it h3 { font-size: 20px; line-height: 1.15; font-weight: 700 } .spec .it p { font-size: 16px; line-height: 1.4; color: var(--muted); margin-top: 4px }
.spec:not(.dense) .list { grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 36px; align-content: stretch; padding-bottom: 14px }
.spec:not(.dense) .it { grid-template-columns: 1fr; gap: 18px; padding: 28px 28px 30px; border-radius: 24px; align-content: start }
.spec:not(.dense) .it i { width: 54px; height: 54px; border-radius: 16px } .spec:not(.dense) .it svg { width: 26px; height: 26px }
.spec:not(.dense) .it h3 { font-size: 25px } .spec:not(.dense) .it p { font-size: 18px; line-height: 1.5; margin-top: 8px }
.spec:not(.dense) .it:nth-child(3n+2) i { border-radius: 50% }
.spec.dense .list { align-content: stretch; grid-auto-rows: 1fr; gap: 16px 22px; margin-top: 30px; padding-bottom: 14px }
.spec.dense .it { padding: 16px 22px; align-items: center } .spec.dense .it h3 { font-size: 22px } .spec.dense .it p { font-size: 17px }
.types { margin-top: 26px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; align-content: start }
.slide .callout.light.after-types { margin-top: 18px }
.tcard { border-radius: 22px; padding: 18px 22px 20px; background: #fff; border: 1.5px solid #e1dfd5; display: flex; flex-direction: column; gap: 10px }
.tcard .l { font: 700 34px/1 "Space Grotesk", sans-serif; letter-spacing: -.04em; color: var(--accent) }
.tcard:nth-child(even) { background: var(--ink); border-color: var(--ink); color: #fff } .tcard:nth-child(even) p { color: #b9c6b8 }
.tcard h3 { font-size: 23px; line-height: 1.15; font-weight: 700 } .tcard p { font-size: 17px; line-height: 1.45; color: var(--muted) }

/* 7 · transparentnost */
.tr .g2 { margin-top: 26px; display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px 20px }
.tr .tc { border-radius: 22px; padding: 22px 26px 24px; background: #fff; border: 1.5px solid #e1dfd5; display: grid; gap: 8px }
.tr .tc h3 { display: flex; align-items: center; gap: 12px; font-size: 22px; font-weight: 700 } .tr .tc h3 b { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 10px; background: var(--accent); color: #fff; font: 700 15px/1 "Space Grotesk", sans-serif }
.tr .tc p { font-size: 17px; line-height: 1.45; color: #2a322b }
.tr .legal { margin-top: 14px; font-size: 14.5px; color: #6b736b }

/* 8 · kontakt */
.contact { background: radial-gradient(80% 110% at 0% 110%, #1f3d24 0%, var(--ink) 60%) }
.contact h2 { font-size: 64px; color: #fff; max-width: 900px } .contact .lead { font-size: 23px; max-width: 760px }
.cgrid { margin-top: auto; display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px }
.ccard { border-radius: 20px; padding: 20px 22px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.14) }
.ccard small { display: block; font: 600 12px/1 "Space Grotesk", sans-serif; letter-spacing: .2em; text-transform: uppercase; color: var(--accent); margin-bottom: 10px }
.ccard b { font: 700 21px/1.2 "Space Grotesk", sans-serif; color: #fff; letter-spacing: -.01em }
.contact .fine { margin-top: 22px; font-size: 13.5px; line-height: 1.5; color: #7f8f7f }
`;

const foot = (i, total = 8) =>
  `<div class="foot"><span>${VMARK}<b>VeVit Events</b></span><span>${i} / ${total}</span></div>`;

function slides(d, idx) {
  const n = DECKS.length;
  const s = [];
  // 1 obálka
  const [first, ...rest] = d.title.split(" ");
  const titleHtml = rest.length ? `${nb(first)} <span>${nb(rest.join(" "))}</span>` : `<span>${nb(first)}</span>`;
  s.push(`<section class="slide cover">
    <i class="beam b1"></i><i class="beam b2"></i><i class="beam b3"></i>
    <i class="ring" style="width:560px;height:560px;right:-120px;top:-170px"></i><i class="ring" style="width:340px;height:340px;right:60px;top:-60px"></i>
    <div class="top"><div class="logo">${VMARK}<span>VeVit <em>Events</em></span></div><div class="tag">Klientská prezentace</div></div>
    <div class="mid"><h1>${titleHtml}</h1><p class="sub">${nb(d.subtitle)}</p><p class="tagline">${nb(d.tagline)}</p><div class="bar"></div></div>
    <div class="num">${pad(idx + 1)}<small>/ ${pad(n)}</small></div>
    <div class="base"><span>Praha a okolí · Česká republika</span><span>${CONTACT.web}</span></div>
  </section>`);
  // 2 představení
  s.push(`<section class="slide intro"><div class="pad">
    <div class="eyebrow">Představení</div><h2>Představení a cílový klient</h2>
    <div class="cols"><div>
      <p class="body">${nb(INTRO)}</p>
      <h3 class="sm">Náš přístup</h3>
      <div class="pills">${APPROACH.map((a) => `<span class="pill"><i>${CHECK}</i>${nb(a)}</span>`).join("")}</div>
    </div>
    <aside class="aud"><h3>Komu je prezentace určena</h3><p class="al">${nb(d.audienceLead)}</p>
      <ul>${d.audience.map((a) => `<li>${CHECK}${nb(a)}</li>`).join("")}</ul><p class="note">${nb(AUDIENCE_NOTE)}</p></aside></div>
  </div>${foot(2)}</section>`);
  // 3 smysl
  s.push(`<section class="slide dark goal"><i class="glow"></i><div class="pad">
    <div class="eyebrow">${esc(d.goal.eyebrow)}</div><h2>${nb(d.goal.title)}</h2><p class="lead">${nb(d.goal.lead)}</p>
    <div class="cards">${d.goal.cards.map((c, i) => `<div class="gcard"><div class="n">${pad(i + 1)}</div><h3>${nb(c.t)}</h3><p>${nb(c.d)}</p></div>`).join("")}</div>
  </div>${foot(3)}</section>`);
  // 4 služby
  s.push(`<section class="slide"><div class="pad">
    <div class="eyebrow">Služby</div><h2>${nb(d.servicesTitle)}</h2><p class="lead">${nb(d.servicesLead)}</p>
    <div class="grid4">${d.services.map((c, i) => `<div class="card"><div class="bn">${pad(i + 1)}</div><h3>${nb(c.t)}</h3><p>${nb(c.d)}</p></div>`).join("")}</div>
  </div>${foot(4)}</section>`);
  // 5 průběh
  s.push(`<section class="slide deep proc"><div class="pad">
    <div class="eyebrow">Průběh spolupráce</div><h2>Jak probíhá spolupráce</h2>
    <div class="steps">${d.process.map((c, i) => `<div class="step"><div class="c">${i + 1}</div><div><h3>${nb(c.t)}</h3><p>${nb(c.d)}</p></div></div>`).join("")}</div>
    <div class="callout"><i>i</i>${nb(CHANGE_NOTE)}</div>
  </div>${foot(5)}</section>`);
  // 6 specifika / typy akcí
  if (d.specificsKind === "types") {
    s.push(`<section class="slide"><div class="pad">
      <div class="eyebrow">${esc(d.specifics.eyebrow)}</div><h2>${nb(d.specifics.title)}</h2>
      <div class="types">${d.specifics.items.map((c, i) => `<div class="tcard"><div class="l">${"ABCDEF"[i]}</div><h3>${nb(c.t)}</h3><p>${nb(c.d)}</p></div>`).join("")}</div>
      <div class="callout light after-types"><i>↗</i>${nb(d.specifics.lead)}</div>
    </div>${foot(6)}</section>`);
  } else {
    const dense = d.specifics.items.length > 6;
    s.push(`<section class="slide spec${dense ? " dense" : ""}"><div class="pad">
      <div class="eyebrow">${esc(d.specifics.eyebrow)}</div><h2>${nb(d.specifics.title)}</h2>
      <div class="list">${d.specifics.items.map((c) => `<div class="it"><i>${CHECK}</i><div><h3>${nb(c.t)}</h3><p>${nb(c.d)}</p></div></div>`).join("")}</div>
    </div>${foot(6)}</section>`);
  }
  // 7 transparentnost
  s.push(`<section class="slide tr"><div class="pad">
    <div class="eyebrow">Transparentní spolupráce</div><h2>Jasná pravidla od začátku</h2>
    <div class="g2">${TRANSPARENCY.cards.map((c, i) => `<div class="tc"><h3><b>${"ABCD"[i]}</b>${esc(c.t)}</h3>${c.d.map((p) => `<p>${nb(p)}</p>`).join("")}</div>`).join("")}</div>
    <div class="callout light" style="margin-top:20px"><i>i</i>${nb(TRANSPARENCY.note)}</div>
    <p class="legal">${nb(TRANSPARENCY.legal)}</p>
  </div>${foot(7)}</section>`);
  // 8 kontakt
  s.push(`<section class="slide contact dark"><div class="pad">
    <div class="eyebrow">Kontakt</div><h2>${nb(d.contactTitle)}</h2><p class="lead">${nb(d.contactLead)}</p>
    <div class="cgrid">
      <div class="ccard"><small>E-mail</small><b>${CONTACT.email}</b></div><div class="ccard"><small>IČO</small><b>${CONTACT.ico}</b></div>
      <div class="ccard"><small>Web</small><b>${CONTACT.web}</b></div><div class="ccard"><small>Působnost</small><b>${nb(CONTACT.area)}</b></div>
    </div>
    <p class="fine">${nb(CONTACT.legal)}</p>
  </div></section>`);
  return s.join("\n");
}

const executablePath = process.env.CHROME_PATH ?? "/usr/bin/chromium";
const browser = await chromium.launch({
  executablePath: existsSync(executablePath) ? executablePath : chromium.executablePath(),
  args: ["--no-sandbox"],
});
const tmp = join(here, "_deck.html");
let problems = 0;
try {
  for (const [idx, d] of DECKS.entries()) {
    const html = `<!doctype html><html lang="cs"><head><meta charset="utf-8"><title>VeVit Events — ${esc(d.title)}</title><style>${CSS}</style></head><body style="--accent:${d.accent}">${slides(d, idx)}</body></html>`;
    writeFileSync(tmp, html);
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    await page.goto(pathToFileURL(tmp).href, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    // kontrola přetečení: žádný potomek slidu nesmí zasahovat za jeho okraj
    const over = await page.evaluate(() =>
      [...document.querySelectorAll(".slide")].flatMap((sl, i) => {
        const r = sl.getBoundingClientRect();
        return [...sl.querySelectorAll(".pad *, .mid *")].filter((e) => { const b = e.getBoundingClientRect(); return b.bottom > r.bottom - 40 && !e.closest(".foot") && e.children.length === 0 && b.height > 0; }).slice(0, 1).map(() => i + 1);
      }),
    );
    if (over.length) { problems++; console.warn(`  ⚠ ${d.slug}: obsah u dolního okraje na slidech ${over.join(", ")}`); }
    await page.pdf({ path: join(outDir, `${d.slug}.pdf`), width: "1280px", height: "720px", printBackground: true, preferCSSPageSize: true });
    const cover = await page.locator(".slide").first().screenshot({ type: "png" });
    await sharp(cover).resize(720).webp({ quality: 82 }).toFile(join(outDir, `${d.slug}.webp`));
    await page.close();
    console.log(`✓ ${d.slug}`);
  }
} finally {
  await browser.close();
  rmSync(tmp, { force: true });
}
console.log(problems ? `Hotovo, ${problems} prezentací ke kontrole.` : "Hotovo.");
