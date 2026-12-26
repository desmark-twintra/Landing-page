"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

export function Tabs({
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root data-slot="tabs" {...props} />;
}

/**
 * One pill-shaped line of tabs. Below `md` it is a plain bar that swipes
 * sideways, with an arrow on whichever edge has more to show. From `md` up
 * everything fits: a frosted bar with a tinted pill, and two soft glows behind
 * it to give the blur something to pick up.
 */
export function TabsList({
  className,
  children,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <div className="group/bar relative isolate w-fit max-w-full">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 hidden rounded-[inherit] opacity-70 blur-xl md:block"
        style={{
          background:
            "radial-gradient(ellipse 34% 80% at 14% 60%, rgba(192,57,43,0.4) 0%, transparent 70%), radial-gradient(ellipse 38% 80% at 82% 40%, rgba(184,146,42,0.3) 0%, transparent 70%)",
        }}
      />
      <ScrollArea
        className="rounded-full border border-outline/12 bg-card shadow-[0_10px_28px_-18px_rgba(0,0,0,0.45)] md:border-outline/15 md:bg-card/55 md:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_16px_36px_-20px_rgba(0,0,0,0.45)] md:backdrop-blur-xl md:backdrop-saturate-150 [&>[data-slot=scroll-area-scrollbar]]:hidden"
        viewportProps={{
          className:
            "motion-safe:scroll-smooth scroll-px-12 [mask-image:linear-gradient(to_right,transparent_min(2rem,var(--scroll-area-overflow-x-start,0px)),#000_min(3.5rem,var(--scroll-area-overflow-x-start,0px)),#000_calc(100%-min(3.5rem,var(--scroll-area-overflow-x-end,0px))),transparent_calc(100%-min(2rem,var(--scroll-area-overflow-x-end,0px))))]",
        }}
      >
        <TabsPrimitive.List
          data-slot="tabs-list"
          className={cn("relative flex w-max gap-0.5 p-1 md:gap-1 md:p-1.5", className)}
          {...props}
        >
          <TabsPrimitive.Indicator
            renderBeforeHydration
            data-slot="tabs-indicator"
            className="absolute left-[var(--active-tab-left)] top-[var(--active-tab-top)] h-[var(--active-tab-height)] w-[var(--active-tab-width)] rounded-full border border-outline/10 bg-outline/[0.07] transition-[left,top,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:border-white/20 md:bg-chilli/90 md:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_8px_20px_-8px_rgba(192,57,43,0.7)]"
          />
          {children}
        </TabsPrimitive.List>
      </ScrollArea>
      <ScrollArrow side="start" />
      <ScrollArrow side="end" />
    </div>
  );
}

/**
 * Shown only while that edge hides tabs. Out of the tab order and hidden from
 * screen readers: the arrow keys already move through every tab.
 */
function ScrollArrow({ side }: { side: "start" | "end" }) {
  const Icon = side === "start" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      tabIndex={-1}
      aria-hidden
      onClick={(event) => {
        const viewport = event.currentTarget.parentElement?.querySelector(
          "[data-slot=scroll-area-viewport]",
        );
        const step = (viewport?.clientWidth ?? 0) * 0.6;
        viewport?.scrollBy({ left: side === "start" ? -step : step });
      }}
      className={cn(
        "pointer-events-none absolute inset-y-0 z-20 flex w-11 items-center justify-center text-heading opacity-0 transition-opacity duration-200 md:hidden",
        side === "start"
          ? "left-0 group-has-[[data-slot=scroll-area-viewport][data-overflow-x-start]]/bar:pointer-events-auto group-has-[[data-slot=scroll-area-viewport][data-overflow-x-start]]/bar:opacity-100"
          : "right-0 group-has-[[data-slot=scroll-area-viewport][data-overflow-x-end]]/bar:pointer-events-auto group-has-[[data-slot=scroll-area-viewport][data-overflow-x-end]]/bar:opacity-100",
      )}
    >
      <span className="flex size-7 items-center justify-center rounded-full border border-outline/15 bg-outline/[0.08]">
        <Icon className="size-4" />
      </span>
    </button>
  );
}

/** Pass `icon` to show it above the label below `md`. */
export function TabsTrigger({
  className,
  icon,
  children,
  onClick,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Tab> & { icon?: React.ReactNode }) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "group/tab relative z-10 flex h-13 min-w-14 shrink-0 flex-col items-center justify-center gap-1 rounded-full px-2.5 text-[11px] font-medium leading-none text-ink-mid transition-colors hover:text-heading focus-visible:rounded-full data-[active]:text-heading md:h-10 md:min-w-0 md:flex-row md:px-4 md:text-[13px] md:hover:bg-outline/[0.07] md:data-[active]:bg-transparent md:data-[active]:text-cream",
        className,
      )}
      onClick={(event) => {
        onClick?.(event);
        // Bring a half-hidden tab, and a peek of its neighbours, into the bar.
        event.currentTarget.scrollIntoView({ inline: "center", block: "nearest" });
      }}
      {...props}
    >
      {icon && (
        <span className="transition-colors group-data-[active]/tab:text-accent md:hidden">
          {icon}
        </span>
      )}
      {children}
    </TabsPrimitive.Tab>
  );
}

export function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Panel>) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn(className)}
      {...props}
    />
  );
}
