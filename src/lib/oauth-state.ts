import { createHash, timingSafeEqual } from "node:crypto";

// __Host- prefix requires Secure, Path=/ and no Domain.
export const OAUTH_STATE_COOKIE = "__Host-vvoauth";

/**
 * True only when the browser holds the cookie set by start.php for this state.
 * Without it anyone could hand their own callback URL to a victim (login CSRF)
 * or have a victim's provider account linked to their own VeVit account.
 */
export function oauthStateMatchesCookie(cookieHeader: string | null, state: string): boolean {
  if (state === "") return false;
  const values = (cookieHeader ?? "").split(";").map((part) => part.trim())
    .filter((part) => part.startsWith(`${OAUTH_STATE_COOKIE}=`))
    .map((part) => part.slice(OAUTH_STATE_COOKIE.length + 1));
  if (values.length !== 1) return false;
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(values[0]), digest(state));
}
