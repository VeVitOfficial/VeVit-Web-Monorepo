// Data úvodní stránky (launchpad, /): aplikace podle sekcí, ikony a texty per jazyk.
// Odkazy na aplikace odpovídají navigaci na home (src/app/home/[locale]/page.tsx):
// interní jsou cesty bez locale prefixu, ostatní absolutní URL.

export type StartIcon =
  | "wrench"
  | "gamepad"
  | "graduation"
  | "school"
  | "bag"
  | "handshake"
  | "monitor"
  | "file"
  | "mail"
  | "code"
  | "calendar"
  | "palette";

export interface StartApp {
  id: string;
  /** Název na dlaždici; pro přeložené názvy klíč do `apps` v textech. */
  name: string;
  icon: StartIcon;
  /** Barvy ikony (gradient) a světelné aureoly při najetí. */
  from: string;
  to: string;
  /** Absolutní URL, nebo cesta bez locale prefixu. */
  href: string;
}

/** Webové aplikace VeVit. */
export const START_WEB: readonly StartApp[] = [
  { id: "tools", name: "EveryTool", icon: "wrench", from: "#16a34a", to: "#65d66b", href: "/tools" },
  { id: "edu", name: "Edu", icon: "graduation", from: "#7c3aed", to: "#c084fc", href: "/edu" },
  { id: "edu-schools", name: "apps.eduSchools", icon: "school", from: "#2563eb", to: "#60a5fa", href: "/edu/skoly" },
  { id: "store", name: "Store", icon: "bag", from: "#a21caf", to: "#e879f9", href: "/store" },
  { id: "services", name: "Services", icon: "handshake", from: "#0891b2", to: "#22d3ee", href: "/services" },
  { id: "games", name: "Games", icon: "gamepad", from: "#ea580c", to: "#f59e0b", href: "https://games.vevit.cz" },
];

/** VeVit Office — zatím vedou na „Připravuje se" stránky (home/soon/<app>). */
export const START_OFFICE: readonly StartApp[] = [
  { id: "office", name: "VeVit Office", icon: "file", from: "#4f46e5", to: "#818cf8", href: "/home/soon/office" },
  { id: "mail", name: "VeVit Mail", icon: "mail", from: "#0d9488", to: "#2dd4bf", href: "/home/soon/mail" },
];

/** Další divize VeVit. */
export const START_DIVISIONS: readonly StartApp[] = [
  { id: "studios", name: "VeVit Software Studios", icon: "code", from: "#dc2626", to: "#f87171", href: "https://studio.vevit.cz" },
  { id: "events", name: "VeVit Events", icon: "calendar", from: "#d97706", to: "#fbbf24", href: "/events" },
  { id: "art", name: "VeVit Art", icon: "palette", from: "#f97316", to: "#ec4899", href: "https://vevit.art" },
];

/** Desktopové aplikace ještě nemají co otevřít — dlaždice „Již brzy". */
export const START_DESKTOP: Pick<StartApp, "id" | "icon" | "from" | "to"> = {
  id: "desktop",
  icon: "monitor",
  from: "#64748b",
  to: "#94a3b8",
};

// Lucide 1.28 (24×24, stroke) — vnitřní značení <svg>; tahy kreslí gradient dlaždice.
// Tečky palety jsou jako tenké kruhy, ať je vyplní tah místo fill.
export const START_ICONS: Record<StartIcon, string> = {
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"/>',
  gamepad: '<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>',
  graduation: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 1 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  school: '<path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M18 4.933V21"/><path d="m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6"/><path d="m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11"/><path d="M6 4.933V21"/><circle cx="12" cy="9" r="2"/>',
  bag: '<path d="M16 10a4 4 0 0 1-8 0"/><path d="M3.103 6.034h17.794"/><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/>',
  handshake: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
  monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
  file: '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  mail: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
  calendar: '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',
  palette: '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".3"/><circle cx="17.5" cy="10.5" r=".3"/><circle cx="6.5" cy="12.5" r=".3"/><circle cx="8.5" cy="7.5" r=".3"/>',
};

export interface StartStrings {
  title: string;
  lead: string;
  web: string;
  desktop: string;
  divisions: string;
  soon: string;
  signIn: string;
  /** Popis pod náhledem home (tagline home stránky). */
  homeText: string;
  /** Názvy dlaždice, které se překládají (klíč = `name` v START_*). */
  apps: Record<string, string>;
}

