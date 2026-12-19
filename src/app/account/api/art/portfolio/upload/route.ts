import { handleAccountRequest } from "@/lib/account-route";
import { json } from "@/lib/account-auth";
import { artCsrfValid, isArtist } from "@/lib/art/access";
import { createPortfolioUpload } from "@/lib/art/portfolio";
import { portfolioErrorResponse, readJson } from "@/lib/art/portfolio-route";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Podepsaná URL pro nahrání obrázku portfolia rovnou z prohlížeče. Tělo: { type, size }. */
export async function POST(request: Request): Promise<Response> {
  return handleAccountRequest(async (session) => {
    if (!artCsrfValid(request, session)) return json({ error: "Neplatný požadavek." }, 403);
    if (!(await isArtist(session.user.id))) return json({ error: "Sekce je jen pro umělce VeVit Art." }, 403);
    const body = await readJson(request);
    const type = typeof body.type === "string" ? body.type : "";
    const size = typeof body.size === "number" ? body.size : -1;
    try {
      return json(await createPortfolioUpload(session.user.id, type, size));
    } catch (error) {
      return portfolioErrorResponse(error, "upload");
    }
  });
}
