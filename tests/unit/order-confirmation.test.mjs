import test from "node:test";
import assert from "node:assert/strict";
import { orderLinkToken, verifyOrderLinkToken } from "../../src/lib/checkout/order-link.ts";
import { buildOrderConfirmationEmail, formatCzkMinor } from "../../src/lib/checkout/order-email.ts";

const SECRET = "x".repeat(40);
const ID = "a".repeat(32);
const HASH = "b".repeat(64);

test("order link token verifies only for the same order, grant hash and secret", () => {
  const token = orderLinkToken(SECRET, ID, HASH);
  assert.match(token, /^[A-Za-z0-9_-]{43}$/);
  assert.equal(verifyOrderLinkToken(SECRET, ID, HASH, token), true);
  assert.equal(verifyOrderLinkToken(SECRET, "c".repeat(32), HASH, token), false);
  assert.equal(verifyOrderLinkToken(SECRET, ID, "d".repeat(64), token), false);
  assert.equal(verifyOrderLinkToken("y".repeat(40), ID, HASH, token), false);
  assert.equal(verifyOrderLinkToken(SECRET, ID, HASH, ""), false);
  assert.equal(verifyOrderLinkToken(SECRET, ID, "", token), false);
  const tampered = `${token.slice(0, -1)}${token.endsWith("A") ? "B" : "A"}`;
  assert.equal(verifyOrderLinkToken(SECRET, ID, HASH, tampered), false);
});

test("czk formatting uses whole crowns and non-breaking spaces", () => {
  assert.equal(formatCzkMinor(129900), "1 299 Kč");
  assert.equal(formatCzkMinor(5050), "50,50 Kč");
  assert.equal(formatCzkMinor(0), "0 Kč");
});

const base = {
  orderNumber: "VV-2026-0001",
  customerName: "Jana Nováková",
  items: [{ name: "Nabíječka", quantity: 2, lineTotalMinor: 43800, backorder: true }],
  subtotalMinor: 43800,
  shippingMinor: 0,
  totalMinor: 43800,
  deliveryMethod: "packeta_pickup",
  point: { name: "Z-BOX Praha 1", street: "Národní 1", city: "Praha", zip: "11000" },
  paymentMethod: "card",
  orderUrl: "https://www.vevit.cz/store/api/order-link.php?id=x&t=y",
  guest: true,
  manualReview: false,
};

test("confirmation e-mail lists order, items, delivery and the personal link", () => {
  const { subject, text } = buildOrderConfirmationEmail(base);
  assert.equal(subject, "Potvrzení objednávky VV-2026-0001 – VeVit Store");
  assert.match(text, /^Dobrý den, Jana,/);
  assert.match(text, /2× Nabíječka – 438 Kč \(na objednávku\)/);
  assert.match(text, /objednáváme u dodavatele/);
  assert.match(text, /Doprava: zdarma/);
  assert.match(text, /Celkem zaplaceno: 438 Kč/);
  assert.match(text, /Zásilkovna – výdejní místo Z-BOX Praha 1/);
  assert.match(text, /Národní 1, 11000 Praha/);
  assert.match(text, /Platba: platební karta/);
  assert.ok(text.includes(base.orderUrl));
  assert.match(text, /platí 30 dní/);
});

test("account orders ask for sign-in, manual review is announced", () => {
  const { text } = buildOrderConfirmationEmail({ ...base, guest: false, manualReview: true, deliveryMethod: "address", point: null });
  assert.match(text, /přihlaste účtem VeVit/);
  assert.match(text, /ručně zkontrolujeme/);
  assert.match(text, /Doručení: na adresu/);
  assert.doesNotMatch(text, /platí 30 dní/);
});
