import { handleAccountRequest } from "@/lib/account-route";
import { json } from "@/lib/account-auth";
import { isArtist } from "@/lib/art/access";
import { readPortfolioImage } from "@/lib/art/portfolio";
import { portfolioErrorResponse } from "@/lib/art/portfolio-route";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Náhled obrázku z vlastního portfolia v editoru (soukromý bucket, jen pro přihlášeného umělce). */
export async function GET(request: Request): Promise<Response> {
  return handleAccountRequest(async (session) => {
    if (!(await isArtist(session.user.id))) return json({ error: "Sekce je jen pro umělce VeVit Art." }, 403);
    const path = new URL(request.url).searchParams.get("path") ?? "";
    try {
      const image = await readPortfolioImage(session.user.id, path);
      if (!image) return json({ error: "Obrázek nenalezen." }, 404);
      return new Response(image, {
        headers: {
          "content-type": "image/webp",
          "cache-control": "private, max-age=300",
          "x-content-type-options": "nosniff",
        },
      });
    } catch (error) {
      return portfolioErrorResponse(error, "image");
    }
  });
}
