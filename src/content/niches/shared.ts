/**
 * Gedeelde inhoud van de nichepagina's: het pilotaanbod (achter een vlag), labels, de samenwerking en de vragen
 * die op elke nichepagina terugkomen. Nichespecifieke copy staat in het eigen nichebestand.
 */

/**
 * Pilotaanbod (€0 eenmalige inrichting bij betaald beheer). Staat UIT tot Bart prijzen, voorwaarden en
 * supportcapaciteit bevestigt (brief §1, §15 release gate 1). Alleen een previewbuild met
 * VITE_PILOT_PREVIEW=true toont de tekst, met een duidelijke previewmelding. Productie: altijd uit.
 */
// Vite vervangt __LV_PILOT_PREVIEW__ bij het bouwen door een vaste waarde (vite.config.ts, uit VITE_PILOT_PREVIEW). In productie wordt de pilottekst hieronder
// daardoor als dode code verwijderd en staat hij niet in de bundel. In Node (tsx-scripts, tests) bestaat de constante niet: uit.
declare const __LV_PILOT_PREVIEW__: boolean | undefined;
export const pilotOfferEnabled: boolean = typeof __LV_PILOT_PREVIEW__ === "boolean" && __LV_PILOT_PREVIEW__;

/** Versie van de offertekst; gaat mee in events en opgeslagen aanvragen. */
export const OFFER_VERSION = pilotOfferEnabled ? "pilot-preview-1" : "free-check-1";

/** Versie van de privacytekst bij de check; gaat mee in opgeslagen aanvragen. */
export const NICHE_PRIVACY_VERSION = "2026-12-23";

export const NICHE_BASE_PATH = "/automatisering";

const pilotOfferDisabled = { previewNotice: "", heroLine: "", title: "", body: "", notIncluded: [] as string[] };

/** Alleen gevuld in een previewbuild; in productie leeg, zodat de tekst niet in de bundel komt. */
export const pilotOffer = pilotOfferEnabled ? {
  previewNotice: "Preview: dit aanbod is nog niet vrijgegeven en staat niet op de live site.",
  heroLine: "€0 eenmalige inrichting voor geselecteerde standaardoplossingen; betaald beheer op voorstel.",
  title: "Een standaardoplossing zonder inrichtingskosten",
  body: "Voor geschikte bedrijven richten we één vooraf afgebakende standaardoplossing in zonder eenmalige inrichtingskosten, bij een betaald beheercontract. Vóór de bouw spreken we de beheerprijs, eventuele berichten-, API-, hosting- en licentiekosten, looptijd, opzegging, eigendom en ondersteuning af.",
  notIncluded: [
    "Extra processen, nieuwe koppelingen en maatwerk prijzen we apart.",
    "Geen onbeperkte support en geen gratis maatwerk.",
    "Of een bedrijf in aanmerking komt, beoordelen we na de check. Geen toezegging vooraf.",
  ],
} : pilotOfferDisabled;

/** Altijd zichtbaar, ook als het pilotaanbod uit staat. */
export const freeOffer = {
  title: "Begin gratis en zonder verplichting",
  body: "Het voorbeeld, de check en de gids zijn gratis. Wil je verder, dan plannen we een gesprek van 20 minuten en krijg je een kort plan. Bouw en beheer bespreken we vooraf, met een vaste scope en prijs.",
  items: ["Interactief voorbeeld", "Check van twee minuten", "Branchegids als pdf", "Gesprek van 20 minuten met een kort plan"],
  pricingLink: "Hoe onze prijzen werken",
};

