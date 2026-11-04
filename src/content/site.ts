import type { CategoryId, CtaProcess } from "./types";

export const SITE_URL = "https://www.leadvelocity.nl";

export const brand = {
  name: "Lead Velocity",
  tagline: "Minder uitzoekwerk. Meer werk gedaan.",
};

/** Contactgegevens uit de bestaande site — bevestiging door Bart is een livegang-afhankelijkheid. */
export const contact = {
  email: "info@leadvelocity.nl",
  phone: "+31 6 25 47 15 28",
  phoneHref: "tel:+31625471528",
  linkedin: "https://www.linkedin.com/company/leadvelocity-2/",
  calendarUrl: null as string | null,
};

/** Hoofd-CTA overal op de site (spec 2026-11-04 §3, §6): één conversie, het gratis strategiegesprek. */
export const ctaLabels = {
  primary: "Plan je gratis strategiegesprek",
  /** Headerknop (desktop en mobiel). */
  short: "Gratis gesprek",
  micro: "Gratis · 20 minuten · daarna een kort plan",
  /** Risico-omkering onder de primaire knoppen in hero's (C7). Geen garantie, geen termijn. */
  reassure: "20 minuten, gratis. Past het niet, dan zeggen we dat, en stopt het daar.",
};

export type StoryStep = "herkenbaar" | "bouwen" | "voorbeelden" | "samenwerken" | "prijzen" | "vragen";
export const STORY_ORDER: StoryStep[] = ["herkenbaar", "bouwen", "voorbeelden", "samenwerken", "prijzen", "vragen"];
/** Vaste labels per stap in de verhaallijn — overal gelijk (spec rode draad §1). */
export const storyLabels: Record<StoryStep, string> = {
  herkenbaar: "Herkenbaar",
  bouwen: "Wat we bouwen",
  voorbeelden: "Voorbeelden",
  samenwerken: "Samenwerken",
  prijzen: "Prijzen",
  vragen: "Vragen",
};

export const mainNav = [
  { label: "Aanpak", href: "/aanpak" },
  { label: "Voorbeelden", href: "/voorbeelden" },
  { label: "Prijzen", href: "/prijzen" },
  { label: "Over", href: "/over" },
];

/** De doelgroeppagina's staan niet meer in menu of footer (spec §5); ze blijven bereikbaar via hun URL. */
export const footerNav = [
  {
    title: "Lead Velocity",
    links: [
      { label: "Aanpak", href: "/aanpak" },
      { label: "Voorbeelden", href: "/voorbeelden" },
      { label: "Prijzen", href: "/prijzen" },
      { label: "Over", href: "/over" },
      { label: "Inzichten", href: "/inzichten" },
    ],
  },
  {
    title: "Begin hier",
    links: [
      { label: "Gratis strategiegesprek", href: "/strategiegesprek" },
    ],
  },
];

/** Onderste rij van de footer (D12). Het jaartal komt uit `new Date()`; KvK pas na akkoord van Bart. */
export const footerLegal = {
  privacy: { label: "Privacy", href: "/privacy" },
  linkedin: "LinkedIn",
};

export const categoryOptions: { value: CategoryId | "anders"; label: string }[] = [
  { value: "groothandels", label: "Technische groothandel" },
  { value: "importeurs-distributeurs", label: "Importeur of distributeur" },
  { value: "service-onderhoud", label: "Service en onderhoud" },
  { value: "maatwerk-montage", label: "Maatwerk en montage" },
  { value: "anders", label: "Anders" },
];

export const processOptions: { value: CtaProcess | "anders"; label: string }[] = [
  { value: "offerte-intake", label: "Offerteaanvragen voorbereiden" },
  { value: "aftersales", label: "Garantie- en aftersalesclaims" },
  { value: "service-intake", label: "Servicemeldingen" },
  { value: "project-intake", label: "Projectaanvragen" },
  { value: "intake", label: "Aanvragen en dossiers" },
  { value: "opvolging", label: "Communicatie en opvolging" },
  { value: "data", label: "Data en inzicht" },
  { value: "sales", label: "Commerciële voorbereiding" },
  { value: "anders", label: "Iets anders" },
];

export const frequencyOptions = [
  { value: "dagelijks", label: "Dagelijks" },
  { value: "wekelijks", label: "Wekelijks" },
  { value: "minder-vaak", label: "Minder vaak" },
  { value: "onbekend", label: "Weet ik niet" },
] as const;

/** Voor de sitemap — alleen publiceerbare, indexeerbare pagina's. */
export const indexableRoutes = [
  "/", "/aanpak", "/voorbeelden", "/prijzen", "/over", "/strategiegesprek", "/privacy",
  "/inzichten",
  "/inzichten/ai-in-nederlandse-technische-groothandel-2026",
];

/**
 * Nichepagina's (spec 2026-11-04 §5): de vier doelgroep- en de vier campagnepagina's. Bereikbaar, buiten het menu,
 * `noindex` en niet in de sitemap tot ze als nichepagina worden herschreven. `Seo` zet de robots-tag op basis van deze lijst.
 */
export const nicheRoutes = [
  "/groothandels", "/importeurs-distributeurs", "/service-onderhoud", "/maatwerk-montage",
  "/campagnes/offerte-intake", "/campagnes/aftersales", "/campagnes/service-intake", "/campagnes/project-intake",
];

/**
 * Archief (M9): content van vóór de positionering van 2026-10-09 (transport, maakindustrie, CSRD, OEE,
 * vrachtwagenheffing) plus de whitepapers en promptpacks. Blijft bereikbaar, maar `noindex` en niet in de
 * sitemap tot de claim-audit van fase 2. `Seo` zet de robots-tag op basis van deze lijst.
 */
export const archivedRoutes = [
  "/inzichten/ai-voor-nederlandse-maakindustrie-oee",
  "/inzichten/predictive-maintenance-machinebouw",
  "/inzichten/vrachtwagenheffing-2026-ai-compensatie",
  "/inzichten/csrd-scope-3-automatisering-transport",
  "/inzichten/ai-pricing-voor-groothandel",
  "/whitepapers/ai-in-technische-groothandel-2026",
  "/whitepapers/ai-voor-nederlandse-maakindustrie-2026",
  "/whitepapers/ai-voor-nederlandse-transport-2026",
  "/bronnen/prompts/groothandel-2026",
  "/bronnen/prompts/maakindustrie-2026",
  "/bronnen/prompts/transport-2026",
];
