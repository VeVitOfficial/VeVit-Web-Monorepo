import { clientIp } from "@/lib/account-auth";
import { toolsRateLimit } from "@/lib/tools-rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Registrace produktu malého prodejce/výrobce do VeVit Store (/store/prodejci).
// Nic se neukládá do databáze: žádost se pošle jako jeden e-mail na VEVIT_FEEDBACK_EMAIL
// (stejný vzor jako edu/api/skoly-interest). Ochrana proti zneužití: Turnstile, skryté
// pole, minimální doba vyplnění a limit 3 žádosti / IP / 10 minut (fail-closed).

const TO = "info@vevit.cz";
const FROM = "no-reply@vevit.cz";
const RATE_WIN = 600;
const RATE_MAX = 3;
const MIN_FILL_MS = 3000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FIELDS: [key: string, label: string, max: number][] = [
  ["name", "Jméno a příjmení", 200],
  ["brand", "Název značky / provozovny", 200],
  ["email", "E-mail", 254],
  ["phone", "Telefon", 40],
  ["seller_type", "Typ prodejce", 40],
  ["ico", "IČO", 12],
  ["category", "Kategorie produktů", 120],
  ["product_name", "Název produktu", 200],
  ["product_description", "Popis produktu", 3000],
  ["price", "Představa o prodejní ceně (Kč)", 12],
  ["quantity", "Kolik kusů měsíčně zvládnu vyrobit", 60],
  ["weight", "Rozměry a hmotnost balíku", 120],
  ["photos_url", "Odkaz na fotky / web / e-shop", 500],
  ["note", "Poznámka", 3000],
];
const REQUIRED = ["name", "email", "seller_type", "category", "product_name", "product_description"];
const SELLER_TYPES = new Set(["osoba", "osvc", "firma"]);

function reply(status: number, ok: boolean, message: string): Response {
  return Response.json({ ok, message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    const parsed = (await request.json()) as unknown;
    body = parsed && typeof parsed === "object" && !Array.isArray(parsed) ? (parsed as Record<string, unknown>) : {};
  } catch {
    return reply(400, false, "Neplatný požadavek.");
  }
  const str = (key: string) => (typeof body[key] === "string" ? (body[key] as string).trim() : "");

  const started = Number(body.started);
  if (str("website") !== "" || (Number.isFinite(started) && Date.now() - started < MIN_FILL_MS)) {
    return reply(200, true, "Děkujeme, žádost dorazila.");
  }

  const values: Record<string, string> = {};
  for (const [key, , max] of FIELDS) {
    const value = str(key);
    if ([...value].length > max) return reply(413, false, "Některé pole je příliš dlouhé.");
    values[key] = value;
  }
  if (REQUIRED.some((key) => values[key] === "")) return reply(400, false, "Vyplňte prosím všechna povinná pole.");
  if (!EMAIL_RE.test(values.email)) return reply(400, false, "Zadejte platný e-mail.");
  if (!SELLER_TYPES.has(values.seller_type)) return reply(400, false, "Vyberte typ prodejce.");
  if (values.photos_url !== "" && !/^https?:\/\//i.test(values.photos_url)) {
    return reply(400, false, "Odkaz musí začínat http:// nebo https://.");
  }
  if (body.consent !== true) return reply(400, false, "Potvrďte prosím souhlas se zpracováním údajů.");

  const ip = clientIp(request);
  if (!(await verifyTurnstile(body.cf_turnstile, ip, "seller_apply"))) {
    return reply(400, false, "CAPTCHA ověření selhalo.");
  }
  const rate = await toolsRateLimit(ip, "seller-apply", RATE_WIN, RATE_MAX);
  if (!rate.available) return reply(503, false, "Odeslání je dočasně nedostupné. Zkuste to prosím později.");
  if (!rate.allowed) return reply(429, false, "Odeslali jste už příliš mnoho žádostí. Zkuste to za chvíli.");

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("[seller-apply] RESEND_API_KEY is not configured");
    return reply(503, false, "Odeslání je dočasně nedostupné. Zkuste to prosím později.");
  }

  const lines = FIELDS.map(([key, label]) => `${label}: ${values[key] || "—"}`);
  const text =
    `Nová žádost prodejce do VeVit Store\n\n${lines.join("\n")}\n\n----------------------------------------\n` +
    `Souhlas se zpracováním údajů: ano\nIP: ${ip}\nČas: ${new Date().toISOString()}\n`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      signal: AbortSignal.timeout(15_000),
      body: JSON.stringify({
        from: `VeVit Store <${FROM}>`,
        to: process.env.VEVIT_FEEDBACK_EMAIL?.trim() || TO,
        reply_to: values.email,
        subject: `VeVit Store: žádost prodejce — ${values.brand || values.name}`.replace(/[\r\n]+/g, " ").slice(0, 180),
        text,
      }),
    });
    if (!res.ok) {
      console.error("[seller-apply] Resend delivery failed", res.status, (await res.text().catch(() => "")).slice(0, 300));
      return reply(502, false, "Žádost se nepodařilo odeslat. Zkuste to prosím znovu později.");
    }
  } catch (error) {
    console.error("[seller-apply] Resend request failed", error instanceof Error ? error.message : error);
    return reply(502, false, "Žádost se nepodařilo odeslat. Zkuste to prosím znovu později.");
  }
  return reply(200, true, "Děkujeme, žádost dorazila. Ozveme se vám do 3 pracovních dnů.");
}

export function GET(): Response {
  return Response.json({ error: "Method not allowed" }, { status: 405, headers: { Allow: "POST" } });
}