export const nicheLabels = {
  beyondEyebrow: "Breder dan dit proces",
  beyondTitle: "Wat we verder voor je bouwen.",
  beyondIntro: "De zeven processen hierboven gaan over aanvragen en opvolging. We bouwen ook voor verkoop, klantcontact en inzicht.",
  beyondLink: "Bekijk de dienst",
  beyondAll: "Alle diensten",
  demoLabel: "Interactief voorbeeld · fictieve gegevens · niet aangesloten op je systemen.",
  heroPrimary: "Doe de gratis check",
  heroSecondary: "Probeer het voorbeeld",
  heroPreviewLabel: "Voorbeeld · fictief",
  startTitle: "Waar we beginnen",
  guideCoverLabel: "Lead Velocity · gids",
  moreDetails: "Meer details",
  lessDetails: "Minder",
  recognitionTitle: "Herkenbaar?",
  demoEyebrow: "Probeer het zelf",
  demoTitle: "Zo werkt het, met een fictieve aanvraag",
  demoIntro: "Kies een situatie en loop de stappen door. Het systeem bereidt voor, je team beslist.",
  demoFitCta: "Past dit bij jouw bedrijf?",
  useCasesEyebrow: "Wat we nog meer kunnen inrichten",
  useCasesTitle: "Zeven processen die je kunt automatiseren",
  useCasesIntro: "Klik een proces open voor de stappen, wat je nodig hebt en wat je team zelf blijft beslissen.",
  useCasesSwipe: "Veeg voor meer",
  useCaseProblem: "Wat er nu gebeurt",
  useCaseSolution: "Wat het systeem voorbereidt",
  useCaseOutcome: "Wat er klaarligt",
  useCaseDecides: "Wat je team beslist",
  useCaseSteps: "Stappen",
  useCaseInputs: "Wat er nodig is",
  useCaseMetrics: "Wat je kunt meten",
  useCaseGuardrails: "Grenzen",
  useCaseCheck: "Check of dit bij je past",
  offerEyebrow: "Aanbod",
  offerCta: "Check of mijn bedrijf past",
  checkEyebrow: "Gratis check",
  checkTitle: "Welke drie processen verdienen eerst aandacht?",
  checkIntro: "Vijf korte vragen. Je ziet direct drie aanbevelingen, zonder dat je gegevens hoeft in te vullen.",
  guideEyebrow: "Branchegids",
  guideDownload: "Download de gids",
  guideMail: "Stuur de gids per mail",
  guideNote: "Gratis, zonder afspraak. Je hoeft geen gegevens achter te laten om te downloaden.",
  howEyebrow: "Hoe we samenwerken",
  howTitle: "Van check naar een oplossing die je team gebruikt",
  noChanges: "Geen wijzigingen aan je systemen zonder akkoord.",
  faqEyebrow: "Vragen",
  faqTitle: "Veelgestelde vragen",
  overviewEyebrow: "Per branche",
  overviewTitle: "Wat we per branche kunnen automatiseren",
  overviewIntro: "Kies je branche. Per branche zie je een werkend voorbeeld, zeven processen, een gratis check en een gids.",
  overviewCard: "Bekijk voorbeeld en check",
  overviewSeoTitle: "Automatiseren per branche: voorbeelden en gratis check",
  overviewSeoDescription: "Interactieve voorbeelden per branche: restaurants, keukenzaken, garages, verhuisbedrijven en VvE-beheer. Met gratis check en branchegids.",
};

/** Labels van de interactieve demo (brief §7). */
export const demoLabels = {
  scenario: "Kies een situatie",
  stages: { source: "Aanvraag", processed: "Verwerkt", review: "Concept", done: "Besluit" },
  sourceTitle: "Zo komt de aanvraag binnen",
  processedTitle: "Wat het systeem eruit haalt",
  reviewTitle: "Wat klaarstaat voor je team",
  missingValue: "Ontbreekt",
  warningsTitle: "Let op",
  tasksTitle: "Taken voor je team",
  draftTitle: "Concept, nog niet verstuurd",
  noDraft: "Er gaat niets naar de klant.",
  process: "Verwerken",
  toReview: "Controleer concept",
  approve: "Goedkeuren in voorbeeld",
  escalate: "Doorzetten naar medewerker",
  back: "Stap terug",
  reset: "Reset voorbeeld",
  status: {
    ready_for_review: "Klaar voor review",
    needs_info: "Vraag om aanvulling klaar voor review",
    escalate: "Medewerker controleert",
  } as Record<string, string>,
  doneApproved: "Voorbeeld goedgekeurd. In het echt verstuurt je team nu het antwoord; hier gebeurt niets.",
  doneEscalated: "Doorgezet naar een medewerker. Er is niets verstuurd en niets geboekt.",
  teamDecides: "Je team beslist",
  systemPrepares: "Het systeem bereidt voor",
};

export const collaborationSteps = [
  { title: "Check", body: "Je doet de check of plant meteen een gesprek. We kijken welk werk steeds terugkomt." },
  { title: "Kort plan", body: "Je krijgt een kort plan: welk proces eerst, wat er nodig is en wat de volgende stap is." },
  { title: "Scope en beheer vooraf", body: "Vaste scope, prijs, beheer en eventuele gebruikskosten staan op papier voordat we bouwen." },
  { title: "Bouwen en testen", body: "We bouwen met je eigen voorbeelden en testen samen, ook de uitzonderingen." },
  { title: "Beheer", body: "We houden het systeem bij, lossen storingen op en passen het aan als je werkwijze verandert." },
  { title: "Uitbreiden", body: "Werkt het, dan kun je een volgend proces toevoegen. Altijd met een eigen voorstel." },
];

/** Vragen die op elke nichepagina na de nichevragen komen (brief §9). */
export const sharedFaq = (opts: { pilot: boolean }): { q: string; a: string }[] => [
  { q: "Is de check gratis?", a: "Ja. Je krijgt direct een eerste inschatting en kunt daarna een gesprek aanvragen. Er zit geen aankoopverplichting aan vast." },
  ...(opts.pilot
    ? [{ q: "Wat betekent geen inrichtingskosten?", a: "Dat geldt alleen voor geselecteerde, haalbare standaardoplossingen, bij een betaald beheercontract. Vooraf krijg je een voorstel met de exacte prijzen, gebruikskosten, scope en looptijd." }]
    : []),
  { q: "Moet ik nieuwe software nemen?", a: "Niet per se. We onderzoeken eerst of je huidige systemen toegang of een export bieden en sluiten daarop aan." },
  { q: "Wie beslist er?", a: "Je team. Prijs, boeking, planning, opdrachten en uitzonderingen blijven bij je team. Het systeem bereidt voor." },
  { q: "Wat gebeurt er met mijn gegevens?", a: "We gebruiken je gegevens alleen voor de aanvraag die je kiest, zoals beschreven in onze privacyverklaring. Geen marketing zonder dat je daar apart voor kiest." },
];

