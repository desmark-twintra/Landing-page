"use client";

import { Check, ShoppingCart } from "lucide-react";
import { getProduct, getVarieties } from "@/content/products";
import { formatKg } from "@/lib/cart";
import { useCart } from "@/lib/use-cart";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAddToCart } from "./cart-provider";

/**
 * Opens the kg popup. Once a product is in the cart its button says so and
 * reopens the popup to change the amount. A main product keeps saying "Add to
 * cart", since the buyer may well want a second variety of it.
 */
export function AddToCartButton({
  slug,
  iconOnly = false,
  className,
}: {
  slug: string;
  iconOnly?: boolean;
  className?: string;
}) {
  const openFor = useAddToCart();
  const { getQuantity } = useCart();
  const name = getProduct(slug)?.name ?? "product";
  const quantity = getVarieties(slug).length > 0 ? undefined : getQuantity(slug);
  const inCart = quantity !== undefined;
  const Icon = inCart ? Check : ShoppingCart;

  if (iconOnly) {
    return (
      <button
        type="button"
        onClick={() => openFor(slug)}
        aria-haspopup="dialog"
        aria-label={
          inCart
            ? `${name}, ${formatKg(quantity)} in cart. Change amount`
            : `Add ${name} to cart`
        }
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors",
          inCart
            ? "border-success/30 bg-success/10 text-success hover:bg-success/20"
            : "border-chilli bg-chilli text-cream hover:border-chilli-warm hover:bg-chilli-warm",
          className,
        )}
      >
        <Icon className="size-4.5" aria-hidden />
      </button>
    );
  }

  return (
    <Button
      type="button"
      variant={inCart ? "glass" : "primary"}
      size="lg"
      onClick={() => openFor(slug)}
      aria-haspopup="dialog"
      className={className}
    >
      <Icon className="size-4.5" aria-hidden />
      {inCart ? `In cart · ${formatKg(quantity)}` : "Add to cart"}
    </Button>
  );
}
