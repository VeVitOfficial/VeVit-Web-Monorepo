// Vygeneruje testovací .zfo (struktura jako z ISDS, podepsané vlastním testovacím certifikátem).
// Spuštění: node tests/fixtures/zfo/make-fixtures.mjs   (potřebuje openssl)
// Výstupy se commitují; testy openssl nepotřebují.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";

const here = new URL(".", import.meta.url).pathname;
const require = createRequire(import.meta.url);
const { PDFDocument, StandardFonts } = require("../../../public/tools/assets/js/lib/pdf-lib.min.js");

const pdf = await PDFDocument.create();
const page = pdf.addPage([300, 200]);
page.drawText("Testovaci priloha", { x: 30, y: 100, size: 18, font: await pdf.embedFont(StandardFonts.Helvetica) });
const pdfBytes = await pdf.save();
const png = readFileSync(join(here, "../sample.png"));
const b64 = (b) => Buffer.from(b).toString("base64").replace(/(.{76})/g, "$1\n");

const message = `<?xml version="1.0" encoding="UTF-8"?>
<q:MessageDownloadResponse xmlns:q="http://isds.czechpoint.cz/v20/message" xmlns:p="http://isds.czechpoint.cz/v20" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <q:dmReturnedMessage dmType="V">
    <p:dmDm>
      <p:dmID>1234567890</p:dmID>
      <p:dbIDSender>abc1234</p:dbIDSender>
      <p:dmSender>Finanční úřad pro Středočeský kraj</p:dmSender>
      <p:dmSenderAddress>Na Pankráci 1685/17, 140 21 Praha 4</p:dmSenderAddress>
      <p:dmSenderType>10</p:dmSenderType>
      <p:dmRecipient>Jan Novák</p:dmRecipient>
      <p:dmRecipientAddress>Dlouhá 1, 110 00 Praha 1</p:dmRecipientAddress>
      <p:dmAmbiguousRecipient xsi:nil="true"/>
      <p:dbIDRecipient>xyz9876</p:dbIDRecipient>
      <p:dmToHands/>
      <p:dmAnnotation>Výzva k podání daňového přiznání &amp; přílohy &lt;2024&gt;</p:dmAnnotation>
      <p:dmSenderRefNumber>FÚ-123/2024</p:dmSenderRefNumber>
      <p:dmLegalTitleLaw>280</p:dmLegalTitleLaw>
      <p:dmLegalTitleYear>2009</p:dmLegalTitleYear>
      <p:dmLegalTitleSect>47</p:dmLegalTitleSect>
      <p:dmPersonalDelivery>true</p:dmPersonalDelivery>
      <p:dmAllowSubstDelivery>true</p:dmAllowSubstDelivery>
      <p:dmFiles>
        <p:dmFile dmMimeType="application/pdf" dmFileMetaType="main" dmFileDescr="výzva.pdf">
          <p:dmEncodedContent>${b64(pdfBytes)}</p:dmEncodedContent>
        </p:dmFile>
        <p:dmFile dmMimeType="" dmFileMetaType="enclosure" dmFileDescr="foto > náhled.png">
          <p:dmEncodedContent>${b64(png)}</p:dmEncodedContent>
        </p:dmFile>
        <p:dmFile dmMimeType="text/plain" dmFileMetaType="enclosure" dmFileDescr="../poznámka.txt">
          <p:dmEncodedContent>${b64(Buffer.from("Příliš žluťoučký kůň.\n"))}</p:dmEncodedContent>
        </p:dmFile>
      </p:dmFiles>
    </p:dmDm>
    <q:dmHash algorithm="SHA-256">q83vEjRWeJA=</q:dmHash>
    <q:dmDeliveryTime>2024-03-05T10:15:30.123+01:00</q:dmDeliveryTime>
    <q:dmAcceptanceTime>2024-03-06T08:00:00.000+01:00</q:dmAcceptanceTime>
    <q:dmMessageStatus>6</q:dmMessageStatus>
    <q:dmAttachmentSize>12</q:dmAttachmentSize>
  </q:dmReturnedMessage>
</q:MessageDownloadResponse>
`;

const delivery = `<?xml version="1.0" encoding="UTF-8"?>
<q:GetDeliveryInfoResponse xmlns:q="http://isds.czechpoint.cz/v20/message" xmlns:p="http://isds.czechpoint.cz/v20">
  <q:dmDelivery dmType="K">
    <p:dmDm>
      <p:dmID>555</p:dmID>
      <p:dbIDSender>xyz9876</p:dbIDSender>
      <p:dmSender>Jan Novák</p:dmSender>
      <p:dmRecipient>Městský úřad Kolín</p:dmRecipient>
      <p:dbIDRecipient>def5678</p:dbIDRecipient>
      <p:dmAnnotation>Žádost o výpis</p:dmAnnotation>
    </p:dmDm>
    <q:dmDeliveryTime>2024-04-01T12:00:00+02:00</q:dmDeliveryTime>
    <q:dmAcceptanceTime>2024-04-02T09:30:00+02:00</q:dmAcceptanceTime>
    <q:dmMessageStatus>6</q:dmMessageStatus>
    <q:dmEvents>
      <q:dmEvent><q:dmEventTime>2024-04-01T12:00:00+02:00</q:dmEventTime><q:dmEventDescr>EV5: Zpráva byla dodána do schránky.</q:dmEventDescr></q:dmEvent>
      <q:dmEvent><q:dmEventTime>2024-04-02T09:30:00+02:00</q:dmEventTime><q:dmEventDescr>EV4: Zpráva byla doručena přihlášením oprávněné osoby.</q:dmEventDescr></q:dmEvent>
    </q:dmEvents>
  </q:dmDelivery>
</q:GetDeliveryInfoResponse>
`;

const tmp = mkdtempSync(join(tmpdir(), "zfo-"));
const ssl = (...a) => execFileSync("openssl", a, { stdio: ["ignore", "pipe", "pipe"] });
ssl("req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "3650", "-subj", "/CN=Testovací ISDS/O=VeVit test", "-utf8", "-keyout", join(tmp, "rsa.key"), "-out", join(tmp, "rsa.crt"));
ssl("req", "-x509", "-newkey", "ec", "-pkeyopt", "ec_paramgen_curve:P-256", "-nodes", "-days", "3650", "-subj", "/CN=EC test", "-keyout", join(tmp, "ec.key"), "-out", join(tmp, "ec.crt"));
writeFileSync(join(tmp, "message.xml"), message);
writeFileSync(join(tmp, "delivery.xml"), delivery);

const sign = (input, key, out, extra = []) =>
  ssl("cms", "-sign", "-binary", "-nodetach", "-md", "sha256", "-in", join(tmp, input), "-signer", join(tmp, `${key}.crt`), "-inkey", join(tmp, `${key}.key`), "-outform", "DER", "-out", join(here, out), ...extra);

sign("message.xml", "rsa", "message-rsa.zfo");
sign("message.xml", "rsa", "message-stream.zfo", ["-stream"]);
sign("delivery.xml", "ec", "delivery-ec.zfo");
writeFileSync(join(here, "message.xml"), message);
console.log("OK →", here);
