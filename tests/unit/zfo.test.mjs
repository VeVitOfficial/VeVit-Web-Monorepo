import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseZfo, envelopeRows, baseName, ZfoError, safeFileName, mimeOf } from "../../src/lib/zfo/message.ts";
import { parseXml } from "../../src/lib/zfo/xml.ts";

const fx = (n) => new Uint8Array(readFileSync(new URL(`../fixtures/zfo/${n}`, import.meta.url)));

test("podepsaná zpráva (RSA, DER): obálka, přílohy, podpis platný", async () => {
  const { message: m, verify } = parseZfo(fx("message-rsa.zfo"));
  assert.equal(m.kind, "message");
  assert.equal(m.dmType, "V");
  assert.equal(m.fields.dmID, "1234567890");
  assert.equal(m.fields.dmSender, "Finanční úřad pro Středočeský kraj");
  assert.equal(m.fields.dmAnnotation, "Výzva k podání daňového přiznání & přílohy <2024>");
  assert.equal(m.status, 6);
  assert.equal(m.files.length, 3);
  const [pdf, png, txt] = m.files;
  assert.equal(pdf.name, "výzva.pdf");
  assert.equal(pdf.mime, "application/pdf");
  assert.equal(new TextDecoder().decode(pdf.data.subarray(0, 5)), "%PDF-");
  assert.equal(png.name, "foto _ náhled.png");
  assert.equal(png.mime, "image/png", "nepovolené znaky ve jménu se nahradí; prázdný MIME se doplní podle přípony");
  assert.equal(txt.name, "_poznámka.txt", "cesta se ze jména odstraní");
  assert.equal(new TextDecoder().decode(txt.data), "Příliš žluťoučký kůň.\n");

  const sig = await verify();
  assert.equal(sig.status, "valid");
  assert.equal(sig.contentIntact, true);
  assert.equal(sig.signer.subject, "Testovací ISDS");
  assert.equal(sig.signer.organization, "VeVit test");
  assert.ok(sig.signingTime instanceof Date);
});

test("BER s neurčitou délkou (openssl -stream) se přečte stejně", async () => {
  const { message: m, verify } = parseZfo(fx("message-stream.zfo"));
  assert.equal(m.files.length, 3);
  assert.equal((await verify()).status, "valid");
});

test("doručenka (ECDSA P-256): události a druh zprávy", async () => {
  const { message: m, verify } = parseZfo(fx("delivery-ec.zfo"));
  assert.equal(m.kind, "delivery");
  assert.equal(m.files.length, 0);
  assert.deepEqual(m.events.map((e) => e.descr.slice(0, 3)), ["EV5", "EV4"]);
  const sig = await verify();
  assert.equal(sig.status, "valid");
  assert.equal(sig.signer.subject, "EC test");
});

test("změněný obsah se pozná jako neplatný podpis", async () => {
  const bytes = fx("message-rsa.zfo");
  const needle = new TextEncoder().encode("Jan Nov");
  const at = bytes.findIndex((_, i) => needle.every((b, j) => bytes[i + j] === b));
  assert.ok(at > 0);
  bytes[at] = "P".charCodeAt(0); // „Pan Novák“
  const { message: m, verify } = parseZfo(bytes);
  assert.equal(m.fields.dmRecipient, "Pan Novák");
  const sig = await verify();
  assert.equal(sig.status, "invalid");
  assert.equal(sig.contentIntact, false);
});

test("nepodepsané XML a base64 export se také načtou (bez ověření podpisu)", () => {
  const xml = fx("message.xml");
  const a = parseZfo(xml);
  assert.equal(a.verify, null);
  assert.equal(a.message.files.length, 3);
  const b64 = new TextEncoder().encode(Buffer.from(fx("message-rsa.zfo")).toString("base64"));
  const b = parseZfo(b64);
  assert.equal(b.message.fields.dmID, "1234567890");
  assert.notEqual(b.verify, null);
});

test("cizí soubory dají srozumitelnou chybu", () => {
  assert.throws(() => parseZfo(new TextEncoder().encode("ahoj světe")), (e) => e instanceof ZfoError && e.code === "not-zfo");
  assert.throws(() => parseZfo(new Uint8Array([0x50, 0x4b, 3, 4, 0, 0])), (e) => e instanceof ZfoError && e.code === "form602");
  assert.throws(() => parseZfo(new TextEncoder().encode("<html><body>x</body></html>")), (e) => e instanceof ZfoError && e.code === "not-zfo");
  assert.throws(() => parseZfo(new Uint8Array([0x30, 0x82, 0xff, 0xff, 1])), ZfoError);
});

