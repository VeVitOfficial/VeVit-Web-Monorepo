import "server-only";

// Data vlastního obsahu učitelů (migrace 032): cvičení, teorie a kurzy, sdílení do komunity,
// moderace a nahlášení. Jen server (secret klíč). Kdo smí co, kontroluje API; tady se jen čte
// a zapisuje. Chyba čtení = prázdný výsledek nebo null.

import { accountSupabase } from "@/lib/account-auth";
import {
  isItemCategory, isItemKind, isTeacherItemId, teacherItemId, uuidOfItem,
  type ItemBody, type ItemCategory, type ShareState, type TeacherItem, type TeacherItemKind,
} from "./teacher-content";

const sb = () => accountSupabase();
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const COLUMNS = "id,owner_id,school_id,kind,category,title,body,source,shared,review_note,copied_from,created_at,updated_at";

type Row = {
  id: string; owner_id: string; school_id: string | null; kind: string; category: string; title: string; body: ItemBody;
  source: TeacherItem["source"]; shared: ShareState; review_note: string | null; copied_from: string | null; created_at: string; updated_at: string;
};

const toItem = (row: Row): TeacherItem | null =>
  isItemKind(row.kind) && isItemCategory(row.category)
    ? {
      id: row.id, ownerId: row.owner_id, schoolId: row.school_id, kind: row.kind, category: row.category, title: row.title,
      body: row.body, source: row.source, shared: row.shared, reviewNote: row.review_note, copiedFrom: row.copied_from,
      createdAt: row.created_at, updatedAt: row.updated_at,
    }
    : null;

const items = (rows: unknown[] | null): TeacherItem[] => (rows ?? []).map((row) => toItem(row as Row)).filter((item): item is TeacherItem => item !== null);

/** Položka podle uuid nebo „t-<uuid>“ (i archivovaná ne). */
export async function getItem(id: string): Promise<TeacherItem | null> {
  const uuid = isTeacherItemId(id) ? uuidOfItem(id) : id;
  if (!UUID.test(uuid)) return null;
  const { data, error } = await sb().from("edu_teacher_items").select(COLUMNS).eq("id", uuid).is("archived_at", null).maybeSingle();
  return error || !data ? null : toItem(data as Row);
}

export async function listOwnItems(ownerId: string): Promise<TeacherItem[] | null> {
  const { data, error } = await sb().from("edu_teacher_items").select(COLUMNS).eq("owner_id", ownerId).is("archived_at", null).order("updated_at", { ascending: false }).limit(500);
  return error ? null : items(data);
}

/** Položky podle id „t-<uuid>“ (pro třídu, kurz, žáka). Pořadí odpovídá vstupu. */
export async function itemsByLessonIds(lessonIds: readonly string[]): Promise<Map<string, TeacherItem>> {
  const uuids = [...new Set(lessonIds.filter(isTeacherItemId).map(uuidOfItem))];
  if (uuids.length === 0) return new Map();
  const { data, error } = await sb().from("edu_teacher_items").select(COLUMNS).in("id", uuids).is("archived_at", null);
  if (error) return new Map();
  return new Map(items(data).map((item) => [teacherItemId(item.id), item]));
}

export async function createItem(input: {
  ownerId: string; schoolId: string | null; kind: TeacherItemKind; category: ItemCategory; title: string; body: ItemBody;
  source?: TeacherItem["source"]; copiedFrom?: string | null;
}): Promise<string | null> {
  const { data, error } = await sb().from("edu_teacher_items").insert({
    owner_id: input.ownerId, school_id: input.schoolId, kind: input.kind, category: input.category, title: input.title, body: input.body,
    source: input.source ?? "manual", copied_from: input.copiedFrom ?? null,
  }).select("id").single();
  return error || !data ? null : (data.id as string);
}

/** Úprava obsahu. Sdílená položka se po úpravě vrací ke schválení (R7: změněný text musí znovu projít). */
export async function updateItem(item: TeacherItem, title: string, body: ItemBody): Promise<boolean> {
  const shared: ShareState = item.shared === "shared" || item.shared === "pending" ? "pending" : item.shared;
  const { error } = await sb().from("edu_teacher_items")
    .update({ title, body, shared, updated_at: new Date().toISOString() })
    .eq("id", item.id).is("archived_at", null);
  return !error;
}

export async function archiveItem(id: string): Promise<boolean> {
  const { error } = await sb().from("edu_teacher_items").update({ archived_at: new Date().toISOString(), shared: "private" }).eq("id", id);
  return !error;
}

export async function setShare(id: string, shared: ShareState, by: string | null = null, note: string | null = null): Promise<boolean> {
  const now = new Date().toISOString();
  const patch: Record<string, unknown> = { shared, review_note: note };
  if (shared === "pending") patch.shared_at = now;
  if (shared === "shared" || shared === "rejected") patch.reviewed_by = by;
  const { error } = await sb().from("edu_teacher_items").update(patch).eq("id", id).is("archived_at", null);
  return !error;
}

