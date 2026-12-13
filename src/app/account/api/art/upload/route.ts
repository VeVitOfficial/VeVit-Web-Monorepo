import { handleAccountRequest } from "@/lib/account-route";
import { json } from "@/lib/account-auth";
import { artCsrfValid, isArtist } from "@/lib/art/access";
import { ArtUnavailableError, createArtUploads, parseUploadRequest } from "@/lib/art/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Podepsané URL pro nahrání souborů do soukromého bucketu VeVit Art. Soubory jdou z prohlížeče
 * rovnou do úložiště (tělo funkce na Vercelu má limit 4,5 MB), server je pak při uložení ověří.
 */
export async function POST(request: Request): Promise<Response> {
  return handleAccountRequest(async (session) => {
    if (!artCsrfValid(request, session)) return json({ error: "Neplatný požadavek." }, 403);
    if (!(await isArtist(session.user.id))) return json({ error: "Sekce je jen pro umělce VeVit Art." }, 403);
    let body: Record<string, unknown> = {};
    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      body = {};
    }
    const parsed = parseUploadRequest(body);
    if (!parsed.ok) return json({ error: parsed.error, field: "files" }, 422);
    try {
      return json(await createArtUploads(parsed.files));
    } catch (error) {
      if (error instanceof ArtUnavailableError) {
        console.error("[art] upload prepare failed", error.message);
        return json({ error: "Nahrávání se teď nepodařilo připravit." }, 503);
      }
      throw error;
    }
  });
}
