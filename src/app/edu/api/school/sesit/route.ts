import { apiActor, json, readBody, text } from "@/lib/edu/aifb/api";
import { detectPersonalData } from "@/lib/edu/aifb/pii";
import { loadMemberships } from "@/lib/edu/school/store";
import { EXERCISE_COMPONENTS, isItemCategory, type ExerciseComponent } from "@/lib/edu/school/teacher-content";
import { isVevitAdmin } from "@/lib/edu/school/viewer";
import { isImageDataUrl, parseWorkbookReply, WORKBOOK_MAX_TEXT, workbookSystemPrompt } from "@/lib/edu/school/workbook";
import { toolsRateLimit } from "@/lib/tools-rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

// POST /edu/api/school/sesit  { component, category, text?, image? }
// Ze sešitu přes AI (U4): učitel pošle fotku (data URL, zmenšenou v prohlížeči) nebo text úlohy,
// model vrátí návrh cvičení. Nic se neukládá: fotka ani text se nelogují, návrh jde jen zpět
// učiteli do editoru. Poskytovatel přes AIFB_AI_* (OpenAI-kompatibilní), pro fotky
// AIFB_AI_VISION_MODEL (jinak AIFB_AI_MODEL).

const PER_USER = { namespace: "school-workbook", window: 3600, max: 20 } as const;
const GLOBAL = { namespace: "school-workbook-global", window: 3600, max: 200 } as const;

function settings(withImage: boolean) {
  const key = (process.env.AIFB_AI_API_KEY ?? process.env.EDU_AI_API_KEY ?? "").trim();
  if (!key) return null;
  const model = (process.env.AIFB_AI_MODEL ?? process.env.EDU_AI_MODEL ?? "gpt-4o-mini").trim();
  return {
    key,
    url: (process.env.AIFB_AI_API_URL ?? process.env.EDU_AI_API_URL ?? "https://api.openai.com/v1/chat/completions").trim(),
    model: withImage ? (process.env.AIFB_AI_VISION_MODEL ?? model).trim() : model,
  };
}

async function callModel(config: NonNullable<ReturnType<typeof settings>>, system: string, task: string, image: string | null): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 45_000);
  try {
    const content = image
      ? [{ type: "text", text: task || "Úloha je na fotce." }, { type: "image_url", image_url: { url: image } }]
      : task;
    const response = await fetch(config.url, {
      method: "POST",
      signal: controller.signal,
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${config.key}` },
      body: JSON.stringify({
        model: config.model,
        temperature: 0.2,
        max_tokens: 2000,
        messages: [{ role: "system", content: system }, { role: "user", content }],
      }),
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { choices?: { message?: { content?: unknown } }[] };
    const reply = data.choices?.[0]?.message?.content;
    return typeof reply === "string" ? reply : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(request: Request): Promise<Response> {
  const actor = await apiActor(request);
  if (actor instanceof Response) return actor;
  const [memberships, isAdmin] = await Promise.all([loadMemberships(actor.userId), isVevitAdmin(actor.userId)]);
  if (memberships.teacherOf.length === 0 && !isAdmin) return json({ ok: false, error: "forbidden" }, 403);

  const body = await readBody(request, 3_200_000);
  if (!body) return json({ ok: false, error: "too_big" }, 413);
  const component = body.component as ExerciseComponent;
  if (!EXERCISE_COMPONENTS.includes(component) || !isItemCategory(body.category)) return json({ ok: false, error: "bad_request" }, 400);
  const task = text(body.text, WORKBOOK_MAX_TEXT);
  const image = body.image === undefined || body.image === null || body.image === "" ? null : body.image;
  if (image !== null && !isImageDataUrl(image)) return json({ ok: false, error: "bad_image" }, 400);
  if (!task && !image) return json({ ok: false, error: "empty" }, 400);
  const pii = task ? detectPersonalData(task) : null;
  if (pii && pii !== "url") return json({ ok: false, error: "personal_data", kind: pii }, 422);

  const config = settings(image !== null);
  if (!config) return json({ ok: false, error: "not_configured" }, 503);
  const mine = await toolsRateLimit(actor.userId, PER_USER.namespace, PER_USER.window, PER_USER.max);
  if (!mine.available) return json({ ok: false, error: "unavailable" }, 503);
  if (!mine.allowed) return json({ ok: false, error: "rate_limited" }, 429);
  const budget = await toolsRateLimit("global", GLOBAL.namespace, GLOBAL.window, GLOBAL.max);
  if (!budget.available || !budget.allowed) return json({ ok: false, error: "rate_limited" }, 429);

  const reply = await callModel(config, workbookSystemPrompt(component, body.category), task, image);
  if (!reply) return json({ ok: false, error: "failed" }, 502);
  const draft = parseWorkbookReply(reply, component);
  return draft.ok
    ? json({ ok: true, title: draft.title, body: draft.body })
    : json({ ok: false, error: draft.error, ...(draft.details ? { errors: draft.details } : {}) }, 422);
}
