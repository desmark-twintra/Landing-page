import type { ProductLine } from "./types";

export const tamarind: ProductLine = {
  main: {
    slug: "tamarind",
    name: "Tamarind",
    seoTitle: "Tamarind Wholesale Supplier in Chennai",
    group: "tamarind",
    category: "Produce & Food Ingredient",
    summary:
      "Whole pods, seedless pulp and processed blocks, selected for natural pulp quality, sourness and cleanliness.",
    description:
      "India is one of the major producers and suppliers of tamarind, widely used across traditional cuisines, food-processing industries, condiment manufacturing, and commercial kitchens. Desmark Twintra sources quality tamarind from established growing and trading regions, offering different product forms to meet the requirements of wholesalers, retailers, food manufacturers, and institutional buyers.",
    heading: "Premium Tamarind – Carefully Sourced, Naturally Processed",
    about: [
      "Our tamarind range focuses on natural pulp quality, characteristic sourness, colour consistency, cleanliness, and buyer-specific processing requirements. From whole tamarind pods to seedless pulp and processed blocks, we aim to provide dependable bulk supply with consistent lot assessment and careful handling.",
      "The range is developed to serve businesses that require dependable quality and consistent supply throughout their procurement cycles. Tamarind is an important ingredient in chutneys, sauces, spice blends, pickles, ready-to-cook products, and a wide range of traditional food preparations.",
      "We focus on selecting tamarind lots based on pulp development, natural colour, sourness profile, cleanliness, foreign matter levels, and overall usability. Processing requirements such as shell removal, deseeding, pulp separation, and block formation can be coordinated according to the buyer's specifications.",
      "Each lot can be evaluated before dispatch to support consistency between repeat orders. Our supply approach is designed to serve both smaller wholesale requirements and larger commercial procurement needs.",
    ],
    varietiesHeading: "Forms we supply",
    gradient:
      "radial-gradient(ellipse 65% 55% at 52% 55%, rgba(186,112,52,0.5) 0%, transparent 60%), radial-gradient(ellipse 42% 32% at 26% 38%, rgba(150,82,34,0.45) 0%, transparent 52%), radial-gradient(ellipse 36% 28% at 78% 34%, rgba(128,66,26,0.42) 0%, transparent 48%), linear-gradient(152deg,#4a2812 0%,#7a4420 28%,#9c5e30 50%,#6e3c1c 74%,#3c200e 100%)",
    tags: ["Whole Pods", "Seedless", "Blocks"],
    attributes: [
      { label: "Product form", value: "Whole pods, seedless pulp, blocks" },
      { label: "Colour", value: "Natural brown to dark brown" },
      { label: "Taste", value: "Characteristic natural sourness" },
      { label: "Processing", value: "Raw, cleaned, deseeded" },
      { label: "Quality assessment", value: "Pulp quality, colour, cleanliness" },
      { label: "Foreign matter", value: "As per agreed specification" },
      { label: "Packaging", value: "Bulk bags, cartons, custom packing" },
      { label: "Order size", value: "As agreed per buyer requirement" },
    ],
    tradeTerms: [
      { label: "Market", value: "Domestic India (Phase 1)" },
      {
        label: "Clients",
        value:
          "Wholesalers, retailers, food processors, pickle manufacturers, hotels, restaurants",
      },
      { label: "Food Safety", value: "Applicable food-safety requirements" },
      { label: "Packaging", value: "As per buyer specification" },
      { label: "Supply", value: "Bulk and commercial quantities" },
    ],
  },
  packaging: "Bulk bags, cartons, custom packing",
  varieties: [
    {
      slug: "whole-tamarind",
      name: "Whole Tamarind",
      category: "Whole Agricultural Produce",
      summary:
        "Natural tamarind pods sourced for traditional food preparation, wholesale distribution, and processing applications.",
      description:
        "Whole tamarind pods selected for natural pulp development, characteristic sourness, and commercial usability. Suitable for traditional kitchens, wholesale markets, and processing units.",
      imageAlt: "Whole tamarind pods in a woven basket",
      tags: ["With Shell", "Natural Pods", "Bulk Lots", "With Seeds"],
      form: "Whole pods in natural shell",
      checks: "Pulp development, cleanliness, agreed grade",
      applications:
        "Household distribution, restaurants, chutney production, and tamarind processing",
    },
    {
      slug: "seedless-tamarind",
      name: "Seedless Tamarind",
      category: "Processed Food Ingredient",
      summary:
        "Cleaned and deseeded tamarind pulp prepared for convenient commercial cooking and food manufacturing.",
      description:
        "Tamarind pulp with seeds removed to provide convenience for food preparation and industrial processing. Suitable for manufacturers and commercial kitchens seeking a ready-to-use ingredient.",
      imageAlt: "An opened tamarind pod showing the pulp inside",
      tags: ["Seedless", "Pulp Rich", "Ready to Use", "Convenient Processing"],
      form: "Seedless pulp",
      checks: "Moisture, colour, fibre content, cleanliness, and consistency",
      applications:
        "Sauces, chutneys, concentrates, spice pastes, and food manufacturing",
    },
    {
      slug: "tamarind-blocks",
      name: "Tamarind Blocks",
      category: "Commercial Processed Product",
      summary:
        "Processed tamarind pulp supplied in compact blocks for bulk buyers and industrial applications.",
      description:
        "Tamarind pulp formed into compact blocks for easier storage, handling, transportation, and bulk procurement. Block size and packing can be arranged according to buyer needs.",
      imageAlt: "Tamarind pods heaped at a market",
      tags: [
        "Compressed Blocks",
        "Bulk Packing",
        "Buyer Specification",
        "Industrial Use",
      ],
      form: "Compressed pulp blocks",
      checks: "Block weight, pulp quality, moisture, packaging, and lot consistency",
      applications:
        "Food factories, commercial kitchens, condiment manufacturers, and wholesalers",
    },
  ],
};
