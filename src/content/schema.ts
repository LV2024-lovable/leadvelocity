import type { Branch } from "./types";
import { branchPath } from "./branches";
import type { CaseStudy } from "./cases";
import { casePath } from "./cases";
import { packages } from "./pricing";
import { brand, contact, OG_IMAGE_URL, SITE_URL } from "./site";

/**
 * Structured data (schema.org) voor zoekmachines en AI-systemen. Alleen feiten die ook op de site staan.
 * Het adres staat erin (besluit Bart 2026-11-08); postcode en KvK pas als Bart ze aanlevert.
 */
const ORG_ID = `${SITE_URL}/#organization`;
const FOUNDER_ID = `${SITE_URL}/over#bart-wilbrink`;
const org = { "@id": ORG_ID };
/** Datum waarop de cases en branchepagina's zijn gepubliceerd. */
const PUBLISHED = "2026-11-04";

export type JsonLd = Record<string, unknown>;

/** Op elke indexeerbare pagina: wie we zijn. */
export const siteSchema: JsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: brand.name,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/brand/leadvelocity-monogram.png`,
      image: OG_IMAGE_URL,
      slogan: brand.tagline,
      description: "Nederlandse AI-implementatiepartner voor het MKB. Wij zoeken samen uit waar AI het herhalend werk van een team scheelt, maken er een kort plan van, bouwen het en beheren het.",
      email: contact.email,
      telephone: contact.phoneHref.replace("tel:", ""),
      address: { "@type": "PostalAddress", streetAddress: contact.address.street, addressLocality: contact.address.city, addressCountry: contact.address.country },
      areaServed: { "@type": "Country", name: "Nederland" },
      knowsAbout: ["AI-implementatie", "AI-assistenten op WhatsApp", "Werving en selectie", "Sales en outreach"],
      founder: { "@id": FOUNDER_ID },
      sameAs: [contact.linkedin],
    },
    { "@type": "Person", "@id": FOUNDER_ID, name: "Bart Wilbrink", jobTitle: "Oprichter", worksFor: org },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: brand.name, url: `${SITE_URL}/`, inLanguage: "nl-NL", publisher: org },
  ],
};

const breadcrumb = (items: { name: string; path: string }[]): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: `${SITE_URL}${item.path}` })),
});

export const caseSchema = (c: CaseStudy): JsonLd[] => [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.title,
    description: c.seoDescription,
    image: OG_IMAGE_URL,
    datePublished: PUBLISHED,
    inLanguage: "nl-NL",
    mainEntityOfPage: `${SITE_URL}${casePath(c.slug)}`,
    about: { "@type": c.kind === "Klant" ? "Organization" : "Thing", name: c.client },
    author: org,
    publisher: org,
  },
  breadcrumb([{ name: "Cases", path: "/cases" }, { name: c.client, path: casePath(c.slug) }]),
];

export const branchSchema = (b: Branch): JsonLd[] => [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: b.seoTitle.replace(/ \| .*$/, ""),
    description: b.seoDescription,
    url: `${SITE_URL}${branchPath(b.id)}`,
    audience: { "@type": "BusinessAudience", name: b.name },
    areaServed: { "@type": "Country", name: "Nederland" },
    provider: org,
  },
  breadcrumb([{ name: "Voorbeelden", path: "/voorbeelden" }, { name: b.name, path: branchPath(b.id) }]),
];

const priceFrom = (amount: number, unitText?: string) => ({
  "@type": "PriceSpecification",
  minPrice: amount,
  priceCurrency: "EUR",
  valueAddedTaxIncluded: false,
  ...(unitText ? { unitText } : {}),
});

/** /prijzen: de pakketten, met bedragen uit content/pricing.ts. */
export const pricingSchema: JsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI-oplossing bouwen en beheren",
  url: `${SITE_URL}/prijzen`,
  areaServed: { "@type": "Country", name: "Nederland" },
  provider: org,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Pakketten",
    itemListElement: packages.map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: p.promise,
      priceSpecification: [priceFrom(p.setupFrom), priceFrom(p.monthlyFrom, "per maand")],
    })),
  },
};
