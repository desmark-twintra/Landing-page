"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { CircleHelp, Trash2, TriangleAlert, X } from "lucide-react";
import { getProduct, getVarieties, type Product } from "@/content/products";
import {
  DEFAULT_KG,
  formatKg,
  isValidKg,
  QUICK_KG,
  type CartItem,
} from "@/lib/cart";
import { removeCartItem, setCartItem, useCart } from "@/lib/use-cart";
import { useModalPanel } from "@/lib/use-modal-panel";
import { useReducedMotionSafe } from "@/lib/hydration";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { KgField } from "./kg-field";

const group = "rounded-2xl border border-cream-line bg-card p-4 sm:p-5";
const groupTitle = "font-display text-[1.05rem] font-medium leading-tight text-heading";

function ErrorText({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} role="alert" className="mt-2.5 flex items-center gap-1.5 text-[13px] text-accent">
      <TriangleAlert className="size-3.5 shrink-0" aria-hidden />
      {children}
    </p>
  );
}

/**
 * The item sheet: photo, choices, and an add bar that stays put while the
 * choices scroll. Slides up from the bottom on phones, centred from `sm` up.
 */
export function AddToCartDialog({
  open,
  slug,
  editing,
  session,
  onClose,
  onAdded,
}: {
  open: boolean;
  slug?: string;
  editing: boolean;
  session: number;
  onClose: () => void;
  onAdded: (item: CartItem) => void;
}) {
  const reduced = useReducedMotionSafe();
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useModalPanel({ open, onClose, panelRef, initialFocusRef: closeRef });

  const product = slug ? getProduct(slug) : undefined;

  return (
    <AnimatePresence>
      {open && product && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
          <motion.div
            aria-hidden
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.25 }}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-surface shadow-[0_-24px_60px_-24px_rgba(0,0,0,0.5)] sm:max-w-[30rem] sm:rounded-3xl sm:shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)]"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 40 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 32 }}
            transition={{ duration: reduced ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* First in the panel so it is also first in the tab order. */}
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-3.5 top-3.5 z-10 flex size-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/75"
            >
              <X className="size-4.5" aria-hidden />
            </button>

            <AddToCartForm
              key={session}
              product={product}
              editing={editing}
              titleId={titleId}
              onAdded={onAdded}
              onRemoved={onClose}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function AddToCartForm({
  product,
  editing,
  titleId,
  onAdded,
  onRemoved,
}: {
  product: Product;
  editing: boolean;
  titleId: string;
  onAdded: (item: CartItem) => void;
  onRemoved: () => void;
}) {
  const uid = useId();
  const varietyRef = useRef<HTMLFieldSetElement>(null);
  const { getQuantity } = useCart();
  const varieties = getVarieties(product.slug);
  const asksVariety = varieties.length > 0;

  /* What goes in the cart. A variety page already answers this; a main product
     waits for a choice, where its own slug stands for "not sure yet". When
     editing, that choice was already made. */
  const [target, setTarget] = useState(
    asksVariety && !editing ? null : product.slug,
  );
  const [quantity, setQuantity] = useState<number | null>(
    (target === null ? undefined : getQuantity(target)) ?? DEFAULT_KG,
  );
  const [showErrors, setShowErrors] = useState(false);

  const varietyError = showErrors && target === null;
  const quantityError = showErrors && !isValidKg(quantity);
  const updating =
    editing || (target !== null && getQuantity(target) !== undefined);

  function chooseVariety(slug: string) {
    setTarget(slug);
    // Already in the cart: start from its current amount, not the last one shown.
    setQuantity((current) => getQuantity(slug) ?? current);
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (target === null || !isValidKg(quantity)) {
      setShowErrors(true);
      // The add bar is always on screen; the unanswered question may not be.
      if (target === null) varietyRef.current?.querySelector("input")?.focus();
      return;
    }
    // "Rice, not sure yet" that has now become Ponni is one item, not two.
    if (editing && target !== product.slug) removeCartItem(product.slug);
    setCartItem(target, quantity);
    onAdded({ slug: target, quantity });
  }

  const options = [
    ...varieties.map((variety) => ({
      slug: variety.slug,
      label: variety.name,
      hint: variety.category,
      image: variety.image,
    })),
    {
      slug: product.slug,
      label: "Not sure yet, advise me",
      hint: "We'll suggest one to suit your use",
      image: null,
    },
  ];

  return (
    <form onSubmit={onSubmit} noValidate className="flex min-h-0 flex-col">
      {/* The form grows with its content up to the panel's `max-h`, so the
          viewport shrinks as a flex item instead of filling a fixed height. */}
      <ScrollArea
        className="flex min-h-0 flex-col"
        viewportProps={{ className: "h-auto min-h-0 flex-1" }}
      >
        <div className="relative h-36 sm:h-48">
          <Image
            src={product.image}
            alt=""
            fill
            sizes="(min-width: 640px) 480px, 100vw"
            className="object-cover"
          />
          <span
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-black/20"
          />
        </div>

        <div className="space-y-4 px-4 pb-5 pt-3 sm:px-5">
          <div className="px-1">
            <h2 id={titleId} className="font-display text-[1.5rem] leading-tight text-heading">
              {product.name}
            </h2>
            <p className="mt-1.5 line-clamp-2 text-[14px] leading-[1.55] text-ink-muted">
              {product.summary}
            </p>
          </div>

          {asksVariety && (
            <fieldset
              ref={varietyRef}
              className={cn(group, "px-0 pb-1.5 sm:px-0 sm:pb-2")}
              aria-describedby={varietyError ? `${uid}-variety-err` : undefined}
            >
              {/* Floated so the legend sits inside the card, not on its border. */}
              <legend className={cn(groupTitle, "float-left w-full px-4 sm:px-5")}>
                Choose a variety
              </legend>
              <div className="clear-both pt-2">
                {varietyError && (
                  <div className="px-4 pb-2 sm:px-5">
                    <ErrorText id={`${uid}-variety-err`}>
                      Pick one, or choose &ldquo;Not sure yet&rdquo;
                    </ErrorText>
                  </div>
                )}
                {options.map((option) => {
                  const inCart = getQuantity(option.slug);
                  return (
                    <label
                      key={option.slug}
                      className="flex min-h-15 items-center gap-3 px-4 py-2 transition-colors hover:bg-outline/[0.04] has-checked:bg-accent/[0.07] has-focus-visible:bg-outline/[0.07] sm:px-5"
                    >
                      <span className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-outline/[0.07] text-ink-mid">
                        {option.image ? (
                          <Image
                            src={option.image}
                            alt=""
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        ) : (
                          <CircleHelp className="size-5" aria-hidden />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] leading-snug text-heading">
                          {option.label}
                        </span>
                        <span
                          className={cn(
                            "block text-[12.5px] leading-snug",
                            inCart === undefined ? "text-ink-muted" : "text-success",
                          )}
                        >
                          {inCart === undefined
                            ? option.hint
                            : `${formatKg(inCart)} in cart`}
                        </span>
                      </span>
                      <input
                        type="radio"
                        name={`${uid}-variety`}
                        value={option.slug}
                        checked={target === option.slug}
                        onChange={() => chooseVariety(option.slug)}
                        className="size-5 shrink-0 accent-chilli"
                      />
                    </label>
                  );
                })}
              </div>
            </fieldset>
          )}

          <div className={group}>
            <label htmlFor={`${uid}-kg`} className={groupTitle}>
              How many kg do you need?
            </label>

            <div
              className="mt-3.5 grid grid-cols-4 gap-2"
              role="group"
              aria-label="Common quantities"
            >
              {QUICK_KG.map((kg) => (
                <button
                  key={kg}
                  type="button"
                  onClick={() => setQuantity(kg)}
                  aria-pressed={quantity === kg}
                  className={cn(
                    "h-11 rounded-xl border text-[13px] tabular-nums transition-colors sm:text-[14px]",
                    quantity === kg
                      ? "border-accent bg-accent/[0.1] font-medium text-accent"
                      : "border-outline/15 text-ink-mid hover:border-outline/35 hover:text-heading",
                  )}
                >
                  {formatKg(kg)}
                </button>
              ))}
            </div>

            <KgField
              id={`${uid}-kg`}
              value={quantity}
              onChange={setQuantity}
              placeholder="Type an amount"
              size="lg"
              invalid={quantityError}
              describedBy={quantityError ? `${uid}-kg-err` : undefined}
              className="mt-2.5"
            />
            {quantityError && (
              <ErrorText id={`${uid}-kg-err`}>
                Enter the quantity in kg, e.g. 500
              </ErrorText>
            )}
          </div>

          {updating && target !== null && (
            <button
              type="button"
              onClick={() => {
                removeCartItem(editing ? product.slug : target);
                onRemoved();
              }}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl text-[14.5px] text-accent transition-colors hover:bg-accent/[0.08]"
            >
              <Trash2 className="size-4.5" aria-hidden />
              Remove from cart
            </button>
          )}
        </div>
      </ScrollArea>

      <div className="flex shrink-0 items-center gap-4 border-t border-cream-line bg-card px-5 pb-[calc(0.875rem+env(safe-area-inset-bottom))] pt-3.5 sm:px-6">
        <div className="min-w-0 shrink-0 leading-tight">
          <p className="text-[12.5px] text-ink-muted">Quantity</p>
          <p className="mt-0.5 text-[1.05rem] font-medium tabular-nums text-heading">
            {isValidKg(quantity) ? formatKg(quantity) : "–"}
          </p>
        </div>
        <Button type="submit" size="lg" className="min-w-0 flex-1 rounded-2xl px-4 text-[16px]">
          {updating ? "Update cart" : "Add to cart"}
        </Button>
      </div>
    </form>
  );
}
