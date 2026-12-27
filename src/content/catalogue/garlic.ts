import type { ProductLine } from "./types";

export const garlic: ProductLine = {
  main: {
    slug: "garlic",
    name: "Garlic",
    seoTitle: "Garlic Wholesale Supplier in Chennai",
    group: "garlic",
    category: "Spice & Agricultural Produce",
    summary:
      "Hill-grown, regular white and single-clove garlic, selected for bulb size, dryness and storage suitability.",
    description:
      "Garlic is an essential ingredient in Indian cooking and an important raw material for food-processing and seasoning industries. Desmark Twintra sources garlic from established agricultural and wholesale supply regions, offering different commercial types to meet diverse market requirements.",
    heading: "Premium Indian Garlic – Freshness, Quality & Consistent Supply",
    about: [
      "Our garlic range is selected with attention to bulb development, clove formation, size consistency, skin condition, dryness, cleanliness, and storage suitability. We aim to provide reliable supply for wholesalers, vegetable distributors, spice traders, food processors, hotels, restaurants, and institutional buyers.",
      "The range is designed to support businesses that need dependable agricultural sourcing and consistent commercial quality. Garlic is widely used in spice blends, curry pastes, pickles, sauces, seasoning mixes, ready-to-cook products, and food-service preparations.",
      "Our sourcing process considers bulb size, clove formation, outer skin condition, dryness, visible damage, sprouting, and cleanliness. Different garlic types have different physical characteristics and market applications, allowing buyers to choose products based on their customer segment and processing needs.",
      "We coordinate lot selection and packaging based on buyer requirements, with attention to handling and storage conditions to preserve product quality during distribution.",
    ],
    varietiesHeading: "Types we supply",
    gradient:
      "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(226,206,176,0.5) 0%, transparent 60%), radial-gradient(ellipse 42% 32% at 24% 36%, rgba(196,164,140,0.42) 0%, transparent 52%), radial-gradient(ellipse 36% 28% at 78% 70%, rgba(150,112,120,0.38) 0%, transparent 48%), linear-gradient(150deg,#6e5a4c 0%,#a08a74 28%,#c4ae94 50%,#94806c 74%,#5c4a40 100%)",
    tags: ["Ooty Hill", "Regular White", "Single-Clove"],
    attributes: [
      { label: "Product form", value: "Whole garlic bulbs" },
      { label: "Bulb colour", value: "White to off-white" },
      { label: "Clove structure", value: "Single or multiple cloves" },
      { label: "Size", value: "Small, medium, large" },
      { label: "Outer skin", value: "Naturally covered" },
      { label: "Quality assessment", value: "Bulb size, dryness, damage" },
      { label: "Sorting", value: "Size and quality sorting" },
      { label: "Packaging", value: "Mesh bags, sacks, bulk packing" },
    ],
    tradeTerms: [
      { label: "Market", value: "Domestic India (Phase 1)" },
      {
        label: "Clients",
        value:
          "Wholesalers, retailers, spice traders, hotels, restaurants, food processors",
      },
      { label: "Food Safety", value: "Applicable food-safety requirements" },
      { label: "Packaging", value: "Buyer-specific packing" },
      { label: "Order size", value: "Bulk quantities as agreed" },
    ],
  },
  packaging: "Mesh bags, sacks, bulk packing",
  varieties: [
    {
      slug: "ooty-hill-garlic",
      name: "Ooty Hill Garlic",
      category: "Premium Regional Type",
      summary:
        "Hill-grown garlic offered for buyers seeking distinctive bulb characteristics and regional market demand.",
      description:
        "Ooty hill garlic is a regional garlic type associated with hill-growing areas of Tamil Nadu. It is offered to buyers looking for specialty regional produce and distinctive bulb characteristics.",
      imageAlt: "Whole garlic bulbs with roots attached",
      tags: ["Hill Produce", "Natural Bulbs", "Selected Lots", "Regional Produce"],
      form: "Whole garlic bulbs",
      checks:
        "Bulb size, clove arrangement, outer skin, dryness, cleanliness, and lot consistency",
      applications:
        "Specialty retail, traditional cooking, spice preparation, and wholesale distribution",
    },
    {
      slug: "regular-white-garlic",
      name: "Regular White Garlic",
      category: "Wholesale Garlic",
      summary:
        "Commercial white garlic supplied in selected bulb sizes for everyday retail, wholesale, and food-service requirements.",
      description:
        "Regular white garlic is a widely traded commercial garlic type suitable for everyday cooking, retail distribution, restaurants, and large-volume food preparation.",
      imageAlt: "A heap of white garlic bulbs",
      tags: ["White Bulbs", "Size Graded", "Bulk Supply", "Multiple Cloves"],
      form: "Whole garlic bulbs, multiple cloves",
      checks: "Bulb size, clove count, skin condition, dryness, and damage assessment",
      applications: "Food service, seasoning, sauces, spice pastes, and retail markets",
    },
    {
      slug: "single-clove-garlic",
      name: "Single-Clove Garlic",
      category: "Specialty Garlic",
      summary:
        "Distinctive single-clove garlic bulbs offered for specialty retail, traditional ingredient markets, and selected food applications.",
      description:
        "Single-clove garlic consists of bulbs containing one principal clove rather than the multiple-clove structure commonly found in regular garlic. Its distinctive appearance makes it suitable for specialty produce markets.",
      imageAlt: "Single-clove garlic bulbs",
      tags: ["Single Bulb Clove", "Specialty Produce", "Selected Lots"],
      form: "Whole bulbs with one principal clove",
      checks: "Bulb diameter, weight, skin condition, dryness, and cleanliness",
      applications:
        "Specialty retail, traditional ingredient markets, and selected food preparations",
    },
  ],
};
