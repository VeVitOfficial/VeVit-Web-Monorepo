// Datová zpráva / doručenka z datové schránky (ISDS) ve formátu .zfo.
// ZFO = CMS SignedData (podpis ISDS) s XML obsahem: obálka (dmDm), přílohy
// (dmFile s base64 obsahem) a u doručenky události doručení (dmEvents).
import { NotCmsError, openSignedData, type SignatureInfo } from "./cms.ts";
import { find, findAll, parseXml, textOf, type XmlEl } from "./xml.ts";

export type ZfoLang = "cs" | "en";

export interface ZfoFile {
  name: string;
  mime: string;
  /** main / enclosure / signature / meta */
  metaType: string;
  /** null = příloha není uvnitř ZFO (velkoobjemová zpráva, jen odkaz). */
  data: Uint8Array | null;
  size: number;
}

export interface ZfoEvent { time: string; descr: string }

export interface ZfoMessage {
  kind: "message" | "delivery";
  /** Lokální jméno kořene XML (pro ladění). */
  root: string;
  dmType: string;
  fields: Record<string, string>;
  files: ZfoFile[];
  events: ZfoEvent[];
  status: number | null;
  deliveryTime: string;
  acceptanceTime: string;
  hash: { algorithm: string; value: string } | null;
}

export interface ParsedZfo {
  message: ZfoMessage;
  /** Podepsaná zpráva: ověření podpisu (asynchronní, WebCrypto). Bez podpisu null. */
  verify: (() => Promise<SignatureInfo>) | null;
}

export type ZfoErrorCode = "not-zfo" | "form602" | "bad-xml";
export class ZfoError extends Error {
  code: ZfoErrorCode;
  constructor(code: ZfoErrorCode, message: string) { super(message); this.code = code; }
}

const ENVELOPE_KEYS = [
  "dmID", "dbIDSender", "dmSender", "dmSenderAddress", "dmSenderType", "dmSenderOrgUnit", "dmSenderOrgUnitNum",
  "dbIDRecipient", "dmRecipient", "dmRecipientAddress", "dmRecipientOrgUnit", "dmRecipientOrgUnitNum", "dmToHands",
  "dmAnnotation", "dmRecipientRefNumber", "dmSenderRefNumber", "dmRecipientIdent", "dmSenderIdent",
  "dmLegalTitleLaw", "dmLegalTitleYear", "dmLegalTitleSect", "dmLegalTitlePar", "dmLegalTitlePoint",
  "dmPersonalDelivery", "dmAllowSubstDelivery", "dmAmbiguousRecipient",
] as const;

const B64_RE = /^[A-Za-z0-9+/=\s]+$/;

