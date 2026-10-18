import { analysis, formatEuro } from "./pricing";
import type { FaqId } from "./types";
export const home = {
  seoTitle: "Lead Velocity — Jouw AI-partner voor het MKB",
  seoDescription: "Wij bouwen en beheren AI-oplossingen die het handwerk uit aanvragen, klantcontact en opvolging halen. Voor groothandels, importeurs, servicebedrijven en maatwerkbedrijven.",
  hero: {
    eyebrow: "Aanvragen, claims en meldingen: compleet en opgevolgd",
    h1Prefix: "Jouw AI-partner voor",
    audienceGeneric: "het MKB",
    sub: "Wij halen het overtypen, nabellen en nazoeken uit aanvragen, claims en meldingen. Jullie team controleert en verstuurt; wij richten het in en beheren het.",
    forWho: "Voor technische groothandels, importeurs, servicebedrijven en maatwerkbedrijven met 10‑75 medewerkers.",
    secondary: "Bekijk een voorbeeld",
    secondaryMicro: "Eén aanvraag, stap voor stap.",
    pickerLabel: "Waar wil je mee beginnen?",
    moreAbout: "Meer over",
    artTop: "Zo werkt het, stap voor stap",
    artBottom: "Jullie team beslist",
  },
  genericSituations: [
    "Een aanvraag ligt een dag in de mailbox, omdat niemand tijd had om hem na te lopen.",
    "Er ontbreekt een nummer of bijlage, dus mailen jullie twee keer heen en weer.",
    "Wat nog openstaat, zit in iemands hoofd of in een Excel die niet bij is.",
  ] as [string, string, string],
  recognize: {
    h2: "Herken je dit?",
    costLine: "Elke onvolledige aanvraag betekent terugmailen, wachten en opnieuw beginnen. Ondertussen ligt de offerte stil en mailt de klant een tweede keer. Tel eens hoeveel aanvragen er gisteren niet compleet waren: daar zit de tijd die je team terugkrijgt.",
  },
  /** Status quo (M2): de antwoorden komen uit faq.ts (zelfde tekst als de FAQ-items). */
  alternatives: {
    title: "Waarom niet gewoon…",
    items: [
      { lead: "…iemand extra aannemen?", faqId: "aannemen" },
      { lead: "…ChatGPT of Copilot gebruiken?", faqId: "chatgpt" },
      { lead: "…een module van ons ERP?", faqId: "erp-module" },
    ] as { lead: string; faqId: FaqId }[],
  },
  /** Waarom nu (M3). De enige bronclaim op de site: één plek, met link. */
  whyNow: {
    text: "Extra mensen vinden is lastig: volgens UWV is de vraag naar personeel in de groothandel nog altijd groter dan het aanbod, ook voor commercieel medewerkers binnendienst en klantenservice.",
    sourceLabel: "Bron: UWV, Personeelstekort groothandel blijft, aantal vacatures daalt",
    sourceUrl: "https://www.uwv.nl/nl/arbeidsmarktinformatie/sector/detail-groothandel/personeelstekort-blijft-aantal-vacatures-daalt",
  },
  /** Onderscheid (M11): intro onder de H2 van "Wat we bouwen". */
  difference: "Geen losse AI-tool en geen nieuw systeem. Wij richten één terugkerend proces in, van binnenkomende aanvraag tot opvolging, naast de mailbox en het pakket dat jullie al hebben. Jullie team keurt goed wat de deur uitgaat, tenzij we samen iets anders hebben afgesproken en getest. Wij beheren het daarna en breiden uit als het werkt.",
  fits: {
    points: [
      "Werkt vanuit jullie mailbox, bijvoorbeeld Outlook of Gmail.",
      "Leest Excel-lijsten, pdf's en foto's die klanten nu al sturen.",
      "Met jullie pakket, zoals Exact, AFAS, Business Central of SAP Business One, koppelen we waar dat kan. Anders werken we via export of Excel; dat zien jullie terug in de analyse.",
      "Jullie medewerker houdt de laatste stap: controleren en versturen.",
    ],
    needTitle: "Wat we nodig hebben om te starten",
    need: [
      "Voorbeelden van aanvragen uit de afgelopen weken",
      "Toegang tot de mailbox of een doorstuuradres",
      "Eén persoon die beslist en meedenkt",
    ],
  },
  pricing: { h2: "Beginnen, beheren, uitbreiden.", link: "Vergelijk de pakketten" },
  qualifier: {
    h2: "Voor wie dit werkt (en voor wie niet)",
    fitTitle: "Past goed",
    fit: [
      "10‑75 medewerkers, met minstens twee mensen die dit werk doen",
      "Aanvragen, claims of meldingen komen binnen per mail, als pdf of als Excel",
      "Er komt genoeg terug om te automatiseren",
      "Eén persoon die beslist en meedenkt",
      "Je wilt dat je team de concepten controleert",
    ],
    notFitTitle: "Past niet",
    notFit: [
      "Je zoekt een nieuw ERP of CRM",
      "Elke aanvraag is volledig anders",
      "Er is de eerste weken geen tijd om mee te kijken",
      "Je wilt dat het systeem zonder controle zelf beslist",
      "Het volume is erg laag",
    ],
    doubt: "Twijfel je? Dat bespreken we in 20 minuten, en als het niet past zeggen we dat.",
  },
  assurances: {
    points: [
      "Vaste prijs en vooraf afgesproken scope",
      "Externe acties beginnen met akkoord van jullie medewerker",
      "Jullie data blijft van jullie; toegang en bewaren leggen we vooraf vast",
      "Maandkosten starten pas na acceptatie",
    ],
  },
  about: {
    h2: "Praktisch gebouwd, samen met de mensen die ermee werken.",
    body: "Lead Velocity is opgericht door Bart Wilbrink. We combineren commerciële ervaring, automatisering en het bruikbaar maken van informatie. We beginnen bij het dagelijkse werk en bouwen van daaruit een systeem dat je team kan gebruiken.",
    cta: "Over Lead Velocity",
  },
  faqTitle: "Vragen, beantwoord.",
  /** Max 8 (C9). aannemen/chatgpt/erp-module staan al in "Waarom niet gewoon…"; software, zelfstandig en maandelijks staan op /prijzen en de doelgroeppagina's. */
  faqIds: ["fouten", "rommelig", "inzet", "doorlooptijd", "mensen", "ai", "kosten", "loont"] as const,
  closing: {
    h2: "Hoeveel aanvragen waren gisteren niet compleet?",
    body: "In 20 minuten kijken we samen of automatiseren bij jullie loont. Past het niet, dan zeggen we dat ook.",
    pickLabel: "Of kies je situatie:",
  },
  build: {
    h2: "Wat we voor jullie bouwen.",
  },
  showcase: {
    h2: "Zo ziet het eruit.",
    intro: "Illustratieve demo's met fictieve gegevens. Elk voorbeeld laat zien wat binnenkomt, wat we voorbereiden en wat jullie team beslist.",
    cta: "Bekijk het voorbeeld",
    allLink: "Bekijk alle voorbeelden",
  },
  aboutLine: { text: "Lead Velocity is opgericht door Bart Wilbrink.", link: "Over ons" },
};

