// Odeslání kontaktních formulářů na /home/api/contact (src/app/home/api/contact/route.ts).
export type ContactForm = "kontakt" | "podpora" | "events";

export async function sendContact(
  form: ContactForm,
  fields: Record<string, string>,
  started: number,
): Promise<{ ok: boolean; message: string }> {
  try {
    const res = await fetch("/home/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...fields, form, started, page: location.pathname }),
    });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
    return { ok: res.ok && data.ok === true, message: data.message ?? "" };
  } catch {
    return { ok: false, message: "" };
  }
}

/** Skryté pole proti botům — člověk ho nevidí ani do něj netabuje. */
export const HONEYPOT_STYLE = { position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" } as const;
