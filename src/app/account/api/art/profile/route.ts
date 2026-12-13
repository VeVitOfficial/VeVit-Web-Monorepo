import { handleAccountRequest } from "@/lib/account-route";
import { json } from "@/lib/account-auth";
import { artCsrfValid, isArtist } from "@/lib/art/access";
import {
  ArtUnavailableError,
  artFilesPresent,
  getArtProfile,
  notifyArtTeam,
  parseArtProfileUpdate,
  updateArtProfile,
} from "@/lib/art/store";
import { ART_MAX_WORK_FILES } from "@/lib/art/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Úprava uměleckého profilu VeVit Art (jen rank artist). Tým dostane aktuální stav e-mailem. */
async function save(request: Request): Promise<Response> {
  return handleAccountRequest(async (session) => {
    if (!artCsrfValid(request, session)) return json({ error: "Neplatný požadavek." }, 403);
    if (!(await isArtist(session.user.id))) return json({ error: "Sekce je jen pro umělce VeVit Art." }, 403);

    let body: Record<string, unknown> = {};
    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      body = {};
    }
    const parsed = parseArtProfileUpdate(body);
    if (!parsed.ok) return json({ error: parsed.error.message, field: parsed.error.field }, 422);

    try {
      const current = await getArtProfile(session.user.id);
      if (!current) return json({ error: "K vašemu účtu nemáme přihlášku VeVit Art." }, 404);
      if (!(await artFilesPresent(parsed.applicationId, parsed.files))) {
        return json({ error: "Některé soubory se nenahrály, zkuste to prosím znovu.", field: "files" }, 422);
      }
      // Nová profilová fotka nahradí starou; ukázky se přidávají, nejvýš ART_MAX_WORK_FILES.
      const newPhoto = parsed.files.some((f) => f.kind === "profile");
      const files = [...current.files.filter((f) => !(newPhoto && f.kind === "profile")), ...parsed.files];
      if (files.filter((f) => f.kind === "work").length > ART_MAX_WORK_FILES) {
        return json({ error: `Ukázek může být nejvýš ${ART_MAX_WORK_FILES}.`, field: "files" }, 422);
      }
      const email = String(session.user.email ?? "");
      await updateArtProfile(session.user.id, { email, data: parsed.data, files });
      await notifyArtTeam(session.user.id, email, parsed.data, files);
      return json({ ok: true });
    } catch (error) {
      if (error instanceof ArtUnavailableError) {
        console.error("[art] profile update failed", error.message);
        return json({ error: "VeVit Art je teď nedostupný. Zkuste to prosím za chvíli." }, 503);
      }
      throw error;
    }
  });
}

export const PUT = save;
export const POST = save;
