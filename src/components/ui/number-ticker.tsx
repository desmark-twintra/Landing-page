"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";
import { useInView, useMotionValue, useSpring } from "motion/react";
import { useScrollViewport } from "@/components/scroll-viewport-context";
import { useReducedMotionSafe } from "@/lib/hydration";
import { cn } from "@/lib/utils";

type NumberTickerProps = ComponentPropsWithoutRef<"span"> & {
  /** The figure to count up to. */
  value: number;
  /** The figure to count from. */
  startValue?: number;
  /** Seconds to wait after the ticker scrolls into view. */
  delay?: number;
  decimalPlaces?: number;
};

function format(n: number, decimalPlaces: number) {
  return Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(Number(n.toFixed(decimalPlaces)));
}

/**
 * Counts up to `value` the first time it scrolls into view.
 *
 * Two deviations from the upstream Magic UI component, both forced by this app:
 *
 * - The observer's root is the AppScrollArea viewport, not the document — the
 *   window never scrolls here, so the default root would report every ticker as
 *   in-view immediately on mount.
 * - The rendered text starts at the *target* figure rather than `startValue`.
 *   The server can't run the spring, so seeding `0` would ship a visible zero to
 *   crawlers and to anyone whose JS never lands. The effect resets to
 *   `startValue` on mount, one frame before the animation takes over.
 */
export function NumberTicker({
  value,
  startValue = 0,
  delay = 0,
  className,
  decimalPlaces = 0,
  ...props
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const viewportRef = useScrollViewport();
  const reduced = useReducedMotionSafe();

  const motionValue = useMotionValue(startValue);
  const springValue = useSpring(motionValue, { damping: 60, stiffness: 100 });
  const isInView = useInView(ref, { once: true, root: viewportRef, margin: "0px" });

  useEffect(() => {
    if (reduced || !isInView) return;

    // Drop back to the start figure the SSR markup didn't show, then run up.
    if (ref.current) ref.current.textContent = format(startValue, decimalPlaces);

    const timer = setTimeout(() => motionValue.set(value), delay * 1000);
    return () => clearTimeout(timer);
  }, [motionValue, isInView, delay, value, startValue, decimalPlaces, reduced]);

  useEffect(() => {
    if (reduced) return;
    return springValue.on("change", (latest) => {
      if (ref.current) ref.current.textContent = format(latest, decimalPlaces);
    });
  }, [springValue, decimalPlaces, reduced]);

  return (
    <span
      ref={ref}
      data-ticker
      className={cn("inline-block tabular-nums", className)}
      {...props}
    >
      {format(value, decimalPlaces)}
    </span>
  );
}
