import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { storeAllowedOrigins } from "../../src/lib/store-origins.ts";

test("bez nastavení projde vlastní web, jinak by obchod odmítl každou reklamaci", () => {
  assert.deepEqual(storeAllowedOrigins({}), ["https://www.vevit.cz"]);
});

test("z adresy s cestou se bere jen origin, neplatné hodnoty se přeskočí", () => {
  assert.deepEqual(
    storeAllowedOrigins({ STORE_APP_URL: "https://shop.test/store/", STORE_ALLOWED_ORIGINS: "https://a.test, nesmysl,https://shop.test" }),
    ["https://shop.test", "https://a.test"],
  );
});

test("zákaznická agenda používá sdílený seznam", () => {
  assert.match(readFileSync(new URL("../../src/lib/store-agenda.ts", import.meta.url), "utf8"), /storeAllowedOrigins\(process\.env\)/);
});
