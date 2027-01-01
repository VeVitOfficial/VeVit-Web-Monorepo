import { NextResponse } from "next/server";
import { createHmac, randomBytes } from "node:crypto";
import { loadSessionFromCookies, AccountBackendUnavailableError } from "@/lib/account-session";
import { signInPath } from "@/lib/return-to";

/**
 * Přihlášení do VeVit Games (games.vevit.cz).
 *
 * Cookie `__Host-vvsession` se na jinou doménu nepřenese, proto přihlášenému
 * uživateli vydáme krátký podepsaný ticket a přesměrujeme ho na hry, které ho
 * vymění za vlastní session. Ticket platí 60 s a hry ho přijmou jen jednou.
 *
 * Tvar: base64url(JSON{uid,nick,exp,n,s}) + "." + base64url(HMAC-SHA256).
 * `s` je state, který hry uložily do cookie prohlížeče; ticket tak platí jen v něm.
 * Tajemství `GAMES_SSO_SECRET` musí být stejné i v API her. Cíl přesměrování
 * je pevný (`GAMES_URL`), z požadavku se nebere — žádný open redirect.
 */

const TICKET_TTL_MS = 60_000;

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const secret = process.env.GAMES_SSO_SECRET?.trim() ?? "";
  if (secret.length < 32) {
    console.error("[games-sso] GAMES_SSO_SECRET chybí nebo je kratší než 32 znaků");
    return NextResponse.json({ error: "Přihlášení do her není nastavené." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }

  // State přišel ze her (`/api/auth/sso/start`). Bez něj by šlo hráči podstrčit cizí ticket.
  const state = new URL(request.url).searchParams.get("state") ?? "";
  if (!/^[A-Za-z0-9_-]{16,64}$/.test(state)) {
    return NextResponse.json({ error: "Přihlášení do her začni na games.vevit.cz." }, { status: 400, headers: { "Cache-Control": "no-store" } });
  }

  let session;
  try {
    session = await loadSessionFromCookies();
  } catch (error) {
    if (error instanceof AccountBackendUnavailableError) {
      return NextResponse.json({ error: "Služba je dočasně nedostupná." }, { status: 503, headers: { "Cache-Control": "no-store" } });
    }
    throw error;
  }

  // Nepřihlášený nejdřív na přihlášení (nebo registraci) a pak rovnou zpět sem se stejným state.
  if (!session) return NextResponse.redirect(new URL(signInPath(new URL(request.url)), request.url), 302);

  const user = session.user;
  const nickname = typeof user.nickname === "string" && user.nickname ? user.nickname : "";
  const body = Buffer.from(JSON.stringify({
    uid: user.id,
    nick: nickname,
    exp: Date.now() + TICKET_TTL_MS,
    n: randomBytes(12).toString("base64url"),
    s: state,
  })).toString("base64url");
  const signature = createHmac("sha256", secret).update(body).digest("base64url");

  const games = (process.env.GAMES_URL?.trim() || "https://games.vevit.cz").replace(/\/+$/, "");
  const target = new URL("/api/auth/sso", games);
  target.searchParams.set("ticket", `${body}.${signature}`);
  return NextResponse.redirect(target, { status: 302, headers: { "Cache-Control": "no-store" } });
}
