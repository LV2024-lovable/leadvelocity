/**
 * Oude URL's → nieuwe structuur (spec 2026-11-04 §5). RedirectWithQuery neemt de querystring mee,
 * zodat outreach-links met ?category=/?package= het formulier nog vooraf invullen. Geen ketens.
 * Een bron die op "/*" eindigt, vangt alle onderliggende paden.
 */
export const redirects: { from: string; to: string }[] = [
  // Doelgroeppagina's (2026-10) zijn opgegaan in de branchepagina's (2027-01): zelfde doelgroep, bredere inhoud.
  { from: "/groothandels", to: "/voorbeelden/technische-groothandel" },
  { from: "/importeurs-distributeurs", to: "/voorbeelden/import-distributie" },
  { from: "/service-onderhoud", to: "/voorbeelden/service-onderhoud" },
  { from: "/maatwerk-montage", to: "/voorbeelden/maatwerk-montage" },
  { from: "/groothandel", to: "/voorbeelden/technische-groothandel" },
  { from: "/maakindustrie", to: "/voorbeelden/productie-maakindustrie" },
  { from: "/transport", to: "/voorbeelden/transport-logistiek" },
  { from: "/over-ons", to: "/over" },
  { from: "/faq", to: "/prijzen#faq" },
  { from: "/veelgestelde-vragen", to: "/prijzen#faq" },
  // Samenwerken en werkwijze heten nu Aanpak
  { from: "/samenwerken", to: "/aanpak" },
  { from: "/werkwijze", to: "/aanpak" },
  { from: "/onze-aanpak", to: "/aanpak" },
  { from: "/ai-ops-audit", to: "/aanpak" },
  // Het formulier staat op /strategiegesprek
  { from: "/adviesgesprek", to: "/strategiegesprek" },
  { from: "/werkstroomcheck", to: "/strategiegesprek" },
  { from: "/ai-kansenscan", to: "/strategiegesprek" },
  { from: "/ai-kansenscan/resultaat", to: "/strategiegesprek" },
  { from: "/ai-readiness-assessment", to: "/strategiegesprek" },
  { from: "/ai-readiness-assessment/resultaat", to: "/strategiegesprek" },
  { from: "/lp/assessment", to: "/strategiegesprek" },
  { from: "/bronnen/ai-readiness-assessment", to: "/strategiegesprek" },
  // Doelgroep-overzicht en procesfamilies vervallen; het verhaal staat op de homepage
  { from: "/voor-wie", to: "/" },
  // /oplossingen is sinds de redesign van 2026-12-10 weer een echte pagina; onbekende subpaden naar het overzicht.
  { from: "/oplossingen/*", to: "/oplossingen" },
  { from: "/bronnen", to: "/inzichten" },
  { from: "/bronnen/tips-en-tricks", to: "/inzichten" },
  { from: "/nieuwsbrief", to: "/inzichten" },
];
