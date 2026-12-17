import type { ObjectSlotId } from "./objects";
import { formatEuro, packages } from "./pricing";
import type { DemoId } from "./types";
/**
 * Homepage (spec 2026-11-04 §5): herhalend werk → gratis gesprek + kort plan → bouwen → beheer.
 * Sectievolgorde (besluit Bart 2026-11-08): hero, herken, werkwijze, plan, bouwen, werk (cases), waarom, prijzen, vragen, slotblok.
 */
export type RecognizeIcon = "typen" | "bellen" | "excel" | "vragen";
/** Oplossingen in de bento: een deel van de objectslots. */
export type BuildTileId = Extract<ObjectSlotId, "offerte" | "klantvraag" | "opvolging" | "rapportage" | "planning">;
/** De vier soorten systemen op de homepage. */
export type BuildSystemId = "sales" | "werving" | "aanvragen" | "platformen";

export const home = {
  seoTitle: "AI-implementatiepartner voor het MKB | Lead Velocity",
  seoDescription: "Wij bouwen en beheren AI-systemen voor het MKB, van sales en werving tot aanvragen en klantvragen. Het gesprek en het plan zijn gratis; code en data blijven van jullie.",
  hero: {
    eyebrow: "AI-implementatiepartner voor het MKB",
    h1: "AI doet het voorwerk. Jullie team beslist.",
    /** Regels van de H1, voor de onthulling per regel. */
    h1Lines: ["AI doet het voorwerk.", "Jullie team beslist."],
    sub: "We bouwen AI-systemen die het terugkerende werk overnemen. Van sales en klantcontact tot aanvragen en administratie. Zodat jullie team meer gedaan krijgt, zonder meer mensen of extra losse tools.",
    aside: "Sales, werving, aanvragen en dashboards. Gebouwd en beheerd.",
    secondary: "Bekijk ons werk",
    secondaryHref: "/cases",
  },
  /** Strook onder de hero: alleen echte namen, als tekst (geen logo's zonder akkoord). */
  trust: {
    label: "Gebouwd voor en door",
  },
  intro: {
    eyebrow: "Waarom dit werk",
    h2: "Goed werk verdient betere systemen.",
    body: "Informatie staat verspreid over mail, Excel, CRM en losse tools. Aanvragen worden overgetypt, leads blijven liggen en dezelfde vragen komen elke week terug. Wij brengen dat werk samen in systemen die het voorwerk doen. Jullie medewerkers houden het overzicht en nemen de beslissingen.",
    points: [
      "Informatie die verspreid staat over mail, Excel en losse systemen",
      "Aanvragen die worden overgetypt",
      "Opvolging die blijft liggen omdat niemand tijd heeft",
      "Vragen die elke week terugkomen",
    ],
  },
  solutions: {
    eyebrow: "Oplossingen",
    h2: "Vier soorten systemen. Eén werkwijze.",
    intro: "We beginnen steeds bij één proces dat elke week terugkomt.",
    link: "Bekijk de oplossing",
    allLink: "Alle oplossingen",
  },
  approach: {
    eyebrow: "Aanpak",
    h2: "Van gesprek tot systeem dat draait.",
    intro: "Het gesprek en het plan zijn gratis. Betalen begint pas bij het bouwen.",
    items: [
      { title: "Gratis gesprek", body: "In 20 minuten bespreken we welk terugkerend werk jullie de meeste tijd kost en wat jullie software al doet." },
      { title: "Concreet plan", body: "Een kort plan: welk werk we eerst aanpakken, wat dat oplevert en wat de volgende stap is. Of het advies om het niet te doen." },
      { title: "Bouwen en testen", body: "Met een vaste scope en prijs richten we het in op jullie werkwijze. Jullie team test met eigen voorbeelden en accepteert." },
      { title: "Beheren en verbeteren", body: "Na acceptatie beheren wij het systeem, houden het in de gaten en breiden samen uit. Pas dan starten de maandkosten." },
    ],
    link: "Lees de aanpak",
  },
  whyLV: {
    eyebrow: "Waarom Lead Velocity",
    h2: "Gebouwd door mensen die het werk kennen.",
    items: [
      { title: "We kennen commercieel en operationeel werk", body: "Outreach, opvolging, werving en aanvragen: we beginnen bij hoe het werk nu echt loopt." },
      { title: "We bouwen en beheren echte systemen", body: "Geen demo die na de presentatie stilvalt. Wat we bouwen draait elke dag, bij klanten en in onze eigen platformen." },
      { title: "We werken met jullie bestaande software", body: "CRM, ERP, mailbox of planningssysteem: we bouwen eromheen en koppelen waar het kan." },
      { title: "Jullie team houdt de controle", body: "Het systeem bereidt voor. Wat de deur uitgaat, keurt een medewerker goed, tenzij we samen iets anders afspreken en testen." },
      { title: "Heldere scope en prijs", body: "Vanaf-prijzen staan op de site. Scope en prijs liggen vast voordat we bouwen." },
      { title: "Data en code blijven van jullie", body: "Stoppen jullie met het beheer, dan dragen we alles over met de uitleg die nodig is." },
    ],
  },
  work: {
    eyebrow: "Geselecteerd werk",
    h2: "Wat we bouwden.",
    intro: "Voor klanten en voor onszelf. Steeds bereidt het systeem voor en beslissen mensen.",
    /** Volgorde op de homepage (brief: commerciële relevantie). */
    slugs: ["dome-auctions", "upply-jobs", "hey-nilo", "de-fotomeiden"],
    allLink: "Bekijk alle cases",
  },
  recognize: {
    h2: "Jullie team doet te veel werk dat slimmer kan.",
    intro: "Werk dat elke dag terugkomt, steeds op dezelfde manier. Precies daar begint het plan.",
    /** `icon`: sleutel voor het icoon in Home.tsx. */
    items: [
      { icon: "typen", text: "Aanvragen uit de mail overtypen in jullie systeem" },
      { icon: "bellen", text: "Offertes, leads en kandidaten die blijven liggen omdat niemand tijd heeft om op te volgen" },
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
      { title: "Bouwen", free: false, body: "Met een vaste scope en prijs vooraf richten we het in op jullie werkwijze, en jullie team test het. Een passende standaardoplossing kan doorgaans binnen 4–6 weken worden ingepland." },
      { title: "Beheer", free: false, body: "Na acceptatie beheren wij het en breiden we samen uit; pas dan starten de maandkosten." },
    ],
  },
  plan: {
    h2: "Na het gesprek: een kort plan.",
    intro: "Welk werk we eerst aanpakken, hoe we dat doen en wat de volgende stap is.",
    points: [
      "Gebaseerd op het werk dat jullie zelf noemen",
      "Eerst het werk dat het vaakst terugkomt",
      "Of het advies om het niet te doen, als het niet loont",
    ],
  },
  build: {
    h2: "Wat we voor jullie bouwen.",
    intro: "Vier soorten systemen. We beginnen steeds bij één proces dat elke week terugkomt.",
    tileLink: "Bekijk het voorbeeld",
    /** Homepage. De `tiles` hieronder zijn de vijf voorbeelden op /voorbeelden. */
    systems: [
      { id: "sales", object: "opvolging", title: "Sales en outreach", body: "Signalen, scores en conceptberichten, zodat jullie team weet wie nu interessant is en de eerste zin al klaarstaat.", link: "Bekijk de case van Upply Jobs", href: "/cases/upply-jobs" },
      { id: "werving", object: "klantvraag", title: "Werving en WhatsApp-assistenten", body: "Vragen beantwoorden en kandidaten opvolgen in het kanaal dat mensen toch al gebruiken. Het team ziet alles op één plek.", link: "Bekijk Oozy", href: "/cases/oozy" },
      { id: "aanvragen", object: "offerte", title: "Aanvragen en dossiers", body: "Mail en bijlagen uitgelezen en compleet klaargezet, zodat jullie team alleen controleert en aanvult.", link: "Bekijk het voorbeeld", href: "/voorbeelden#offerte" },
      { id: "platformen", object: "rapportage", title: "Dashboards en eigen platformen", body: "Cijfers uit verschillende bronnen in één overzicht, of een compleet eigen systeem als losse tools niet meer genoeg zijn.", link: "Bekijk het voorbeeld", href: "/voorbeelden#rapportage" },
    ] as { id: BuildSystemId; object: BuildTileId; title: string; body: string; link: string; href: string }[],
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
      { title: "Wij bouwen ook voor onszelf", body: "Oozy, Hey Nilo en TourDex zijn onze eigen platformen. Daardoor weten we wat er nodig is om zoiets na de demo overeind te houden." },
      { title: "Gebouwd en in gebruik", body: "Outreach voor Dome Auctions, een laag bovenop Bullhorn voor Upply Jobs en ons recruitmentplatform Oozy draaien elke dag. Hetzelfde patroon past op aanvragen, klantvragen en opvolging." },
      { title: "Jullie team beslist", body: "Het systeem doet het voorwerk. Wat de deur uitgaat, keurt jullie medewerker goed, tenzij we samen iets anders afspreken en testen." },
      { title: "Vaste prijs, en alles blijft van jullie", body: "Scope en prijs liggen vast voordat we bouwen. Daarna beheren wij het, maar de code en jullie data blijven jullie eigendom." },
    ],
  },
  pricing: {
    eyebrow: "Prijzen",
    h2: "Bouwen en beheren, met een vaste prijs in het voorstel.",
    freeLine: "Het strategiegesprek en het plan zijn gratis.",
    link: "Vergelijk de pakketten",
  },
  faqEyebrow: "Vragen",
  faqTitle: "Vragen, beantwoord.",
  faqIds: ["kosten", "maandelijks", "software", "ai", "fouten", "inzet", "loont"] as const,
  closing: {
    h2: "Waar verliest jouw team de meeste tijd?",
    body: "Vertel ons welk werk elke week blijft terugkomen. We kijken waar het slimmer kan en werken een concreet eerste plan uit.",
  },
  showcase: {
    allLink: "Bekijk alle voorbeelden",
  },
};