const STRINGS: Record<string, StartStrings> = {
  cs: {
    title: "Vítejte",
    lead: "Nástroje, vzdělávání a služby VeVit na jednom místě.",
    web: "Webové aplikace VeVit",
    desktop: "Desktopové aplikace VeVit",
    divisions: "Další divize VeVit",
    soon: "Již brzy",
    signIn: "Přihlásit se",
    homeText: "Nástroje, hry a lekce na jednom místě. Bez reklam.",
    apps: { "apps.eduSchools": "Edu pro školy" },
  },
  en: {
    title: "Welcome",
    lead: "VeVit tools, education and services — all in one place.",
    web: "VeVit Web Applications",
    desktop: "VeVit Desktop Applications",
    divisions: "Other VeVit divisions",
    soon: "Coming soon",
    signIn: "Sign in",
    homeText: "Tools, games and lessons in one place. No ads.",
    apps: { "apps.eduSchools": "Edu for Schools" },
  },
  de: {
    title: "Willkommen",
    lead: "VeVit-Werkzeuge, Bildung und Dienstleistungen an einem Ort.",
    web: "VeVit-Webanwendungen",
    desktop: "VeVit-Desktopanwendungen",
    divisions: "Weitere VeVit-Sparten",
    soon: "Demnächst",
    signIn: "Anmelden",
    homeText: "Werkzeuge, Spiele und Lektionen an einem Ort. Ohne Werbung.",
    apps: { "apps.eduSchools": "Edu für Schulen" },
  },
  es: {
    title: "Bienvenido",
    lead: "Herramientas, educación y servicios de VeVit en un solo lugar.",
    web: "Aplicaciones web de VeVit",
    desktop: "Aplicaciones de escritorio de VeVit",
    divisions: "Otras divisiones de VeVit",
    soon: "Próximamente",
    signIn: "Iniciar sesión",
    homeText: "Herramientas, juegos y lecciones en un solo lugar. Sin anuncios.",
    apps: { "apps.eduSchools": "Edu para escuelas" },
  },
  uk: {
    title: "Ласкаво просимо",
    lead: "Інструменти, навчання та послуги VeVit в одному місці.",
    web: "Вебзастосунки VeVit",
    desktop: "Десктопні застосунки VeVit",
    divisions: "Інші підрозділи VeVit",
    soon: "Незабаром",
    signIn: "Увійти",
    homeText: "Інструменти, ігри та уроки в одному місці. Без реклами.",
    apps: { "apps.eduSchools": "Edu для шкіл" },
  },
  fr: {
    title: "Bienvenue",
    lead: "Outils, formation et services VeVit au même endroit.",
    web: "Applications web VeVit",
    desktop: "Applications de bureau VeVit",
    divisions: "Autres divisions VeVit",
    soon: "Bientôt disponible",
    signIn: "Se connecter",
    homeText: "Outils, jeux et leçons au même endroit. Sans publicité.",
    apps: { "apps.eduSchools": "Edu pour les écoles" },
  },
  sk: {
    title: "Vitajte",
    lead: "Nástroje, vzdelávanie a služby VeVit na jednom mieste.",
    web: "Webové aplikácie VeVit",
    desktop: "Desktopové aplikácie VeVit",
    divisions: "Ďalšie divízie VeVit",
    soon: "Už čoskoro",
    signIn: "Prihlásiť sa",
    homeText: "Nástroje, hry a lekcie na jednom mieste. Bez reklám.",
    apps: { "apps.eduSchools": "Edu pre školy" },
  },
};

/** Texty launchpadu; nepodporovaný jazyk padá na angličtinu. */
export function startStrings(locale: string): StartStrings {
  return STRINGS[locale] ?? STRINGS.en;
}

/**
 * Fade-in home stránky při vstupu z launchpadu. Náhled home (HomePreview) před
 * navigací uloží jednorázový příznak; inline skript v home stránce
 * (HOME_FADE_SCRIPT) ho přečte a smaže dřív, než se cokoli vykreslí, a nastaví
 * třídu na <html> (viz `html.vv-fade-in` v src/styles/home/main.css).
 */
export const HOME_FADE_KEY = "vv:home-fade";
export const HOME_FADE_SCRIPT = `try{if(sessionStorage.getItem('${HOME_FADE_KEY}')){sessionStorage.removeItem('${HOME_FADE_KEY}');document.documentElement.classList.add('vv-fade-in')}}catch(e){}`;
