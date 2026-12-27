import type { ProductLine } from "./types";

/* 7mm, 8mm and Extra Bold are commercial size grades, not botanical varieties. */
export const cardamom: ProductLine = {
  main: {
    slug: "cardamom",
    name: "Cardamom",
    seoTitle: "Green Cardamom Wholesale Supplier",
    group: "cardamom",
    category: "Premium Aromatic Spice",
    summary:
      "Whole green cardamom in commercial size grades, selected for pod size, colour and aroma.",
    description:
      "Cardamom, popularly known as Elaichi, is one of India's most valued aromatic spices. It is widely used in traditional sweets, beverages, bakery products, spice blends, confectionery, and premium food preparations. Its distinctive fragrance and flavour make it an important ingredient for both domestic consumption and commercial food manufacturing.",
    heading: "Premium Green Cardamom – Selected for Aroma and Quality",
    about: [
      "Desmark Twintra sources green cardamom through established spice supply channels, focusing on pod size, colour, aroma, physical appearance, cleanliness, and grade consistency. Our product range is structured to support buyers looking for different commercial size grades, from standard market requirements to larger premium pods.",
      "We aim to provide reliable supply options for spice wholesalers, retailers, sweet manufacturers, beverage companies, hotels, restaurants, and institutional buyers who value aromatic quality, pod appearance, and consistency in commercial spice procurement.",
      "Cardamom quality is influenced by pod size, colour retention, aroma, moisture, seed development, and handling conditions. Our sourcing approach considers these characteristics while selecting lots for different commercial requirements.",
      "Size-based selection allows buyers to choose cardamom according to their target market, packaging format, and intended application. Larger grades are often preferred for premium presentation, while standard grades can serve regular wholesale and food-processing requirements.",
      "Product specifications and packing can be agreed before dispatch, helping buyers maintain consistency across repeat orders.",
    ],
    varietiesHeading: "Size grades we supply",
    gradient:
      "radial-gradient(ellipse 62% 54% at 50% 48%, rgba(150,178,88,0.48) 0%, transparent 60%), radial-gradient(ellipse 42% 32% at 24% 36%, rgba(104,142,62,0.45) 0%, transparent 52%), radial-gradient(ellipse 36% 28% at 78% 70%, rgba(74,112,48,0.42) 0%, transparent 48%), linear-gradient(152deg,#263a18 0%,#456428 28%,#66883c 50%,#40602a 74%,#203214 100%)",
    imageAlt: "Green cardamom pods in a wooden spoon",
    tags: ["7mm", "8mm", "Extra Bold"],
    attributes: [
      { label: "Product form", value: "Whole green cardamom pods" },
      { label: "Colour", value: "Green to light green" },
      { label: "Size", value: "7mm, 8mm, extra bold" },
      { label: "Aroma", value: "Characteristic aromatic profile" },
      { label: "Processing", value: "Dried, cleaned, and sorted" },
      { label: "Quality assessment", value: "Size, colour, aroma, moisture" },
      { label: "Packaging", value: "Moisture-protective bulk packing" },
      { label: "Order size", value: "Buyer-specific bulk quantities" },
    ],
    tradeTerms: [
      { label: "Market", value: "Domestic India (Phase 1)" },
      {
        label: "Clients",
        value:
          "Spice wholesalers, retailers, sweet manufacturers, hotels, beverage companies, food processors",
      },
      { label: "Food Safety", value: "Applicable food-safety requirements" },
      { label: "Packaging", value: "As per buyer specification" },
      { label: "Order size", value: "Bulk and commercial quantities" },
    ],
  },
  packaging: "Moisture-protective bulk packing",
  varieties: [
    {
      slug: "7mm-cardamom",
      name: "7mm Green Cardamom",
      category: "Commercial Size Grade",
      summary:
        "Selected green cardamom pods suitable for regular wholesale, retail, and food-processing applications.",
      description:
        "A size-based commercial cardamom offering selected for regular wholesale and food-service requirements. The 7mm classification indicates the agreed pod-size range.",
      imageAlt: "A pile of green cardamom pods",
      tags: ["7mm Class", "Green Pods", "Aromatic Spice", "Whole Pods"],
      form: "Whole green cardamom pods",
      checks: "Pod size, colour, aroma, moisture, cleanliness, and defects",
      applications:
        "Tea blends, sweets, restaurants, spice distribution, and food manufacturing",
    },
    {
      slug: "8mm-cardamom",
      name: "8mm Green Cardamom",
      category: "Premium Size Grade",
      summary:
        "Larger cardamom pods offered for buyers seeking premium-looking whole spice and selected retail requirements.",
      description:
        "Larger green cardamom pods supplied for buyers seeking a premium whole-spice appearance and selected commercial applications.",
      imageAlt: "Green cardamom pods, close up",
      tags: ["8mm Class", "Larger Pods", "Premium Selection", "Selected Lots"],
      form: "Whole green cardamom pods",
      checks: "Size, colour, pod integrity, aroma, moisture, and cleanliness",
      applications:
        "Premium retail packs, confectionery, sweet manufacturing, hospitality, and specialty spice markets",
    },
    {
      slug: "extra-bold-cardamom",
      name: "Extra Bold Cardamom",
      category: "Premium Trade Grade",
      summary:
        "Carefully selected larger pods for premium spice markets, gifting products, and specialty food applications.",
      description:
        "Extra bold cardamom consists of carefully selected larger pods intended for premium presentation and commercial spice requirements where pod size is an important selection criterion.",
      imageAlt: "Green cardamom pods spilling from a cloth pouch",
      tags: ["Extra Bold", "Premium Appearance", "Selected Lots", "Large Pods"],
      form: "Whole green cardamom pods",
      checks: "Agreed size range, colour, aroma, moisture, and whole-pod percentage",
      applications:
        "Premium spice retail, specialty food manufacturing, gifting packs, and wholesale distribution",
    },
  ],
};
