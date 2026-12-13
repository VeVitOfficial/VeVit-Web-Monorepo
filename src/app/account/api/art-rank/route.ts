import { createHmac, timingSafeEqual } from "node:crypto";
import { accountSupabase } from "@/lib/account-auth";
import { ArtUnavailableError, getArtProfile } from "@/lib/art/store";

/**
 * Rank „artist“ hned po odeslání přihlášky na vevit.art (volá server vevit.art, ne prohlížeč).
 *
 * Tělo: JSON {uid, exp}; hlavička `X-Art-Signature` = base64url(HMAC-SHA256(ART_SSO_SECRET,
 * "art-rank.v1." + tělo)). Předpona odděluje podpis od SSO ticketu se stejným tajemstvím.
 * Požadavek platí 2 minuty. Opakování nevadí: rank se jen přidá, a když ho admin
 * odebral (zamítnutá přihláška), zůstane odebraný.
 * Rank dostane jen účet, ke kterému v databázi vevit-art opravdu existuje přihláška.
 */

const NO_STORE = { "Cache-Control": "no-store" };
const MAX_AGE_MS = 120_000;

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const fail = (error: string, status: number) => Response.json({ error }, { status, headers: NO_STORE });

export async function POST(request: Request) {
  const secret = process.env.ART_SSO_SECRET?.trim() ?? "";
  if (secret.length < 32) {
    console.error("[art-rank] ART_SSO_SECRET chybí nebo je kratší než 32 znaků");
    return fail("Není nastavené.", 503);
  }

  const raw = await request.text();
  if (raw.length > 512) return fail("Neplatný požadavek.", 400);
  const given = Buffer.from(request.headers.get("x-art-signature") ?? "", "base64url");
  const expected = createHmac("sha256", secret).update(`art-rank.v1.${raw}`).digest();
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

  try {
    if (!(await getArtProfile(uid))) return fail("Přihláška nenalezena.", 404);
  } catch (error) {
    if (error instanceof ArtUnavailableError) return fail("VeVit Art je nedostupný.", 503);
    throw error;
  }

  const sb = accountSupabase();
  const { data: user } = await sb.from("users").select("id").eq("id", uid).limit(1).maybeSingle();
  if (!user) return fail("Uživatel nenalezen.", 404);

  // ignoreDuplicates: existující řádek (i odebraný rank) se nepřepíše.
  const { error } = await sb.from("user_ranks").upsert(
    { user_id: uid, rank_key: "artist", source: "signup", granted_by: null, granted_at: new Date().toISOString() },
    { onConflict: "user_id,rank_key", ignoreDuplicates: true },
  );
  if (error) {
    console.error("[art-rank] grant failed", error.message);
    return fail("Rank se nepodařilo přidělit.", 500);
  }
  return Response.json({ ok: true }, { headers: NO_STORE });
}
