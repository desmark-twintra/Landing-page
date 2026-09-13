"use client";

import { aboutStats } from "@/content/company";
import { NumberTicker } from "@/components/ui/number-ticker";

/**
 * The four-up credentials grid, shared by the home teaser and /about so the
 * two stay in step. Client-side because the numeric figures count up on entry.
 */
export function AboutStats() {
  return (
    <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-cream-line bg-card/70 backdrop-blur-sm">
      {aboutStats.map((stat) => (
        /* `dt` must precede `dd` in the DOM; column-reverse puts the
           figure back on top visually. */
        <div
          key={stat.value}
          className="group relative flex flex-col-reverse justify-end border-cream-line p-6 transition-colors duration-300 hover:bg-cream-deep/50 sm:p-8 [&:nth-child(-n+2)]:border-b [&:nth-child(odd)]:border-r"
        >
          <dt className="mt-3.5 text-[12.5px] font-medium leading-[1.5] text-ink-muted">
            {stat.label}
          </dt>
          <dd className="font-display text-[2.5rem] leading-none tracking-[-0.02em] text-heading sm:text-[3rem]">
            {stat.to === undefined ? (
              stat.value
            ) : (
              <>
                <NumberTicker value={stat.to} />
                {stat.suffix}
              </>
            )}
          </dd>
          <span
            aria-hidden
            className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full"
          />
        </div>
      ))}
    </dl>
  );
}