export const buildH2For = (audience?: string) => (audience ? `Wat we voor ${audience} bouwen.` : home.build.h2);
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
};

/** /voorbeelden (spec 2026-11-04 §5, §9): vijf voorbeelden voor het brede MKB, elk gelabeld "Voorbeeld". */
export const voorbeeldenPage = {
  seoTitle: "Voorbeelden van AI in het MKB | Lead Velocity",
  seoDescription: "Vijf voorbeelden van wat we voor het MKB bouwen: offertes en aanvragen, klantvragen, opvolging, rapportages en planning. Van binnengekomen werk naar een voorbereide volgende stap.",
  h1: "Zo ziet het werk eruit als het voorwerk al gedaan is.",
  intro: "Vijf voorbeelden, steeds in drie stappen: wat binnenkomt, wat wij voorbereiden en wat jullie team beslist.",
  /** Toegankelijke naam van de springbalk naar de vijf voorbeelden. */
  jumpLabel: "Spring naar een voorbeeld",
  /** Korte namen in de springbalk, in dezelfde volgorde als `demos`. */
  jumpNames: { offerte: "Offertes", klantvraag: "Klantvragen", opvolging: "Opvolging", rapportage: "Rapportages", planning: "Planning" } as Record<DemoId, string>,
};

/** Labels in de HumanControl-kaarten. */
export const humanControl = {
  preparedLabel: "Het systeem bereidt voor",
  decidesLabel: "Je team beslist",
};

