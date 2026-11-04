import type { ObjectSlotId } from "./objects";
import type { DemoId } from "./types";
/**
 * Homepage (spec 2026-11-04 §5): herhalend werk → gratis gesprek + kort plan → bouwen → beheer.
 * Sectievolgorde: hero, herken, werkwijze, plan, bouwen, waarom, prijzen, vragen, slotblok.
 */
export type RecognizeIcon = "typen" | "bellen" | "excel" | "vragen";
/** Oplossingen in de bento: een deel van de objectslots. */
export type BuildTileId = Extract<ObjectSlotId, "offerte" | "klantvraag" | "opvolging" | "rapportage" | "planning">;

export const home = {
  seoTitle: "Lead Velocity — AI voor het MKB, met een plan vooraf",
  seoDescription: "Wij zoeken samen uit waar AI jullie team echt tijd scheelt, maken er een kort plan van en zetten het daarna voor jullie neer. Het strategiegesprek en het plan zijn gratis.",
  hero: {
    h1: "Jullie team doet te veel werk dat slimmer kan.",
    sub: "Wij zoeken samen uit waar AI jullie echt tijd scheelt, maken er een kort plan van en zetten het daarna voor jullie neer. Jullie team houdt de controle.",
    secondary: "Zo werkt het",
  },
  recognize: {
    h2: "Herken je dit?",
    intro: "Werk dat elke dag terugkomt, steeds op dezelfde manier. Precies daar begint het plan.",
    /** `icon`: sleutel voor het icoon in Home.tsx. */
    items: [
      { icon: "typen", text: "Aanvragen uit de mail overtypen in jullie systeem" },
      { icon: "bellen", text: "Klanten en leveranciers nabellen over hetzelfde" },
      { icon: "excel", text: "Een Excel bijhouden die nooit helemaal klopt" },
      { icon: "vragen", text: "Steeds dezelfde vragen beantwoorden" },
    ] as { icon: RecognizeIcon; text: string }[],
  },
  steps: {
    h2: "Zo werkt het.",
    intro: "Vier stappen. Pas bij het bouwen gaan jullie betalen.",
    freeLabel: "Gratis",
    items: [
      { title: "Gesprek", free: true, body: "In 20 minuten bespreken we welk herhalend werk jullie de meeste tijd kost." },
      { title: "Plan", free: true, body: "Daarna krijgen jullie een kort plan: welk werk we eerst aanpakken, wat dat oplevert en wat de volgende stap is." },
      { title: "Bouwen", free: false, body: "Met een vaste scope en prijs vooraf richten we het in op jullie werkwijze, en jullie team test het." },
      { title: "Beheer", free: false, body: "Na acceptatie beheren wij het en breiden we samen uit; pas dan starten de maandkosten." },
    ],
  },
  plan: {
    h2: "Na het gesprek: een kort plan.",
    intro: "Op één pagina: welk werk we eerst aanpakken, hoe we dat doen en wat de volgende stap is. Concreet, en zonder beloofde percentages.",
    points: [
      "Gebaseerd op het werk dat jullie zelf noemen",
      "Eerst het werk dat het vaakst terugkomt",
      "Gratis; betalen begint pas bij het bouwen",
    ],
  },
  build: {
    h2: "Wat we voor jullie bouwen.",
    intro: "Voorbeelden van oplossingen die we voor het MKB inrichten. Elk voorbeeld laat zien wat binnenkomt, wat we voorbereiden en wat jullie team beslist.",
    tileLink: "Bekijk het voorbeeld",
    tiles: [
      { id: "offerte", title: "Offertes en aanvragen", body: "Aanvragen uit mail en bijlagen uitgelezen en als concept klaargezet, zodat jullie team alleen controleert en aanvult." },
      { id: "klantvraag", title: "Klantvragen", body: "Vragen die steeds terugkomen krijgen een conceptantwoord uit jullie eigen informatie; jullie medewerker keurt het goed." },
      { id: "opvolging", title: "Opvolging", body: "Offertes en acties die blijven liggen, komen op tijd terug op de lijst." },
      { id: "rapportage", title: "Rapportages en overzicht", body: "Cijfers uit mailbox, Excel en ERP (via koppeling of export) in één overzicht, zonder knippen en plakken." },
      { id: "planning", title: "Planning", body: "Afspraken en inzet voorbereid op basis van wat er binnenkomt; jullie planner beslist." },
    ] as { id: BuildTileId; title: string; body: string }[],
    otherTitle: "Staat jullie werk er niet tussen?",
    otherBody: "Vaak lijkt het op een van deze voorbeelden. In het gesprek kijken we naar jullie eigen werk.",
  },
  why: {
    h2: "Waarom wij?",
    points: [
      { title: "Jullie team houdt de controle", body: "Wat de deur uitgaat, keurt jullie medewerker goed, tenzij we samen iets anders afspreken en testen." },
      { title: "Het past in wat jullie al gebruiken", body: "Mailbox, Excel of ERP: we koppelen waar dat kan, en anders werken we via een export. Dat staat in het plan." },
      { title: "Vaste prijs vooraf", body: "Scope en prijs liggen vast voordat we bouwen. De maandkosten starten na acceptatie." },
      { title: "Wij beheren het daarna", body: "We houden het in de gaten, passen kleine dingen aan en breiden uit als het werkt." },
    ],
  },
  pricing: {
    h2: "Bouwen en beheren, met een vaste prijs.",
    freeLine: "Het strategiegesprek en het plan zijn gratis.",
    link: "Vergelijk de pakketten",
  },
  faqTitle: "Vragen, beantwoord.",
  faqIds: ["kosten", "maandelijks", "software", "ai", "fouten", "inzet", "loont"] as const,
  closing: {
    h2: "Waar verliest jullie team de meeste tijd?",
    body: "In 20 minuten zoeken we samen uit welk werk slimmer kan. Daarna krijgen jullie een kort plan.",
  },
  showcase: {
    allLink: "Bekijk alle voorbeelden",
  },
};

