"use client";

import { useSyncExternalStore } from "react";
import { isCartable, isValidKg, totalKg, type CartItem } from "./cart";

const STORAGE_KEY = "dt-cart-v1";
const EMPTY: CartItem[] = [];

/* The snapshot has to keep its identity between changes, so the parsed cart is
   held here and storage is only read once, then again when another tab writes. */
let cart: CartItem[] | null = null;
const listeners = new Set<() => void>();

/** Stored data can be stale (a product since removed) or edited by hand. */
function parse(raw: string | null): CartItem[] {
  try {
    const data: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(data)) return EMPTY;

    const bySlug = new Map<string, CartItem>();
    for (const entry of data) {
      const { slug, quantity } = (entry ?? {}) as Partial<CartItem>;
      if (typeof slug === "string" && isCartable(slug) && isValidKg(quantity)) {
        bySlug.set(slug, { slug, quantity });
      }
    }
    return [...bySlug.values()];
  } catch {
    return EMPTY;
  }
}

function getSnapshot(): CartItem[] {
  if (cart === null) {
    try {
      cart = parse(localStorage.getItem(STORAGE_KEY));
    } catch {
      cart = EMPTY;
    }
  }
  return cart;
}

function getServerSnapshot() {
  return EMPTY;
}

function onStorage(event: StorageEvent) {
  // A null key means the other tab cleared storage altogether.
  if (event.key !== null && event.key !== STORAGE_KEY) return;
  cart = parse(event.newValue);
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

function write(next: CartItem[]) {
  cart = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage blocked or full: the cart still works until the page is closed.
  }
  listeners.forEach((notify) => notify());
}

/** Adds the product, or replaces its quantity if it is already in the cart. */
export function setCartItem(slug: string, quantity: number) {
  if (!isCartable(slug) || !isValidKg(quantity)) return;
  const items = getSnapshot();
  write(
    items.some((item) => item.slug === slug)
      ? items.map((item) => (item.slug === slug ? { slug, quantity } : item))
      : [...items, { slug, quantity }],
  );
}

export function removeCartItem(slug: string) {
  write(getSnapshot().filter((item) => item.slug !== slug));
}

export function clearCart() {
  write(EMPTY);
}

/** The buyer's cart. Empty on the server and for the hydration render. */
export function useCart() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return {
    items,
    totalKg: totalKg(items),
    getQuantity: (slug: string) =>
      items.find((item) => item.slug === slug)?.quantity,
  };
}