export const prijzenPage = {
  seoTitle: "Prijzen: wat kost AI laten bouwen? | Lead Velocity",
  seoDescription: `Inrichting vanaf ${formatEuro(packages[0].setupFrom)}, beheer vanaf ${formatEuro(packages[0].monthlyFrom)} per maand, exclusief btw. Drie pakketten plus maatwerk. Het strategiegesprek en het plan zijn gratis.`,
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
    "Een passende standaardoplossing kan doorgaans binnen 4–6 weken worden ingepland. De exacte planning staat in het voorstel.",
  ],
  faqIds: ["kosten", "maandelijks", "uitbreiden", "loont", "oplevert"] as const,
};

/**
 * /aanpak (spec 2026-11-04 §5): gesprek → plan → bouwen → beheer, met per fase wat wij en wat jullie doen.
 */
export const aanpakPage = {
  seoTitle: "AI implementeren in het MKB: onze aanpak | Lead Velocity",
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
  managementIntro: "Na de acceptatie beheren wij de oplossing. We houden die in de gaten en passen die aan als jullie werk verandert.",
  managementStart: "De maandkosten starten pas na acceptatie.",
  expandTitle: "Uitbreiden",
  expandBody: "Meer volume of kanalen: dat is het pakket Opschalen. Een nieuw proces krijgt een eigen scope en prijs.",
  pricingLink: "Bekijk de pakketten en prijzen",
  /** Selectie uit CLAUDE.md §5; laat de lezer zelf zien of een gesprek zinvol is. */
  fit: {
    title: "Past dit bij jullie?",
    intro: "Lees dit eerst. Dan weten jullie in een minuut of een gesprek zinvol is.",
    yesLabel: "Past goed als",
    yes: [
      "Minstens twee mensen werken in het proces waar het om gaat",
      "De informatie digitaal binnenkomt, via mail, formulieren of bijlagen",
      "Hetzelfde werk elke week terugkomt",
      "Eén persoon kan beslissen en meedenken",
    ],
    noLabel: "Past niet als",
    no: [
      "Het werk elke keer helemaal anders is",
      "AI zonder afspraken en test beslissingen moet nemen die klanten raken",
      "Jullie alleen een losse tool of licentie zoeken",
    ],
    notDoLabel: "Wat we niet doen",
    notDo: [
      "Bouwen voordat scope en prijs vastliggen",
      "Vooraf besparingspercentages beloven",
      "Jullie software vervangen als dat niet nodig is",
    ],
  },
  /** Maakt de FAQ-argumenten (chatgpt, erp-module, aannemen) naast elkaar leesbaar. */
  compare: {
    title: "Wat past bij jullie werk?",
    intro: "Soms is iets anders beter. Dat zeggen we dan ook.",
    rowLabel: "Vergelijking",
    columns: ["Losse AI-tool", "ERP-module", "Iemand erbij", "Lead Velocity"],
    rows: [
      { label: "Goed voor", cells: ["Eén mail of tekst per keer", "Nette orders in dat ene pakket", "Werk waar mensen het verschil maken", "Terugkerend werk uit mail, pdf en Excel"] },
      { label: "Kent jullie werk", cells: ["Alleen wat iemand erin plakt", "Wat in het pakket staat", "Na het inwerken", "Ingericht op jullie bronnen en werkwijze"] },
      { label: "Houdt bij wat openstaat", cells: ["Nee", "Binnen het pakket", "Zolang die persoon het bijhoudt", "Ja, in één overzicht"] },
      { label: "Wie beheert het", cells: ["Iedere medewerker zelf", "Jullie leverancier", "Jullie zelf", "Wij, na acceptatie"] },
      { label: "Als het stopt", cells: ["Ieders eigen werkwijze verdwijnt", "Het blijft bij het pakket", "De kennis vertrekt met die persoon", "Code en data blijven van jullie"] },
    ],
  },
  faqTitle: "Vragen over de aanpak.",
  faqIds: ["inzet", "kosten", "maandelijks", "eigendom", "stoppen", "fouten", "doorlooptijd", "uitbreiden"] as const,
};

