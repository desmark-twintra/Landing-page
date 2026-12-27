"use client";

import { useId, useState } from "react";
import { useController, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Loader2, TriangleAlert } from "lucide-react";
import {
  BUYER_TYPES,
  cartEnquiryFormSchema,
  enquiryDefaults,
  enquirySchema,
  type EnquiryInput,
} from "@/lib/schemas";
import { submitEnquiry } from "@/lib/enquiry";
import { cartItemLabel, formatKg, type CartDetails } from "@/lib/cart";
import { clearCart, useCart } from "@/lib/use-cart";
import { products } from "@/content/products";
import { EnquirySent } from "./enquiry-sent";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const fieldBase =
  "w-full rounded-xl border border-outline/15 bg-card px-4 py-3 text-[15px] text-ink placeholder:text-ink-muted/60 transition-colors duration-150 hover:border-outline/25 focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/10";

const labelBase =
  "mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-heading/70";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-accent">
      <TriangleAlert className="size-3.5 shrink-0" aria-hidden />
      {message}
    </p>
  );
}

/**
 * One form, two shapes. With products in the cart it lists them and asks where
 * to deliver, and the message becomes an optional note. With an empty cart it is
 * a general enquiry, where the buyer names a product or describes what they need.
 */
export function EnquiryForm({
  /**
   * Set by the cart page, which lists the products and collects these itself so
   * that WhatsApp gets them too. The form then only asks who the buyer is.
   */
  cartDetails,
  compact = false,
  autoFocus = false,
  onSuccess,
}: {
  cartDetails?: CartDetails;
  compact?: boolean;
  autoFocus?: boolean;
  onSuccess?: () => void;
}) {
  const uid = useId();
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const { items } = useCart();
  const hasCart = items.length > 0;

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(hasCart ? cartEnquiryFormSchema : enquirySchema),
    defaultValues: enquiryDefaults,
  });

  const buyerTypeField = useController({ control, name: "buyerType" });
  const productField = useController({ control, name: "product" });

  // Drives the trailing "kg" affix — it only appears once there is a number
  // to qualify, so the empty field stays clean. `useWatch` rather than the
  // form's `watch()`: the latter returns a fresh function each render, which
  // opts the whole component out of React Compiler memoization.
  const quantityValue = useWatch({ control, name: "quantity" });

  async function onSubmit(values: EnquiryInput) {
    setServerError(null);
    const result = await submitEnquiry({ ...values, ...cartDetails }, items);

    if (!result.ok) {
      setServerError(result.error);
      return;
    }

    setStatus("sent");
    reset(enquiryDefaults);
    onSuccess?.();
    clearCart();
  }

  if (status === "sent") {
    return (
      <EnquirySent
        action={
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-6 text-[13px] font-medium text-heading underline underline-offset-4 hover:text-accent"
          >
            Send another enquiry
          </button>
        }
      />
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {!cartDetails && hasCart && (
        <div className="rounded-xl bg-cream-deep/60 px-4 py-3.5">
          <p className="text-[13px] font-medium text-heading">From your cart</p>
          <ul className="mt-2 space-y-1.5 text-[14px] leading-[1.45] text-ink-mid">
            {items.map((item) => (
              <li key={item.slug} className="flex justify-between gap-4">
                <span className="min-w-0">{cartItemLabel(item.slug)}</span>
                <span className="shrink-0 tabular-nums text-heading">
                  {formatKg(item.quantity)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={cn("grid gap-5", !compact && "sm:grid-cols-2")}>
        <div>
          <label htmlFor={`${uid}-name`} className={labelBase}>
            Your name <span className="text-accent">*</span>
          </label>
          <input
            id={`${uid}-name`}
            type="text"
            autoComplete="name"
            autoFocus={autoFocus}
            placeholder="Full name"
            className={fieldBase}
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${uid}-name-err` : undefined}
            {...register("name")}
          />
          <FieldError id={`${uid}-name-err`} message={errors.name?.message} />
        </div>

        <div>
          <label htmlFor={`${uid}-company`} className={labelBase}>
            Company
          </label>
          <input
            id={`${uid}-company`}
            type="text"
            autoComplete="organization"
            placeholder="Business name"
            className={fieldBase}
            {...register("company")}
          />
        </div>
      </div>

      <div className={cn("grid gap-5", !compact && "sm:grid-cols-2")}>
        <div>
          <label htmlFor={`${uid}-email`} className={labelBase}>
            Email <span className="text-accent">*</span>
          </label>
          <input
            id={`${uid}-email`}
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            className={fieldBase}
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${uid}-email-err` : undefined}
            {...register("email")}
          />
          <FieldError id={`${uid}-email-err`} message={errors.email?.message} />
        </div>

        <div>
          <label htmlFor={`${uid}-phone`} className={labelBase}>
            Phone
          </label>
          <input
            id={`${uid}-phone`}
            type="tel"
            autoComplete="tel"
            placeholder="+91 ..."
            className={fieldBase}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
            {...register("phone")}
          />
          <FieldError id={`${uid}-phone-err`} message={errors.phone?.message} />
        </div>
      </div>

      <div>
        <label htmlFor={`${uid}-buyer`} className={labelBase}>
          I am a <span className="text-accent">*</span>
        </label>
        <Select
          value={buyerTypeField.field.value}
          onValueChange={buyerTypeField.field.onChange}
        >
          <SelectTrigger
            id={`${uid}-buyer`}
            onBlur={buyerTypeField.field.onBlur}
            aria-required="true"
            aria-invalid={!!errors.buyerType}
            aria-describedby={errors.buyerType ? `${uid}-buyer-err` : undefined}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {BUYER_TYPES.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FieldError id={`${uid}-buyer-err`} message={errors.buyerType?.message} />
      </div>

      {!cartDetails && hasCart && (
        <div>
          <label htmlFor={`${uid}-delivery`} className={labelBase}>
            Delivery city
          </label>
          <input
            id={`${uid}-delivery`}
            type="text"
            autoComplete="address-level2"
            placeholder="e.g. Chennai"
            className={fieldBase}
            aria-invalid={!!errors.deliveryLocation}
            aria-describedby={errors.deliveryLocation ? `${uid}-delivery-err` : undefined}
            {...register("deliveryLocation")}
          />
          <FieldError
            id={`${uid}-delivery-err`}
            message={errors.deliveryLocation?.message}
          />
        </div>
      )}

      {!hasCart && (
        <div className={cn("grid gap-5", !compact && "sm:grid-cols-2")}>
          <div>
            <label htmlFor={`${uid}-product`} className={labelBase}>
              Product of interest
            </label>
            <Select
              value={productField.field.value}
              onValueChange={productField.field.onChange}
            >
              <SelectTrigger id={`${uid}-product`} onBlur={productField.field.onBlur}>
                <SelectValue placeholder="General enquiry" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">General enquiry</SelectItem>
                {products.map((p) => (
                  <SelectItem key={p.slug} value={p.name}>
                    {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            {/* Everything is quoted in kg, so the unit is stated in the label
                rather than asked for — the affix below is decorative. */}
            <label htmlFor={`${uid}-quantity`} className={labelBase}>
              Indicative quantity (kg)
            </label>
            <div className="relative">
              <input
                id={`${uid}-quantity`}
                type="text"
                inputMode="numeric"
                placeholder="e.g. 500"
                className={cn(fieldBase, "pr-12")}
                aria-invalid={!!errors.quantity}
                aria-describedby={errors.quantity ? `${uid}-quantity-err` : undefined}
                {...register("quantity")}
              />
              {quantityValue && (
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[12px] text-ink-muted/50"
                >
                  kg
                </span>
              )}
            </div>
            <FieldError id={`${uid}-quantity-err`} message={errors.quantity?.message} />
          </div>
        </div>
      )}

      <div className={cn(cartDetails && "hidden")}>
        <label htmlFor={`${uid}-message`} className={labelBase}>
          {hasCart ? (
            "Note (optional)"
          ) : (
            <>
              Your requirement <span className="text-accent">*</span>
            </>
          )}
        </label>
        <textarea
          id={`${uid}-message`}
          rows={hasCart ? 3 : compact ? 4 : 5}
          placeholder={
            hasCart
              ? "Grade, packing or timeline, if you already know."
              : "Tell us about grade, packing, delivery location and timeline — whatever you already know."
          }
          className={cn(fieldBase, "resize-y")}
          aria-required={!hasCart}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? `${uid}-message-err` : undefined}
          {...register("message")}
        />
        <FieldError id={`${uid}-message-err`} message={errors.message?.message} />
      </div>

      {/* Honeypot — visually and programmatically hidden from real users */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input id={`${uid}-website`} type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {serverError && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-accent/25 bg-accent/[0.06] px-4 py-3 text-[13px] text-accent"
        >
          <TriangleAlert className="mt-px size-4 shrink-0" aria-hidden />
          {serverError}
        </p>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Sending
            </>
          ) : (
            <>
              {hasCart ? "Request a Quote" : "Send enquiry"}
              <ArrowRight className="size-4" aria-hidden />
            </>
          )}
        </Button>
        <p className="text-[12.5px] leading-relaxed text-ink-muted">
          No obligation. We reply to every enquiry personally.
        </p>
      </div>
    </form>
  );
}
