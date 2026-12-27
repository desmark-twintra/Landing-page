import Image from "next/image";
import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { isService, type Product } from "@/content/products";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import { buttonStyles } from "@/components/ui/button";

/** A product page's one action: the cart, or a conversation for the services. */
export function ProductAction({ product }: { product: Product }) {
  if (!isService(product)) return <AddToCartButton slug={product.slug} />;

  return (
    <Link href="/contact" className={buttonStyles({ size: "lg" })}>
      <MessageSquare className="size-4.5" aria-hidden />
      Talk to us
    </Link>
  );
}

const steps = ["Choose your kg", "Review your cart", "Get your quote"];

/** Closes every product and variety page, after the buyer has read the detail. */
export function ProductCta({ product }: { product: Product }) {
  const service = isService(product);

  return (
    <div className="on-dark relative isolate mt-16 grid overflow-hidden rounded-2xl bg-panel ring-1 ring-panel-ink/10 lg:min-h-88 lg:grid-cols-[1.1fr_0.9fr]">
      {/* The photo dissolves into the panel: downwards when it sits on top,
          towards the copy when it sits beside it. */}
      <div className="relative aspect-[16/9] sm:aspect-[21/9] lg:order-last lg:aspect-auto">
        <Image
          src={product.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover"
        />
        <span
          aria-hidden
          className="absolute inset-0 opacity-40 mix-blend-multiply"
          style={{ backgroundImage: product.gradient }}
        />
        <span
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-panel via-panel/25 to-transparent lg:bg-gradient-to-r"
        />
      </div>

      <div className="flex flex-col items-start justify-center px-6 pb-9 pt-5 sm:px-10 sm:pb-11 lg:py-14 lg:pl-12 lg:pr-6">
        <h2 className="font-display text-[1.8rem] leading-[1.15] tracking-[-0.01em] text-panel-ink text-balance-tight sm:text-[2.3rem]">
          {service
            ? `Let's talk about ${product.name}`
            : `Add ${product.name} to your cart`}
        </h2>
        <p className="mt-3.5 max-w-md text-[15.5px] leading-[1.7] text-panel-ink/65">
          {service
            ? "Tell us the volume, destination and timeline, and we'll plan it with you."
            : "Tell us how much you need. We'll reply with grades, packing options and a price."}
        </p>

        <div className="mt-7">
          <ProductAction product={product} />
        </div>

        {!service && (
          <ol className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-[13.5px] text-panel-ink/65">
            {steps.map((step, i) => (
              <li key={step} className="flex items-center gap-2">
                <span
                  aria-hidden
                  className="flex size-5.5 items-center justify-center rounded-full border border-panel-ink/25 text-[11.5px] tabular-nums text-panel-ink"
                >
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
