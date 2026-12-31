import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { isService, type Product } from "@/content/products";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";

/**
 * Phone/tablet-only product cards: image on top, content below, one column on
 * phones and two on tablets. Desktop keeps the ProductCard grid untouched.
 * ProductGrid hands both the same list, so mobile and desktop stay in sync.
 */
export function MobileProductList({ products }: { products: Product[] }) {
  return (
    <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:hidden">
      {products.map((product) => (
        <article
          key={product.slug}
          className="group relative flex flex-col overflow-hidden rounded-2xl border border-cream-line bg-card transition-colors focus-within:border-accent/40 active:border-accent/40"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src={product.image}
              alt=""
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                  {product.category}
                </p>
                <h3 className="mt-1 font-display text-[1.25rem] leading-snug text-heading">
                  {/* Stretched over the card, so the whole card is the tap target. */}
                  <Link
                    href={`/products/${product.slug}`}
                    className="after:absolute after:inset-0 after:rounded-2xl"
                  >
                    {product.name}
                  </Link>
                </h3>
              </div>

              {isService(product) ? (
                <span
                  aria-hidden
                  className="flex size-11 shrink-0 items-center justify-center rounded-full border border-outline/20 text-heading transition-colors group-active:border-chilli group-active:bg-chilli group-active:text-cream"
                >
                  <ArrowUpRight className="size-4.5" />
                </span>
              ) : (
                // Raised above the link that is stretched over the whole card.
                <AddToCartButton
                  slug={product.slug}
                  iconOnly
                  className="relative z-10"
                />
              )}
            </div>

            <p className="mt-2 text-[14px] leading-[1.55] text-ink-mid">
              {product.summary}
            </p>

            <ul className="mt-auto flex flex-wrap gap-1.5 pt-3.5">
              {product.tags.slice(0, 3).map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-outline/12 bg-cream-deep/60 px-2.5 py-1 text-[11px] text-ink-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