/**
 * Rozhodnutí správce o žádosti o sdílení. Platí jen pro verzi, kterou správce viděl: když autor
 * položku mezitím upravil (jiné updated_at) nebo už není ve stavu pending, nic se nezmění ("stale").
 */
export async function reviewItem(id: string, approve: boolean, by: string, note: string | null, seenUpdatedAt: string): Promise<"ok" | "stale" | "error"> {
  const { data, error } = await sb().from("edu_teacher_items")
    .update({ shared: approve ? "shared" : "rejected", reviewed_by: by, review_note: approve ? null : note })
    .eq("id", id).eq("shared", "pending").eq("updated_at", seenUpdatedAt).is("archived_at", null)
    .select("id");
  if (error) return "error";
  return Array.isArray(data) && data.length === 1 ? "ok" : "stale";
}

// ── Komunita ───────────────────────────────────────────────────────────────

export type CommunityItem = TeacherItem & { ownerName: string; reports: number };

async function ownerNames(ids: string[]): Promise<Map<string, string>> {
  if (ids.length === 0) return new Map();
  const { data } = await sb().from("users").select("id,nickname").in("id", [...new Set(ids)]);
  return new Map((data ?? []).map((row) => [row.id as string, (row.nickname as string | null) || "Učitel"]));
}

async function reportCounts(ids: string[]): Promise<Map<string, number>> {
  if (ids.length === 0) return new Map();
  const { data } = await sb().from("edu_teacher_item_reports").select("item_id").in("item_id", ids).is("resolved_at", null);
  const counts = new Map<string, number>();
  for (const row of data ?? []) counts.set(row.item_id as string, (counts.get(row.item_id as string) ?? 0) + 1);
  return counts;
}

/** Sdílené položky (pro všechny učitele), nebo čekající na schválení (pro správce VeVit). */
export async function listCommunity(state: "shared" | "pending", filter: { category?: ItemCategory; kind?: TeacherItemKind } = {}): Promise<CommunityItem[] | null> {
  let query = sb().from("edu_teacher_items").select(COLUMNS).eq("shared", state).is("archived_at", null);
  if (filter.category) query = query.eq("category", filter.category);
  if (filter.kind) query = query.eq("kind", filter.kind);
  const { data, error } = await query.order("shared_at", { ascending: false }).limit(300);
  if (error) return null;
  const list = items(data);
  const [names, reports] = await Promise.all([ownerNames(list.map((i) => i.ownerId)), reportCounts(list.map((i) => i.id))]);
  return list.map((item) => ({ ...item, ownerName: names.get(item.ownerId) ?? "Učitel", reports: reports.get(item.id) ?? 0 }));
}

/** Sdílené položky s otevřeným nahlášením (pro správce VeVit). */
export async function listReported(): Promise<(CommunityItem & { reasons: string[] })[]> {
  const { data, error } = await sb().from("edu_teacher_item_reports").select("item_id,reason").is("resolved_at", null).limit(300);
  if (error || !data?.length) return [];
  const reasons = new Map<string, string[]>();
  for (const row of data) reasons.set(row.item_id as string, [...(reasons.get(row.item_id as string) ?? []), row.reason as string]);
  const { data: rows } = await sb().from("edu_teacher_items").select(COLUMNS).in("id", [...reasons.keys()]).is("archived_at", null);
  const list = items(rows ?? []);
  const names = await ownerNames(list.map((i) => i.ownerId));
  return list.map((item) => ({ ...item, ownerName: names.get(item.ownerId) ?? "Učitel", reports: reasons.get(item.id)?.length ?? 0, reasons: reasons.get(item.id) ?? [] }));
}

export async function reportItem(itemId: string, userId: string, reason: string): Promise<boolean> {
  const { error } = await sb().from("edu_teacher_item_reports")
    .upsert({ item_id: itemId, user_id: userId, reason, created_at: new Date().toISOString(), resolved_at: null }, { onConflict: "item_id,user_id" });
  return !error;
}

export async function resolveReports(itemId: string): Promise<boolean> {
  const { error } = await sb().from("edu_teacher_item_reports").update({ resolved_at: new Date().toISOString() }).eq("item_id", itemId).is("resolved_at", null);
  return !error;
}

/** Kopie sdílené položky do vlastního obsahu (učitel ji pak smí upravit a zadat). */
export async function copyItem(item: TeacherItem, ownerId: string, schoolId: string | null): Promise<string | null> {
  return createItem({ ownerId, schoolId, kind: item.kind, category: item.category, title: item.title, body: item.body, source: "community", copiedFrom: item.id });
}
