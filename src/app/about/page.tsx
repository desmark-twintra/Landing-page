import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import { company } from "@/content/company";
import { About } from "@/components/sections/about";
import { WhatWeTrade } from "@/components/sections/what-we-trade";
import { JourneyStepper } from "@/components/sections/journey-stepper";
import { WhyUs } from "@/components/sections/why-us";
import { VisionMission } from "@/components/sections/vision-mission";
import { Compliance } from "@/components/sections/compliance";
import { JsonLd } from "@/components/json-ld";
import { aboutPageJsonLd } from "@/lib/structured-data";

const aboutDescription = `${company.name} — a government-registered agricultural trading partnership specialising in Indian chillies, built on compliance, quality-driven sourcing and transparent trade.`;

export const metadata: Metadata = {
  title: "About Us",
  description: aboutDescription,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    url: "/about",
    title: `About Us · ${company.name}`,
    description: aboutDescription,
    images: [OG_IMAGE],
  },
};

export default function AboutPage() {
  // About now opens straight into the Who We Are section rather than a
  // separate dark header band, so — as on /contact — the page pads itself
  // past the fixed h-18 header and the first Section's own py does the rest.
  return (
    <div className="pt-18">
      <JsonLd data={aboutPageJsonLd} />
      <About />
      <WhatWeTrade />
      <JourneyStepper />
      <WhyUs />
      <VisionMission />
      <Compliance />
    </div>
  );
}
