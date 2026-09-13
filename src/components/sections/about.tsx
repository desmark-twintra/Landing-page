import { ChevronDown } from "lucide-react";
import { aboutCopy, company } from "@/content/company";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { AboutStats } from "@/components/sections/about-stats";
import { Highlighter } from "@/components/ui/highlighter";
import { Collapsible, CollapsibleTrigger, CollapsiblePanel } from "@/components/ui/accordion";

/** Renders {{double-braced}} spans in the content layer as marked phrases. */
function MarkedText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\{\{[^}]+\}\})/g).map((chunk, i) =>
        chunk.startsWith("{{") && chunk.endsWith("}}") ? (
          <Highlighter
            key={i}
            action="highlight"
            color="color-mix(in srgb, var(--color-panel-accent) 30%, transparent)"
            isView
          >
            {chunk.slice(2, -2)}
          </Highlighter>
        ) : (
          <span key={i}>{chunk}</span>
        ),
      )}
    </>
  );
}

export function About() {
  return (
    /* `overflow-hidden`: the stat-grid wash below is `-inset-6`, so it
       reaches past the container's right edge at `lg` and would otherwise
       give the whole page a horizontal scrollbar. */
    <Section id="about" className="overflow-hidden bg-paper-dots">
      <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <Reveal>
          {/* This lockup is the page title now that /about has no header band,
              so it carries the route's single h1. */}
          <SectionHeading label={aboutCopy.label} title={aboutCopy.title} as="h1" />

          <div className="mt-7 space-y-5">
            <p className="max-w-xl text-[15.5px] leading-[1.75] text-ink-mid">
              <MarkedText text={aboutCopy.paragraphs[0].text} />
            </p>

            {/* Desktop keeps showing every paragraph directly, as before. */}
            <div className="hidden space-y-5 lg:block">
              {aboutCopy.paragraphs.slice(1).map((p, i) => (
                <p key={i} className="max-w-xl text-[15.5px] leading-[1.75] text-ink-mid">
                  <MarkedText text={p.text} />
                </p>
              ))}
            </div>

            {/* Mobile/tablet: the rest sits behind a "read more" disclosure. */}
            <Collapsible className="lg:hidden">
              <CollapsibleTrigger className="inline-flex min-h-11 items-center gap-1.5 text-[14.5px] font-semibold text-chilli">
                Read the full story
                <ChevronDown
                  className="size-4 transition-transform duration-200 group-data-[panel-open]:rotate-180"
                  aria-hidden
                />
              </CollapsibleTrigger>
              <CollapsiblePanel>
                <div className="space-y-5 pt-1">
                  {aboutCopy.paragraphs.slice(1).map((p, i) => (
                    <p key={i} className="max-w-xl text-[15.5px] leading-[1.75] text-ink-mid">
                      <MarkedText text={p.text} />
                    </p>
                  ))}
                </div>
              </CollapsiblePanel>
            </Collapsible>
          </div>

          {/* The positioning line that used to sit in the page hero, which is
              gone entirely — it reads better as this section's closing
              statement than as a subtitle under the title. No heading of its
              own: "Trade Beyond Transactions" is the h1 directly above. */}
          <div className="mt-10 border-t border-cream-line pt-8">
            <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-accent sm:text-[14px]">
              About Us
            </p>
            <p className="mt-4 max-w-xl text-[17px] leading-[1.7] text-ink-mid sm:text-[18px]">
              {company.heroLead}
            </p>
          </div>
        </Reveal>

        <Reveal delay={2}>
          <div className="relative">
            {/* Warm wash behind the stat grid */}
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] opacity-90"
              style={{
                background:
                  "radial-gradient(ellipse 70% 60% at 25% 20%, rgba(224,95,58,0.1) 0%, transparent 62%), radial-gradient(ellipse 65% 60% at 82% 78%, rgba(47,27,96,0.1) 0%, transparent 60%)",
              }}
            />

            <AboutStats />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
