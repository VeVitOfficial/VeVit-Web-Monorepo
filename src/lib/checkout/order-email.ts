// Order confirmation e-mail (plain text, Czech). Pure: no imports, so unit tests run it directly.

export type OrderEmailItem = { name: string; quantity: number; lineTotalMinor: number; backorder: boolean };

export type OrderEmailInput = {
  orderNumber: string;
  customerName: string;
  items: OrderEmailItem[];
  subtotalMinor: number;
  shippingMinor: number;
  totalMinor: number;
  deliveryMethod: string | null;
  point: { name?: string; street?: string; city?: string; zip?: string } | null;
  paymentMethod: string | null;
  orderUrl: string;
  /** Guest orders open through the signed link; account orders need a sign-in. */
  guest: boolean;
  manualReview: boolean;
};

const PAYMENT_NAMES: Record<string, string> = {
  card: "platební karta",
  apple_pay: "Apple Pay",
  google_pay: "Google Pay",
  paypal: "PayPal",
  bank_button: "bankovní tlačítko",
  paysafecard: "paysafecard",
};

/** 129900 → "1 299 Kč" (no decimals when whole crowns, as on the storefront). */
export function formatCzkMinor(minor: number): string {
  const crowns = minor / 100;
  const whole = Number.isInteger(crowns);
  const text = crowns.toLocaleString("cs-CZ", { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 });
  return `${text.replace(/\s/g, "\u00a0")}\u00a0Kč`;
}

function deliveryLines(input: OrderEmailInput): string[] {
  if (input.deliveryMethod === "packeta_pickup") {
    const point = input.point ?? {};
    const address = [point.street, [point.zip, point.city].filter(Boolean).join(" ")].filter(Boolean).join(", ");
    return [`Doručení: Zásilkovna – výdejní místo ${point.name ?? ""}`.trimEnd(), ...(address ? [`           ${address}`] : [])];
  }
  if (input.deliveryMethod === "address") return ["Doručení: na adresu"];
  return ["Doručení: digitálně, bez dopravy"];
}

export function buildOrderConfirmationEmail(input: OrderEmailInput): { subject: string; text: string } {
  const firstName = input.customerName.trim().split(/\s+/)[0] ?? "";
  const anyBackorder = input.items.some((item) => item.backorder);
  const lines: string[] = [
    firstName ? `Dobrý den, ${firstName},` : "Dobrý den,",
    "",
    `děkujeme za objednávku ${input.orderNumber} ve VeVit Store. Platbu jsme přijali.`,
  ];
  if (input.manualReview) {
    lines.push("Objednávku ještě ručně zkontrolujeme. Pokud bude potřeba něco upřesnit, ozveme se e-mailem.");
  } else if (anyBackorder) {
    lines.push("Zboží objednáváme u dodavatele. Termín odeslání vám upřesníme e-mailem.");
  } else {
    lines.push("Jakmile zásilku předáme dopravci, pošleme vám číslo pro sledování.");
  }
  lines.push("", "Položky:");
  for (const item of input.items) {
    lines.push(`  ${item.quantity}× ${item.name} – ${formatCzkMinor(item.lineTotalMinor)}${item.backorder ? " (na objednávku)" : ""}`);
  }
  lines.push(
    "",
    `Mezisoučet: ${formatCzkMinor(input.subtotalMinor)}`,
    `Doprava: ${input.shippingMinor === 0 ? "zdarma" : formatCzkMinor(input.shippingMinor)}`,
    `Celkem zaplaceno: ${formatCzkMinor(input.totalMinor)}`,
    "",
    ...deliveryLines(input),
  );
  const payment = input.paymentMethod ? PAYMENT_NAMES[input.paymentMethod] : undefined;
  if (payment) lines.push(`Platba: ${payment}`);
  lines.push(
    "",
    "Detail objednávky, stav zásilky, reklamaci nebo vrácení najdete zde:",
    input.orderUrl,
    input.guest
      ? "Odkaz je osobní a platí 30 dní, nepřeposílejte ho prosím."
      : "Pro otevření se přihlaste účtem VeVit, se kterým jste nakupovali.",
    "",
    "Podmínky vrácení a reklamace najdete v obchodních podmínkách na webu.",
    "",
    "VeVit Store",
    "https://www.vevit.cz/cs/store",
  );
  return { subject: `Potvrzení objednávky ${input.orderNumber} – VeVit Store`, text: lines.join("\n") };
}
