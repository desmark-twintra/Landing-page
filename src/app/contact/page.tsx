import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import { company } from "@/content/company";
import { Contact } from "@/components/sections/contact";
import { JsonLd } from "@/components/json-ld";
import { contactPageJsonLd } from "@/lib/structured-data";

const contactTitle = "Contact Us for Bulk Chilli & Spice Quotes";
const contactDescription = `Ask ${company.name} in Chennai for a bulk quote on chillies, spices or rice. Send your grade, packing and quantity by form, email, phone or WhatsApp.`;

export const metadata: Metadata = {
  title: contactTitle,
  description: contactDescription,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: "/contact",
    title: `${contactTitle} · ${company.name}`,
    description: contactDescription,
    images: [OG_IMAGE],
  },
};

export default function ContactPage() {
  // Contact is a dark full-bleed Section; its own py-20/24/32 plus the pt below
  // clears the fixed header without a separate page-header band.
  return (
    <div className="pt-18">
      <JsonLd data={contactPageJsonLd} />
      <Contact />
    </div>
  );
}
