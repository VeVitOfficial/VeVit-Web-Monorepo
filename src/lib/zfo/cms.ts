// CMS SignedData (PKCS#7) obal datové zprávy: vytáhne podepsaný obsah (XML),
// údaje o podepisujícím certifikátu a ověří integritu přes WebCrypto.
// Ověřuje se, že obsah od podpisu nikdo nezměnil a podpis sedí ke klíči
// v certifikátu. Důvěryhodnost certifikátu (řetězec k certifikační autoritě,
// revokace) se v prohlížeči neověřuje — to říká i UI.
import { contentOf, isCtx, isSeq, isSet, oidOf, parseDer, rawOf, stringOf, timeOf, type Asn1 } from "./der.ts";

const OID_SIGNED_DATA = "1.2.840.113549.1.7.2";
const OID_MESSAGE_DIGEST = "1.2.840.113549.1.9.4";
const OID_SIGNING_TIME = "1.2.840.113549.1.9.5";
const OID_CN = "2.5.4.3";
const OID_O = "2.5.4.10";

const DIGESTS: Record<string, string> = {
  "1.3.14.3.2.26": "SHA-1",
  "2.16.840.1.101.3.4.2.1": "SHA-256",
  "2.16.840.1.101.3.4.2.2": "SHA-384",
  "2.16.840.1.101.3.4.2.3": "SHA-512",
};
// Algoritmus podpisu → [rodina, hash (pokud ho OID určuje)]
const SIG_ALGS: Record<string, ["RSA" | "EC", string | null]> = {
  "1.2.840.113549.1.1.1": ["RSA", null],
  "1.2.840.113549.1.1.5": ["RSA", "SHA-1"],
  "1.2.840.113549.1.1.11": ["RSA", "SHA-256"],
  "1.2.840.113549.1.1.12": ["RSA", "SHA-384"],
  "1.2.840.113549.1.1.13": ["RSA", "SHA-512"],
  "1.2.840.10045.2.1": ["EC", null],
  "1.2.840.10045.4.1": ["EC", "SHA-1"],
  "1.2.840.10045.4.3.2": ["EC", "SHA-256"],
  "1.2.840.10045.4.3.3": ["EC", "SHA-384"],
  "1.2.840.10045.4.3.4": ["EC", "SHA-512"],
};
const CURVES: Record<string, [string, number]> = {
  "1.2.840.10045.3.1.7": ["P-256", 32],
  "1.3.132.0.34": ["P-384", 48],
  "1.3.132.0.35": ["P-521", 66],
};

export interface CertInfo {
  subject: string;
  organization: string;
  issuer: string;
  notBefore: Date | null;
  notAfter: Date | null;
}

export type SignatureStatus = "valid" | "invalid" | "unknown";

export interface SignatureInfo {
  status: SignatureStatus;
  /** Otisk obsahu sedí s otiskem v podpisu (null = nešlo zjistit). */
  contentIntact: boolean | null;
  signer: CertInfo | null;
  signingTime: Date | null;
  /** Proč je stav „unknown“ (nepodporovaný algoritmus apod.). */
  reason?: string;
}

export interface SignedContent {
  content: Uint8Array;
  verify(): Promise<SignatureInfo>;
}

export class NotCmsError extends Error {}

function nameOf(buf: Uint8Array, name: Asn1 | undefined): { cn: string; o: string } {
  const out = { cn: "", o: "" };
  if (!isSeq(name)) return out;
  for (const rdn of name!.children) {
    for (const atv of rdn.children) {
      if (!isSeq(atv) || atv.children.length < 2) continue;
      try {
        const oid = oidOf(buf, atv.children[0]);
        if (oid === OID_CN && !out.cn) out.cn = stringOf(buf, atv.children[1]);
        if (oid === OID_O && !out.o) out.o = stringOf(buf, atv.children[1]);
      } catch { /* neznámý atribut */ }
    }
  }
  return out;
}

interface ParsedCert { serial: Uint8Array; issuerRaw: Uint8Array; info: CertInfo; spki: Uint8Array; keyOid: string; curveOid: string }