/** Frequentie: dezelfde schaal voor alle niches; labels mogen per niche anders. */
export const frequencyScale = [
  { value: "0-5", label: "0 tot 5 per week" },
  { value: "6-20", label: "6 tot 20 per week" },
  { value: "21-50", label: "21 tot 50 per week" },
  { value: "51+", label: "Meer dan 50 per week" },
  { value: "onbekend", label: "Weet ik niet" },
];

/** Toegang tot de bestaande software: nooit inloggegevens vragen. */
export const accessOptions = [
  { value: "yes", label: "Ja, er is een export of koppeling" },
  { value: "no", label: "Nee, geen export of koppeling" },
  { value: "unknown", label: "Weet ik niet" },
];

export const checkLabels = {
  progress: (step: number, total: number) => `Stap ${step} van ${total}`,
  next: "Volgende",
  back: "Vorige",
  showResults: "Toon mijn aanbevelingen",
  restart: "Opnieuw beginnen",
  unknown: "Weet ik niet",
  other: "Anders",
  maxTwo: "Kies er maximaal twee.",
  required: "Kies minstens één antwoord.",
  systemName: "Naam van het pakket (optioneel)",
  systemNameHelp: "Alleen de naam, nooit inloggegevens.",
  access: "Is er een export of koppeling beschikbaar?",
  painPreselected: "Aangevinkt vanuit de kaart die je aanklikte. Vink gerust meer aan.",
  resultsTitle: "Jouw drie aanbevelingen",
  resultsTitleTentative: "Voorlopige suggesties",
  resultsIntro: "Op basis van je antwoorden. Dit is een eerste inschatting, geen toezegging; in een gesprek kijken we naar je echte proces.",
  resultsIntroTentative: "Je gaf weinig specifieke antwoorden. Dit zijn voorlopige suggesties; in een gesprek controleren we wat past.",
  why: "Waarom dit past",
  needs: "Wat er nodig is",
  decides: "Wat je team beslist",
  measure: "Wat je kunt meten",
  fit: {
    likely: "Mogelijk passend als standaardoplossing",
    check_integration: "Koppeling controleren",
    custom: "Maatwerk, niet geschikt als standaardoplossing",
    review: "Eerst samen het protocol en de grenzen bepalen",
  } as Record<string, string>,
  nextTitle: "Wat wil je ontvangen?",
  nextIntro: "De gids downloaden kan zonder gegevens. Voor de gids per mail of een gesprek vragen we alleen wat nodig is.",
  optDownload: "Download de gids",
  optDownloadBody: "Direct, zonder gegevens.",
  optGuide: "Stuur de gids per mail",
  optGuideBody: "Alleen je e-mailadres; naam en bedrijf zijn optioneel.",
  optSession: "Vraag een gesprek aan",
  optSessionBody: "Gratis, 20 minuten, met je drie aanbevelingen als startpunt.",
  calendar: "Kies direct een moment in de agenda",
  name: "Naam",
  company: "Bedrijf",
  email: "E-mailadres",
  businessEmail: "Zakelijk e-mailadres",
  phone: "Telefoonnummer",
  optional: "(optioneel)",
  preference: "Hoe mogen we contact opnemen?",
  prefEmail: "Per mail",
  prefCall: "Bel mij",
  marketing: "Ik wil af en toe praktische voorbeelden per mail ontvangen. Afmelden kan altijd.",
  privacy: "We gebruiken je gegevens alleen voor deze aanvraag.",
  privacyLink: "Lees de privacyverklaring",
  submitGuide: "Stuur mij de gids",
  submitSession: "Vraag het gesprek aan",
  submitting: "Versturen…",
  summary: "Samenvatting",
  successGuideTitle: "Aanvraag ontvangen",
  successGuide: "We hebben je aanvraag opgeslagen. De gids komt per mail; je kunt hem hieronder ook direct downloaden.",
  successGuideTestmode: "We hebben je aanvraag opgeslagen. In deze testomgeving sturen we geen mail; download de gids hieronder.",
  successSessionTitle: "Aanvraag ontvangen",
  successSession: "We hebben je aanvraag opgeslagen en nemen contact op zoals je koos. Wil je niet wachten, kies dan zelf een moment.",
  duplicate: "Deze aanvraag hadden we al ontvangen. We sturen niets dubbel.",
  errorTitle: "Je aanvraag is niet opgeslagen",
  error: "Er ging iets mis bij het versturen. Je aanbevelingen blijven hieronder staan. Probeer het opnieuw of mail ons op",
  rateLimited: "Er zijn kort achter elkaar te veel aanvragen verstuurd. Probeer het later opnieuw of mail ons op",
  retry: "Opnieuw proberen",
};
