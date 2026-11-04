import type { Demo, DemoId, NicheDemo, NicheDemoId } from "./types";

/** Label op elke demo (spec 2026-11-04 §6): voorbeelden heten "Voorbeeld", zonder "fictief"-taal. */
export const DEMO_LABEL = "Voorbeeld";
/** Zichtbare labels van de DemoStepper. */
export const demoLabels = {
  tabs: ["Ontvangen", "Voorbereid", "Volgende stap"],
  /** Stappen op /voorbeelden (DemoFlow). */
  flow: ["Binnengekomen", "Voorbereid", "Jullie team beslist"],
  next: ["Bekijk de voorbereiding", "Bekijk de volgende stap"],
  tablistSuffix: "in drie stappen",
  missingValue: "Ontbreekt",
  present: "Aanwezig",
  missing: "Ontbreekt",
  source: "Bron:",
  status: "Status:",
  teamDecides: "Jullie team beslist: ",
  cta: "Bekijk of dit bij jullie past",
} as const;

export const DEMO_CLOSING = "Dit voorbeeld laat de werkwijze zien. De inrichting en uitkomst hangen af van jullie proces en gegevens.";

/**
 * Voorbeelden op /voorbeelden (spec 2026-11-04 §5, §9): breed MKB, één per oplossing in de bento op de homepage.
 * Voorbeeldbedrijven, geen resultaatcijfers. Elk voorbeeld heeft een ontbrekend gegeven dat het team aanvult.
 */
