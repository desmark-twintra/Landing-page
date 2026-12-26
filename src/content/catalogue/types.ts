/** Which tab on /products a product belongs to. */
export type ProductGroup =
  | "chilli"
  | "tamarind"
  | "garlic"
  | "dhaniya"
  | "cardamom"
  | "rice"
  | "services";

export type LabelledValue = { label: string; value: string };

export type Product = {
  slug: string;
  name: string;
  group: ProductGroup;
  category: string;
  summary: string;
  description: string;
  /** Layered CSS gradient used as the card / hero artwork. */
  gradient: string;
  /** Photo shown under the gradient tint — path under /public. */
  image: string;
  /** What the photo shows, when that is less specific than the product name —
      stock photography can't stand in for a named grade. Defaults to `name`. */
  imageAlt?: string;
  /** Cards show the first three; the detail page shows them all. */
  tags: string[];
  /** Product-level attributes. Values stay buyer-negotiated — no fixed claims. */
  attributes: LabelledValue[];
  /** Overrides the shared trade terms where a line has its own. */
  tradeTerms?: LabelledValue[];
  /** Slug of the main product this is a variety of. */
  line?: string;
  /** Main products only: the "About This Line" heading and body. When set, the
      page hero carries `description` and the body moves down to that section. */
  heading?: string;
  about?: string[];
  /** Main products only: heading over the variety cards. Says "forms" or
      "grades" where those aren't true named varieties. */
  varietiesHeading?: string;
};

/** A variety as authored. The rest is inherited from its main product. */
export type VarietyInput = Pick<
  Product,
  "slug" | "name" | "category" | "summary" | "description" | "imageAlt" | "tags"
> & {
  form: string;
  checks: string;
  applications: string;
};

export type ProductLine = {
  main: Omit<Product, "image" | "line">;
  packaging: string;
  varieties: VarietyInput[];
};
