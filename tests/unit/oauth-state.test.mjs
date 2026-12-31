import test from "node:test";
import assert from "node:assert/strict";
import { OAUTH_STATE_COOKIE, oauthStateMatchesCookie } from "../../src/lib/oauth-state.ts";

const state = "a".repeat(43);

test("OAuth state projde jen s cookie prohlížeče, který přihlášení začal", () => {
  assert.equal(oauthStateMatchesCookie(`vevit-lang=cs; ${OAUTH_STATE_COOKIE}=${state}`, state), true);
  assert.equal(oauthStateMatchesCookie(null, state), false);
  assert.equal(oauthStateMatchesCookie("vevit-lang=cs", state), false);
  assert.equal(oauthStateMatchesCookie(`${OAUTH_STATE_COOKIE}=${"b".repeat(43)}`, state), false);
  assert.equal(oauthStateMatchesCookie(`x${OAUTH_STATE_COOKIE}=${state}`, state), false);
});

test("prázdný state ani zdvojená cookie neprojdou", () => {
  assert.equal(oauthStateMatchesCookie(`${OAUTH_STATE_COOKIE}=`, ""), false);
  assert.equal(oauthStateMatchesCookie(`${OAUTH_STATE_COOKIE}=${state}; ${OAUTH_STATE_COOKIE}=x`, state), false);
});
