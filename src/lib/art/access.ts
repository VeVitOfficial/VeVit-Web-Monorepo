import "server-only";

import { timingSafeEqual } from "node:crypto";
import type { AccountSession } from "@/lib/account-session";
import { getUserAccess } from "@/lib/permissions";

/** Sekce VeVit Art je jen pro platný rank artist (přiděluje admin v konzoli). */
export async function isArtist(userId: string): Promise<boolean> {
  return (await getUserAccess(userId)).ranks.includes("artist");
}

/** Zápisy musí poslat CSRF token session (X-CSRF-Token), stejně jako zbytek účtu. */
export function artCsrfValid(request: Request, session: AccountSession): boolean {
  const submitted = Buffer.from(request.headers.get("x-csrf-token") ?? "");
  const expected = Buffer.from(session.csrfToken);
  return submitted.length === expected.length && timingSafeEqual(submitted, expected);
}
