"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  MapPin,
  Package,
  PackageOpen,
  PencilLine,
  PhoneCall,
  Plus,
  ReceiptText,
  ShoppingBag,
  Timer,
  type LucideIcon,
} from "lucide-react";
import { getProduct, mainProducts } from "@/content/products";
import { cartItemLabel, formatKg, totalKg, type CartItem } from "@/lib/cart";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { useAddToCart } from "./cart-provider";

export const cartCard = "rounded-2xl border border-cream-line bg-card";
const cardTitle =
  "text-[12.5px] font-semibold uppercase tracking-[0.08em] text-ink-muted";

/* Swiped on phones, where a visible scrollbar would only be clutter. */
const swipeStrip = "max-sm:[&_[data-slot=scroll-area-scrollbar]]:hidden";

/** The delivery line that heads the cart, like an address bar. */
export function DeliverTo({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <div
      className={cn(
        cartCard,
        "flex h-13 items-center gap-2.5 px-3.5 transition-colors focus-within:border-accent sm:px-5",
      )}
    >
      <MapPin className="size-5 shrink-0 text-accent" aria-hidden />
      <label htmlFor={id} className="shrink-0 text-[14.5px] font-medium text-heading">
        Deliver to
      </label>
      <span aria-hidden className="h-4 w-px shrink-0 bg-outline/20" />
      <input
        id={id}
        type="text"
        autoComplete="address-level2"
        maxLength={160}
        placeholder="City, e.g. Chennai"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-full w-full min-w-0 bg-transparent text-[16px] text-heading placeholder:text-ink-muted/70 focus:outline-none"
      />
    </div>
  );
}

