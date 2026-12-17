/**
 * De vier oplossingen (brief redesign 2026-12-10, akkoord Bart): elk een eigen pagina onder /oplossingen/<slug>.
 * Voorbeelden alleen uit werk dat we echt bouwden of uit de procesfamilies in CLAUDE.md §3; geen cijfers.
 */
export type SolutionId = "sales" | "operations" | "agents" | "platforms";

export type Solution = {
  id: SolutionId;
  slug: string;
  index: string;
  name: string;
  /** Eén regel op de homepage en in het menu. */
  short: string;
  h1: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  examples: string[];
  /** Wat het systeem voorbereidt en wat het team beslist. */
  prepares: string;
  decides: string;
  /** Echte cases die dit laten zien (slugs uit cases.ts). */
  caseSlugs: string[];
  /** Kenmerk voor het beeld op de kaart. */
  visual: "signals" | "inbox" | "chat" | "dashboard";
};

export const solutionPath = (slug: string) => `/oplossingen/${slug}`;

/** Dienstpagina's per oplossing (besluit 2026-12-17), voor de doorverwijzing op /oplossingen/<slug>. */
export const solutionServices: Record<SolutionId, string[]> = {
  sales: ["leads-nabellen", "offertes-opvolgen", "kopers-voor-voorraad", "leadgeneratie", "ai-outreach"],
  operations: ["procesautomatisering", "api-koppelingen"],
  agents: ["ai-agents", "ai-telefonist", "whatsapp-assistent", "afspraken-bevestigen", "sollicitanten-nabellen"],
  platforms: ["dashboards-rapportages", "maatwerk-software", "recruitment-software"],
};

export const solutions: Solution[] = [
  {
    id: "sales",
    slug: "sales-gtm-intelligence",
    index: "01",
    name: "Sales & GTM Intelligence",
    short: "Weten welke bedrijven nu interessant zijn, met de eerste zin al klaar.",
    h1: "Elke ochtend weten wie je moet bellen.",
    intro: "We bouwen systemen die passende bedrijven vinden, signalen bijhouden en de juiste beslissers in beeld brengen. Je team krijgt een lijst met redenen en een concept voor de eerste benadering, en beslist zelf wie wat ontvangt.",
    seoTitle: "Sales & GTM Intelligence: AI voor prospectie en outreach | Lead Velocity",
    seoDescription: "Passende bedrijven vinden, koopsignalen volgen, beslissers in beeld en persoonlijke outreach voorbereiden. Gekoppeld aan je CRM, met je team aan het stuur.",
    examples: [
      "Relevante bedrijven vinden en beoordelen op hoe goed ze passen",
      "Koopsignalen volgen, zoals vacatures, nieuws en websitewijzigingen",
      "De juiste beslissers per bedrijf in beeld brengen",
      "Per bedrijf een persoonlijke eerste zin voorbereiden",
      "CRM-gegevens aanvullen en opschonen",
      "Kansen koppelen aan de juiste doelgroep of campagne",
    ],
    prepares: "Lijsten, scores, signalen en conceptberichten.",
    decides: "Wie benaderd wordt, met welk bericht en wanneer.",
    caseSlugs: ["dome-auctions", "upply-jobs", "de-fotomeiden"],
    visual: "signals",
  },
  {
    id: "operations",
    slug: "workflow-operations",
    index: "02",
    name: "Workflow & Operations",
    short: "Aanvragen, mail en bijlagen uitgelezen en compleet klaargezet.",
    h1: "Het overtypen stopt. Het controleren blijft.",
    intro: "Aanvragen komen binnen per mail, formulier, pdf of Excel. We bouwen een systeem dat ze uitleest, aanvult uit je eigen bronnen en compleet klaarzet in het pakket dat je al gebruikt. Wat ontbreekt of afwijkt, wordt gemarkeerd voor een medewerker.",
    seoTitle: "Workflow & Operations: aanvragen en administratie met AI | Lead Velocity",
    seoDescription: "Inkomende aanvragen, mail en bijlagen automatisch uitgelezen, aangevuld en klaargezet in je CRM of ERP. Met controle door je medewerkers en signalering van uitzonderingen.",
    examples: [
      "Inkomende aanvragen verwerken en compleet maken",
      "Gegevens uit mail, pdf en Excel halen",
      "Terugkerend administratief werk overnemen",
      "Koppelingen met CRM en ERP",
      "Informatie aanvullen en controleren",
      "Goedkeuring door een medewerker waar dat nodig is",
      "Bewaken wat openstaat en uitzonderingen signaleren",
    ],
    prepares: "Uitgelezen aanvragen, aangevulde gegevens en een lijst met wat openstaat.",
    decides: "Wat wordt goedgekeurd, aangepast of teruggestuurd.",
    caseSlugs: [],
    visual: "inbox",
  },
  {
    id: "agents",
    slug: "ai-agents-communicatie",
    index: "03",
    name: "AI Agents & Communicatie",
    short: "Vragen beantwoorden en opvolgen in het kanaal dat mensen al gebruiken.",
    h1: "Antwoord binnen het gesprek, overdracht als het moet.",
    intro: "Medewerkers, kandidaten en klanten stellen steeds dezelfde vragen, verspreid over WhatsApp, mail en telefoon. We bouwen assistenten die antwoorden uit je eigen informatie, op tijd opvolgen en een lastig gesprek overdragen aan een medewerker.",
    seoTitle: "AI Agents & Communicatie: WhatsApp-assistenten en opvolging | Lead Velocity",
    seoDescription: "WhatsApp-assistenten, antwoorden op veelgestelde vragen en opvolging van medewerkers, kandidaten en klanten. Uit je eigen kennis, met overdracht aan een medewerker.",
    examples: [
      "WhatsApp-assistenten met antwoorden uit je eigen kennisbank",
      "Communicatie met kandidaten en medewerkers in recruitment en uitzenden",
      "Antwoord op vragen die steeds terugkomen",
      "Opvolging van medewerkers en klanten",
      "Overdracht aan een medewerker bij een lastige vraag",
    ],
    prepares: "Antwoorden, herinneringen en een overzicht van alle gesprekken.",
    decides: "Lastige vragen, uitzonderingen en alles wat een afspraak vraagt.",
    caseSlugs: ["hey-nilo", "oozy"],
    visual: "chat",
  },
  {
    id: "platforms",
    slug: "platformen-data",
    index: "04",
    name: "Eigen platformen & Data",
    short: "Eén overzicht uit al je bronnen, of een eigen systeem.",
    h1: "Alles op één plek, in een systeem dat van jou is.",
    intro: "Als cijfers verspreid staan over ERP, Excel, CRM en mailbox, of als losse tools niet meer genoeg zijn, bouwen we een eigen dashboard of platform. De code en de data blijven van jou.",
    seoTitle: "Eigen platformen & Data: dashboards en koppelingen | Lead Velocity",
    seoDescription: "Dashboards die meerdere bronnen samenbrengen, datapijplijnen, koppelingen tussen systemen en eigen AI-toepassingen. Code en data blijven eigendom van je bedrijf.",
    examples: [
      "Interne dashboards voor de operatie",
      "Sales-intelligenceplatformen",
      "Datapijplijnen die bronnen bij elkaar brengen",
      "Koppelingen tussen bedrijfssystemen",
      "Eigen toepassingen met AI erin",
    ],
    prepares: "Actuele cijfers, signalen en overzichten uit al je bronnen.",
    decides: "Wat er met die inzichten gebeurt.",
    caseSlugs: ["tourdex", "oozy", "upply-jobs"],
    visual: "dashboard",
  },
];