export const demos: Demo[] = [
  {
    id: "offerte",
    title: "Offerteaanvraag uit de mail",
    input: {
      channel: "E-mail met Excel-bijlage",
      from: "inkoop@voorbeeldbedrijf-a.nl",
      subject: "Aanvraag offerte",
      body: "Graag een offerte voor 12 stuks artikel X en 4 stuks artikel Y. Zie de bijgevoegde lijst.",
      fields: [
        { label: "Klant", value: "Voorbeeldbedrijf A" },
        { label: "Artikelen", value: "Artikel X, artikel Y" },
        { label: "Aantallen", value: "12 en 4 stuks" },
        { label: "Gewenste leverdatum", value: null },
      ],
    },
    prepared: {
      summary: "Aanvraag van Voorbeeldbedrijf A voor twee artikelen, als conceptofferte klaargezet in jullie systeem.",
      present: ["Klant herkend in het klantenbestand", "Artikelen en aantallen uit de bijlage overgenomen"],
      missing: ["Gewenste leverdatum"],
    },
    next: {
      conceptTitle: "Conceptvraag aan de klant",
      concept: "Bedankt voor je aanvraag. Op welke datum wil je de artikelen ontvangen? Dan maken we de offerte compleet.",
      status: "Wacht op controle door de binnendienst",
      teamDecides: "Prijs, alternatieven en leverdatum blijven bij jullie binnendienst.",
    },
    evidence: "illustrative",
  },
  {
    id: "klantvraag",
    title: "Klantvraag over een verkeerde levering",
    input: {
      channel: "E-mail van een zakelijke klant",
      from: "inkoop@voorbeeldbedrijf-b.nl",
      subject: "Verkeerd artikel geleverd",
      body: "Vandaag is er een verkeerd artikel bij ons afgeleverd. Hoe gaat het omruilen, en moeten we het zelf terugsturen?",
      fields: [
        { label: "Klant", value: "Voorbeeldbedrijf B" },
        { label: "Onderwerp", value: "Verkeerd artikel geleverd" },
        { label: "Ordernummer of pakbon", value: null },
      ],
    },
    prepared: {
      summary: "Een vraag die vaker binnenkomt: wat er gebeurt bij een verkeerde levering. Het antwoord komt uit jullie eigen leveringsvoorwaarden.",
      present: ["Klant herkend", "Werkwijze bij verkeerde leveringen gevonden"],
      missing: ["Ordernummer of pakbonnummer"],
      source: "Leveringsvoorwaarden van jullie bedrijf",
    },
    next: {
      conceptTitle: "Conceptantwoord",
      concept: "Vervelend dat er een verkeerd artikel is geleverd. Wil je het ordernummer of pakbonnummer sturen? Dan kijkt onze binnendienst naar een oplossing en laat je weten hoe het verder gaat.",
      status: "Wacht op goedkeuring door de binnendienst",
      teamDecides: "Omruilen of crediteren, en het contact met de klant, beslist jullie binnendienst.",
    },
    evidence: "illustrative",
  },
  {
    id: "opvolging",
    title: "Offerte zonder reactie",
    input: {
      channel: "Offertelijst in Excel en de mailbox",
      from: "Offertelijst binnendienst",
      subject: "Openstaande offertes",
      body: "Offerte aan Voorbeeldbedrijf C, twee weken geleden verstuurd. Nog geen reactie, en nog niet nagebeld.",
      fields: [
        { label: "Klant", value: "Voorbeeldbedrijf C" },
        { label: "Offerte", value: "Verstuurd" },
        { label: "Contactpersoon", value: "Inkoper" },
        { label: "Reactie klant", value: null },
      ],
    },
    prepared: {
      summary: "De offerte aan Voorbeeldbedrijf C staat open en komt terug op de lijst van vandaag.",
      present: ["Offerte en contactpersoon gevonden", "Verzenddatum uit de mailbox"],
      missing: ["Reactie van de klant"],
    },
    next: {
      conceptTitle: "Conceptmail om op te volgen",
      concept: "Twee weken geleden stuurden we je onze offerte. Heb je nog vragen, of wil je dat we iets aanpassen? Bel of mail gerust.",
      status: "Op de lijst van vandaag, wacht op de verkoper",
      teamDecides: "Of en hoe er wordt opgevolgd, en eventuele aanpassingen in de offerte, beslist jullie verkoper.",
    },
    evidence: "illustrative",
  },
  {
    id: "rapportage",
    title: "Weekoverzicht uit meerdere bronnen",
    input: {
      channel: "Exports uit ERP en webshop, plus een Excel-lijst",
      from: "ERP, webshop en buitendienst",
      subject: "Weekoverzicht verkoop",
      body: "Elke maandag worden de orders uit het ERP, de webshop en de lijst van de buitendienst met de hand samengevoegd tot één overzicht.",
      fields: [
        { label: "Orders ERP", value: "Export aanwezig" },
        { label: "Orders webshop", value: "Export aanwezig" },
        { label: "Lijst buitendienst", value: null },
      ],
    },
    prepared: {
      summary: "Orders uit ERP en webshop samengevoegd in één weekoverzicht, per klant en per artikelgroep.",
      present: ["ERP-export ingelezen", "Webshoporders ingelezen"],
      missing: ["Lijst van de buitendienst voor deze week"],
    },
    next: {
      conceptTitle: "Concept van het weekoverzicht",
      concept: "Het overzicht staat klaar, nog zonder de buitendienst. Zodra die lijst binnen is, wordt het aangevuld en kan het naar de directie.",
      status: "Wacht op controle door de administratie",
      teamDecides: "Welke cijfers meetellen en wat er met het overzicht gebeurt, bepaalt jullie team.",
    },
    evidence: "illustrative",
  },
  {
    id: "planning",
    title: "Servicemelding inplannen",
    input: {
      channel: "E-mail van een klant",
      from: "facilitair@voorbeeldbedrijf-d.nl",
      subject: "Storing koelcel",
      body: "Onze koelcel geeft een foutmelding. Kan er deze week iemand langskomen?",
      fields: [
        { label: "Klant", value: "Voorbeeldbedrijf D" },
        { label: "Melding", value: "Foutmelding koelcel" },
        { label: "Locatie", value: "Hoofdvestiging" },
        { label: "Type en serienummer", value: null },
      ],
    },
    prepared: {
      summary: "Melding van Voorbeeldbedrijf D, met een voorstel voor monteur en moment op basis van de planning.",
      present: ["Klant en locatie herkend", "Monteur in de regio met ruimte in de planning"],
      missing: ["Type en serienummer van de koelcel"],
    },
    next: {
      conceptTitle: "Voorstel voor de planner",
      concept: "Donderdagochtend inplannen bij de monteur in deze regio. Eerst type en serienummer opvragen, zodat de juiste onderdelen mee kunnen.",
      status: "Wacht op akkoord van de planner",
      teamDecides: "Prioriteit, monteur en het definitieve moment beslist jullie planner.",
    },
    evidence: "illustrative",
  },
];

export function demoById(id: DemoId): Demo | undefined {
  return demos.find((d) => d.id === id);
}

/** Oude demo-id's (doelgroep- en campagnepagina's, `?demo=` in oude links) → het best passende voorbeeld op /voorbeelden. */
export const nicheDemoToExample: Record<NicheDemoId, DemoId> = {
  "offerte-intake": "offerte",
  aftersales: "klantvraag",
  "service-intake": "planning",
  "project-intake": "offerte",
};