export function base64ToBytes(b64: string): Uint8Array {
  const clean = b64.replace(/[^A-Za-z0-9+/]/g, "");
  const bin = atob(clean + "===".slice((clean.length + 3) % 4));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

const EXT_MIME: Record<string, string> = {
  pdf: "application/pdf", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", gif: "image/gif", tif: "image/tiff", tiff: "image/tiff",
  txt: "text/plain", xml: "application/xml", html: "text/html", htm: "text/html", isdoc: "application/xml", fo: "application/xml",
  doc: "application/msword", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xls: "application/vnd.ms-excel", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  odt: "application/vnd.oasis.opendocument.text", ods: "application/vnd.oasis.opendocument.spreadsheet",
  zfo: "application/vnd.software602.filler.form-xml-zip", p7s: "application/pkcs7-signature", zip: "application/zip",
};

export function extOf(name: string): string {
  const m = /\.([a-z0-9]{1,8})$/i.exec(name);
  return m ? m[1].toLowerCase() : "";
}

/** MIME přílohy: z obálky, jinak podle přípony. */
export function mimeOf(name: string, declared: string): string {
  const d = declared.trim().toLowerCase();
  if (d && d !== "application/octet-stream" && d !== "application/x-unknown") return d;
  return EXT_MIME[extOf(name)] ?? (d || "application/octet-stream");
}

/** Bezpečné jméno souboru (bez cest a řídicích znaků). */
export function safeFileName(name: string, fallback = "priloha"): string {
  const n = name.replace(/[\\/:*?"<>|\u0000-\u001f]+/g, "_").replace(/^\.+/, "").trim();
  return n.slice(0, 180) || fallback;
}

function readFiles(dm: XmlEl): ZfoFile[] {
  const files: ZfoFile[] = [];
  let i = 0;
  for (const f of findAll(dm, "dmFile")) {
    i++;
    const name = safeFileName(f.attrs.dmFileDescr ?? "", `priloha-${i}`);
    const enc = find(f, "dmEncodedContent");
    const xml = find(f, "dmXMLContent");
    let data: Uint8Array | null = null;
    if (enc) data = base64ToBytes(enc.text);
    else if (xml) data = new TextEncoder().encode(serialize(xml.children));
    files.push({ name, mime: mimeOf(name, f.attrs.dmMimeType ?? ""), metaType: f.attrs.dmFileMetaType ?? "", data, size: data?.length ?? 0 });
  }
  // Velkoobjemové zprávy (VoDZ): přílohy jsou jen odkazy, obsah v ZFO není.
  for (const f of findAll(dm, "dmExtFile")) {
    i++;
    const name = safeFileName(f.attrs.dmFileDescr ?? f.attrs.dmAttNum ?? "", `priloha-${i}`);
    files.push({ name, mime: mimeOf(name, f.attrs.dmMimeType ?? ""), metaType: f.attrs.dmFileMetaType ?? "", data: null, size: 0 });
  }
  return files;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function serialize(els: XmlEl[]): string {
  return els.map((e) => {
    const a = Object.entries(e.attrs).map(([k, v]) => ` ${k}="${esc(v).replace(/"/g, "&quot;")}"`).join("");
    return e.children.length ? `<${e.name}${a}>${serialize(e.children)}</${e.name}>` : `<${e.name}${a}>${esc(e.text)}</${e.name}>`;
  }).join("");
}

export function messageFromXml(xmlText: string): ZfoMessage {
  let root: XmlEl;
  try { root = parseXml(xmlText); } catch (e) {
    throw new ZfoError("bad-xml", (e as Error).message);
  }
  const dm = find(root, "dmDm") ?? (root.name === "dmDm" ? root : undefined);
  if (!dm) throw new ZfoError("not-zfo", "XML neobsahuje obálku datové zprávy (dmDm).");
  const holder = find(root, "dmReturnedMessage") ?? find(root, "dmDelivery") ?? root;
  const fields: Record<string, string> = {};
  for (const k of ENVELOPE_KEYS) {
    const v = textOf(dm, k);
    if (v) fields[k] = v;
  }
  const events = findAll(root, "dmEvent").map((e) => ({ time: textOf(e, "dmEventTime"), descr: textOf(e, "dmEventDescr") }));
  const files = readFiles(dm);
  const hashEl = find(holder, "dmHash");
  const statusText = textOf(holder, "dmMessageStatus");
  const isDelivery = /Delivery/i.test(root.name) || holder.name === "dmDelivery" || (!files.length && events.length > 0);
  return {
    kind: isDelivery ? "delivery" : "message",
    root: root.name,
    dmType: holder.attrs.dmType ?? dm.attrs.dmType ?? "",
    fields,
    files,
    events,
    status: statusText ? Number(statusText) || null : null,
    deliveryTime: textOf(holder, "dmDeliveryTime"),
    acceptanceTime: textOf(holder, "dmAcceptanceTime"),
    hash: hashEl ? { algorithm: hashEl.attrs.algorithm ?? "", value: hashEl.text.trim() } : null,
  };
}

function decodeXmlBytes(b: Uint8Array): string {
  // ISDS posílá UTF-8; UTF-16 s BOM pro jistotu také.
  if (b[0] === 0xff && b[1] === 0xfe) return new TextDecoder("utf-16le").decode(b);
  if (b[0] === 0xfe && b[1] === 0xff) return new TextDecoder("utf-16be").decode(b);
  return new TextDecoder("utf-8").decode(b);
}

function looksLikeXml(b: Uint8Array): boolean {
  let i = b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf ? 3 : 0;
  while (i < b.length && i < 64 && (b[i] === 0x20 || b[i] === 0x0a || b[i] === 0x0d || b[i] === 0x09)) i++;
  return b[i] === 0x3c; // "<"
}

/** Načte .zfo: podepsanou zprávu, doručenku, nepodepsané XML i base64 export. */
export function parseZfo(bytes: Uint8Array): ParsedZfo {
  if (bytes.length >= 2 && bytes[0] === 0x30) {
    try {
      const signed = openSignedData(bytes);
      return { message: messageFromXml(decodeXmlBytes(signed.content)), verify: signed.verify };
    } catch (e) {
      if (!(e instanceof NotCmsError)) throw e;
    }
  }
  if (looksLikeXml(bytes)) {
    const text = decodeXmlBytes(bytes);
    if (/<\s*(?:[\w-]+:)?(?:FormFiller|form602|Form602)\b|software602|602xml/i.test(text.slice(0, 4000)) && !/dmDm/.test(text)) {
      throw new ZfoError("form602", "Formulář 602, ne datová zpráva.");
    }
    return { message: messageFromXml(text), verify: null };
  }
  // Base64 export (např. dmSignature uložená jako text).
  if (bytes.length > 16 && bytes.length < 400 * 1024 * 1024) {
    const head = new TextDecoder("latin1").decode(bytes.subarray(0, 256));
    if (B64_RE.test(head)) {
      const decoded = base64ToBytes(new TextDecoder("latin1").decode(bytes));
      if (decoded[0] === 0x30 || looksLikeXml(decoded)) return parseZfo(decoded);
    }
  }
  // Formuláře 602 jsou komprimované (ZIP/gzip) — dáme srozumitelnou hlášku.
  if ((bytes[0] === 0x50 && bytes[1] === 0x4b) || (bytes[0] === 0x1f && bytes[1] === 0x8b)) {
    throw new ZfoError("form602", "Komprimovaný soubor, nejspíš formulář 602.");
  }
  throw new ZfoError("not-zfo", "Soubor není datová zpráva ani doručenka.");
}

// ── Popisky a formátování (sdílí prohlížeč i převod do PDF) ─────────────────

const LABELS: Record<ZfoLang, Record<string, string>> = {
  cs: {
    dmID: "ID zprávy", dbIDSender: "ID schránky odesílatele", dmSender: "Odesílatel", dmSenderAddress: "Adresa odesílatele",
    dmSenderType: "Typ odesílatele", dmSenderOrgUnit: "Org. jednotka odesílatele", dmSenderOrgUnitNum: "Číslo org. jednotky odesílatele",
    dbIDRecipient: "ID schránky adresáta", dmRecipient: "Adresát", dmRecipientAddress: "Adresa adresáta",
    dmRecipientOrgUnit: "Org. jednotka adresáta", dmRecipientOrgUnitNum: "Číslo org. jednotky adresáta", dmToHands: "K rukám",
    dmAnnotation: "Věc", dmRecipientRefNumber: "Naše č. j.", dmSenderRefNumber: "Vaše č. j.",
    dmRecipientIdent: "Naše spisová značka", dmSenderIdent: "Vaše spisová značka", legalTitle: "Zmocnění",
    dmPersonalDelivery: "Do vlastních rukou", dmAllowSubstDelivery: "Doručení fikcí povoleno", dmAmbiguousRecipient: "Nejednoznačný adresát",
    dmType: "Druh zprávy", deliveryTime: "Dodáno do schránky", acceptanceTime: "Doručeno", status: "Stav",
    yes: "ano", no: "ne",
  },
  en: {
    dmID: "Message ID", dbIDSender: "Sender box ID", dmSender: "Sender", dmSenderAddress: "Sender address",
    dmSenderType: "Sender type", dmSenderOrgUnit: "Sender org. unit", dmSenderOrgUnitNum: "Sender org. unit no.",
    dbIDRecipient: "Recipient box ID", dmRecipient: "Recipient", dmRecipientAddress: "Recipient address",
    dmRecipientOrgUnit: "Recipient org. unit", dmRecipientOrgUnitNum: "Recipient org. unit no.", dmToHands: "To the attention of",
    dmAnnotation: "Subject", dmRecipientRefNumber: "Our ref. no.", dmSenderRefNumber: "Your ref. no.",
    dmRecipientIdent: "Our file mark", dmSenderIdent: "Your file mark", legalTitle: "Legal title",
    dmPersonalDelivery: "Personal delivery", dmAllowSubstDelivery: "Delivery by fiction allowed", dmAmbiguousRecipient: "Ambiguous recipient",
    dmType: "Message type", deliveryTime: "Delivered to box", acceptanceTime: "Accepted", status: "Status",
    yes: "yes", no: "no",
  },
};

const STATUS: Record<ZfoLang, Record<number, string>> = {
  cs: {
    1: "podána", 2: "opatřena časovým razítkem", 3: "neprošla antivirovou kontrolou", 4: "dodána do schránky",
    5: "doručena fikcí", 6: "doručena přihlášením", 7: "přečtena", 8: "nedoručitelná (schránka znepřístupněna)",
    9: "obsah smazán", 10: "v datovém trezoru",
  },
  en: {
    1: "submitted", 2: "time-stamped", 3: "failed antivirus check", 4: "delivered to the box",
    5: "delivered by fiction", 6: "delivered by login", 7: "read", 8: "undeliverable (box disabled)",
    9: "content deleted", 10: "in the data vault",
  },
};

const DM_TYPE: Record<ZfoLang, Record<string, string>> = {
  cs: { V: "veřejná (od orgánu veřejné moci)", K: "poštovní datová zpráva", I: "poštovní – iniciační (s placenou odpovědí)", O: "poštovní – odpověď na iniciační", X: "poštovní – iniciační (nevyužitá odpověď)", Y: "poštovní – iniciační (využitá odpověď)", Z: "poštovní – iniciační (odpověď vypršela)", A: "poštovní – placená (odpověď)", B: "poštovní – placená", C: "poštovní – placená", D: "poštovní – placená", E: "poštovní – placená předplaceným kreditem", G: "poštovní – placená (smlouva)" },
  en: { V: "public (from a public authority)", K: "commercial data message", I: "commercial – initiating (prepaid reply)", O: "commercial – reply to an initiating message", X: "commercial – initiating (reply unused)", Y: "commercial – initiating (reply used)", Z: "commercial – initiating (reply expired)", A: "commercial – paid (reply)", B: "commercial – paid", C: "commercial – paid", D: "commercial – paid", E: "commercial – paid by prepaid credit", G: "commercial – paid (contract)" },
};

export const zfoLabel = (key: string, lang: ZfoLang): string => LABELS[lang][key] ?? key;

/** Datum/čas z ISDS (ISO 8601) v pražském čase; neznámý formát vrátí beze změny. */
export function formatIsdsTime(iso: string | Date | null | undefined, lang: ZfoLang): string {
  if (!iso) return "";
  const d = iso instanceof Date ? iso : new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return new Intl.DateTimeFormat(lang === "cs" ? "cs-CZ" : "en-GB", {
    timeZone: "Europe/Prague", day: "numeric", month: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit",
  }).format(d).replace(/ | /g, " ");
}

export function statusLabel(status: number | null, lang: ZfoLang): string {
  if (status == null) return "";
  return STATUS[lang][status] ? `${status} – ${STATUS[lang][status]}` : String(status);
}

/** Řádky obálky v pořadí pro zobrazení: [klíč, popisek, hodnota]. Prázdné vynechá. */
export function envelopeRows(m: ZfoMessage, lang: ZfoLang): [string, string, string][] {
  const L = LABELS[lang];
  const f = m.fields;
  const bool = (v: string | undefined) => (v === "true" || v === "1" ? L.yes : v === "false" || v === "0" ? L.no : v ?? "");
  const legal = [
    f.dmLegalTitleLaw && `${f.dmLegalTitleLaw}${f.dmLegalTitleYear ? `/${f.dmLegalTitleYear}` : ""} Sb.`,
    f.dmLegalTitleSect && `§ ${f.dmLegalTitleSect}`,
    f.dmLegalTitlePar && `odst. ${f.dmLegalTitlePar}`,
    f.dmLegalTitlePoint && `písm. ${f.dmLegalTitlePoint}`,
  ].filter(Boolean).join(" ");
  const rows: [string, string][] = [
    ["dmAnnotation", f.dmAnnotation],
    ["dmID", f.dmID],
    ["dmType", m.dmType ? (DM_TYPE[lang][m.dmType] ? `${DM_TYPE[lang][m.dmType]} (${m.dmType})` : m.dmType) : ""],
    ["dmSender", f.dmSender],
    ["dmSenderAddress", f.dmSenderAddress],
    ["dbIDSender", f.dbIDSender],
    ["dmSenderOrgUnit", [f.dmSenderOrgUnit, f.dmSenderOrgUnitNum].filter(Boolean).join(" · ")],
    ["dmRecipient", f.dmRecipient],
    ["dmRecipientAddress", f.dmRecipientAddress],
    ["dbIDRecipient", f.dbIDRecipient],
    ["dmRecipientOrgUnit", [f.dmRecipientOrgUnit, f.dmRecipientOrgUnitNum].filter(Boolean).join(" · ")],
    ["dmToHands", f.dmToHands],
    ["dmSenderRefNumber", f.dmSenderRefNumber],
    ["dmSenderIdent", f.dmSenderIdent],
    ["dmRecipientRefNumber", f.dmRecipientRefNumber],
    ["dmRecipientIdent", f.dmRecipientIdent],
    ["legalTitle", legal],
    ["dmPersonalDelivery", bool(f.dmPersonalDelivery)],
    ["dmAllowSubstDelivery", bool(f.dmAllowSubstDelivery)],
    ["deliveryTime", formatIsdsTime(m.deliveryTime, lang)],
    ["acceptanceTime", formatIsdsTime(m.acceptanceTime, lang)],
    ["status", statusLabel(m.status, lang)],
  ];
  return rows.filter(([, v]) => !!v).map(([k, v]) => [k, L[k] ?? k, v]);
}

/** Základ jména výstupních souborů: „DZ_<id>“ nebo jméno vstupu. */
export function baseName(m: ZfoMessage, fallback: string): string {
  const id = m.fields.dmID;
  if (id) return `${m.kind === "delivery" ? "DD" : "DZ"}_${safeFileName(id)}`;
  return safeFileName(fallback.replace(/\.(zfo|xml)$/i, ""), "zprava");
}