export const buildH2For = (audience?: string) => (audience ? `Wat we voor ${audience} bouwen.` : home.build.h2);
export const categoryHero = (audience: string) => `AI-partner voor ${audience}`;
export const categoryPricingTitle = "Een passende start, met ruimte om uit te breiden.";
/** Linktekst onder een demo op /voorbeelden naar de bijbehorende doelgroeppagina. */
export const audienceLink = (audience: string) => `Voor ${audience}`;
export const categoryFaqTitle = "Wat je waarschijnlijk wilt weten.";

/** Vaste labels op de doelgroeppagina's (CategoryPage). */
export const categoryPage = {
  /** Tweede knop in de hero: naar alle voorbeelden, met de demo van deze doelgroep voorop. */
  allExamples: home.showcase.allLink,
  subsegmentsLabel: "Bijvoorbeeld:",
  decidesLabel: "Jullie team beslist:",
  /** Sectie Voorbeelden (onder de hero staat de demo al): de stappen als strook en een verwijzing naar de voorbeeldanalyse. */
  flowTitle: "Zo loopt het van aanvraag tot actie",
  flowIntro: "De stappen uit de demo hierboven, op een rij. Jullie team doet de review; daarna staat de volgende stap klaar.",
  flowLabel: "Stappen van aanvraag tot actie",
  examplesLink: "Bekijk alle voorbeelden",
  fitLabel: "Passend",
  measuresLabel: "Wat we meten",
  notFitLabel: "Niet passend",
};

