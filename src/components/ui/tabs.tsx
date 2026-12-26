"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cn } from "@/lib/utils";

export function Tabs({
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root data-slot="tabs" {...props} />;
}

/**
 * A frosted bar with a tinted pill that slides to the active tab. The page
 * ground is flat, so two soft glows sit behind the bar to give the blur
 * something to pick up. Below `md` the tabs sit in an even four-column grid
 * rather than scrolling, so every tab stays visible on a phone.
 */
export function TabsList({
  className,
  children,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <div className="relative isolate w-full md:w-fit md:max-w-full">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-70 blur-xl"
        style={{
          background:
            "radial-gradient(ellipse 34% 80% at 14% 60%, rgba(192,57,43,0.4) 0%, transparent 70%), radial-gradient(ellipse 38% 80% at 82% 40%, rgba(184,146,42,0.3) 0%, transparent 70%)",
        }}
      />
      <TabsPrimitive.List
        data-slot="tabs-list"
        className={cn(
          "relative grid grid-cols-4 gap-1 rounded-[1.75rem] border border-outline/15 bg-card/55 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_16px_36px_-20px_rgba(0,0,0,0.45)] backdrop-blur-xl backdrop-saturate-150 md:flex md:flex-wrap md:p-1.5",
          className,
        )}
        {...props}
      >
        <TabsPrimitive.Indicator
          renderBeforeHydration
          data-slot="tabs-indicator"
          className="absolute left-[var(--active-tab-left)] top-[var(--active-tab-top)] h-[var(--active-tab-height)] w-[var(--active-tab-width)] rounded-full border border-white/20 bg-chilli/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_8px_20px_-8px_rgba(192,57,43,0.7)] transition-[left,top,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
        {children}
      </TabsPrimitive.List>
    </div>
  );
}

export function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Tab>) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "relative z-10 flex h-11 min-w-0 items-center justify-center rounded-full text-[12px] min-[360px]:text-[13px] md:h-10 md:px-4 font-medium text-ink-mid transition-colors hover:bg-outline/[0.07] hover:text-heading focus-visible:rounded-full data-[active]:bg-transparent data-[active]:text-cream",
        className,
      )}
      {...props}
    />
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
