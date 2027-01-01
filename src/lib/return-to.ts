/**
 * Návrat na stránku, ze které přihlášení začalo.
 *
 * Adresa putuje v parametru `return_to` celým přihlášením (heslo, Google/GitHub/Discord,
 * dvoufázové ověření, registrace, dokončení profilu). Přijímá se jen cesta na tomto webu.
 * Bez závislostí na serveru, používají ji i formuláře v prohlížeči.
 */

export const RETURN_TO_FALLBACK = "/account";

const ORIGIN = "https://placeholder.invalid";
const MAX_PART = 300;
/** Obrazovky přihlašování: návrat na ně by uživatele po přihlášení znovu poslal na formulář. */
const AUTH_PAGE = /^(?:\/[a-z]{2})?\/account\/(?:login|register|verify-2fa|onboarding|forgot-password|reset-password)(?:\.php|\.html)?\/?$/;

/** Sanitize a same-origin return path (ported from vv_safe_return_to). */
export function safeReturnTo(raw: unknown, fallback = RETURN_TO_FALLBACK): string {
  if (typeof raw !== "string" || !raw.startsWith("/")) return fallback;
  let parsed: URL;
  try {
    // Parse against a placeholder origin so relative paths ("/account") yield a
    // pathname while scheme/host-bearing inputs are detectable via .origin.
    parsed = new URL(raw, ORIGIN);
  } catch {
    return fallback;
  }
  // Reject anything that carried its own scheme or host (incl. protocol-relative //host).
  if (parsed.origin !== ORIGIN) return fallback;
  const path = parsed.pathname;
  // One rawurldecode reveals /%2F%2F → // and /%5C → \ without triple-encode escape.
  let decodedPath: string;
  try {
    decodedPath = decodeURIComponent(path);
  } catch {
    decodedPath = path;
  }
  if (decodedPath.startsWith("//") || decodedPath.includes("\\")) return fallback;
  if (AUTH_PAGE.test(decodedPath)) return fallback;
  return path.slice(0, MAX_PART) + parsed.search.slice(0, MAX_PART) + parsed.hash.slice(0, MAX_PART);
}

/** Přidá k odkazu `return_to`; výchozí nebo nebezpečný cíl vynechá. */
export function withReturnTo(href: string, returnTo: unknown): string {
  const safe = safeReturnTo(returnTo);
  if (safe === RETURN_TO_FALLBACK) return href;
  return `${href}${href.includes("?") ? "&" : "?"}return_to=${encodeURIComponent(safe)}`;
}

/** Přihlášení nebo registrace (`?register=1`) s návratem na SSO adresu `url`; stejný state platí dál. */
export function signInPath(url: URL): string {
  const page = url.searchParams.get("register") === "1" ? "register" : "login";
  return withReturnTo(`/account/${page}`, `${url.pathname}?state=${encodeURIComponent(url.searchParams.get("state") ?? "")}`);
}