/** Foot of the item list: a note for the whole order, and the way back to shop. */
export function CartListActions({
  note,
  onNoteChange,
}: {
  note: string;
  onNoteChange: (note: string) => void;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const pill =
    "inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border px-3 text-[14px] transition-colors sm:px-4";

  return (
    <div className="px-3.5 pb-4 pt-2 sm:px-5 sm:pt-4">
      {open && (
        <div className="mb-3">
          <label htmlFor={id} className="sr-only">
            Any requests?
          </label>
          <textarea
            id={id}
            rows={2}
            autoFocus
            maxLength={1800}
            placeholder="Grade, packing size, timeline…"
            value={note}
            onChange={(e) => onNoteChange(e.target.value)}
            className="block w-full resize-none rounded-xl border border-outline/15 bg-surface px-3.5 py-2.5 text-[16px] leading-normal text-heading placeholder:text-ink-muted/70 focus:border-accent focus:outline-none"
          />
        </div>
      )}
      <div className="grid grid-cols-2 gap-2.5 sm:flex">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className={cn(
            pill,
            note.trim()
              ? "border-accent/50 text-accent"
              : "border-outline/20 text-ink-mid hover:border-outline/40 hover:text-heading",
          )}
        >
          <PencilLine className="size-4 shrink-0" aria-hidden />
          {note.trim() && !open ? "Edit request" : "Add request"}
        </button>
        <Link
          href="/products"
          className={cn(
            pill,
            "border-outline/20 text-ink-mid hover:border-outline/40 hover:text-heading",
          )}
        >
          <Plus className="size-4 shrink-0" aria-hidden />
          Add more
        </Link>
      </div>
    </div>
  );
}

/** Main products the buyer has nothing from yet, one tap from the add sheet. */
export function Suggestions({ items }: { items: CartItem[] }) {
  const openFor = useAddToCart();
  const taken = new Set(
    items.flatMap(({ slug }) => [slug, getProduct(slug)?.line ?? slug]),
  );
  const suggestions = mainProducts.filter((p) => !taken.has(p.slug));
  if (suggestions.length === 0) return null;

  return (
    <section aria-labelledby="cart-more" className={cn(cartCard, "overflow-hidden pt-4")}>
      <h2 id="cart-more" className={cn(cardTitle, "px-3.5 sm:px-5")}>
        Complete your order
      </h2>
      <ScrollArea className={swipeStrip}>
        <ul className="flex w-max gap-3 px-3.5 pb-4 pt-4 sm:px-5">
          {suggestions.map((product) => (
            <li key={product.slug} className="w-24">
              <button
                type="button"
                onClick={() => openFor(product.slug)}
                aria-haspopup="dialog"
                aria-label={`Add ${product.name} to cart`}
                className="group block w-full text-left"
              >
                <span className="relative block size-24">
                  <span className="absolute inset-0 overflow-hidden rounded-xl">
                    <Image
                      src={product.image}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </span>
                  <span className="absolute -right-1.5 -top-1.5 flex size-8 items-center justify-center rounded-lg border border-outline/20 bg-card text-accent shadow-sm">
                    <Plus className="size-4.5" strokeWidth={2.5} aria-hidden />
                  </span>
                </span>
                <span className="mt-2 block text-[13.5px] leading-snug text-heading">
                  {product.name}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </section>
  );
}

const INSTRUCTIONS: { label: string; icon: LucideIcon }[] = [
  { label: "25 kg bags", icon: ShoppingBag },
  { label: "50 kg bags", icon: Package },
  { label: "Retail packs", icon: PackageOpen },
  { label: "Urgent delivery", icon: Timer },
  { label: "Call before dispatch", icon: PhoneCall },
];

/** Common requests as one-tap tiles. They travel with the note. */
export function Instructions({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (selected: string[]) => void;
}) {
  return (
    <section aria-labelledby="cart-instructions" className={cn(cartCard, "overflow-hidden pt-4")}>
      <h2 id="cart-instructions" className={cn(cardTitle, "px-3.5 sm:px-5")}>
        Packing and delivery
      </h2>
      <ScrollArea className={swipeStrip}>
        <div className="flex w-max gap-2.5 px-3.5 pb-4 pt-3 sm:px-5">
          {INSTRUCTIONS.map(({ label, icon: Icon }) => {
            const on = selected.includes(label);
            return (
              <button
                key={label}
                type="button"
                aria-pressed={on}
                onClick={() =>
                  onChange(
                    on ? selected.filter((l) => l !== label) : [...selected, label],
                  )
                }
                className={cn(
                  "flex h-22 w-26 flex-col justify-between rounded-xl border p-3 text-left text-[13px] leading-tight transition-colors",
                  on
                    ? "border-accent bg-accent/[0.08] text-accent"
                    : "border-outline/20 text-ink-mid hover:border-outline/40 hover:text-heading",
                )}
              >
                <Icon className="size-5" aria-hidden />
                {label}
              </button>
            );
          })}
        </div>
      </ScrollArea>
    </section>
  );
}

/** The bill, minus prices: those come with the quote. */
export function OrderSummary({ items }: { items: CartItem[] }) {
  const id = useId();
  const [open, setOpen] = useState(true);
  const line = "flex justify-between gap-4";

  return (
    <>
      <h2>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={id}
          className="flex w-full items-center gap-3 px-3.5 py-3.5 text-left sm:px-6 sm:py-4"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-success/15 text-success">
            <ReceiptText className="size-5" aria-hidden />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[15.5px] font-medium leading-snug text-heading">
              Total {formatKg(totalKg(items))}
            </span>
            <span className="block text-[13px] leading-snug text-success">
              Price sent with your quote
            </span>
          </span>
          <ChevronDown
            className={cn(
              "size-5 shrink-0 text-heading transition-transform duration-200",
              open && "rotate-180",
            )}
            aria-hidden
          />
        </button>
      </h2>

      <dl
        id={id}
        hidden={!open}
        className="mx-3.5 space-y-2.5 border-t border-outline/15 py-4 text-[14.5px] sm:mx-6"
      >
        {items.map((item) => (
          <div key={item.slug} className={line}>
            <dt className="min-w-0 text-ink-mid">{cartItemLabel(item.slug)}</dt>
            <dd className="shrink-0 tabular-nums text-heading">{formatKg(item.quantity)}</dd>
          </div>
        ))}
        <div
          className={cn(
            line,
            "border-t border-dashed border-outline/25 pt-3 text-[15.5px] font-medium text-heading",
          )}
        >
          <dt>Total quantity</dt>
          <dd className="tabular-nums">{formatKg(totalKg(items))}</dd>
        </div>
      </dl>
    </>
  );
}