function parseCert(buf: Uint8Array, cert: Asn1): ParsedCert | null {
  const tbs = cert.children[0];
  if (!isSeq(tbs)) return null;
  let i = 0;
  if (isCtx(tbs.children[0], 0)) i = 1; // [0] version
  const serial = tbs.children[i];
  const issuer = tbs.children[i + 2];
  const validity = tbs.children[i + 3];
  const subject = tbs.children[i + 4];
  const spki = tbs.children[i + 5];
  if (!serial || !isSeq(spki)) return null;
  const alg = spki.children[0];
  let keyOid = "", curveOid = "";
  try {
    keyOid = oidOf(buf, alg.children[0]);
    if (alg.children[1]?.tagNo === 6) curveOid = oidOf(buf, alg.children[1]);
  } catch { /* nevadí */ }
  const subj = nameOf(buf, subject);
  const iss = nameOf(buf, issuer);
  return {
    serial: contentOf(buf, serial),
    issuerRaw: rawOf(buf, issuer),
    spki: rawOf(buf, spki),
    keyOid,
    curveOid,
    info: {
      subject: subj.cn,
      organization: subj.o,
      issuer: iss.cn || iss.o,
      notBefore: validity?.children[0] ? timeOf(buf, validity.children[0]) : null,
      notAfter: validity?.children[1] ? timeOf(buf, validity.children[1]) : null,
    },
  };
}

const equalBytes = (a: Uint8Array, b: Uint8Array) => a.length === b.length && a.every((v, i) => v === b[i]);

/** Odstraní úvodní nuly INTEGER a doplní na pevnou délku (pro ECDSA r||s). */
function fixedInt(b: Uint8Array, size: number): Uint8Array {
  let s = 0;
  while (s < b.length - 1 && b[s] === 0) s++;
  const v = b.subarray(s);
  if (v.length > size) throw new Error("ECDSA: příliš dlouhé číslo");
  const out = new Uint8Array(size);
  out.set(v, size - v.length);
  return out;
}

const ab = (u: Uint8Array): ArrayBuffer => u.slice().buffer as ArrayBuffer;

/**
 * Rozbalí CMS SignedData. Vyhodí NotCmsError, pokud data nejsou podepsaná zpráva.
 */
