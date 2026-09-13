"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useScroll, useSpring, useTransform } from "motion/react";
import { useReducedMotionSafe } from "@/lib/hydration";
import { useScrollViewport } from "@/components/scroll-viewport-context";
import { Check, ChevronDown, Circle, Dot } from "lucide-react";
import { journeyIntro, phases, type Phase, type PhaseStatus } from "@/content/journey";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Accordion, AccordionItem, AccordionTrigger, AccordionPanel } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const statusRing: Record<PhaseStatus, string> = {
  active: "border-violet-300 bg-violet-300 text-violet-900",
  planned: "border-panel-ink/35 text-panel-ink/80",
  vision: "border-panel-ink/25 text-panel-ink/55",
};

const statusText: Record<PhaseStatus, string> = {
  active: "text-accent",
  planned: "text-panel-ink/70",
  vision: "text-panel-ink/55",
};

const statusChip: Record<PhaseStatus, string> = {
  active: "border-accent/30 bg-accent/10",
  planned: "border-panel-ink/25 bg-panel-ink/[0.06]",
  vision: "border-panel-ink/15 bg-panel-ink/[0.03]",
};

function StepIcon({ status, step }: { status: PhaseStatus; step: number }) {
  if (status === "active") return <Check className="size-5" aria-hidden />;
  if (status === "vision") return <Circle className="size-3.5" aria-hidden />;
  return <span className="text-[15px] font-semibold">{step}</span>;
}

/**
 * One phase of the desktop timeline. Every phase stays expanded — the reader
 * gets the whole story by scrolling — and the one crossing the middle of the
 * viewport is held at full strength while the rest sit back.
 *
 * This is a separate component because the in-view hook has to be called once
 * per row, which a `.map()` inside the parent can't do.
 */
