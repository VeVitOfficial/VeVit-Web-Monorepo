import { NextResponse } from "next/server";
import { createHmac, randomBytes } from "node:crypto";
import { loadSessionFromCookies, AccountBackendUnavailableError } from "@/lib/account-session";

/**
 * Přihlášení do VeVit Art (vevit.art) VeVit účtem. Stejný princip jako games-sso.
 *
 * Cookie `__Host-vvsession` se na jinou doménu nepřenese, proto přihlášenému
 * uživateli vydáme krátký podepsaný ticket a přesměrujeme ho na vevit.art, který
 * ho vymění za vlastní session. Ticket platí 60 s a vevit.art ho přijme jen jednou.
 *
 * Tvar: base64url(JSON{uid,nick,email,name,exp,n,s}) + "." + base64url(HMAC-SHA256).
 * `s` je state, který vevit.art uložil do cookie prohlížeče; ticket tak platí jen v něm.
 * E-mail jde do ticketu, protože na něj vevit.art posílá potvrzení přihlášky a nabídky.
 * Tajemství `ART_SSO_SECRET` musí být stejné i na vevit.art. Cíl přesměrování
 * je pevný (`ART_URL`), z požadavku se nebere — žádný open redirect.
 */

const TICKET_TTL_MS = 60_000;
const NO_STORE = { "Cache-Control": "no-store" };

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const secret = process.env.ART_SSO_SECRET?.trim() ?? "";
  if (secret.length < 32) {
    console.error("[art-sso] ART_SSO_SECRET chybí nebo je kratší než 32 znaků");
    return NextResponse.json({ error: "Přihlášení do VeVit Art není nastavené." }, { status: 503, headers: NO_STORE });
  }

  // State přišel z vevit.art (`/api/auth/sso/start`). Bez něj by šlo uživateli podstrčit cizí ticket.
  const url = new URL(request.url);
  const state = url.searchParams.get("state") ?? "";
  if (!/^[A-Za-z0-9_-]{16,64}$/.test(state)) {
    return NextResponse.json({ error: "Přihlášení do VeVit Art začni na vevit.art." }, { status: 400, headers: NO_STORE });
  }

  let session;
  try {
    session = await loadSessionFromCookies();
  } catch (error) {
    if (error instanceof AccountBackendUnavailableError) {
      return NextResponse.json({ error: "Služba je dočasně nedostupná." }, { status: 503, headers: NO_STORE });
    }
    throw error;
  }

  // Nepřihlášený nejdřív na přihlášení a pak rovnou zpět sem (se stejným state).
  if (!session) {
    const back = `${url.pathname}${url.search}`;
    return NextResponse.redirect(new URL(`/account/login?return_to=${encodeURIComponent(back)}`, request.url), 302);
  }

  const user = session.user;
  const str = (v: unknown) => (typeof v === "string" ? v : "");
  const body = Buffer.from(JSON.stringify({
    uid: user.id,
    nick: str(user.nickname),
    email: str(user.email),
    name: str(user.full_name),
    exp: Date.now() + TICKET_TTL_MS,
    n: randomBytes(12).toString("base64url"),
    s: state,
  })).toString("base64url");
  const signature = createHmac("sha256", secret).update(body).digest("base64url");

  const art = (process.env.ART_URL?.trim() || "https://vevit.art").replace(/\/+$/, "");
  const target = new URL("/api/auth/sso", art);
  target.searchParams.set("ticket", `${body}.${signature}`);
  return NextResponse.redirect(target, { status: 302, headers: NO_STORE });
}
