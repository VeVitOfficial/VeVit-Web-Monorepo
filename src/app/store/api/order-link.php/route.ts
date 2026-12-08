import { ORDER_LINK_GRANT_PREFIX } from "@/lib/checkout/order-link";
import { readOrderGrant, saveOrderGrant } from "@/lib/store-guest-grants";
import { orderCanAccess, orderRowByPublicId } from "@/lib/store-order-access";
import "server-only";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Link from the order confirmation e-mail. A valid signed token is stored in the store-grant cookie,
 * so a guest opens the order (and claims, returns, delivery) on any device. Always ends on the order
 * page: an invalid or expired link just shows the "order unavailable" state there.
 */
export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const publicId = url.searchParams.get("id") ?? "";
  const token = url.searchParams.get("t") ?? "";
  const target = new URL("/cs/store/order", url.origin);

  if (/^[a-f0-9]{32}$/.test(publicId)) {
    target.searchParams.set("id", publicId);
    try {
      const order = await orderRowByPublicId(publicId);
      const linkGrant = `${ORDER_LINK_GRANT_PREFIX}${token}`;
      const existing = await readOrderGrant(publicId);
      const alreadyOpen = order !== null && existing !== null && orderCanAccess(order, null, existing, publicId);
      if (order !== null && !alreadyOpen && orderCanAccess(order, null, linkGrant, publicId)) {
        await saveOrderGrant(publicId, linkGrant);
      }
    } catch (error) {
      console.error("[store:order-link] failure", error instanceof Error ? error.name : "unknown");
    }
  }

  return new Response(null, {
    status: 303,
    headers: { Location: target.toString(), "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" },
  });
}
