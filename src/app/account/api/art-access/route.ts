import { createHmac, timingSafeEqual } from "node:crypto";
import { getUserAccess, hasPermission } from "@/lib/permissions";

/**
 * Přístup do Zákulisí na vevit.art (volá server vevit.art, ne prohlížeč).
 *
 * Tělo: JSON {uid, exp}; hlavička `X-Art-Signature` = base64url(HMAC-SHA256(ART_SSO_SECRET,
 * "art-access.v1." + tělo)). Předpona odděluje podpis od SSO ticketu a od art-rank.
 * Požadavek platí 2 minuty. Odpověď {artist, admin}:
 *   artist = platný rank „artist“,
 *   admin  = oprávnění „art.portal.manage“ (dnes jen admini s „*“).
 * Neznámý účet dostane {artist:false, admin:false}. Chyba načtení práv = fail closed.
 */

const NO_STORE = { "Cache-Control": "no-store" };
const MAX_AGE_MS = 120_000;

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const fail = (error: string, status: number) => Response.json({ error }, { status, headers: NO_STORE });

export async function POST(request: Request) {
  const secret = process.env.ART_SSO_SECRET?.trim() ?? "";
  if (secret.length < 32) {
    console.error("[art-access] ART_SSO_SECRET chybí nebo je kratší než 32 znaků");
    return fail("Není nastavené.", 503);
  }

  const raw = await request.text();
  if (raw.length > 512) return fail("Neplatný požadavek.", 400);
  const given = Buffer.from(request.headers.get("x-art-signature") ?? "", "base64url");
  const expected = createHmac("sha256", secret).update(`art-access.v1.${raw}`).digest();
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return fail("Neplatný podpis.", 401);

  let uid = "";
  let exp = 0;
  try {
    const body = JSON.parse(raw) as { uid?: unknown; exp?: unknown };
    uid = typeof body.uid === "string" ? body.uid : "";
    exp = typeof body.exp === "number" ? body.exp : 0;
  } catch {
    return fail("Neplatný požadavek.", 400);
  }
  const now = Date.now();
  if (!/^[A-Za-z0-9-]{1,64}$/.test(uid)) return fail("Neplatný požadavek.", 400);
  if (exp < now || exp > now + MAX_AGE_MS) return fail("Požadavek vypršel.", 401);

  const access = await getUserAccess(uid);
  return Response.json(
    { artist: access.ranks.includes("artist"), admin: hasPermission(access, "art.portal.manage") },
    { headers: NO_STORE },
  );
}
