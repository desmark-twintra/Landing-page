import { contact } from "@/content/company";
import {
  cartLines,
  formatKg,
  totalKg,
  type CartDetails,
  type CartItem,
} from "./cart";

/**
 * Builds a wa.me deep link with the enquiry already written for the buyer.
 * Passing the cart lists every product with its quantity, so the conversation
 * starts with the whole requirement rather than "hi".
 */
export function whatsappHref(items: CartItem[] = [], details?: CartDetails) {
  const city = details?.deliveryLocation.trim();
  const note = details?.message.trim();

  const message =
    items.length > 0
      ? `Hi Desmark Twintra, I'd like a quote for:\n\n${cartLines(items)}\n\nTotal: ${formatKg(totalKg(items))}${city ? `\nDelivery to: ${city}` : ""}${note ? `\nNote: ${note}` : ""}\n\nCould you share pricing, available grades and packing options?`
      : "Hi Desmark Twintra, I'd like to enquire about your products. Could you share pricing and availability?";

  // wa.me wants a bare international number — no plus, no spaces.
  const number = contact.phones[0].href.replace(/\D/g, "");

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
