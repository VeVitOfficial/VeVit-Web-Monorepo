import "server-only";

import { json } from "@/lib/account-auth";
import { ArtUnavailableError } from "./store";
import { PortfolioError } from "./portfolio";

/** Společné zpracování chyb API portfolia: PortfolioError → { error, field }, výpadek vevit-art → 503. */
export function portfolioErrorResponse(error: unknown, label: string): Response {
  if (error instanceof PortfolioError) {
    return json(error.field ? { error: error.message, field: error.field } : { error: error.message }, error.status);
  }
  if (error instanceof ArtUnavailableError) {
    console.error(`[art-portfolio] ${label} failed`, error.message);
    return json({ error: "VeVit Art je teď nedostupný. Zkuste to prosím za chvíli." }, 503);
  }
  throw error;
}

export async function readJson(request: Request): Promise<Record<string, unknown>> {
  try {
    const body = (await request.json()) as unknown;
    return body && typeof body === "object" && !Array.isArray(body) ? (body as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}