function PhaseRow({ phase, isLast }: { phase: Phase; isLast: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const viewportRef = useScrollViewport();
  const reduced = useReducedMotionSafe();
  // A band across the middle of the viewport: a row is "current" while it
  // overlaps the centre, so exactly one phase is lit at a time.
  const inBand = useInView(ref, { root: viewportRef, margin: "-45% 0px -45% 0px" });
  const active = reduced || inBand;

  return (
    <li
      ref={ref}
      data-reveal
      className={cn(
        "relative flex gap-8 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        isLast ? "pb-0" : "pb-16",
        active ? "opacity-100" : "opacity-45",
      )}
    >
      <span
        className={cn(
          "relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border-2 bg-panel transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          statusRing[phase.status],
          active &&
            "scale-105 shadow-[0_0_0_5px_color-mix(in_srgb,var(--color-chilli-warm)_22%,transparent)]",
        )}
      >
        <StepIcon status={phase.status} step={phase.step} />
      </span>

      <div className="grid flex-1 gap-8 pt-1 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          <span
            className={cn(
              "inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors",
              active
                ? "border-accent/30 bg-accent/10 text-accent"
                : cn(statusChip[phase.status], statusText[phase.status]),
            )}
          >
            {phase.badge}
          </span>
          <h3 className="mt-3 font-display text-[1.75rem] leading-tight text-panel-ink">
            {phase.title}
          </h3>
          <p className="mt-4 text-[15px] leading-[1.75] text-panel-ink/60">
            {phase.description}
          </p>
        </div>

        <ul className="space-y-3.5 lg:border-l lg:border-panel-ink/10 lg:pl-10">
          {phase.points.map((point) => (
            <li key={point} className="flex gap-3 text-[14px] leading-[1.6] text-panel-ink/70">
              <Dot className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function JourneyStepper() {
  const reduced = useReducedMotionSafe();
  const railRef = useRef<HTMLDivElement>(null);
  const viewportRef = useScrollViewport();

  // The app scrolls inside AppScrollArea, not the window, so motion has to be
  // handed that element explicitly or the progress value never advances.
  const { scrollYProgress } = useScroll({
    target: railRef,
    container: viewportRef,
    offset: ["start 65%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });
  const dotTop = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <Section id="journey" dark className="isolate overflow-hidden bg-panel">
      {/* Section's Container (the Image's actual DOM parent) isn't itself
          positioned, which trips next/image's fill-parent check even though
          the absolute box still resolves fine against the outer <section>. */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src="/journey/journey-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-[0.12]"
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-80"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 15% 0%, rgba(192,57,43,0.22) 0%, transparent 58%), radial-gradient(ellipse 60% 50% at 88% 92%, rgba(184,146,42,0.16) 0%, transparent 60%)",
        }}
      />

      <SectionHeading
        label={journeyIntro.label}
        title={journeyIntro.title}
        tone="dark"
        align="center"
        className="mx-auto"
      />

      {/* ─── Vertical scroll-driven rail (lg and up) ─── */}
      <div ref={railRef} className="relative mt-16 hidden lg:block">
        {/* Base track, and the lit portion that grows as the reader descends.
            The rail is inset to the centre of the 3rem step marker. */}
        <span
          aria-hidden
          className="absolute left-6 top-0 h-full w-px -translate-x-1/2 bg-panel-ink/12"
        />
        <motion.span
          aria-hidden
          data-reveal
          className="absolute left-6 top-0 h-full w-px -translate-x-1/2 origin-top bg-gradient-to-b from-violet-300 to-chilli-warm"
          style={{ scaleY: reduced ? 1 : progress }}
        />
        {/* The travelling dot. Hidden from reduced-motion users, for whom the
            rail is simply lit end to end. */}
        {!reduced && (
          <motion.span
            aria-hidden
            className="absolute left-6 z-10 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-chilli-warm shadow-[0_0_0_6px_color-mix(in_srgb,var(--color-chilli-warm)_22%,transparent)]"
            style={{ top: dotTop }}
          />
        )}

        <ol>
          {phases.map((p, i) => (
            <PhaseRow key={p.step} phase={p} isLast={i === phases.length - 1} />
          ))}
        </ol>
      </div>

      {/* ─── Vertical timeline (below lg) — collapsible, Phase 1 open by default ─── */}
      <div className="relative mt-12 lg:hidden">
        <span
          aria-hidden
          className="absolute left-6 top-6 bottom-6 -z-10 w-px bg-panel-ink/12"
        />

        <Accordion defaultValue={[phases.find((p) => p.status === "active")?.step ?? phases[0].step]}>
          {phases.map((p) => (
            <AccordionItem key={p.step} value={p.step} className="border-b-0">
              <div className="flex gap-5 pb-6">
                <span
                  className={cn(
                    "z-10 flex size-12 shrink-0 items-center justify-center rounded-full border-2 bg-panel",
                    statusRing[p.status],
                  )}
                >
                  <StepIcon status={p.status} step={p.step} />
                </span>

                <div className="min-w-0 flex-1 pt-1">
                  <AccordionTrigger className="group items-start py-0 text-left">
                    <span className="flex-1">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]",
                          p.status === "active"
                            ? "border-accent/30 bg-accent/10 text-accent"
                            : cn(statusChip[p.status], statusText[p.status]),
                        )}
                      >
                        {p.badge}
                      </span>
                      <span
                        className={cn(
                          "mt-2 block font-display text-[1.35rem] leading-snug",
                          p.status === "vision" ? "text-panel-ink/65" : "text-panel-ink",
                        )}
                      >
                        {p.title}
                      </span>
                    </span>
                    <ChevronDown
                      className="mt-1 size-4.5 shrink-0 text-panel-ink/45 transition-transform duration-200 group-data-[panel-open]:rotate-180"
                      aria-hidden
                    />
                  </AccordionTrigger>

                  <AccordionPanel>
                    <p
                      className={cn(
                        "mt-2 text-[14.5px] leading-[1.7]",
                        p.status === "vision" ? "text-panel-ink/55" : "text-panel-ink/60",
                      )}
                    >
                      {p.description}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {p.points.map((point) => (
                        <li
                          key={point}
                          className="flex gap-2 text-[13.5px] leading-[1.55] text-panel-ink/50"
                        >
                          <Dot className="mt-px size-4 shrink-0 text-accent" aria-hidden />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </AccordionPanel>
                </div>
              </div>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}