/** Wat we nodig hebben om te starten (/bedankt). */
const startNeed = {
  title: "Wat we nodig hebben om te starten",
  items: [
    "Voorbeelden van het werk uit de afgelopen weken",
    "Toegang tot de mailbox of een doorstuuradres",
    "Eén persoon die beslist en meedenkt",
  ],
};

export const buildH2For = (audience?: string) => (audience ? `Wat we voor ${audience} bouwen.` : home.build.h2);
export const categoryHero = (audience: string) => `AI-partner voor ${audience}`;
export const categoryPricingTitle = "Een passende start, met ruimte om uit te breiden.";
export const categoryFaqTitle = "Wat je waarschijnlijk wilt weten.";

/** Vaste labels op de doelgroeppagina's (CategoryPage). */
export const categoryPage = {
  /** Tweede knop in de hero: naar alle voorbeelden, met de demo van deze doelgroep voorop. */
  allExamples: home.showcase.allLink,
  subsegmentsLabel: "Bijvoorbeeld:",
  decidesLabel: "Jullie team beslist:",
  /** Sectie Voorbeelden (onder de hero staat de demo al): de stappen als strook. */
  flowTitle: "Zo loopt het van aanvraag tot actie",
  flowIntro: "De stappen uit de demo hierboven, op een rij. Jullie team doet de review; daarna staat de volgende stap klaar.",
  flowLabel: "Stappen van aanvraag tot actie",
  examplesLink: "Bekijk alle voorbeelden",
  fitLabel: "Passend",
  measuresLabel: "Wat we meten",
  notFitLabel: "Niet passend",
  /** Link onder de doelgroepkeuze (NumberedTabs). */
  moreAbout: "Meer over",
};

/** /voorbeelden (spec 2026-11-04 §5, §9): vijf voorbeelden voor het brede MKB, elk gelabeld "Voorbeeld". */
export const voorbeeldenPage = {
  seoTitle: "Voorbeelden | Lead Velocity",
  seoDescription: "Vijf voorbeelden van wat we voor het MKB bouwen: offertes en aanvragen, klantvragen, opvolging, rapportages en planning. Van binnengekomen werk naar een voorbereide volgende stap.",
  eyebrow: "Voorbeelden",
  h1: "Zo ziet het werk eruit als het voorwerk al gedaan is.",
  intro: "Vijf voorbeelden van oplossingen die we voor het MKB bouwen. Elk voorbeeld laat drie stappen zien: wat er binnenkomt, wat we voorbereiden en wat jullie team daarna beslist.",
  /** Toegankelijke naam van de springbalk naar de vijf voorbeelden. */
  jumpLabel: "Spring naar een voorbeeld",
  /** Korte namen in de springbalk, in dezelfde volgorde als `demos`. */
  jumpNames: { offerte: "Offertes", klantvraag: "Klantvragen", opvolging: "Opvolging", rapportage: "Rapportages", planning: "Planning" } as Record<DemoId, string>,
  /** Ink-paneel tussen de voorbeelden. */
  other: {
    title: "Staat jullie werk er niet tussen?",
    body: "Vaak lijkt het op een van deze voorbeelden: iets komt binnen, iemand zoekt het uit, typt het over of belt na. In het gesprek kijken we naar jullie eigen werk.",
  },
};

