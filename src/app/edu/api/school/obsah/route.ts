import { apiActor, json, readBody, text } from "@/lib/edu/aifb/api";
import { assignLessons, groupForTeacher, loadMemberships } from "@/lib/edu/school/store";
import { canShare, cleanItem, courseLessons, isTeacherItemId, type CourseBody, type TeacherItem } from "@/lib/edu/school/teacher-content";
import {
  archiveItem, copyItem, createItem, getItem, itemsByLessonIds, reportItem, resolveReports, reviewItem, setShare, updateItem,
} from "@/lib/edu/school/teacher-store";
import { isVevitAdmin } from "@/lib/edu/school/viewer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// POST /edu/api/school/obsah  { action, ... }
// Vlastní obsah učitele (U2 cvičení, U5 teorie, U6 kurzy) a komunita (U3): uložit, archivovat,
// požádat o sdílení, převzít sdílenou položku, nahlásit. Správce VeVit schvaluje sdílení (R7)
// a řeší nahlášení. Obsah se vždy znovu kontroluje na serveru (cleanItem).

type Actor = { userId: string; isAdmin: boolean; schoolId: string | null };

const bad = (errors?: string[]) => json({ ok: false, error: "bad_request", ...(errors ? { errors } : {}) }, 400);
const forbidden = () => json({ ok: false, error: "forbidden" }, 403);
const notFound = () => json({ ok: false, error: "not_found" }, 404);
const done = (value: boolean, extra: Record<string, unknown> = {}) => (value ? json({ ok: true, ...extra }) : json({ ok: false, error: "failed" }, 500));

const mine = (item: TeacherItem, actor: Actor) => item.ownerId === actor.userId || actor.isAdmin;

function dueDate(value: unknown): string | null | undefined {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value !== "string" || value.length > 40) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

/** Kurz smí obsahovat jen vlastní cvičení a teorie téže kategorie (ne kurzy, ne cizí položky). */
async function courseItemsOk(body: CourseBody, ownerId: string, category: string): Promise<string[]> {
  const ids = courseLessons(body).filter(isTeacherItemId);
  if (ids.length === 0) return [];
  const found = await itemsByLessonIds(ids);
  return ids.filter((id) => {
    const item = found.get(id);
    return !item || item.ownerId !== ownerId || item.category !== category || item.kind === "course";
  });
}

export async function POST(request: Request): Promise<Response> {
  const auth = await apiActor(request);
  if (auth instanceof Response) return auth;
  const body = await readBody(request, 80_000);
  if (!body) return bad();
  const action = text(body.action, 30);
  const [memberships, isAdmin] = await Promise.all([loadMemberships(auth.userId), isVevitAdmin(auth.userId)]);
  if (memberships.teacherOf.length === 0 && !isAdmin) return forbidden();
  const actor: Actor = { userId: auth.userId, isAdmin, schoolId: memberships.teacherOf[0]?.id ?? null };

  if (action === "save") {
    const cleaned = cleanItem({ kind: body.kind, category: body.category, title: body.title, body: body.body });
    if (!cleaned.ok) return bad(cleaned.errors);
    const { kind, category, title, body: content } = cleaned.value;
    const existingId = text(body.id, 40);
    const existing = existingId ? await getItem(existingId) : null;
    if (existingId && !existing) return notFound();
    if (existing && (!mine(existing, actor) || existing.kind !== kind)) return forbidden();
    if (kind === "course") {
      const wrong = await courseItemsOk(content as CourseBody, existing?.ownerId ?? actor.userId, category);
      if (wrong.length) return bad([`Kurz může obsahovat jen tvá vlastní cvičení a teorie téhož stupně (${wrong.length} nesedí).`]);
    }
    if (existing) {
      if (existing.category !== category) return bad(["Stupeň uloženého obsahu nejde změnit. Vytvoř kopii."]);
      return done(await updateItem(existing, title, content), { id: existing.id });
    }
    const source = body.source === "workbook" ? "workbook" : "manual";
    const id = await createItem({ ownerId: actor.userId, schoolId: actor.schoolId, kind, category, title, body: content, source });
    return done(id !== null, { id });
  }

  const item = await getItem(text(body.id, 40));
  if (!item) return notFound();

  switch (action) {
    case "archive":
      return mine(item, actor) ? done(await archiveItem(item.id)) : forbidden();
    case "share": {
      if (!mine(item, actor)) return forbidden();
      if (!canShare(item)) return bad(["Sdílet jde jen vlastní cvičení nebo teorii, ne kurz ani převzatý obsah."]);
      // Autor potvrzuje, že obsah je jeho a sdílí ho pod licencí CC BY 4.0.
      if (body.agree !== true) return bad(["Potvrď, že obsah je tvůj a souhlasíš s licencí CC BY 4.0."]);
      return done(await setShare(item.id, "pending"));
    }
    case "unshare":
      return mine(item, actor) ? done(await setShare(item.id, "private")) : forbidden();
    case "copy": {
      if (item.shared !== "shared" && !mine(item, actor)) return forbidden();
      const id = await copyItem(item, actor.userId, actor.schoolId);
      return done(id !== null, { id });
    }
    case "report": {
      if (item.shared !== "shared") return forbidden();
      const reason = text(body.reason, 500);
      return reason ? done(await reportItem(item.id, actor.userId, reason)) : bad(["Napiš, co je špatně."]);
    }
    case "review": {
      if (!actor.isAdmin) return forbidden();
      // Schválení platí jen pro verzi, kterou správce viděl (seen = updatedAt). Upravil-li ji autor
      // mezitím, vrací se 409 a správce musí zkontrolovat novou verzi.
      const seen = text(body.seen, 40);
      if (!seen) return bad();
      const stale = () => json({ ok: false, error: "changed" }, 409);
      if (item.shared !== "pending" || item.updatedAt !== seen) return stale();
      const approve = body.decision === "approve";
      const result = await reviewItem(item.id, approve, actor.userId, approve ? null : text(body.note, 500) || null, seen);
      return result === "stale" ? stale() : done(result === "ok");
    }
    case "takedown": {
      if (!actor.isAdmin) return forbidden();
      const ok = await setShare(item.id, "rejected", actor.userId, text(body.note, 500) || null);
      return done(ok && (await resolveReports(item.id)));
    }
    case "dismiss_reports":
      return actor.isAdmin ? done(await resolveReports(item.id)) : forbidden();
    case "assign_course": {
      if (item.kind !== "course" || !mine(item, actor)) return forbidden();
      const group = await groupForTeacher(text(body.group_id, 40), { userId: actor.userId, isAdmin: actor.isAdmin });
      if (!group || group.category !== item.category) return notFound();
      const due = dueDate(body.due_at);
      if (due === undefined) return bad();
      const lessons = courseLessons(item.body as CourseBody);
      if ((await courseItemsOk(item.body as CourseBody, item.ownerId, item.category)).length) return bad(["Kurz obsahuje položku, která už neexistuje. Uprav kurz."]);
      return done(await assignLessons(group.id, lessons, due, text(body.note, 500), actor.userId), { count: lessons.length });
    }
    default:
      return json({ ok: false, error: "unknown_action" }, 400);
  }
}
