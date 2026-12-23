import type { CategoryId, CtaProcess } from "./types";

/** Canonieke host: zonder www, gelijk aan wat de hosting uitserveert (www verwijst met een 301 hierheen). */
export const SITE_URL = "https://leadvelocity.nl";

/** Vaste linkpreview (1200×630), gebaseerd op het hero-beeld; staat ook in index.html. */
export const OG_IMAGE_URL = `${SITE_URL}/og-image.jpg`;

export const brand = {
  name: "Lead Velocity",
  tagline: "AI doet het voorwerk. Jullie team beslist.",
};

/** Contactgegevens uit de bestaande site — bevestiging door Bart is een livegang-afhankelijkheid. */
export const contact = {
  email: "info@leadvelocity.nl",
  phone: "+31 6 25 47 15 28",
  phoneHref: "tel:+31625471528",
  linkedin: "https://www.linkedin.com/company/leadvelocity-2/",
  /** Afspraakpagina in Google Agenda (aangeleverd door Bart 2026-12-18). */
  calendarUrl: "https://calendar.app.google/9ixF1FviwEDbPi866" as string | null,
  /** Adres (besluit Bart 2026-11-08). Geen postcode en geen KvK tot Bart ze aanlevert; niet verzinnen. */
  address: { street: "Dynamostraat 44", city: "Amsterdam", country: "NL" },
};

/** Adres op één regel, voor /contact en de footer. */
export const addressLine = `${contact.address.street}, ${contact.address.city}`;

/** Plausible staat aan zodra hier het domein van het account staat (zie ook de tekst in content/privacy.ts). */
export const analytics = {
  /** Script van de site in Plausible (aangeleverd door Bart 2026-12-18). Leeg = geen meting. */
  plausibleScript: "https://plausible.io/js/pa-hunkYCJ0Pj4C0P2PyC3jm.js" as string | null,
};

/** Hoofd-CTA overal op de site (spec 2026-11-04 §3, §6): één conversie, het gratis strategiegesprek. */
export const ctaLabels = {
  primary: "Plan een gratis strategiegesprek",
  /** Headerknop (desktop en mobiel). */
  short: "Plan een gesprek",
  micro: "Gratis · 20 minuten · daarna een kort plan",
  /** Onder de afsluitende knop: wat er na de aanvraag gebeurt. Geen termijn (zie CLAUDE.md §3). */
  next: "Je beschrijft kort welk werk steeds terugkomt. Wij nemen contact op per mail of telefoon, zoals jij kiest, en plannen samen de 20 minuten.",
  /** Risico-omkering onder de primaire knoppen in hero's (C7). Geen garantie, geen termijn. */
  reassure: "20 minuten, gratis. Past het niet, dan zeggen we dat, en stopt het daar.",
};

/** Contactmenu achter de zwevende knop en de headerknop (spec 2026-12-23-contactmenu). Geen namen, geen termijnen. */
export const contactMenu = {
  title: "Plan een gratis gesprek",
  sub: ctaLabels.micro,
  options: { agenda: "Kies direct een moment", telefoon: "Bel ons", whatsapp: "WhatsApp" },
  /** Begintekst in WhatsApp; de bezoeker vult zelf aan waar het over gaat. */
  whatsappText: "Hallo Lead Velocity, ik wil graag een gesprek plannen over ",
  formLink: "of vul het formulier in",
};

/** Menu (redesign 2026-12-10, akkoord Bart). Oplossingen heeft een uitklapmenu met de vier oplossingen. */
export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Diensten", href: "/diensten" },
  { label: "Oplossingen", href: "/oplossingen" },
  { label: "Cases", href: "/cases" },
  { label: "Aanpak", href: "/aanpak" },
  { label: "Prijzen", href: "/prijzen" },
  { label: "Over ons", href: "/over" },
  { label: "Contact", href: "/contact" },
];