export const partnership = {
  h2: "We starten met één oplossing en bouwen samen verder.",
  weLabel: "Wat wij doen",
  youLabel: "Wat jullie doen",
  phases: [
    { title: "Gratis strategiegesprek", we: "In 20 minuten kijken we welk herhalend werk bij jullie tijd kost en waar AI kan helpen.", you: "Vertellen welk werk bij jullie steeds terugkomt." },
    { title: "Kort plan", we: "Een kort plan: welk werk we eerst aanpakken, wat dat oplevert en wat de volgende stap is. Ook gratis.", you: "Het plan lezen en beslissen of je verder wilt." },
    { title: "Bouwen", we: "Een vaste scope en prijs vooraf. Daarna richten we de oplossing in op jullie bronnen en testen we op de afgesproken criteria.", you: "Voorbeelden en toegang aanleveren, twee gerichte werksessies, testen en accepteren." },
    { title: "Beheer", we: "Monitoring, incidentafhandeling, bronupdates, rapportage en kleine wijzigingen.", you: "Wijzigingen in proces of bronnen melden. De maandkosten starten pas na acceptatie." },
  ],
  assurancesTitle: "Waar je op kunt rekenen",
  assurances: [
    "Vaste prijs en vooraf afgesproken scope",
    "Externe acties beginnen met akkoord van jullie medewerker",
    "Jullie data blijft van jullie; toegang en bewaren leggen we vooraf vast",
    "Maandkosten starten pas na acceptatie",
  ],
};

export const voorWie = {
  seoTitle: "Voor wie | Lead Velocity",
  seoDescription: "Vier herkenbare ingangen: technische groothandels, importeurs en distributeurs, service en onderhoud, maatwerk en montage.",
  h1: "Jouw AI-partner, ingericht op jouw branche.",
  intro: "We bouwen oplossingen voor vier soorten bedrijven. Wat ze gemeen hebben: aanvragen en vragen komen digitaal binnen, er is genoeg herhaling, en er is een team dat het werk uitvoert.",
  fitTitle: "Goede fit",
  fit: ["Informatie komt binnen via e-mail, pdf, Excel of formulieren", "Terugkerende informatievereisten", "Bestaande bronnen om uit te putten", "Een duidelijke eigenaar van het proces", "Genoeg behandeltijd en bereidheid om gecontroleerd te testen"],
  notFitTitle: "Geen standaardfit",
  otherTitle: "Ander bedrijfstype?",
  otherBody: "Ook buiten deze categorieën kan dezelfde oplossing passen. We bekijken eerst de herhaling, gegevens en uitvoerbaarheid.",
  audienceLink: "Bekijk wat we voor je bouwen",
};

export const oplossingenIndex = {
  seoTitle: "Per proces | Lead Velocity",
  seoDescription: "Bouwblokken die informatie verzamelen, werk voorbereiden en opvolging zichtbaar maken. We beginnen bij één proces.",
  eyebrow: "Per proces",
  h1: "Per proces bekeken: wat we bouwen en waar het stopt.",
  intro: "We beginnen bij één proces. Deze bouwblokken helpen informatie te verzamelen, werk voor te bereiden en opvolging zichtbaar te maken.",
  baseTitle: "Eén basis, meerdere toepassingen",
  baseSteps: ["Input ontvangen", "Identiteit herkennen", "Informatie structureren", "Compleetheid beoordelen", "Bronnen ophalen", "Actie voorbereiden", "Medewerkerreview", "Status registreren", "Opvolgen", "Afsluiten en meten"],
};

