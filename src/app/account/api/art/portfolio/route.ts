import { handleAccountRequest } from "@/lib/account-route";
import { json } from "@/lib/account-auth";
import { artCsrfValid, isArtist } from "@/lib/art/access";
import { PORTFOLIO_MISSING, getOwnedPortfolio, savePortfolio } from "@/lib/art/portfolio";
import { portfolioErrorResponse, readJson } from "@/lib/art/portfolio-route";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Portfolio umělce na vevit.art: načtení (GET) a uložení (PUT). Změny jsou na webu hned. */
export async function GET(): Promise<Response> {
  return handleAccountRequest(async (session) => {
    if (!(await isArtist(session.user.id))) return json({ error: "Sekce je jen pro umělce VeVit Art." }, 403);
    try {
      const portfolio = await getOwnedPortfolio(session.user.id);
      return portfolio ? json(portfolio) : json({ error: PORTFOLIO_MISSING }, 404);
    } catch (error) {
      return portfolioErrorResponse(error, "load");
    }
  });
}

export async function PUT(request: Request): Promise<Response> {
  return handleAccountRequest(async (session) => {
    if (!artCsrfValid(request, session)) return json({ error: "Neplatný požadavek." }, 403);
    if (!(await isArtist(session.user.id))) return json({ error: "Sekce je jen pro umělce VeVit Art." }, 403);
    const body = await readJson(request);
    const updatedAt = typeof body.updatedAt === "string" ? body.updatedAt : "";
    if (!updatedAt) return json({ error: "Neplatný požadavek." }, 400);
    try {
      return json({ ok: true, ...(await savePortfolio(session.user.id, body.content, updatedAt)) });
    } catch (error) {
      return portfolioErrorResponse(error, "save");
    }
  });
}
