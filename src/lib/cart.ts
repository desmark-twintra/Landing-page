import { getProduct, getVarieties, isService } from "@/content/products";

/**
 * Cart rules shared by the browser and the API route, so nothing here may touch
 * React or `window`. The live cart itself is in `use-cart.ts`.
 */
export type CartItem = {
  /** Product slug. A main product's own slug means "variety still undecided". */
  slug: string;
  /** Whole kilograms. */
  quantity: number;
};

/** What the buyer tells us about the order as a whole. Both are optional. */
export type CartDetails = { deliveryLocation: string; message: string };

export const MIN_KG = 1;
export const MAX_KG = 9_999_999;
export const QUICK_KG = [50, 100, 500, 1000];
/** What the add-to-cart sheet opens on, so it is ready to add in one tap. */
export const DEFAULT_KG = 100;

/** Services are arranged by conversation, not by weight, so they never go in. */
export function isCartable(slug: string) {
  const product = getProduct(slug);
  return product !== undefined && !isService(product);
}

export function isValidKg(value: unknown): value is number {
  return Number.isInteger(value) && Number(value) >= MIN_KG && Number(value) <= MAX_KG;
}

/** How much one tap of + or − moves an amount: bigger orders, bigger steps. */
export function stepKg(quantity: number) {
  if (quantity < 100) return 10;
  return quantity < 1000 ? 50 : 100;
}

export function formatKg(quantity: number) {
  return `${quantity.toLocaleString("en-IN")} kg`;
}

export function totalKg(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function cartItemLabel(slug: string) {
  const name = getProduct(slug)?.name ?? slug;
  return getVarieties(slug).length > 0 ? `${name} (variety to be advised)` : name;
}

/** One "- Product: 500 kg" line per item, for the email and WhatsApp messages. */
export function cartLines(items: CartItem[]) {
  return items
    .map((item) => `- ${cartItemLabel(item.slug)}: ${formatKg(item.quantity)}`)
    .join("\n");
}
