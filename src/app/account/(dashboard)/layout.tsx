import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { Metadata } from "next";

import { loadSessionFromCookies, AccountBackendUnavailableError } from "@/lib/account-session";
import { AccountShell } from "@/components/account/account-shell";
import { SessionProvider, type AccountUser } from "@/components/account/session";
import { AccountLocaleProvider } from "@/components/account/locale-context";
import { accountDictFor, accountT, type AccountLocale } from "@/lib/account-i18n-server";
import { AccountI18n } from "@/components/account/i18n-provider";

// Design systém v pořadí podle legacy account/index.php:
// fonty → účtové styly → session (bootstrap states) → app switcher → pill.
import "../../../../public/assets/fonts/vevit-fonts.css";
import "@/styles/account.css";
import "../../../../public/assets/shared/session.css";
import "../../../../public/assets/shared/app-switcher.css";
import "@/components/account/language-pill.css";
import { getUserAccess, hasPermission } from "@/lib/permissions";
import { withReturnTo } from "@/lib/return-to";

const SUPPORTED: readonly string[] = ["cs", "en", "de", "es", "uk", "fr", "sk"];

async function requestLocale(): Promise<AccountLocale> {
  const value = (await headers()).get("x-vv-locale");
  return value && SUPPORTED.includes(value) ? (value as AccountLocale) : "cs";
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await requestLocale();
  return { title: accountT("doc.sectionSuffix", locale) };
}

export default async function AccountLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await requestLocale();

  // Paritní verze login_gate_run() z account/index.php: 503, 401 → login,
  // nekompletní profil → /account/onboarding, jinak render s bootstrap daty.
  let user: AccountUser;
  let csrfToken: string;
  let showConsole = false;
  let showArt = false;
  try {
    const session = await loadSessionFromCookies();
    if (!session) redirect(withReturnTo("/account/login", (await headers()).get("x-vv-path")));
    user = session.user as unknown as AccountUser;
    csrfToken = session.csrfToken;
    const fullName = String(user.full_name ?? "").trim();
    const nickname = String(user.nickname ?? "").trim();
    if (!fullName || !nickname) redirect("/account/onboarding");
    const access = await getUserAccess(session.user.id);
    showConsole = hasPermission(access, "admin.console");
    // VeVit Art jen pro rank artist (ne pro každého admina s „*“).
    showArt = access.ranks.includes("artist");
  } catch (error) {
    if (error instanceof AccountBackendUnavailableError) {
      return (
        <main
          style={{
            minHeight: "100vh",
            display: "grid",
            placeItems: "center",
            padding: "24px",
            fontFamily: "var(--font-sans, system-ui)",
            color: "var(--text, inherit)",
          }}
        >
          <p>Služba je dočasně nedostupná. Zkuste to prosím za chvíli.</p>
        </main>
      );
    }
    // redirect() funguje vyhozením — necháme projít i ostatní chyby.
    throw error;
  }

  return (
    <AccountI18n dicts={accountDictFor(locale)}>
      <AccountLocaleProvider locale={locale}>
        <SessionProvider user={user} csrfToken={csrfToken}>
          <AccountShell showConsole={showConsole} showArt={showArt}>{children}</AccountShell>
        </SessionProvider>
      </AccountLocaleProvider>
    </AccountI18n>
  );
}