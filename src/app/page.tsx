import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import { Hero } from "@/components/sections/hero";
import { ProductShowcase } from "@/components/sections/product-showcase";
import { PromiseStrip } from "@/components/sections/promise-strip";
import { AboutTeaser } from "@/components/sections/about-teaser";
import { JourneyTeaser } from "@/components/sections/journey-teaser";
import { homeSeo } from "@/content/company";

/* The layout supplies the title via `title.default`; setting a `title` here
   would run the `%s · {company}` template and repeat the name. */
export const metadata: Metadata = {
  description: homeSeo.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: homeSeo.title,
    description: homeSeo.description,
    images: [OG_IMAGE],
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductShowcase />
      <PromiseStrip />
      <AboutTeaser />
      <JourneyTeaser />
    </>
  );
}