test("řádky obálky: pořadí, zmocnění, ano/ne, pražský čas", () => {
  const { message: m } = parseZfo(fx("message-rsa.zfo"));
  const rows = Object.fromEntries(envelopeRows(m, "cs").map(([k, , v]) => [k, v]));
  assert.equal(envelopeRows(m, "cs")[0][0], "dmAnnotation");
  assert.equal(rows.legalTitle, "280/2009 Sb. § 47");
  assert.equal(rows.dmPersonalDelivery, "ano");
  assert.equal(rows.deliveryTime, "5. 3. 2024 10:15:30");
  assert.match(rows.status, /^6 – doručena přihlášením/);
  assert.ok(!("dmToHands" in rows), "prázdné pole se vynechá");
  assert.equal(baseName(m, "x.zfo"), "DZ_1234567890");
  const en = Object.fromEntries(envelopeRows(m, "en").map(([k, l]) => [k, l]));
  assert.equal(en.dmSender, "Sender");
});

test("XML parser: atribut s >, CDATA, entity, žádné rozbalování DTD", () => {
  const el = parseXml(`<?xml version="1.0"?><!DOCTYPE a [<!ENTITY x "BOOM">]><a:r xmlns:a="u" t="1 > 0"><b><![CDATA[<i>]]>&#x10D;&x;</b><c/></a:r>`);
  assert.equal(el.name, "r");
  assert.equal(el.attrs.t, "1 > 0");
  assert.equal(el.children[0].text, "<i>č&x;");
  assert.throws(() => parseXml("<a><b></a>"));
});

test("pomocné funkce jmen a typů", () => {
  assert.equal(safeFileName('a/b\\c:"d".pdf'), "a_b_c_d_.pdf");
  assert.equal(safeFileName("   "), "priloha");
  assert.equal(mimeOf("x.DOCX", "application/octet-stream"), "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
  assert.equal(mimeOf("x.bin", ""), "application/octet-stream");
});

test("ZFO → PDF: souhrn + PDF příloha jako strana + obrázek + ostatní vloženo jako soubor", async () => {
  const { createRequire } = await import("node:module");
  const require = createRequire(import.meta.url);
  const lib = "../../public/tools/assets/js/lib/";
  const PDFLib = require(`${lib}pdf-lib.min.js`);
  const fontkit = require(`${lib}invoice/fontkit.umd.min.js`);
  const font = (n) => readFileSync(new URL(`${lib}invoice/${n}`, import.meta.url));
  const { buildZfoPdf } = await import("../../src/lib/zfo/pdf.ts");

  const { message, verify } = parseZfo(fx("message-rsa.zfo"));
  const signature = await verify();
  const deps = { PDFLib, fontkit, regular: font("LiberationSans-Regular.ttf"), bold: font("LiberationSans-Bold.ttf") };
  const { bytes, fates } = await buildZfoPdf(message, { lang: "cs", appendPages: true, embedOthers: true, sourceName: "zprava.zfo", signature }, deps);
  assert.deepEqual(fates.map((f) => f.fate), ["pages", "pages", "embedded"]);
  const out = await PDFLib.PDFDocument.load(bytes);
  assert.equal(out.getPageCount(), 3, "souhrn + 1 strana PDF + 1 obrázek");
  assert.equal(out.getTitle(), "Výzva k podání daňového přiznání & přílohy <2024>");
  const names = out.catalog.lookup(PDFLib.PDFName.of("Names"));
  assert.ok(names?.lookup(PDFLib.PDFName.of("EmbeddedFiles")), "txt příloha je vložená jako soubor");

  const plain = await buildZfoPdf(message, { lang: "en", appendPages: false, embedOthers: false, sourceName: "x.zfo", signature: null }, deps);
  assert.deepEqual(plain.fates.map((f) => f.fate), ["skipped", "skipped", "skipped"]);
  assert.equal((await PDFLib.PDFDocument.load(plain.bytes)).getPageCount(), 1);

  const { message: dd } = parseZfo(fx("delivery-ec.zfo"));
  const r = await buildZfoPdf(dd, { lang: "cs", appendPages: true, embedOthers: true, sourceName: "dd.zfo", signature: null }, deps);
  assert.equal((await PDFLib.PDFDocument.load(r.bytes)).getPageCount(), 1);
});
