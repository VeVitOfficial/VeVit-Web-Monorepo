// Minimální čtečka DER/BER (ASN.1) pro podepsané datové zprávy (CMS/PKCS#7).
// Umí určitou i neurčitou délku (BER „streaming“) a skládané OCTET STRING.
// Bez závislostí, aby běžela v prohlížeči i v node testech.

export interface Asn1 {
  /** Třída: 0 universal, 1 application, 2 context, 3 private. */
  cls: number;
  constructed: boolean;
  tagNo: number;
  /** Začátek uzlu (bajt identifikátoru). */
  start: number;
  /** Začátek obsahu. */
  contentStart: number;
  /** Konec obsahu (bez koncové značky 00 00 u neurčité délky). */
  contentEnd: number;
  /** Konec celého uzlu. */
  end: number;
  children: Asn1[];
}

export class Asn1Error extends Error {}

const MAX_DEPTH = 64;

export function parseDer(buf: Uint8Array, pos = 0, limit = buf.length, depth = 0): Asn1 {
  if (depth > MAX_DEPTH) throw new Asn1Error("ASN.1: příliš hluboké zanoření");
  if (pos + 2 > limit) throw new Asn1Error("ASN.1: neočekávaný konec dat");
  const start = pos;
  const id = buf[pos++];
  const cls = id >> 6;
  const constructed = (id & 0x20) !== 0;
  let tagNo = id & 0x1f;
  if (tagNo === 0x1f) {
    tagNo = 0;
    let b: number;
    do {
      if (pos >= limit) throw new Asn1Error("ASN.1: poškozený tag");
      b = buf[pos++];
      tagNo = tagNo * 128 + (b & 0x7f);
    } while (b & 0x80);
  }
  if (pos >= limit) throw new Asn1Error("ASN.1: chybí délka");
  let lenByte = buf[pos++];
  let len = -1;
  if (lenByte < 0x80) len = lenByte;
  else if (lenByte > 0x80) {
    lenByte &= 0x7f;
    if (lenByte > 6) throw new Asn1Error("ASN.1: délka mimo rozsah");
    len = 0;
    for (let i = 0; i < lenByte; i++) {
      if (pos >= limit) throw new Asn1Error("ASN.1: poškozená délka");
      len = len * 256 + buf[pos++];
    }
  }
  const contentStart = pos;
  const children: Asn1[] = [];

  if (len < 0) {
    // Neurčitá délka: jen u skládaných typů, děti až po koncovou značku 00 00.
    if (!constructed) throw new Asn1Error("ASN.1: neurčitá délka u primitivního typu");
    let p = pos;
    for (;;) {
      if (p + 2 > limit) throw new Asn1Error("ASN.1: chybí koncová značka");
      if (buf[p] === 0 && buf[p + 1] === 0) break;
      const child = parseDer(buf, p, limit, depth + 1);
      children.push(child);
      p = child.end;
    }
    return { cls, constructed, tagNo, start, contentStart, contentEnd: p, end: p + 2, children };
  }

  const contentEnd = contentStart + len;
  if (contentEnd > limit) throw new Asn1Error("ASN.1: délka přesahuje data");
  if (constructed) {
    let p = contentStart;
    while (p < contentEnd) {
      const child = parseDer(buf, p, contentEnd, depth + 1);
      children.push(child);
      p = child.end;
    }
  }
  return { cls, constructed, tagNo, start, contentStart, contentEnd, end: contentEnd, children };
}

/** Obsah uzlu; skládaný OCTET STRING (BER) spojí z kousků. */
export function contentOf(buf: Uint8Array, n: Asn1): Uint8Array {
  if (!n.constructed) return buf.subarray(n.contentStart, n.contentEnd);
  const parts: Uint8Array[] = [];
  const walk = (x: Asn1) => {
    if (x.constructed) x.children.forEach(walk);
    else parts.push(buf.subarray(x.contentStart, x.contentEnd));
  };
  n.children.forEach(walk);
  const total = parts.reduce((s, p) => s + p.length, 0);
  const out = new Uint8Array(total);
  let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}

/** Celý uzel včetně hlavičky (pro přepočet podpisu nad signedAttrs). */
export function rawOf(buf: Uint8Array, n: Asn1): Uint8Array {
  return buf.subarray(n.start, n.end);
}

export function oidOf(buf: Uint8Array, n: Asn1): string {
  if (n.cls !== 0 || n.tagNo !== 6) throw new Asn1Error("ASN.1: očekáván OID");
  const b = contentOf(buf, n);
  if (!b.length) return "";
  const parts: number[] = [];
  let v = 0;
  for (let i = 0; i < b.length; i++) {
    v = v * 128 + (b[i] & 0x7f);
    if (!(b[i] & 0x80)) {
      if (!parts.length) {
        const first = v < 40 ? 0 : v < 80 ? 1 : 2;
        parts.push(first, v - first * 40);
      } else parts.push(v);
      v = 0;
    }
  }
  return parts.join(".");
}

/** Textové typy ASN.1 (UTF8, Printable, IA5, T61, BMP, Universal). */
export function stringOf(buf: Uint8Array, n: Asn1): string {
  const b = contentOf(buf, n);
  switch (n.tagNo) {
    case 30: { // BMPString, UTF-16BE
      let s = "";
      for (let i = 0; i + 1 < b.length; i += 2) s += String.fromCharCode((b[i] << 8) | b[i + 1]);
      return s;
    }
    case 28: { // UniversalString, UTF-32BE
      let s = "";
      for (let i = 0; i + 3 < b.length; i += 4) s += String.fromCodePoint(((b[i] << 24) | (b[i + 1] << 16) | (b[i + 2] << 8) | b[i + 3]) >>> 0);
      return s;
    }
    case 20: // T61String: v praxi Latin-1
      return Array.from(b, (c) => String.fromCharCode(c)).join("");
    default:
      return new TextDecoder("utf-8").decode(b);
  }
}

/** UTCTime / GeneralizedTime → Date. */
export function timeOf(buf: Uint8Array, n: Asn1): Date | null {
  const s = new TextDecoder("latin1").decode(contentOf(buf, n));
  const m = n.tagNo === 23
    ? /^(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})?Z$/.exec(s)
    : /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})?(?:[.,]\d+)?Z$/.exec(s);
  if (!m) return null;
  let year = Number(m[1]);
  if (n.tagNo === 23) year += year < 50 ? 2000 : 1900;
  return new Date(Date.UTC(year, Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5]), Number(m[6] ?? 0)));
}

export const isSeq = (n: Asn1 | undefined): n is Asn1 => !!n && n.cls === 0 && n.tagNo === 16;
export const isSet = (n: Asn1 | undefined): n is Asn1 => !!n && n.cls === 0 && n.tagNo === 17;
export const isCtx = (n: Asn1 | undefined, no: number): n is Asn1 => !!n && n.cls === 2 && n.tagNo === no;
