"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, FileText, Phone, ShoppingCart } from "lucide-react";
import { contact } from "@/content/company";
import { formatKg, type CartDetails } from "@/lib/cart";
import { clearCart, useCart } from "@/lib/use-cart";
import { useHasMounted } from "@/lib/hydration";
import { whatsappHref } from "@/lib/whatsapp";
import { useScrollViewport } from "@/components/scroll-viewport-context";
import { EnquiryForm } from "@/components/quote/enquiry-form";
import { EnquirySent } from "@/components/quote/enquiry-sent";
import { Button, buttonStyles } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { cn } from "@/lib/utils";
import {
  cartCard,
  CartListActions,
  DeliverTo,
  Instructions,
  OrderSummary,
  Suggestions,
} from "./cart-extras";
import { CartRow } from "./cart-row";
import { CartSendBar } from "./cart-send-bar";

function EmptyCart() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center py-10 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-outline/[0.06] text-heading">
        <ShoppingCart className="size-7" aria-hidden />
      </span>
      <h1 className="mt-6 font-display text-[2rem] leading-tight text-heading">
        Your cart is empty
      </h1>
      <p className="mt-3 text-[15.5px] leading-[1.7] text-ink-mid">
        Add the products you need with a quantity for each, then send us the whole
        list for a quote.
      </p>
      <Link href="/products" className={buttonStyles({ size: "lg", className: "mt-7" })}>
        Browse products
      </Link>
    </div>
  );
}

export function CartView() {
  const mounted = useHasMounted();
  const { items, totalKg } = useCart();
  const [formOpen, setFormOpen] = useState(false);
  const [city, setCity] = useState("");
  const [note, setNote] = useState("");
  const [instructions, setInstructions] = useState<string[]>([]);
  /* Kept here, not in the form: sending empties the cart, which removes the form. */
  const [sent, setSent] = useState(false);
  const viewportRef = useScrollViewport();

  // The page shrinks to the confirmation, which would otherwise be off screen.
  useEffect(() => {
    if (sent) viewportRef.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [sent, viewportRef]);

  // The cart is only readable in the browser; don't flash "empty" before then.
  if (!mounted) return <h1 className="sr-only">Your cart</h1>;

  if (sent && items.length === 0) {
    return (
      <div className="mx-auto max-w-xl">
        <h1 className="sr-only">Your cart</h1>
        <EnquirySent
          action={
            <Link
              href="/products"
              className="mt-6 text-[13px] font-medium text-heading underline underline-offset-4 hover:text-accent"
            >
              Back to products
            </Link>
          }
        />
      </div>
    );
  }

  if (items.length === 0) return <EmptyCart />;

  const count = `${items.length} product${items.length === 1 ? "" : "s"}`;
  const details: CartDetails = {
    deliveryLocation: city,
    message: [instructions.join(", "), note.trim()].filter(Boolean).join("\n"),
  };
  const whatsapp = whatsappHref(items, details);

  return (
    <>
      <div className="flex items-center gap-1 sm:items-end sm:gap-4">
        <Link
          href="/products"
          aria-label="Back to products"
          className="-ml-2 flex size-11 shrink-0 items-center justify-center rounded-full text-heading sm:hidden"
        >
          <ArrowLeft className="size-5.5" aria-hidden />
        </Link>
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-[1.45rem] leading-tight tracking-[-0.015em] text-heading sm:text-[2.4rem]">
            Your cart
          </h1>
          <p className="text-[13.5px] tabular-nums text-ink-muted sm:mt-1 sm:text-[14.5px]">
            {count}, {formatKg(totalKg)}
          </p>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="-mr-2 h-10 shrink-0 px-2 text-[14px] text-ink-muted transition-colors hover:text-accent"
        >
          Clear cart
        </button>
      </div>

      <div className="mt-4 grid gap-3.5 sm:mt-6 sm:gap-5 lg:grid-cols-[1.45fr_1fr] lg:items-start lg:gap-8">
        {/* `min-w-0`, or the sideways strips would stretch the column. */}
        <div className="min-w-0 space-y-3.5 sm:space-y-5">
          <DeliverTo value={city} onChange={setCity} />

          <div className={cn(cartCard, "overflow-hidden")}>
            <ul className="pt-1.5 sm:pt-0">
              {items.map((item) => (
                <CartRow key={item.slug} item={item} />
              ))}
            </ul>
            <CartListActions note={note} onNoteChange={setNote} />
          </div>

          <Suggestions items={items} />
          <Instructions selected={instructions} onChange={setInstructions} />
        </div>

        <section aria-label="Order summary" className={cn(cartCard, "min-w-0 lg:sticky lg:top-24")}>
          <OrderSummary items={items} />

          {/* Below `lg` the sticky bar holds these until the form is open. */}
          <div className={cn("gap-2.5 px-3.5 pb-5 sm:px-6 sm:pb-6", formOpen ? "grid" : "hidden lg:grid")}>
            {!formOpen && (
              <Button
                type="button"
                size="lg"
                onClick={() => setFormOpen(true)}
                className="rounded-2xl text-[16px]"
              >
                <FileText className="size-4.5" aria-hidden />
                Request a Quote
              </Button>
            )}
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({
                  variant: "outline",
                  size: "lg",
                  className: "rounded-2xl px-3",
                })}
              >
                <WhatsAppIcon className="size-4.5 text-[#25D366]" />
                WhatsApp
              </a>
              <a
                href={`tel:${contact.phoneHref}`}
                className={buttonStyles({
                  variant: "outline",
                  size: "lg",
                  className: "rounded-2xl px-3",
                })}
              >
                <Phone className="size-4.5" aria-hidden />
                Talk to us
              </a>
            </div>
            <p className="text-center text-[13px] text-ink-muted">
              Call {contact.phone}
            </p>
          </div>

          {formOpen && (
            /* Focusing its first field also scrolls phones down to it. */
            <div className="mx-3.5 border-t border-cream-line py-5 sm:mx-6 sm:pb-6">
              <h3 className="mb-5 font-display text-[1.15rem] text-heading">
                Where should we send the quote?
              </h3>
              <EnquiryForm
                compact
                autoFocus
                cartDetails={details}
                onSuccess={() => setSent(true)}
              />
            </div>
          )}
        </section>
      </div>

      {!formOpen && (
        <CartSendBar whatsapp={whatsapp} onRequestQuote={() => setFormOpen(true)} />
      )}
    </>
  );
}
