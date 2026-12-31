import type { CartItem } from "./cart";
import type { EnquiryInput } from "./schemas";

export type EnquiryResult =
  | { ok: true }
  | { ok: false; error: string };

/**
 * The single client-side entry point for submitting an enquiry.
 *
 * The contact form, the quote drawer and the cart page all go through here, so
 * changing how enquiries are delivered only touches `src/app/api/quote/route.ts`.
 */
export async function submitEnquiry(
  data: EnquiryInput,
  items: CartItem[],
): Promise<EnquiryResult> {
  try {
    const res = await fetch("/api/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, items }),
    });

    const body = (await res.json().catch(() => null)) as
      | { ok?: boolean; error?: string }
      | null;

    if (!res.ok || !body?.ok) {
      return {
        ok: false,
        error:
          body?.error ??
          "We couldn't send that just now. Please email us directly and we'll pick it up.",
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error:
        "Network error — please check your connection, or email us directly.",
    };
  }
}
