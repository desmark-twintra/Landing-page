"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Minus, Plus, Trash2 } from "lucide-react";
import { getProduct, getVarieties } from "@/content/products";
import {
  cartItemLabel,
  formatKg,
  isValidKg,
  MAX_KG,
  stepKg,
  type CartItem,
} from "@/lib/cart";
import { removeCartItem, setCartItem } from "@/lib/use-cart";
import { cn } from "@/lib/utils";
import { useAddToCart } from "./cart-provider";
import { KgField } from "./kg-field";

/**
 * The phone stepper. Its number is text rather than an input, so it stays
 * compact and tapping around never brings up the keyboard; exact amounts are
 * typed in the sheet behind "Change kg". Minus turns into a bin on the last step.
 */
function StepperPill({ item, label }: { item: CartItem; label: string }) {
  const { slug, quantity } = item;
  const less = quantity - stepKg(quantity - 1);
  const more = Math.min(quantity + stepKg(quantity), MAX_KG);
  const last = less < 1;
  /* Drawn small, but `after` stretches the tap area to 44px tall and past the
     pill's edge, so it is still easy to hit. */
  const button =
    "relative flex h-full w-7.5 shrink-0 items-center justify-center rounded-lg text-accent transition-colors after:absolute after:-inset-y-1 active:bg-accent/15 disabled:opacity-35";

  return (
    <div
      role="group"
      aria-label={`Quantity of ${label}`}
      className="flex h-9 w-27.5 items-center rounded-lg border border-outline/20 bg-surface"
    >
      <button
        type="button"
        onClick={() => (last ? removeCartItem(slug) : setCartItem(slug, less))}
        aria-label={last ? `Remove ${label}` : `Less ${label}`}
        className={cn(button, "after:-left-2 after:right-0")}
      >
        {last ? (
          <Trash2 className="size-4" aria-hidden />
        ) : (
          <Minus className="size-4" strokeWidth={2.5} aria-hidden />
        )}
      </button>
      <span
        aria-live="polite"
        aria-label={formatKg(quantity)}
        className="flex min-w-0 flex-1 flex-col items-center leading-none text-heading"
      >
        <span
          className={cn(
            "font-medium tabular-nums",
            quantity >= 100_000 ? "text-[10px]" : "text-[13px]",
          )}
        >
          {quantity.toLocaleString("en-IN")}
        </span>
        <span className="mt-0.5 text-[9.5px] text-ink-muted">kg</span>
      </span>
      <button
        type="button"
        onClick={() => setCartItem(slug, more)}
        disabled={quantity >= MAX_KG}
        aria-label={`More ${label}`}
        className={cn(button, "after:-right-2 after:left-0")}
      >
        <Plus className="size-4" strokeWidth={2.5} aria-hidden />
      </button>
    </div>
  );
}

export function CartRow({ item }: { item: CartItem }) {
  const openFor = useAddToCart();
  const product = getProduct(item.slug);
  const label = cartItemLabel(item.slug);
  const undecided = getVarieties(item.slug).length > 0;

  /* What the desktop field shows. It can be empty mid-edit; the cart never is. */
  const [draft, setDraft] = useState<number | null>(item.quantity);
  const [saved, setSaved] = useState(item.quantity);
  if (saved !== item.quantity) {
    setSaved(item.quantity);
    setDraft(item.quantity);
  }

  function onChange(next: number | null) {
    setDraft(next);
    if (isValidKg(next)) setCartItem(item.slug, next);
  }

  return (
    <li className="flex items-center gap-3 px-3.5 py-3 sm:gap-4 sm:border-b sm:border-cream-line sm:px-5 sm:py-4">
      {/* Below 360px the name needs the room more than the photo does. */}
      <span className="relative size-16 shrink-0 overflow-hidden rounded-xl max-[359px]:hidden min-[400px]:size-18">
        {product && (
          <Image src={product.image} alt="" fill sizes="72px" className="object-cover" />
        )}
      </span>

      <div className="min-w-0 flex-1">
        <Link
          href={`/products/${item.slug}`}
          className="block font-display text-[1rem] leading-snug text-heading transition-colors wrap-anywhere hover:text-accent sm:text-[1.05rem]"
        >
          <span className="sm:hidden">{product?.name}</span>
          <span className="hidden sm:inline">{label}</span>
        </Link>
        <p className="mt-0.5 hidden text-[13px] leading-snug text-ink-muted sm:block">
          {product?.category}
        </p>
        <button
          type="button"
          onClick={() => openFor(item.slug, { editing: true })}
          aria-label={`${undecided ? "Choose variety of" : "Change kg of"} ${product?.name}`}
          className="-mb-2 flex h-10 items-center gap-1 whitespace-nowrap text-left text-[13px] leading-tight text-ink-muted sm:hidden"
        >
          {undecided ? "Pick variety" : "Change kg"}
          <ChevronDown className="size-4 shrink-0" aria-hidden />
        </button>
      </div>

      <div className="shrink-0 sm:hidden">
        <StepperPill item={item} label={label} />
      </div>

      <KgField
        value={draft}
        onChange={onChange}
        onCommit={(next) => {
          if (!isValidKg(next)) setDraft(item.quantity);
        }}
        label={`Quantity of ${label} in kg`}
        className="hidden w-50 shrink-0 sm:block"
      />
      <button
        type="button"
        onClick={() => removeCartItem(item.slug)}
        aria-label={`Remove ${label}`}
        className="-mr-2 hidden size-10 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-accent/10 hover:text-accent sm:flex"
      >
        <Trash2 className="size-4.5" aria-hidden />
      </button>
    </li>
  );
}