export const prijzenPage = {
  seoTitle: "Prijzen | Lead Velocity",
  seoDescription: "Drie pakketten plus maatwerk, met een eenmalige inrichting en een maandelijks bedrag voor beheer. Prijzen vanaf, exclusief btw.",
  h1: "Duidelijke kosten voor starten, beheren en uitbreiden.",
  intro: "Je betaalt eenmalig voor het inrichten van een oplossing en daarna maandelijks voor het beheer ervan. De maandkosten starten pas na acceptatie.",
  setupLabel: "Inrichting vanaf",
  monthlyLabel: "Beheer per maand vanaf",
  matrixTitle: "Pakketten vergeleken",
  managementTitle: "Inbegrepen in het beheer",
  extraTitle: "Wat niet inbegrepen is",
  /** M10: waarom wij niet de goedkoopste losse tool zijn. */
  notATool: "Je betaalt niet voor een losse tool, maar voor een oplossing die getest is op jullie voorbeelden en daarna door ons wordt beheerd.",
  /** Bovenaan /prijzen (spec §3, §5): het gesprek en het plan kosten niets. */
  freeLine: "Het strategiegesprek en het plan zijn gratis. Betalen begint pas bij het bouwen.",
  freeCard: {
    title: "Gratis: strategiegesprek + kort plan",
    body: "In 20 minuten kijken we welk werk bij jullie steeds terugkomt. Daarna krijgen jullie een kort plan met wat we eerst aanpakken en welk pakket daarbij past.",
  },
  /** Kop boven de pakketkaarten (alleen voor schermlezers; de H1 staat er direct boven). */
  packagesTitle: "Pakketten",
  eyebrow: "Prijzen",
  faqEyebrow: "Veelgestelde vragen",
  faqTitle: "Over kosten en scope.",
  termsTitle: "Voorwaarden",
  termsIntro: "Zo werken we, in elk pakket.",
  terms: [
    "Prijzen zijn vanaf-prijzen, exclusief btw.",
    "De scope leggen we vooraf vast in het voorstel.",
    "De maandkosten starten na acceptatie.",
    "Een passende standaardoplossing kan doorgaans binnen 4–6 weken worden ingepland, na akkoord op het voorstel.",
  ],
  faqIds: ["kosten", "maandelijks", "uitbreiden", "loont", "oplevert"] as const,
};

/**
 * /aanpak (spec 2026-11-04 §5): gesprek → plan → bouwen → beheer, met per fase wat wij en wat jullie doen.
 * Teksten uit `partnership` en de oude pagina Samenwerken, zonder de analyse.
 */
export const aanpakPage = {
  seoTitle: "Aanpak | Lead Velocity",
  seoDescription: "Van gratis strategiegesprek en kort plan naar bouwen en beheer: per stap wat wij doen en wat jullie doen. Betalen begint pas bij het bouwen.",
  eyebrow: "Aanpak",
  h1: "Eerst een plan. Daarna bouwen en beheren we het.",
  intro: "Vier stappen, met per stap duidelijk wat wij doen en wat jullie doen. Het gesprek en het plan zijn gratis; betalen begint pas bij het bouwen.",
  phasesTitle: "Vier stappen, van gesprek tot beheer",
  weLabel: "Wat wij doen",
  youLabel: "Wat jullie doen",
  decisionLabel: "Daarna beslissen jullie",
  freeLabel: "Gratis",
  phases: [
    {
      title: "Gesprek",
      free: true,
      we: "In 20 minuten kijken we welk herhalend werk bij jullie tijd kost, wat jullie software al doet en waar AI kan helpen.",
      you: "Vertellen welk werk bij jullie steeds terugkomt. Voorbereiden hoeft niet.",
      decision: "Is een plan zinvol?",
    },
    {
      title: "Plan",
      free: true,
      we: "We schrijven een kort plan: welk werk we eerst aanpakken, wat dat oplevert en wat de volgende stap is.",
      you: "Het plan lezen, eventueel een paar voorbeelden van het werk sturen.",
      decision: "Willen we dit laten bouwen?",
    },
    {
      title: "Bouwen",
      free: false,
      we: "We maken een voorstel met vaste scope en prijs. Daarna richten we de oplossing in op jullie bronnen en werkwijze, en testen we op de afgesproken criteria.",
      you: "Voorbeelden en toegang aanleveren, twee gerichte werksessies, testen met het team en accepteren.",
      decision: "Voldoet de oplossing aan de afgesproken criteria?",
      steps: ["Voorstel", "Inrichting", "Acceptatie"],
    },
    {
      title: "Beheer",
      free: false,
      we: "We zorgen voor monitoring, incidentafhandeling, bronupdates, rapportage en kleine wijzigingen.",
      you: "Wijzigingen in proces of bronnen melden, en samen kijken wat de volgende stap is.",
      decision: "Uitbreiden naar aangrenzend werk?",
    },
  ] as { title: string; free: boolean; we: string; you: string; decision: string; steps?: string[] }[],
  planTitle: "Wat staat er in het plan",
  planIntro: "Na het gesprek krijgen jullie een kort plan. Concreet, op basis van het werk dat jullie zelf noemen, en zonder beloofde percentages.",
  planPoints: [
    { title: "Welk werk we eerst aanpakken", body: "Het werk dat het vaakst terugkomt en waar de gegevens al digitaal binnenkomen." },
    { title: "Wat het oplevert", body: "In woorden: wat jullie team niet meer hoeft te doen en wat het nog wel controleert." },
    { title: "Wat de volgende stap is", body: "Wat we zouden bouwen, en welk pakket daarbij past. Of dat we het afraden." },
  ],
  planNote: "Het plan is gratis. Jullie beslissen zelf of je verder gaat.",
  managementTitle: "Wat beheer inhoudt",
  managementIntro: "Na de acceptatie blijven wij verantwoordelijk voor de oplossing. We houden die in de gaten en passen haar aan als jullie werk verandert.",
  managementStart: "De maandkosten starten pas na acceptatie.",
  expandTitle: "Uitbreiden",
  expandBody: "Werkt de eerste oplossing, dan breiden we die uit of bouwen we de volgende erbij. Dat is het pakket Opschalen.",
  pricingLink: "Bekijk de pakketten en prijzen",
  faqTitle: "Vragen over de aanpak.",
  faqIds: ["inzet", "kosten", "maandelijks", "fouten", "doorlooptijd", "uitbreiden"] as const,
};

