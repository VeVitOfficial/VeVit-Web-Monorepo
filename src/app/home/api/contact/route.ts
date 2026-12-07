import { clientIp } from "@/lib/account-auth";
import { toolsRateLimit } from "@/lib/tools-rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Kontaktní formuláře VeVit (Home „Kontakt“, Podpora, poptávka VeVit Events) → jeden
// e-mail na VEVIT_FEEDBACK_EMAIL (výchozí info@vevit.cz) přes Resend. Nic se neukládá
// do databáze. Reply-To je e-mail odesílatele, takže se dá odpovědět rovnou z pošty.
// Odesílateli se záměrně nic neposílá (jinak by šlo formulář zneužít k rozesílání
// e-mailů na cizí adresy). Ochrana proti spamu: skryté pole „website“, minimální
// doba vyplnění a limit 5 zpráv / IP / 10 minut (fail-closed jako feedback.php).

const TO = "info@vevit.cz";
const FROM = "no-reply@vevit.cz";
const RATE_WIN = 600;
const RATE_MAX = 5;
const MIN_FILL_MS = 2500;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Kind = "kontakt" | "podpora" | "events";

// Povolená pole pro každý formulář a jejich popisky v e-mailu (nic jiného se nepřepošle).
const FIELDS: Record<Kind, { label: string; subject: (f: Record<string, string>) => string; fields: [string, string, number][] }> = {
  kontakt: {
    label: "VeVit — kontaktní formulář",
    subject: () => "Zpráva z webu VeVit",
    fields: [["name", "Jméno", 200], ["email", "E-mail", 254], ["message", "Zpráva", 5000]],
  },
  podpora: {
    label: "VeVit — podpora",
    subject: (f) => `VeVit podpora: ${f.application || "obecné"} / ${f.request_type || "dotaz"}`,
    fields: [["name", "Jméno", 200], ["email", "E-mail", 254], ["application", "Aplikace", 60], ["request_type", "Typ zprávy", 60], ["message", "Zpráva", 5000]],
  },
  events: {
    label: "VeVit Events — poptávka",
    subject: (f) => `VeVit Events: poptávka — ${f.type || "akce"}${f.date ? `, ${f.date}` : ""}`,
    fields: [
      ["name", "Jméno", 200], ["email", "E-mail", 254], ["phone", "Telefon", 40], ["type", "Typ akce", 80],
      ["date", "Termín", 120], ["location", "Lokalita", 160], ["guests", "Počet hostů", 12], ["budget", "Rozpočet", 60],
      ["message", "Představa o akci", 5000],
    ],
  },
};
const REQUIRED: Record<Kind, string[]> = {
  kontakt: ["name", "email", "message"],
  podpora: ["name", "email", "application", "request_type", "message"],
  events: ["name", "email", "type", "message"],
};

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
  const kind = body.form as Kind;
  const spec = FIELDS[kind];
  if (!spec) return reply(400, false, "Neznámý formulář.");

  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim() : "");
  // Honeypot a příliš rychlé odeslání: tvaříme se, že vše prošlo, ať se bot nic nedozví.
  const started = Number(body.started);
  if (str("website") !== "" || (Number.isFinite(started) && Date.now() - started < MIN_FILL_MS)) {
    return reply(200, true, "Děkujeme, zpráva byla odeslána.");
  }

  const values: Record<string, string> = {};
  for (const [key, , max] of spec.fields) {
    const v = str(key);
    if ([...v].length > max) return reply(413, false, "Některé pole je příliš dlouhé.");
    values[key] = v;
  }
  if (REQUIRED[kind].some((k) => values[k] === "")) return reply(400, false, "Vyplňte prosím všechna povinná pole.");
  if (!EMAIL_RE.test(values.email)) return reply(400, false, "Zadejte platný e-mail.");

  const ip = clientIp(request);
  const rate = await toolsRateLimit(ip, "contact", RATE_WIN, RATE_MAX);
  if (!rate.available) return reply(503, false, "Odeslání je dočasně nedostupné. Napište nám prosím přímo na info@vevit.cz.");
  if (!rate.allowed) return reply(429, false, "Odeslali jste už příliš mnoho zpráv. Zkuste to prosím za chvíli.");

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not configured");
    return reply(503, false, "Odeslání je dočasně nedostupné. Napište nám prosím přímo na info@vevit.cz.");
  }

  const lines = spec.fields.map(([key, label]) => `${label}: ${values[key] || "—"}`);
  const page = str("page").slice(0, 300);
  const text =
    `${spec.label}\n\n${lines.join("\n")}\n\n----------------------------------------\n` +
    `Stránka: ${page || "—"}\nIP: ${ip}\nČas: ${new Date().toISOString()}\n`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      signal: AbortSignal.timeout(15_000),
      body: JSON.stringify({
        from: `VeVit web <${FROM}>`,
        to: process.env.VEVIT_FEEDBACK_EMAIL?.trim() || TO,
        reply_to: values.email,
        subject: spec.subject(values).replace(/[\r\n]+/g, " ").slice(0, 180),
        text,
      }),
    });
    if (!res.ok) {
      console.error("[contact] Resend delivery failed", res.status, (await res.text().catch(() => "")).slice(0, 300));
      return reply(502, false, "Zprávu se nepodařilo odeslat. Zkuste to prosím znovu, nebo napište na info@vevit.cz.");
    }
  } catch (error) {
    console.error("[contact] Resend request failed", error instanceof Error ? error.message : error);
    return reply(502, false, "Zprávu se nepodařilo odeslat. Zkuste to prosím znovu, nebo napište na info@vevit.cz.");
  }
  return reply(200, true, kind === "events" ? "Děkujeme, poptávka dorazila. Ozveme se do 2 pracovních dnů." : "Děkujeme, zpráva byla odeslána. Odpovíme co nejdřív.");
}

export function GET(): Response {
  return Response.json({ error: "Method not allowed" }, { status: 405, headers: { Allow: "POST" } });
}