export const voorbeeldenPage = {
  seoTitle: "Voorbeelden | Lead Velocity",
  seoDescription: "Vier gelabelde voorbeelden met fictieve gegevens: van binnengekomen informatie via voorbereiding naar een volgende actie.",
  eyebrow: "Voorbeelden",
  h1: "Bekijk wat een oplossing concreet oplevert.",
  intro: "Vier illustratieve demo's met fictieve gegevens. Elk voorbeeld laat drie stappen zien: binnengekomen informatie, voorbereiding en de volgende actie.",
  /** Toegankelijke naam van de springbalk naar de vier doelgroepen. */
  jumpLabel: "Spring naar een doelgroep",
};

export const partnership = {
  h2: "We starten met één oplossing en bouwen samen verder.",
  weLabel: "Wat wij doen",
  youLabel: "Wat jullie doen",
  phases: [
    { title: "Adviesgesprek", we: "In 20 minuten kijken we welk werk steeds terugkomt en of een analyse zinvol is.", you: "Vertellen welk werk bij jullie steeds terugkomt." },
    { title: "Analyse en inrichting", we: `Analyse (${formatEuro(analysis.price)}, verrekenbaar binnen ${analysis.creditDays} dagen) met proceskaart, nulmeting en een vaste scope met prijs. Daarna richten we de oplossing in op jullie bronnen en testen we op de afgesproken criteria.`, you: "Voorbeelden en toegang aanleveren, twee gerichte werksessies, testen en accepteren." },
    { title: "Beheer", we: "Monitoring, incidentafhandeling, bronupdates, rapportage en kleine wijzigingen.", you: "Wijzigingen in proces of bronnen melden. De maandkosten starten pas na acceptatie." },
    { title: "Uitbreiden", we: "Een bewezen oplossing uitbreiden of de volgende oplossing erbij bouwen.", you: "Kiezen welk aangrenzend werk als volgende aan de beurt is." },
  ],
  assurancesTitle: "Waar je op kunt rekenen",
  assurances: home.assurances.points,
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
  analysisTitle: "Betaalde analyse",
  creditLine: (days: number) => `verrekenbaar binnen ${days} dagen`,
  /** Kop boven de pakketkaarten (alleen voor schermlezers; de H1 staat er direct boven). */
  packagesTitle: "Pakketten",
  eyebrow: "Prijzen",
  faqEyebrow: "Veelgestelde vragen",
  faqTitle: "Over kosten en scope.",
  /** M7: wat de analyse concreet oplevert, op eigen gegevens. */
  analysisBody: `In de analyse brengen we één proces in kaart en meten we op een steekproef van jullie eigen aanvragen. Je krijgt een proceskaart, een nulmeting, een input- en toegangscheck, een businesscase op jullie eigen cijfers en acceptatiecriteria, met daarna een vaste prijs en scope in het voorstel. Start de inrichting binnen ${analysis.creditDays} dagen, dan verrekenen we de analyse daarmee. Blijkt automatiseren niet te lonen, dan zeggen we dat. De analyse blijft van jullie, ook als je niet verder gaat.`,
  termsTitle: "Voorwaarden",
  terms: [
    "Prijzen zijn vanaf-prijzen, exclusief btw.",
    "De scope leggen we vooraf vast in het voorstel.",
    "De maandkosten starten na acceptatie.",
    "Een passende standaardoplossing kan doorgaans binnen 4–6 weken worden ingepland, na de analyse.",
  ],
  faqIds: ["kosten", "maandelijks", "uitbreiden", "loont", "oplevert"] as const,
};

