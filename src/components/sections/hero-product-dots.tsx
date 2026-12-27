"use client";

import { Pause, Play } from "lucide-react";
import { heroProducts } from "@/content/hero-products";
import { cn } from "@/lib/utils";
import { useHeroIntro } from "./hero-intro-context";

/**
 * Jump to a product, or stop the rotation. The pause button is not optional:
 * content that moves by itself for more than five seconds has to be stoppable
 * (WCAG 2.2.2).
 *
 * `data-hero-copy` hides it through the intro by the same pre-paint rule as the
 * copy column.
 *
 * Below `lg` the row is pulled up into the pile's own bottom padding, so that
 * adding it did not make the stacked hero any taller.
 */
export function HeroProductDots() {
  const { revealed, product, paused, rotates, goTo, togglePaused } =
    useHeroIntro();

  return (
    <div
      role="group"
      aria-label="Choose a product"
      data-hero-copy
      className={cn(
        "relative mx-auto -mt-10 flex max-w-[20rem] items-center justify-center transition-opacity duration-700 sm:max-w-md lg:mr-0 lg:mt-0 lg:max-w-lg",
        !revealed && "pointer-events-none opacity-0",
      )}
    >
      {heroProducts.map((p, i) => {
        const current = p.id === product.id;
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show ${p.name}`}
            aria-current={current ? "true" : undefined}
            className="group flex size-10 items-center justify-center"
          >
            <span
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                current
                  ? "w-6 bg-panel-accent"
                  : "w-2 bg-panel-ink/55 group-hover:bg-panel-ink",
              )}
            />
          </button>
        );
      })}

      {rotates && (
        <button
          type="button"
          onClick={togglePaused}
          aria-label={paused ? "Play product rotation" : "Pause product rotation"}
          className="flex size-10 items-center justify-center text-panel-ink/70 transition-colors hover:text-panel-ink"
        >
          {paused ? (
            <Play className="size-4" aria-hidden />
          ) : (
            <Pause className="size-4" aria-hidden />
          )}
        </button>
      )}
    </div>
  );
}