/** De doelgroeppagina's staan niet meer in menu of footer (spec §5); ze blijven bereikbaar via hun URL. */
export const footerNav = [
  {
    title: "Lead Velocity",
    links: [
      { label: "Diensten", href: "/diensten" },
  { label: "Oplossingen", href: "/oplossingen" },
      { label: "Aanpak", href: "/aanpak" },
      { label: "Cases", href: "/cases" },
      { label: "Voorbeelden", href: "/voorbeelden" },
      { label: "Prijzen", href: "/prijzen" },
      { label: "Over ons", href: "/over" },
      { label: "Veiligheid en data", href: "/veiligheid" },
      { label: "Contact", href: "/contact" },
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

/**
 * "Soort bedrijf" op het formulier: algemeen MKB (spec §9). De vier bestaande waarden zijn ook de doelgroep-id's,
 * dus links met ?category= blijven werken; de andere waarden komen alleen uit deze keuzelijst.
 */
export const categoryOptions: { value: CategoryId | "productie" | "transport-logistiek" | "zakelijke-dienstverlening" | "anders"; label: string }[] = [
  { value: "groothandels", label: "Groothandel" },
  { value: "importeurs-distributeurs", label: "Importeur of distributeur" },
  { value: "productie", label: "Productie of maakbedrijf" },
  { value: "service-onderhoud", label: "Service en onderhoud" },
  { value: "maatwerk-montage", label: "Maatwerk en montage" },
  { value: "transport-logistiek", label: "Transport en logistiek" },
  { value: "zakelijke-dienstverlening", label: "Zakelijke dienstverlening" },
  { value: "anders", label: "Anders" },
];

/** Bekende waarden voor ?process= in links (src/lib/cta.ts). Er is geen zichtbare keuzelijst meer op het formulier. */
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

/** Het enige artikel dat op de (zelf gearchiveerde) /inzichten-hub blijft staan, zodat de hub niet leeg is. */
export const hubArticleRoute = "/inzichten/ai-in-nederlandse-technische-groothandel-2026";

/** Voor de sitemap — alleen publiceerbare, indexeerbare pagina's. */
export const indexableRoutes = [
  "/", "/oplossingen", "/oplossingen/sales-gtm-intelligence", "/oplossingen/workflow-operations", "/oplossingen/ai-agents-communicatie", "/oplossingen/platformen-data", "/diensten", "/diensten/procesautomatisering", "/diensten/ai-agents", "/diensten/ai-telefonist", "/diensten/whatsapp-assistent", "/diensten/leadgeneratie", "/diensten/ai-outreach", "/diensten/dashboards-rapportages", "/diensten/api-koppelingen", "/diensten/maatwerk-software", "/diensten/recruitment-software", "/diensten/leads-nabellen", "/diensten/offertes-opvolgen", "/diensten/kopers-voor-voorraad", "/diensten/afspraken-bevestigen", "/diensten/sollicitanten-nabellen", "/diensten/ai-implementatie", "/diensten/ai-consultancy", "/diensten/ai-chatbot", "/diensten/documentverwerking", "/diensten/offertes-maken-met-ai", "/diensten/claude-chatgpt-voor-bedrijven", "/diensten/n8n-automatisering", "/ai-bureau-amsterdam", "/aanpak", "/voorbeelden", "/prijzen", "/over", "/contact", "/veiligheid", "/cases", "/cases/dome-auctions", "/cases/upply-jobs", "/cases/de-fotomeiden", "/cases/oozy", "/cases/hey-nilo", "/cases/tourdex", "/strategiegesprek", "/privacy",
  "/voorbeelden/technische-groothandel", "/voorbeelden/transport-logistiek", "/voorbeelden/import-distributie", "/voorbeelden/service-onderhoud", "/voorbeelden/maatwerk-montage", "/voorbeelden/productie-maakindustrie",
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
 * vrachtwagenheffing) plus de whitepapers en promptpacks, en sinds de eindreview van 2026-11-04 ook de /inzichten-hub
 * en het laatste artikel daarop. Blijft bereikbaar, maar `noindex` en niet in de sitemap tot de claim-audit van
 * fase 2. `Seo` zet de robots-tag op basis van deze lijst.
 */
export const archivedRoutes = [
  "/inzichten",
  "/inzichten/ai-in-nederlandse-technische-groothandel-2026",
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