export const samenwerken = {
  seoTitle: "Samenwerken | Lead Velocity",
  seoDescription: "Van gratis adviesgesprek via analyse en inrichting naar beheer en uitbreiden: zo werken we samen.",
  h1: "Wij bouwen het, wij beheren het, samen breiden we uit.",
  intro: "Een gebruikelijke start heeft één proceseigenaar en twee gerichte werksessies. Dat is een uitgangspunt, geen absoluut maximum voor elk project.",
  steps: [
    { title: "Adviesgesprek", output: "Een eerste beeld of er een haalbare eerste stap is.", client: "Een gesprek van 20 minuten over het werk dat terugkomt.", decision: "Is een analyse zinvol?" },
    { title: "Analyse", output: "Proceskaart, nulmeting, input- en toegangscheck, businesscase en acceptatiecriteria.", client: "Voorbeelden van het werk en toegang tot de relevante informatie.", decision: "Loont het om dit in te richten?" },
    { title: "Voorstel", output: "Vaste scope en prijs, met wat er wordt opgeleverd en wanneer de maanddienst start.", client: "Een eigenaar die het voorstel beoordeelt.", decision: "Akkoord op scope en prijs." },
    { title: "Inrichting", output: "De oplossing, ingericht op jullie bronnen en werkwijze.", client: "Twee gerichte werksessies en representatieve voorbeelden.", decision: "Is het prototype bruikbaar?" },
    { title: "Acceptatie", output: "Test met het team aan de hand van de afgesproken acceptatiecriteria.", client: "Gebruik en feedback van het team.", decision: "Voldoet de oplossing aan de criteria?" },
    { title: "Beheer", output: "Monitoring, incidentafhandeling, bronupdates, rapportage en kleine wijzigingen.", client: "Melden van wijzigingen in proces of bronnen.", decision: "Uitbreiden naar aangrenzend werk?" },
  ],
  /** Kop boven de vier fasen (alleen voor schermlezers; PartnerTrack zonder eigen kop, D8). */
  phasesTitle: "De vier fasen van de samenwerking",
  stepLabels: { output: "Wat wij opleveren", client: "Wat we van jullie nodig hebben", decision: "Beslismoment" },
  phaseSteps: [[0], [1, 2, 3, 4], [5], []] as number[][],
  expandTitle: "Uitbreiden",
  expandBody: "Werkt de eerste oplossing, dan breiden we die uit of bouwen we de volgende erbij. Dat is het pakket Opschalen.",
  needTitle: home.fits.needTitle,
  need: home.fits.need,
  faqIds: ["maandelijks", "uitbreiden", "kosten"] as const,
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
  seoTitle: "Plan een gratis adviesgesprek | Lead Velocity",
  seoDescription: "In 20 minuten bekijken we welk werk bij jullie steeds terugkomt en of automatiseren loont. Gratis en vrijblijvend.",
  eyebrow: "Gratis adviesgesprek",
  h1: "Plan een gratis adviesgesprek.",
  intro: "In 20 minuten bekijken we welk werk bij jullie steeds terugkomt, wat jullie huidige software al doet en of automatiseren loont. Gratis en vrijblijvend.",
  /** Linkerkolom (C1, D9). Geen reactietermijn tot Bart die vastlegt. */
  nextTitle: "Zo gaat het verder",
  nextSteps: [
    "We lezen je aanvraag en nemen contact op via je voorkeur, mail of telefoon, om een moment te plannen.",
    "In 20 minuten bespreken we één proces: wat binnenkomt, wat jullie software al doet en of automatiseren loont.",
    "Daarna weet je of een analyse zinvol is. Zo niet, dan zeggen we dat.",
    "Geen vervolgverplichting: je beslist zelf of je verder gaat.",
  ] as [string, string, string, string],
  founderLine: "Je spreekt de oprichter van Lead Velocity, geen verkoper.",
  /** Op mobiel: springlink van de intro naar het formulier (D9). */
  toForm: "Naar het formulier",
  formTitle: "Je aanvraag",
  phoneLabel: "Liever direct bellen?",
  form: {
    name: "Naam",
    company: "Bedrijf",
    email: "Zakelijk e-mailadres",
    category: "Categorie",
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
  submit: "Vraag het adviesgesprek aan",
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
  /** Voorbereiding tegen no-shows (C12): punten uit home.fits.need. Geen termijn, geen agenda. */
  prepareTitle: "Handig om klaar te hebben",
  prepare: home.fits.need,
  phoneLabel: "Liever direct bellen?",
  cta: "Bekijk een passend voorbeeld",
};