export const solutionById = (id: SolutionId) => solutions.find((s) => s.id === id)!;

export const solutionsPage = {
  seoTitle: "Oplossingen: wat we bouwen en beheren | Lead Velocity",
  seoDescription: "AI-systemen voor het MKB op twee plekken: meer tijd voor verkoop en meer aanvragen verwerken. Met eigen platformen en dashboards als basis.",
  eyebrow: "Oplossingen",
  h1: "Systemen die het voorwerk doen.",
  intro: "We helpen op twee plekken: meer tijd voor verkoop en meer aanvragen verwerken. Daaronder bouwen we de platformen en dashboards die dat werk dragen. Steeds rond één proces dat elke week terugkomt; je team houdt de beslissingen.",
  /** Groepering naar de twee pijlers van de homepage (besluit 2026-12-17); URL's blijven gelijk. */
  groups: [
    { id: "verkoop", label: "Pijler 1", title: "Meer tijd voor verkoop", ids: ["sales"] as SolutionId[] },
    { id: "aanvragen", label: "Pijler 2", title: "Meer aanvragen verwerken", ids: ["operations", "agents"] as SolutionId[] },
    { id: "basis", label: "Onder beide pijlers", title: "Platformen en data", ids: ["platforms"] as SolutionId[] },
  ],
  examplesTitle: "Bijvoorbeeld",
  preparesLabel: "Het systeem bereidt voor",
  decidesLabel: "Jullie team beslist",
  casesTitle: "Gebouwd en in gebruik",
  noCases: "Hiervoor laten we graag een passend voorbeeld zien in het gesprek.",
  examplesLink: "Bekijk de uitgewerkte voorbeelden",
  otherTitle: "Andere oplossingen",
  more: "Meer over",
  servicesTitle: "Diensten binnen deze oplossing",
};