/** /contact: de directe routes; het gratis gesprek blijft de hoofdingang. */
export const contactPage = {
  seoTitle: "Contact | Lead Velocity",
  seoDescription: "Bel, mail of stuur een bericht via LinkedIn. Of plan direct een gratis strategiegesprek van 20 minuten.",
  eyebrow: "Contact",
  h1: "Neem contact op.",
  intro: "Een vraag of liever eerst even overleggen? Bel of mail ons gerust.",
  phoneLabel: "Bellen",
  emailLabel: "Mailen",
  linkedinLabel: "LinkedIn",
  linkedinValue: "Lead Velocity op LinkedIn",
  addressLabel: "Adres",
};

/** /veiligheid: alleen wat we waar kunnen maken; geen keurmerken die we niet hebben. */
export const veiligheidPage = {
  seoTitle: "Veiligheid en data bij AI-oplossingen | Lead Velocity",
  seoDescription: "Van wie de code en data zijn, welke gegevens we gebruiken, wat het systeem zelf mag en hoe we dat vastleggen.",
  eyebrow: "Veiligheid en data",
  h1: "Jullie data, jullie systeem, jullie controle.",
  intro: "Wat wij bouwen werkt met jullie gegevens. Hier staat hoe we daarmee omgaan, en ook wat we niet hebben.",
  sections: [
    { title: "Eigendom", body: "De code en jullie data zijn eigendom van jullie bedrijf. Stoppen jullie met het beheer, dan dragen we ze over met de uitleg die nodig is om verder te gaan." },
    { title: "Wat het systeem zelf mag", body: "We beginnen met voorbereiden: het systeem zet concepten klaar en jullie medewerker keurt ze goed. Wat zelfstandig mag, spreken we per proces af en testen we eerst." },
    { title: "Welke gegevens we gebruiken", body: "Alleen de gegevens die nodig zijn voor het afgesproken proces. Toegang, verwerking en bewaartermijnen leggen we per inrichting vast." },
    { title: "Welke AI-diensten we gebruiken", body: "In het voorstel staat welke dienst we gebruiken en waar de gegevens worden verwerkt. We werken met zakelijke diensten die jullie gegevens niet gebruiken om modellen te trainen." },
    { title: "Verwerkersovereenkomst", body: "Verwerken we persoonsgegevens namens jullie, dan leggen we dat vast in een verwerkersovereenkomst." },
    { title: "Wat we niet hebben", body: "We hebben geen ISO 27001-certificering. Stellen jullie daar eisen aan, bespreek het dan in het gesprek. Dan kijken we samen of het past." },
  ],
  faqTitle: "Vragen over veiligheid.",
  faqIds: ["veilig", "ai", "fouten", "eigendom", "stoppen"] as const,
};