export function openSignedData(buf: Uint8Array): SignedContent {
  let root: Asn1;
  try { root = parseDer(buf); } catch (e) { throw new NotCmsError((e as Error).message); }
  if (!isSeq(root) || root.children.length < 2) throw new NotCmsError("Není to CMS.");
  let ctype = "";
  try { ctype = oidOf(buf, root.children[0]); } catch { /* níže */ }
  if (ctype !== OID_SIGNED_DATA) throw new NotCmsError("Není to podepsaná zpráva (CMS SignedData).");
  const sd = root.children[1].children[0];
  if (!isSeq(sd)) throw new NotCmsError("Poškozený obal SignedData.");

  const kids = sd.children;
  const encap = kids[2];
  if (!isSeq(encap)) throw new NotCmsError("Chybí podepsaný obsah.");
  const eContentWrap = encap.children[1];
  if (!isCtx(eContentWrap, 0) || !eContentWrap.children[0]) throw new NotCmsError("Zpráva neobsahuje vložený obsah (oddělený podpis).");
  const content = contentOf(buf, eContentWrap.children[0]);

  let certsNode: Asn1 | undefined;
  let signerInfos: Asn1 | undefined;
  for (let i = 3; i < kids.length; i++) {
    if (isCtx(kids[i], 0)) certsNode = kids[i];
    else if (isSet(kids[i])) signerInfos = kids[i];
  }

  const verify = async (): Promise<SignatureInfo> => {
    const si = signerInfos?.children[0];
    if (!isSeq(si)) return { status: "unknown", contentIntact: null, signer: null, signingTime: null, reason: "no-signer" };

    const certs = (certsNode?.children ?? []).filter(isSeq).map((c) => parseCert(buf, c)).filter((c): c is ParsedCert => !!c);
    const sid = si.children[1];
    let cert: ParsedCert | undefined;
    if (isSeq(sid) && sid.children.length >= 2) {
      const sidIssuer = rawOf(buf, sid.children[0]);
      const sidSerial = contentOf(buf, sid.children[1]);
      cert = certs.find((c) => equalBytes(c.serial, sidSerial) && equalBytes(c.issuerRaw, sidIssuer));
    }
    cert ??= certs.length === 1 ? certs[0] : undefined;

    const sx = si.children;
    let k = 2;
    const digestOid = oidOf(buf, sx[k++].children[0]);
    let signedAttrs: Asn1 | undefined;
    if (isCtx(sx[k], 0)) signedAttrs = sx[k++];
    const sigAlgOid = oidOf(buf, sx[k++].children[0]);
    const signature = contentOf(buf, sx[k]);

    let messageDigest: Uint8Array | null = null;
    let signingTime: Date | null = null;
    for (const attr of signedAttrs?.children ?? []) {
      try {
        const oid = oidOf(buf, attr.children[0]);
        const val = attr.children[1]?.children[0];
        if (!val) continue;
        if (oid === OID_MESSAGE_DIGEST) messageDigest = contentOf(buf, val);
        if (oid === OID_SIGNING_TIME) signingTime = timeOf(buf, val);
      } catch { /* neznámý atribut */ }
    }

    const base: SignatureInfo = { status: "unknown", contentIntact: null, signer: cert?.info ?? null, signingTime };
    const hash = DIGESTS[digestOid];
    const subtle = globalThis.crypto?.subtle;
    if (!hash || !subtle) return { ...base, reason: "unsupported-digest" };

    let contentIntact: boolean | null = null;
    let signedBytes: Uint8Array;
    if (signedAttrs) {
      if (!messageDigest) return { ...base, reason: "no-digest" };
      const d = new Uint8Array(await subtle.digest(hash, ab(content)));
      contentIntact = equalBytes(d, messageDigest);
      if (!contentIntact) return { ...base, status: "invalid", contentIntact };
      // BER s neurčitou délkou by se musel překódovat do DER; v praxi se nevyskytuje.
      if (signedAttrs.end !== signedAttrs.contentEnd) return { ...base, contentIntact, reason: "unsupported-signature" };
      // Podpis se počítá nad DER „SET OF Attribute“, tj. [0] přepsané na tag SET.
      signedBytes = rawOf(buf, signedAttrs).slice();
      signedBytes[0] = 0x31;
    } else {
      signedBytes = content;
    }

    const alg = SIG_ALGS[sigAlgOid] ?? SIG_ALGS[cert?.keyOid ?? ""];
    if (!cert || !alg) return { ...base, contentIntact, reason: cert ? "unsupported-signature" : "no-certificate" };
    const sigHash = alg[1] ?? hash;
    try {
      let ok: boolean;
      if (alg[0] === "RSA") {
        const key = await subtle.importKey("spki", ab(cert.spki), { name: "RSASSA-PKCS1-v1_5", hash: sigHash }, false, ["verify"]);
        ok = await subtle.verify("RSASSA-PKCS1-v1_5", key, ab(signature), ab(signedBytes));
      } else {
        const curve = CURVES[cert.curveOid];
        if (!curve) return { ...base, contentIntact, reason: "unsupported-signature" };
        const key = await subtle.importKey("spki", ab(cert.spki), { name: "ECDSA", namedCurve: curve[0] }, false, ["verify"]);
        const seq = parseDer(signature);
        const raw = new Uint8Array(curve[1] * 2);
        raw.set(fixedInt(contentOf(signature, seq.children[0]), curve[1]), 0);
        raw.set(fixedInt(contentOf(signature, seq.children[1]), curve[1]), curve[1]);
        ok = await subtle.verify({ name: "ECDSA", hash: sigHash }, key, ab(raw), ab(signedBytes));
      }
      return { ...base, status: ok ? "valid" : "invalid", contentIntact };
    } catch {
      return { ...base, contentIntact, reason: "unsupported-signature" };
    }
  };

  return { content, verify };
}
