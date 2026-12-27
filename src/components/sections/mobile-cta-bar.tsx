"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Phone } from "lucide-react";
import { contact } from "@/content/company";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { formatKg } from "@/lib/cart";
import { useCart } from "@/lib/use-cart";
import { whatsappHref } from "@/lib/whatsapp";

/**
 * Fixed (not `sticky` — `AppScrollArea` is the real scroll container, so
 * `fixed` is what actually pins this to the viewport bottom, matching
 * SiteHeader's own `fixed` top bar) Call / WhatsApp / cart bar shown on
 * phones and tablets. The footer reserves matching bottom padding below `lg`
 * so this never covers footer content. Absent on /cart, which has its own.
 *
 * Two icon buttons at `size-12` plus gaps and gutters leave ~180px for the
 * CTA at 320px, so the chevron is dropped below 360px to keep it on one line.
 */
export function MobileCtaBar() {
  const pathname = usePathname();
  const { items, totalKg } = useCart();
  const count = items.length;

  if (pathname === "/cart") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-outline/10 bg-surface/95 px-3 pb-[calc(11px+env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-xl sm:gap-2.5 sm:px-4 lg:hidden">
      <a
        href={`tel:${contact.phoneHref}`}
        aria-label="Call"
        className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-outline/15 bg-card text-heading sm:size-13"
      >
        <Phone className="size-4.5" aria-hidden />
      </a>

      {/* Ring only, no bob — this is a fixed row of equal-height controls and
          a floating one would break the alignment. The ring is a preceding
          sibling rather than a `-z-10` layer: this bar is its own stacking
          context (z-40 + backdrop-blur), so a negative z-index would put the
          ring behind the bar's own background and hide it. */}
      <span className="relative shrink-0">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl bg-[#25D366] animate-fab-ring"
        />
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="relative flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#25D366] text-white sm:size-13"
        >
          <WhatsAppIcon className="size-4.5" />
        </a>
      </span>

      {count > 0 ? (
        <Link
          href="/cart"
          className="flex h-12 min-w-0 flex-1 items-center justify-between gap-2 rounded-2xl bg-chilli px-3.5 text-cream sm:h-13 sm:px-5"
        >
          <span className="min-w-0 leading-tight">
            <span className="block text-[13px] font-semibold sm:text-[14px]">
              {count} product{count === 1 ? "" : "s"}
            </span>
            <span className="block truncate text-[11.5px] tabular-nums opacity-85">
              {formatKg(totalKg)}
            </span>
          </span>
          <span className="flex shrink-0 items-center gap-1 text-[14px] font-semibold sm:text-[15px]">
            View cart
            <ChevronRight className="hidden size-4 min-[360px]:block" aria-hidden />
          </span>
        </Link>
      ) : (
        <Link
          href="/products"
          className="flex h-12 min-w-0 flex-1 items-center justify-center rounded-2xl bg-chilli text-[14px] font-semibold text-cream sm:h-13 sm:text-[15px]"
        >
          Browse products
        </Link>
      )}
    </div>
  );
}