/** Demo's op de oude doelgroep- en campagnepagina's (buiten het menu, noindex). */
export const nicheDemos: NicheDemo[] = [
  {
    id: "offerte-intake",
    title: "Offerteaanvraag",
    categoryId: "groothandels",
    input: {
      channel: "E-mail met Excel-bijlage",
      from: "inkoop@voorbeeldbedrijf-a.nl",
      subject: "Aanvraag offerte",
      body: "Graag een offerte voor 12 stuks productreferentie X. Zie bijgevoegde lijst.",
      fields: [
        { label: "Klant", value: "Voorbeeldbedrijf A" },
        { label: "Product", value: "Productreferentie X" },
        { label: "Aantal", value: "12 stuks" },
        { label: "Gewenst moment", value: null },
      ],
    },
    prepared: {
      summary: "Aanvraag van Voorbeeldbedrijf A voor 12 stuks productreferentie X.",
      present: ["Klant herkend", "Productreferentie en aantal overgenomen"],
      missing: ["Gewenst moment van levering"],
    },
    next: {
      conceptTitle: "Conceptvraag aan de klant",
      concept: "Bedankt voor je aanvraag. Op welk moment wil je de 12 stuks productreferentie X ontvangen? Dan maken we de offerte compleet.",
      status: "Wacht op medewerkerreview",
      teamDecides: "Product, alternatief, prijs en leverdatum blijven bij je binnendienst.",
    },
    evidence: "illustrative",
  },
  {
    id: "aftersales",
    title: "Garantieclaim van een dealer",
    categoryId: "importeurs-distributeurs",
    input: {
      channel: "E-mail van dealer",
      from: "service@voorbeelddealer-b.nl",
      subject: "Garantieclaim Demo-100",
      body: "Klant meldt een defect aan een Demo-100. Serienummer staat hieronder.",
      fields: [
        { label: "Dealer", value: "Voorbeelddealer B" },
        { label: "Model", value: "Demo-100" },
        { label: "Serienummer", value: "Aanwezig" },
        { label: "Aankoopbewijs", value: null },
      ],
    },
    prepared: {
      summary: "Claim van Voorbeelddealer B voor een Demo-100, gecontroleerd op de dossiervereisten.",
      present: ["Dealer herkend", "Model en serienummer aanwezig"],
      missing: ["Aankoopbewijs"],
      source: "Dossiervereisten van de importeur",
    },
    next: {
      conceptTitle: "Conceptvraag aan de dealer",
      concept: "Om de claim voor de Demo-100 te kunnen beoordelen hebben we nog het aankoopbewijs nodig. Wil je dat meesturen?",
      status: "Wacht op medewerkerreview",
      teamDecides: "Het besluit over garantie en compensatie blijft bij je aftersalesteam.",
    },
    evidence: "illustrative",
  },
  {
    id: "service-intake",
    title: "Servicemelding",
    categoryId: "service-onderhoud",
    input: {
      channel: "Webformulier",
      from: "Klant via servicepagina",
      subject: "Machine start niet",
      body: "Onze machine start niet meer sinds vanochtend. Locatie: hoofdvestiging.",
      fields: [
        { label: "Klacht", value: "Machine start niet" },
        { label: "Locatie", value: "Hoofdvestiging" },
        { label: "Machine-identificatie", value: null },
      ],
    },
    prepared: {
      summary: "Melding: machine start niet, op de hoofdvestiging van de klant.",
      present: ["Klachtomschrijving", "Locatie"],
      missing: ["Type en serienummer van de machine"],
    },
    next: {
      conceptTitle: "Conceptvraag aan de melder",
      concept: "Wil je het type en serienummer van de machine doorgeven? Die staan meestal op het typeplaatje. Dan kan ons team de melding direct oppakken.",
      status: "Wacht op medewerkerreview",
      teamDecides: "Diagnose, veiligheid, reparatie-instructies, contractdekking en planning blijven bij je servicedesk.",
    },
    evidence: "illustrative",
  },
  {
    id: "project-intake",
    title: "Projectaanvraag",
    categoryId: "maatwerk-montage",
    input: {
      channel: "Aanvraagformulier met foto's",
      from: "Particuliere of zakelijke aanvrager",
      subject: "Aanvraag nieuwe overheaddeur",
      body: "We willen een nieuwe overheaddeur. Foto's van de huidige situatie zijn bijgevoegd.",
      fields: [
        { label: "Type werk", value: "Nieuwe overheaddeur" },
        { label: "Foto's", value: "Genoemd in aanvraag" },
        { label: "Projectadres", value: null },
      ],
    },
    prepared: {
      summary: "Aanvraag voor een nieuwe overheaddeur, met foto's van de huidige situatie.",
      present: ["Type werk beschreven", "Foto's genoemd"],
      missing: ["Projectadres"],
    },
    next: {
      conceptTitle: "Voorstel voor de volgende stap",
      concept: "Vraag het projectadres op en plan daarna een gesprek of opname in.",
      status: "Wacht op medewerkerreview",
      teamDecides: "Inmeting, calculatie, prijs en technische haalbaarheid blijven bij je team.",
    },
    evidence: "illustrative",
  },
];

export function nicheDemoById(id: NicheDemoId): NicheDemo | undefined {
  return nicheDemos.find((d) => d.id === id);
}
