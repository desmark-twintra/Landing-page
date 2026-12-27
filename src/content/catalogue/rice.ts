import type { ProductLine } from "./types";

export const rice: ProductLine = {
  main: {
    slug: "rice",
    name: "Rice",
    seoTitle: "Ponni, Sona Masoori & Basmati Rice Supplier",
    group: "rice",
    category: "Staple Food Grain",
    summary:
      "Ponni, Sona Masoori and Basmati, sourced to the buyer's grain, milling and ageing requirements.",
    description:
      "India is one of the world's leading rice-producing countries, supplying a wide range of rice varieties for domestic consumption, food-service operations, and international markets. Desmark Twintra aims to connect buyers with dependable rice sourcing through established agricultural and trading channels.",
    heading:
      "Quality Indian Rice – Trusted Varieties for Everyday and Commercial Supply",
    about: [
      "Our rice portfolio includes widely recognised varieties selected for grain characteristics, cooking performance, appearance, and market demand. From everyday household consumption to premium long-grain applications, we aim to provide suitable rice options for wholesalers, retailers, supermarkets, distributors, hotels, restaurants, caterers, and food-processing businesses.",
      "Rice is an essential staple across Indian households and a major ingredient in restaurants, hotels, catering businesses, institutional kitchens, packaged-food manufacturing, and retail distribution. The portfolio is designed to serve these different consumer preferences and commercial food requirements.",
      "We focus on sourcing rice lots according to the buyer's preferred variety, grain length, processing type, ageing preference, polish, and quality requirements. Each rice type has distinct cooking characteristics, making product selection important for businesses that need predictable performance in their kitchens or retail markets.",
      "Our quality assessment approach includes grain uniformity, moisture, broken percentage, foreign matter, cleanliness, milling condition, and packaging suitability. We aim to coordinate supply specifications before procurement and dispatch to support repeat-order consistency.",
    ],
    varietiesHeading: "Varieties we supply",
    gradient:
      "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(236,220,186,0.5) 0%, transparent 60%), radial-gradient(ellipse 42% 32% at 24% 36%, rgba(208,184,140,0.42) 0%, transparent 52%), radial-gradient(ellipse 36% 28% at 78% 70%, rgba(172,144,98,0.38) 0%, transparent 48%), linear-gradient(150deg,#7c684a 0%,#ac9670 28%,#cebb94 50%,#a08a66 74%,#6a583c 100%)",
    imageAlt: "Raw white rice with a wooden scoop",
    tags: ["Ponni", "Sona Masoori", "Basmati"],
    attributes: [
      { label: "Product form", value: "Raw rice / milled rice" },
      { label: "Rice varieties", value: "Ponni, Sona Masoori, Basmati" },
      { label: "Grain type", value: "Short, medium, long" },
      { label: "Processing", value: "Raw, parboiled, as specified" },
      { label: "Polish", value: "As per buyer specification" },
      { label: "Quality assessment", value: "Grain length, broken %, moisture" },
      { label: "Sorting", value: "Cleaned and graded" },
      { label: "Packaging", value: "Retail bags and bulk sacks" },
    ],
    tradeTerms: [
      { label: "Market", value: "Domestic India (Phase 1)" },
      {
        label: "Clients",
        value:
          "Rice wholesalers, retailers, supermarkets, hotels, restaurants, caterers, institutional buyers",
      },
      { label: "Food Safety", value: "Applicable food-safety requirements" },
      { label: "Packaging", value: "Buyer-specific bag sizes and packing" },
      { label: "Order size", value: "Bulk procurement and contract quantities" },
    ],
  },
  packaging: "Retail bags and bulk sacks",
  varieties: [
    {
      slug: "ponni-rice",
      name: "Ponni Rice",
      category: "South Indian Rice Variety",
      summary:
        "Popular rice variety for everyday South Indian meals, commercial kitchens, and regular household consumption.",
      description:
        "Ponni rice is a widely consumed South Indian rice variety, particularly popular in Tamil Nadu. It is suitable for regular meals and commercial food preparation. Buyers can specify raw or parboiled variants according to their market needs.",
      imageAlt: "White rice grains on a dark surface",
      tags: ["Everyday Rice", "South Indian Market", "Bulk Supply"],
      form: "Raw or parboiled, as specified",
      checks:
        "Grain length, milling type, broken percentage, moisture, polish, and cleanliness",
      applications:
        "Household distribution, hotels, restaurants, catering, and institutional kitchens",
    },
    {
      slug: "sona-masoori-rice",
      name: "Sona Masoori Rice",
      category: "Popular Indian Rice Variety",
      summary:
        "Lightweight medium-grain rice widely used for everyday cooking and household consumption.",
      description:
        "Sona Masoori is a popular lightweight medium-grain rice variety used in everyday cooking across many Indian households. Its versatility makes it suitable for retail distribution and commercial kitchen requirements.",
      imageAlt: "Raw rice in a white bowl",
      tags: ["Medium Grain", "Everyday Cooking", "Retail Supply", "Lightweight Rice"],
      form: "Medium-grain rice",
      checks:
        "Grain size, broken percentage, moisture, polish, milling condition, and cleanliness",
      applications:
        "Household consumption, restaurants, supermarkets, food service, and rice distribution",
    },
    {
      slug: "basmati-rice",
      name: "Basmati Rice",
      category: "Premium Long-Grain Rice",
      summary:
        "Aromatic long-grain rice suited to biryani, pulao, premium retail, and food-service applications.",
      description:
        "Basmati is a premium aromatic long-grain rice category known for its characteristic fragrance and elongated grain profile. It is widely used in biryani, pulao, premium food preparations, and hospitality applications. Buyers can specify ageing, grain length, and processing requirements.",
      imageAlt: "Long-grain white rice in a wooden spoon",
      tags: ["Long Grain", "Aromatic", "Premium Food Service", "Premium Selection"],
      form: "Aromatic long-grain rice",
      checks:
        "Grain length, ageing, aroma, broken percentage, moisture, polish, and cooking performance",
      applications:
        "Biryani manufacturers, hotels, restaurants, caterers, premium retailers, and institutional food services",
    },
  ],
};
