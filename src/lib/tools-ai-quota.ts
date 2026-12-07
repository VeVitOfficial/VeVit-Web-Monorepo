import "server-only";

import { accountSupabase, clientIp } from "@/lib/account-auth";
import { loadSessionFromCookies } from "@/lib/account-session";
import { getUserAccess } from "@/lib/permissions";
import { consumeRateLimit } from "@/lib/rate-limit";

/**
 * Denní limit AI dotazů v EveryTool podle tarifu (tiers.ai_daily_limit):
 * Zdarma 10, EveryTool Premium 200, Bronze 50, Silver 200, Gold 1000, Platinum bez limitu.
 * Přihlášený uživatel se počítá podle účtu, nepřihlášený podle IP (limit tarifu Zdarma).
 * Okno je 24 h od prvního dotazu. Fail-closed: když DB nejde, AI se nepovolí.
 */
export type AiQuota = { allowed: boolean; available: boolean; limit: number | null; tier: string };

const DAY = 86_400;
let cache: { at: number; limits: Map<string, number | null> } | null = null;

async function tierLimits(): Promise<Map<string, number | null> | null> {
  if (cache && Date.now() - cache.at < 300_000) return cache.limits;
  const { data, error } = await accountSupabase().from("tiers").select("key,ai_daily_limit");
  if (error || !Array.isArray(data)) return cache?.limits ?? null;
  const limits = new Map<string, number | null>(
    (data as { key: string; ai_daily_limit: number | null }[]).map((row) => [row.key, row.ai_daily_limit]),
  );
  cache = { at: Date.now(), limits };
  return limits;
}

export async function consumeAiQuota(request: Request): Promise<AiQuota> {
  const limits = await tierLimits();
  if (!limits) return { allowed: false, available: false, limit: null, tier: "free" };

  let userId: string | null = null;
  let tier = "free";
  try {
    const session = await loadSessionFromCookies();
    if (session) {
      userId = session.user.id;
      tier = (await getUserAccess(session.user.id)).tier;
    }
  } catch {
    // Nedostupný účetní backend: počítej jako nepřihlášený (přísnější limit Zdarma).
  }

  const limit = limits.has(tier) ? (limits.get(tier) ?? null) : (limits.get("free") ?? 10);
  if (limit === null) return { allowed: true, available: true, limit: null, tier };

  const identity = userId ? `user:${userId}` : `ip:${clientIp(request)}`;
  if (identity === "ip:unknown") return { allowed: false, available: false, limit, tier };
  const verdict = await consumeRateLimit("tools:ai-daily", identity, Math.max(1, limit), DAY);
  if (verdict === "unavailable") return { allowed: false, available: false, limit, tier };
  return { allowed: verdict === "ok", available: true, limit, tier };
}