export const over = {
  seoTitle: "Over Lead Velocity",
  seoDescription: "Lead Velocity is opgericht door Bart Wilbrink. We combineren commerciële ervaring, automatisering en het bruikbaar maken van informatie.",
  h1: "Praktisch gebouwd, samen met de mensen die ermee werken.",
  mission: "Praktische automatisering toegankelijk maken voor ervaren MKB-bedrijven door herkenbare oplossingen te bouwen, in hun dagelijkse werkwijze te laten aansluiten en blijvend te beheren en verbeteren.",
  founder: "Lead Velocity is opgericht door Bart Wilbrink. We combineren commerciële ervaring, automatisering en het bruikbaar maken van informatie. We beginnen bij het dagelijkse werk en bouwen van daaruit een systeem dat je team kan gebruiken.",
  skillsTitle: "Waar we goed in zijn",
  skills: ["Commerciële processen en opvolging", "Onderzoek en data-analyse op schaal", "Gegevens bruikbaar maken", "Terugkerend werk automatiseren"],
  principlesTitle: "Hoe we werken",
  linkedinLabel: "LinkedIn",
  principles: [
    "We beginnen bij het werk dat iedere week terugkomt.",
    "Mensen houden de beslissingen die vakkennis, oordeel en klantverantwoordelijkheid vragen.",
    "Eén proces, één eigenaar, één afgebakende start.",
    "We meten wat het oplevert, inclusief controle en uitzonderingen.",
    "Na oplevering beheren en verbeteren we de oplossing.",
  ],
};

/** /inzichten (footer-only). Alleen artikelen die niet in het archief staan (archivedRoutes). */
export const inzichtenPage = {
  seoTitle: "Inzichten | Lead Velocity",
  seoDescription: "Artikelen over aanvragen, klantcontact en opvolging in het MKB: voor technische groothandels, importeurs en distributeurs, servicebedrijven en maatwerkbedrijven.",
  eyebrow: "Inzichten",
  h1: "Inzichten over aanvragen, klantcontact en opvolging.",
  intro: "Artikelen voor technische groothandels, importeurs en distributeurs, servicebedrijven en maatwerkbedrijven: wat er in de praktijk bij komt kijken, met bronnen waar een claim dat nodig heeft.",
  allLabel: "Alles" as const,
  featuredLabel: "Uitgelicht",
  allPostsLabel: "Alle artikelen",
  categoryPostsLabel: (c: string) => `${c}-artikelen`,
  readMore: "Lees verder",
  minutes: "min",
  empty: "Nog geen artikelen in deze categorie.",
  newsletterTitle: "Nieuwe artikelen in je inbox.",
  newsletterBody: "We mailen als er een nieuw artikel staat. Afmelden kan altijd.",
};

