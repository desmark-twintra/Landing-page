"use client";

import { company } from "@/content/company";
import { InteractiveHoverLink } from "@/components/ui/interactive-hover-button";
import { cn } from "@/lib/utils";
import { useHeroIntro } from "./hero-intro-context";

/**
 * The hero's copy column. Visible from the first painted frame: it holds the
 * page's `h1` and never waits for the image or its intro. It sits above the
 * pile, which on a stacked layout falls past it.
 *
 * The last headline line and the lead change with the product. They are not a
 * live region: announcing a new one every few seconds would talk over whatever a
 * screen-reader user is actually reading.
 */
export function HeroContent() {
  const { product, swapping } = useHeroIntro();
  const swap = cn(
    "transition-opacity duration-[380ms] ease-out",
    swapping && "opacity-0",
  );

  return (
    <div className="relative z-10 max-w-xl lg:pl-8">
      <div className="flex items-center gap-3">
        <span aria-hidden className="h-px w-8 bg-panel-accent/60" />
        <span className="text-[clamp(10px,1vw+0.3rem,11px)] font-semibold uppercase tracking-[0.2em] text-panel-ink/70">
          {company.eyebrow}
        </span>
      </div>

      {/* Fluid, so the block shrinks on short screens rather than
          forcing the fold open. */}
      <h1 className="mt-[clamp(1rem,2.6vh,1.75rem)] font-display text-[clamp(2rem,5.2vw+0.6rem,4.15rem)] leading-[1.06] tracking-[-0.025em] text-panel-ink text-balance-tight">
        Trade Beyond
        <br />
        Transactions —
        <br />
        <span className="text-panel-accent">Rooted in India&apos;s</span>
        <br />
        <span className={cn("inline-block whitespace-nowrap text-panel-accent", swap)}>
          {product.headline}
        </span>
      </h1>

      {/* The min-heights are the longest lead's line count at each width, so
          a shorter one does not shift the layout. */}
      <p
        className={cn(
          "mt-[clamp(0.75rem,2vh,1.75rem)] min-h-[6.6em] max-w-lg text-[clamp(14px,0.55vw+0.72rem,16.5px)] leading-[1.65] text-panel-ink/65 sm:min-h-[4.95em] xl:min-h-[3.3em]",
          swap,
        )}
      >
        {product.lead}
      </p>

      <div className="mt-[clamp(1.25rem,3vh,2.25rem)] flex flex-wrap items-center gap-3">
        <InteractiveHoverLink href="/products" variant="primary" size="lg">
          View Products
        </InteractiveHoverLink>
      </div>
    </div>
  );
}
