import type { ProductLine } from "./types";

/* Eagle, Scooter and Badami are trade grades, not botanical cultivars — the
   copy calls them grades throughout. */
export const dhaniya: ProductLine = {
  main: {
    slug: "dhaniya",
    name: "Dhaniya",
    seoTitle: "Coriander Seeds (Dhaniya) Supplier",
    group: "dhaniya",
    category: "Whole Spice",
    summary:
      "Whole coriander seeds in commercial grades, for spice trading, retail packing and masala grinding.",
    description:
      "Dhaniya, commonly known as coriander seed, is one of the most widely used spices in Indian cuisine and commercial spice manufacturing. It is valued for its characteristic aroma, mild citrus-like flavour, and versatility in whole-spice applications and ground masala production.",
    heading: "Quality Dhaniya – Naturally Sourced Coriander Seeds",
    about: [
      "Desmark Twintra sources coriander seeds from established agricultural and trading markets, with attention to seed size, natural colour, aroma, dryness, cleanliness, and uniformity. We offer commercial grades to support spice wholesalers, masala manufacturers, food processors, retailers, and institutional kitchens. The range is intended to support both whole-seed distribution and further processing into coriander powder and blended spice ingredients.",
      "It is designed to serve businesses that depend on coriander seeds as a primary spice ingredient. Coriander is used extensively in Indian masalas, curry powders, spice blends, seasoning mixes, pickles, sauces, and food-processing applications.",
      "Our sourcing and quality evaluation process considers seed size, colour, aroma, dryness, foreign matter, broken seeds, and general lot condition. Depending on the buyer's application, we can coordinate whole-seed supply for direct resale or processing-oriented grades for grinding and blending.",
      "We understand that different buyers have different requirements for seed appearance, aroma, and processing performance. Therefore, product selection, grading, and packing can be discussed and agreed before bulk procurement.",
    ],
    varietiesHeading: "Grades we supply",
    gradient:
      "radial-gradient(ellipse 65% 55% at 50% 52%, rgba(206,164,84,0.5) 0%, transparent 60%), radial-gradient(ellipse 42% 32% at 24% 36%, rgba(168,132,58,0.45) 0%, transparent 52%), radial-gradient(ellipse 36% 28% at 78% 70%, rgba(124,110,48,0.42) 0%, transparent 48%), linear-gradient(152deg,#4e3c16 0%,#80642a 28%,#a8883e 50%,#74602a 74%,#403212 100%)",
    imageAlt: "Coriander seeds in a wooden spoon",
    tags: ["Eagle", "Scooter", "Badami"],
    attributes: [
      { label: "Product form", value: "Whole coriander seeds" },
      { label: "Colour", value: "Greenish yellow to brownish" },
      { label: "Aroma", value: "Characteristic coriander aroma" },
      { label: "Seed size", value: "As per agreed grade" },
      { label: "Processing", value: "Cleaned and sorted" },
      { label: "Quality assessment", value: "Purity, moisture, colour, aroma" },
      { label: "Foreign matter", value: "As per specification" },
      { label: "Packaging", value: "Bags and bulk packing" },
    ],
    tradeTerms: [
      { label: "Market", value: "Domestic India (Phase 1)" },
      {
        label: "Clients",
        value:
          "Spice traders, masala manufacturers, wholesalers, retailers, food processors",
      },
      { label: "Food Safety", value: "Applicable food-safety requirements" },
      { label: "Packaging", value: "Buyer-specific packing" },
      { label: "Order size", value: "Bulk quantities as agreed" },
    ],
  },
  packaging: "Bags and bulk packing",
  varieties: [
    {
      slug: "eagle-dhaniya",
      name: "Eagle Grade Dhaniya",
      category: "Commercial Seed Grade",
      summary:
        "Selected coriander seeds supplied for buyers seeking consistent commercial quality and spice-processing suitability.",
      description:
        "Eagle is a coriander seed trade-grade designation offered to buyers looking for selected coriander lots for whole-spice distribution and processing. Final grade characteristics are confirmed for each lot.",
      imageAlt: "Coriander seeds in a spoon",
      tags: ["Selected Seeds", "Whole Spice", "Bulk Lots", "Commercial Grade"],
      form: "Whole coriander seeds",
      checks: "Seed size, colour, moisture, cleanliness, and purity",
      applications:
        "Spice grinding, blended masala, wholesale trading, and food manufacturing",
    },
    {
      slug: "scooter-dhaniya",
      name: "Scooter Grade Dhaniya",
      category: "Trade Grade",
      summary:
        "Commercial coriander seed grade offered for regular wholesale and spice manufacturing requirements.",
      description:
        "Scooter grade coriander is a commercial trade classification used for sourcing and procurement. It is suitable for buyers who require coriander seeds according to agreed quality and price specifications.",
      imageAlt: "Coriander seeds on a dark surface",
      tags: ["Whole Seeds", "Graded Lots", "Processing Use", "Bulk Lots"],
      form: "Whole coriander seeds",
      checks: "Seed condition, purity, foreign matter, moisture, and aroma",
      applications:
        "Masala production, spice wholesalers, curry powder, and food processing",
    },
    {
      slug: "badami-dhaniya",
      name: "Badami Grade Dhaniya",
      category: "Selected Trade Grade",
      summary:
        "Coriander seed grade offered according to buyer requirements for size, colour, and commercial application.",
      description:
        "Badami grade coriander is offered as a selected commercial grade based on buyer specifications and available supply. Product selection focuses on physical appearance, seed quality, and suitability for intended processing or resale.",
      imageAlt: "Coriander seeds, close up",
      tags: ["Selected Grade", "Natural Aroma", "Bulk Supply", "Whole Spice"],
      form: "Whole coriander seeds",
      checks: "Colour, seed size, moisture, cleanliness, and uniformity",
      applications:
        "Wholesale spice trade, retail packing, spice blends, and food manufacturing",
    },
  ],
};
