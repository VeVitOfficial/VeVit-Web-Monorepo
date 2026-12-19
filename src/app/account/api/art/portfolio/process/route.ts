import { handleAccountRequest } from "@/lib/account-route";
import { json } from "@/lib/account-auth";
import { artCsrfValid, isArtist } from "@/lib/art/access";
import { processPortfolioUpload } from "@/lib/art/portfolio";
import { portfolioErrorResponse, readJson } from "@/lib/art/portfolio-route";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

/** Zpracování nahraného obrázku na vevit.art. Tělo: { tmpPath }. Vrací { path, width, height }. */
export async function POST(request: Request): Promise<Response> {
  return handleAccountRequest(async (session) => {
    if (!artCsrfValid(request, session)) return json({ error: "Neplatný požadavek." }, 403);
    if (!(await isArtist(session.user.id))) return json({ error: "Sekce je jen pro umělce VeVit Art." }, 403);
    const body = await readJson(request);
    const tmpPath = typeof body.tmpPath === "string" ? body.tmpPath : "";
    try {
      return json(await processPortfolioUpload(session.user.id, tmpPath));
    } catch (error) {
      return portfolioErrorResponse(error, "process");
    }
  });
}
