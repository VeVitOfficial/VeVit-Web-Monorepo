// Signed order link for guest customers (sent in the order confirmation e-mail). Pure: node:crypto only.
//
// The raw guest grant exists only in the buyer's cookie, so the e-mail cannot carry it. The link carries
// an HMAC over the order's public id and its stored grant hash instead: it opens the same order for the
// same 30 days the grant is valid, and it stops working if the grant is ever replaced.
import { createHmac, timingSafeEqual } from "node:crypto";

/** Cookie grant values starting with this prefix are link tokens, not raw guest grants. */
export const ORDER_LINK_GRANT_PREFIX = "link:";

export function orderLinkToken(secret: string, publicId: string, grantHash: string): string {
  return createHmac("sha256", secret).update(`order-link:v1:${publicId}:${grantHash}`).digest("base64url");
}

export function verifyOrderLinkToken(secret: string, publicId: string, grantHash: string, token: string): boolean {
  if (!/^[A-Za-z0-9_-]{43}$/.test(token) || publicId === "" || grantHash === "") return false;
  const expected = Buffer.from(orderLinkToken(secret, publicId, grantHash));
  const actual = Buffer.from(token);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
