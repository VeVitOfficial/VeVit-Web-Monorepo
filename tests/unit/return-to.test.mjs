import test from "node:test";
import assert from "node:assert/strict";
import { safeReturnTo, withReturnTo } from "../../src/lib/return-to.ts";

test("cesta na tomto webu zůstane i s dotazem a kotvou", () => {
  assert.equal(safeReturnTo("/cs/edu/skoly?a=1#skola"), "/cs/edu/skoly?a=1#skola");
  assert.equal(safeReturnTo("/account/api/games-sso?state=abcdefghijklmnop"), "/account/api/games-sso?state=abcdefghijklmnop");
  assert.equal(safeReturnTo("/account/oidc/authorize?client_id=x"), "/account/oidc/authorize?client_id=x");
});

test("cizí web ani jeho převleky neprojdou", () => {
  for (const raw of ["https://evil.com", "//evil.com", "/\\evil.com", "/%2Fevil.com", "/%5Cevil.com", "/.//evil.com", "javascript:alert(1)", "twofa_reauth:setup", "cs/edu", "", null, 5]) {
    assert.equal(safeReturnTo(raw), "/account", String(raw));
  }
});

test("návrat na přihlašovací obrazovku by uživatele zacyklil", () => {
  for (const raw of ["/cs/account/login", "/account/register?x=1", "/de/account/verify-2fa.php", "/cs/account/onboarding"]) {
    assert.equal(safeReturnTo(raw), "/account", raw);
  }
});

test("withReturnTo přidá jen smysluplný cíl", () => {
  assert.equal(withReturnTo("/cs/account/login", "/cs/tools/pdf?x=1"), "/cs/account/login?return_to=%2Fcs%2Ftools%2Fpdf%3Fx%3D1");
  assert.equal(withReturnTo("/a?provider=google", "/cs/edu"), "/a?provider=google&return_to=%2Fcs%2Fedu");
  assert.equal(withReturnTo("/cs/account/login", ""), "/cs/account/login");
  assert.equal(withReturnTo("/cs/account/login", "//evil.com"), "/cs/account/login");
});
