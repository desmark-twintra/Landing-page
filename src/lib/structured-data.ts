import { certifications, company, contact } from "@/content/company";
import { getAttributes, getProduct, isService, type Product } from "@/content/products";
import { SITE_URL } from "@/lib/site";

/**
 * Every JSON-LD node the site emits, built from the content layer so the schema
 * can never drift from the copy on the page.
 *
 * Stable `@id`s let nodes reference one another instead of repeating the
 * company details on each page: the Product `brand` and the WebSite `publisher`
 * both point back at ORG_ID.
 */
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Address lives in the content layer; it was previously duplicated inline. */
const postalAddress = {
  "@type": "PostalAddress",
  addressLocality: "Chennai",
  addressRegion: "Tamil Nadu",
  addressCountry: "IN",
};

/** Both published numbers, reachable as a sales contact point. */
const contactPoint = contact.phones.map((phone) => ({
  "@type": "ContactPoint",
  telephone: `+${phone.href.replace(/^\+/, "")}`,
  email: contact.email,
  contactType: "sales",
  areaServed: "IN",
  availableLanguage: ["en", "ta"],
}));

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: company.name,
  legalName: company.name,
  url: SITE_URL,
  description: company.heroLead,
  slogan: company.tagline,
  foundingDate: String(company.established),
  email: contact.email,
  telephone: contact.phone,
  address: postalAddress,
  contactPoint,
  /* GSTIN is the company's government tax registration. */
  taxID: contact.gstin,
  knowsAbout: [
    "Dried red chilli",
    "Chilli powder",
    "Teja chilli",
    "Sannam chilli",
    "Gundu chilli",
    "Tamarind",
    "Garlic",
    "Coriander seed",
    "Green cardamom",
    "Rice",
    "Agricultural commodity trading",
  ],
  /* The four active government registrations, as verifiable credentials. */
  hasCredential: certifications
    .filter((cert) => cert.status === "active")
    .map((cert) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: cert.label,
    })),
};

export const webSiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: company.name,
  description: company.heroLead,
  inLanguage: "en-IN",
  publisher: { "@id": ORG_ID },
};

/**
 * A product node, or a service node for the trade services.
 *
 * Deliberately carries no `offers`: this is a quote-based B2B trader with no
 * published price, and inventing price or availability to win a rich result
 * would be a structured-data violation. `additionalProperty` carries the real
 * grading attributes instead.
 */
export function productJsonLd(product: Product) {
  if (isService(product)) {
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE_URL}/products/${product.slug}#service`,
      name: product.name,
      description: product.description,
      image: `${SITE_URL}${product.image}`,
      serviceType: product.name,
      url: `${SITE_URL}/products/${product.slug}`,
      provider: { "@id": ORG_ID },
      areaServed: "IN",
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${SITE_URL}/products/${product.slug}#product`,
    name: product.name,
    description: product.description,
    image: `${SITE_URL}${product.image}`,
    category: product.category,
    url: `${SITE_URL}/products/${product.slug}`,
    brand: { "@id": ORG_ID },
    additionalProperty: getAttributes(product).map((attr) => ({
      "@type": "PropertyValue",
      name: attr.label,
      value: attr.value,
    })),
  };
}

/** Home → Products → {main product, for a variety} → {product}. */
export function breadcrumbJsonLd(product: Product) {
  const parent = product.line ? getProduct(product.line) : undefined;
  const trail = parent ? [parent, product] : [product];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${SITE_URL}/products`,
      },
      ...trail.map((entry, i) => ({
        "@type": "ListItem",
        position: i + 3,
        name: entry.name,
        item: `${SITE_URL}/products/${entry.slug}`,
      })),
    ],
  };
}

/** Every product page, as an ordered list on /products. */
export function productListJsonLd(products: Product[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Products traded by " + company.name,
    itemListElement: products.map((product, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: product.name,
      url: `${SITE_URL}/products/${product.slug}`,
    })),
  };
}

export const contactPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${SITE_URL}/contact#contactpage`,
  url: `${SITE_URL}/contact`,
  name: `Contact ${company.name}`,
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": ORG_ID },
  mainEntity: { "@id": ORG_ID },
};

export const aboutPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${SITE_URL}/about#aboutpage`,
  url: `${SITE_URL}/about`,
  name: `About ${company.name}`,
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": ORG_ID },
};
