import type { Branch } from "./types";
import { branchPath } from "./branches";
import type { CaseStudy } from "./cases";
import type { Article } from "./kennisbank";
import { articles, knowledgePath } from "./kennisbank";
import type { Service } from "./services";
import { casePath } from "./cases";
import { packages } from "./pricing";
import { brand, contact, OG_IMAGE_URL, SITE_URL } from "./site";

/**
 * Structured data (schema.org) voor zoekmachines en AI-systemen. Alleen feiten die ook op de site staan.
 * Het adres staat erin (besluit Bart 2026-11-08); postcode en KvK pas als Bart ze aanlevert.
 */
const ORG_ID = `${SITE_URL}/#organization`;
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
      knowsAbout: ["AI-implementatie", "AI-consultancy", "Procesautomatisering", "AI-agents", "Voice agents", "AI-assistenten op WhatsApp", "B2B-leadgeneratie", "Sales en outreach", "Dashboards en rapportages", "API-koppelingen", "Maatwerk software", "Werving en selectie"],
      sameAs: [contact.linkedin],
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: brand.name, url: `${SITE_URL}/`, inLanguage: "nl-NL", publisher: org },
  ],
};

export const breadcrumb = (items: { name: string; path: string }[]): JsonLd => ({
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

/** Dienstpagina: de dienst, gekoppeld aan dezelfde organisatie als de rest van de site. */
export const serviceSchema = (s: Service): JsonLd[] => [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.seoDescription,
    url: `${SITE_URL}/diensten/${s.slug}`,
    areaServed: { "@type": "Country", name: "Nederland" },
    audience: { "@type": "BusinessAudience", name: "MKB" },
    provider: org,
  },
  breadcrumb([{ name: "Diensten", path: "/diensten" }, { name: s.name, path: `/diensten/${s.slug}` }]),
];

/** Kennisbankartikel. Auteur is de organisatie: er staan geen persoonsnamen op de site (besluit 2026-12-17). */
export const articleSchema = (a: Article): JsonLd[] => [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.seoDescription,
    image: OG_IMAGE_URL,
    datePublished: a.published,
    dateModified: a.updated,
    inLanguage: "nl-NL",
    mainEntityOfPage: `${SITE_URL}${knowledgePath(a.slug)}`,
    author: org,
    publisher: org,
  },
  breadcrumb([{ name: "Kennisbank", path: "/kennisbank" }, { name: a.title, path: knowledgePath(a.slug) }]),
];

export const knowledgeIndexSchema: JsonLd[] = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Kennisbank",
    url: `${SITE_URL}/kennisbank`,
    inLanguage: "nl-NL",
    publisher: org,
    hasPart: articles.map((a) => ({ "@type": "Article", headline: a.title, url: `${SITE_URL}${knowledgePath(a.slug)}` })),
  },
];

/** Gratis rekenhulp: een webapplicatie zonder prijs. */
export const calculatorSchema = (name: string, description: string, path: string): JsonLd[] => [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url: `${SITE_URL}${path}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: "nl-NL",
    offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
    provider: org,
  },
];

/** Vestigingspagina: de organisatie als zakelijke dienstverlener op het echte adres. Geen openingstijden of reviews: die zijn er niet. */
export const localSchema = (name: string, description: string, path: string): JsonLd[] => [
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#vestiging-amsterdam`,
    name: brand.name,
    description,
    url: `${SITE_URL}${path}`,
    image: OG_IMAGE_URL,
    email: contact.email,
    telephone: contact.phoneHref.replace("tel:", ""),
    address: { "@type": "PostalAddress", streetAddress: contact.address.street, addressLocality: contact.address.city, addressCountry: contact.address.country },
    areaServed: [{ "@type": "City", name: "Amsterdam" }, { "@type": "Country", name: "Nederland" }],
    parentOrganization: org,
  },
  breadcrumb([{ name, path }]),
];
