import type { ProductGroup } from "./catalogue/types";

export type HeroProduct = {
  /** Also the value of `data-hero-product` on `<html>`, which globals.css reads
      to pick the hero's colours and the visible image. */
  id: Exclude<ProductGroup, "services">;
  name: string;
  /** Last line of the `h1`, after "Rooted in India's". */
  headline: string;
  /** Kept to a similar length, so the hero does not resize as they rotate. */
  lead: string;
  /** Transparent 1400x933 cut-out. */
  image: string;
  alt: string;
  /** Spice-dust colours: five for the burst, and one brighter accent. */
  dust: { main: [string, string, string, string, string]; accent: string };
};

/**
 * The products the home hero rotates through, in the order of the product tabs.
 * The first is what the server renders, so it is what crawlers and visitors
 * without scripts see.
 */
export const heroProducts: HeroProduct[] = [
  {
    id: "chilli",
    name: "Chillies",
    headline: "Finest Chillies.",
    lead: "Dried red chillies, chilli powder, Teja and Sannam from established growing regions, supplied by a fully registered trading partnership.",
    image: "/products/chilli-pile.webp",
    alt: "A pile of sun-dried whole red chillies",
    dust: {
      main: ["#e8743b", "#d94f2a", "#f08a52", "#c0392b", "#e05f3a"],
      accent: "#e8a13c",
    },
  },
  {
    id: "tamarind",
    name: "Tamarind",
    headline: "Finest Tamarind.",
    lead: "Whole pods, seedless tamarind and blocks for kitchens, packers and food processors, supplied by a fully registered trading partnership.",
    image: "/products/tamarind-pile.webp",
    alt: "Tamarind pods, one split open to show the seeds",
    dust: {
      main: ["#b87a45", "#9a5f30", "#cf9a62", "#85502a", "#b06f3a"],
      accent: "#e3b878",
    },
  },
  {
    id: "garlic",
    name: "Garlic",
    headline: "Finest Garlic.",
    lead: "Ooty Hill, regular white and single-clove garlic, selected to your size and quality needs by a fully registered trading partnership.",
    image: "/products/garlic-pile.webp",
    alt: "Three whole garlic bulbs with two loose cloves",
    dust: {
      main: ["#b9bcc2", "#9da1a8", "#cfd1d5", "#8a8e96", "#adb0b6"],
      accent: "#e9e4da",
    },
  },
  {
    id: "dhaniya",
    name: "Dhaniya",
    headline: "Finest Dhaniya.",
    lead: "Eagle, Scooter and Badami coriander seeds for wholesalers and spice processors, from a fully registered trading partnership.",
    image: "/products/dhaniya-pile.webp",
    alt: "Whole dhaniya (coriander) seeds spilling from a wooden scoop beside a bowl of ground dhaniya",
    dust: {
      main: ["#c9c777", "#b0ad5c", "#d9d694", "#99964a", "#bfbb69"],
      accent: "#ebe3a4",
    },
  },
  {
    id: "cardamom",
    name: "Cardamom",
    headline: "Finest Cardamom.",
    lead: "Green cardamom in 7mm, 8mm and extra bold grades, selected for size and appearance by a fully registered trading partnership.",
    image: "/products/cardamom-pile.webp",
    alt: "A wooden bowl filled with whole green cardamom pods",
    dust: {
      main: ["#94c46c", "#7aad52", "#aed48a", "#659541", "#88b960"],
      accent: "#d3e59c",
    },
  },
  {
    id: "rice",
    name: "Rice",
    headline: "Finest Rice.",
    lead: "Ponni, Sona Masoori and Basmati, sourced to your grain, milling and ageing needs by a fully registered trading partnership.",
    image: "/products/rice-pile.webp",
    alt: "A mound of white rice beside golden ears of paddy",
    dust: {
      main: ["#f4f1e8", "#e3dfd3", "#ffffff", "#d6d1c3", "#ece8dc"],
      accent: "#f3e6c0",
    },
  },
];