export const over = {
  seoTitle: "Over Lead Velocity: het team en hoe we werken",
  seoDescription: "Lead Velocity is een AI-bureau uit Amsterdam voor het MKB. Strategie, bouw, data en beheer in één team.",
  eyebrow: "Over Lead Velocity",
  h1: "Praktisch gebouwd, samen met de mensen die ermee werken.",
  mission: "AI bruikbaar maken voor het MKB: eerst uitzoeken waar het tijd scheelt, daarna bouwen en beheren.",
  founder: "Lead Velocity is een AI-bureau uit Amsterdam. Strategie, bouw, data en beheer zitten bij ons in één team, met commerciële ervaring, automatisering en het bruikbaar maken van informatie. We beginnen bij het dagelijkse werk en bouwen van daaruit een systeem dat je team kan gebruiken.",
  /** Team als disciplines, geen persoonsnamen (besluit Bart 2026-12-17: neerzetten als bureau, naam van de site). */
  teamTitle: "Het team",
  teamIntro: "Elk project loopt door hetzelfde team, van het eerste gesprek tot het beheer. Je hebt vaste aanspreekpunten.",
  team: [
    { name: "Strategie", role: "Gesprek, plan en scope" },
    { name: "Bouw", role: "AI-systemen, koppelingen en platformen" },
    { name: "Data", role: "Bronnen, dashboards en rapportage" },
    { name: "Beheer", role: "Monitoring, support en doorontwikkeling" },
  ] as { name: string; role: string }[],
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

/** /inzichten (noindex, buiten menu en footer). */
export const inzichtenPage = {
  seoTitle: "Inzichten | Lead Velocity",
  seoDescription: "Artikelen over aanvragen, klantcontact en opvolging in het MKB: wat er in de praktijk bij komt kijken.",
  eyebrow: "Inzichten",
  h1: "Inzichten over aanvragen, klantcontact en opvolging.",
  intro: "Artikelen over aanvragen, klantcontact en opvolging in het MKB: wat er in de praktijk bij komt kijken, met bronnen waar een claim dat nodig heeft.",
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
  founderLine: "Je spreekt een strateeg van Lead Velocity.",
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
  /** Direct na een gratis aanvraag vragen we niets dat op bouwen slaat (geen mailboxtoegang, geen beslisser). Geen termijn, geen agenda. */
  prepare: "Handig, niet verplicht: één voorbeeld van het werk dat steeds terugkomt.",
  phoneLabel: "Liever direct bellen?",
  cta: "Bekijk een passend voorbeeld",
  /** Verwijzing naar het voorbeeldplan (Task 4): zo ziet het plan na het gesprek eruit. */
  planTitle: "Na het gesprek: een kort plan",
  planBody: "Benieuwd hoe dat eruitziet? Bekijk alvast een voorbeeld.",
  planLink: "Bekijk een voorbeeldplan",
};