export const checkPage = {
  seoTitle: "Plan je gratis strategiegesprek | Lead Velocity",
  seoDescription: "In 20 minuten bekijken we welk herhalend werk bij jullie tijd kost en waar AI helpt. Daarna krijg je een kort plan. Gratis en vrijblijvend.",
  eyebrow: "Gratis strategiegesprek + kort plan",
  h1: "Plan je gratis strategiegesprek.",
  intro: "In 20 minuten bekijken we welk werk bij jullie steeds terugkomt en waar AI tijd kan schelen. Daarna krijg je een kort plan: wat we eerst aanpakken, wat het oplevert en wat de volgende stap is. Gratis en vrijblijvend.",
  /** Linkerkolom (C1, D9). Geen reactietermijn tot Bart die vastlegt. */
  nextTitle: "Zo gaat het verder",
  nextSteps: [
    "We lezen je aanvraag en nemen contact op via je voorkeur, mail of telefoon, om een moment te plannen.",
    "Een gesprek van 20 minuten over welk werk steeds terugkomt, wat jullie software al doet en waar AI helpt.",
    "Daarna ontvang je een kort plan: welk werk we eerst aanpakken, wat dat oplevert en wat de volgende stap is.",
    "Geen vervolgverplichting. Het gesprek en het plan zijn gratis; je beslist zelf of je verder gaat.",
  ] as [string, string, string, string],
  founderLine: "Je spreekt de oprichter van Lead Velocity, geen verkoper.",
  /** Op mobiel: springlink van de intro naar het formulier (D9). */
  toForm: "Naar het formulier",
  formTitle: "Je aanvraag",
  phoneLabel: "Liever direct bellen?",
  /** Link naar het voorbeeldplan op /aanpak#plan. */
  samplePlanLink: "Bekijk een voorbeeldplan",
  form: {
    name: "Naam",
    company: "Bedrijf",
    email: "Zakelijk e-mailadres",
    category: "Soort bedrijf",
    /** Bij ?package= in de link (bijv. een pakketknop op /prijzen). */
    packageChosen: "Gekozen pakket:",
    process: "Proces",
    optional: "(optioneel)",
    choose: "Kies…",
    work: "Welk werk komt steeds terug?",
    workPlaceholder: "Bijvoorbeeld: offerteaanvragen komen per mail met een Excel-lijst binnen en we typen alles over in ons systeem.",
    workHelp: "Eén of twee zinnen is genoeg. De rest bespreken we in het gesprek.",
    preference: "Contactvoorkeur",
    preferenceEmail: "E-mail",
    preferenceCall: "Bel mij",
    phone: "Telefoon",
    more: "Meer context geven (optioneel)",
    frequency: "Hoe vaak komt het voor?",
    software: "Huidige software",
    /** Eigen meldingen: het gedeelde schema geeft hier alleen Engelse standaardteksten. */
    softwareError: "Houd het kort: maximaal 300 tekens.",
    frequencyError: "Kies een van de opties.",
  },
  submit: "Vraag het gratis strategiegesprek aan",
  submitting: "Bezig met versturen…",
  /** Onder de verzendknop (C7). */
  submitReassure: "Geen vervolgverplichting. Je zit nergens aan vast tot je een voorstel tekent.",
  privacy: "We gebruiken je gegevens om op deze aanvraag te reageren.",
  privacyLink: "Lees onze privacyverklaring.",
  error: "Je aanvraag is niet verstuurd. Probeer het opnieuw of mail ons.",
  calendar: "Kies direct een tijd",
};

export const bedanktPage = {
  seoTitle: "Bedankt | Lead Velocity",
  h1: "Bedankt, je aanvraag is ontvangen.",
  body: "We nemen contact op via je gekozen contactvoorkeur om een passend moment af te spreken.",
  /** Voorbereiding tegen no-shows (C12): dezelfde punten als op Aanpak. Geen termijn, geen agenda. */
  prepareTitle: "Handig om klaar te hebben",
  prepare: startNeed.items,
  phoneLabel: "Liever direct bellen?",
  cta: "Bekijk een passend voorbeeld",
  /** Verwijzing naar het voorbeeldplan (Task 4): zo ziet het plan na het gesprek eruit. */
  planTitle: "Na het gesprek: een kort plan",
  planBody: "Benieuwd hoe dat eruitziet? Bekijk alvast een voorbeeld.",
  planLink: "Bekijk een voorbeeldplan",
};
