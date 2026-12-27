import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Your Cart",
  description: "Review your products and quantities, then request a quote.",
  alternates: { canonical: "/cart" },
  // One visitor's private selection: nothing here for a search engine.
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <Section 
      className="min-h-[70vh] bg-cream-deep/40 pt-21 sm:pt-28 lg:pt-30"
      containerClassName="max-sm:px-3"
    >
      <CartView />
    </Section>
  );
}
