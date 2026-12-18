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
  seoTitle: "AI-implementatiepartner voor het mkb | Lead Velocity",
  seoDescription: "Meer gedaan krijgen met hetzelfde team. Wij bouwen en beheren AI voor het MKB: meer tijd voor verkoop en meer aanvragen verwerken. Gratis strategiegesprek en kort plan.",
  hero: {
    eyebrow: "AI-partner voor het MKB",
    h1: "Meer gedaan krijgen met hetzelfde team.",
    /** Regels van de H1, voor de onthulling per regel. */
    h1Lines: ["Meer gedaan krijgen", "met hetzelfde team."],
    sub: "Je verkopers zoeken uit wie ze moeten bellen. Je binnendienst neemt gegevens over uit mails en bijlagen. Wij bouwen en beheren AI die dat voorwerk doet, zodat je team meer tijd heeft voor klanten.",
    aside: "Van eerste contact tot verwerkte aanvraag. Gebouwd en beheerd.",
    /** Onder de primaire knop. */
    note: "20 minuten · vrijblijvend · daarna een kort plan",
    labels: ["Verkoop", "Aanvragen", "Beheer"],
    secondary: "Bekijk onze diensten",
    secondaryHref: "/diensten",
  },
  /** Direct bewijs onder de hero: Dome Auctions. Cijfers komen uit cases.ts (metrics), als bereik. */
  proof: {
    slug: "dome-auctions",
    eyebrow: "Klantcase · Dome Auctions",
    steps: [
      { label: "Het werk", text: "Elke veiling vraagt om andere kopers in andere landen, en de looptijd is kort. Die bedrijven vinden en in hun eigen taal benaderen kostte per veiling veel handwerk." },
      { label: "Wat wij voorbereiden", text: "Per veiling de passende bedrijven, mails per taal met een persoonlijke eerste zin, en reacties die vertaald terugkomen bij de juiste veiling." },
      { label: "Wat het team beslist", text: "Het team start de campagne, keurt de mailversies goed en bepaalt welke contacten worden doorgezet." },
    ],
    statsNote: "Bereik voor Dome Auctions, in meer dan een jaar",
    link: "Lees de case",
  },
  /** Strook onder de hero: alleen echte namen, als tekst (geen logo's zonder akkoord). */
  trust: {
    label: "Gebouwd voor en door",
  },
  /** Vier korte kaarten onder de namenstrook: de drie groepen diensten en het gratis plan als onderscheid. */
  highlights: {
    srTitle: "Wat we doen, in het kort",
    items: [
      { title: "Meer tijd voor verkoop", body: "Leads direct nabellen, offertes opvolgen en weten welke bedrijven je moet benaderen." },
      { title: "Meer aanvragen verwerken", body: "Mails, bijlagen, telefoon en WhatsApp: verwerkt, bevestigd en klaargezet voor je team." },
      { title: "Platformen, data en koppelingen", body: "Dashboards, koppelingen en eigen software waar dat werk op draait." },
      { title: "Eerst een gratis kort plan", body: "Na een gesprek van 20 minuten weet je welk werk eerst kan en wat het oplevert. Betalen begint pas bij het bouwen." },
    ],
  },
  intro: {
    eyebrow: "Herkenbaar?",
    h2: "Je weet dat je iets met AI moet. Maar waar begin je?",
    body: "Je medewerkers gebruiken misschien al ChatGPT en je hebt een paar tools geprobeerd. Ondertussen worden aanvragen nog met de hand verwerkt, zoekt je verkoopteam zelf uit wie interessant is en groeit de administratie mee met je bedrijf. Wij zoeken uit welke toepassing bij jou echt iets oplevert, en regelen de rest.",
    points: [
      "Aanvragen die uit mails en bijlagen worden overgetypt",
      "Verkopers die zelf uitzoeken wie ze moeten bellen",
      "Opvolging die blijft liggen omdat niemand tijd heeft",
      "Vragen die elke week terugkomen",
    ],
  },
  /** Twee ingangen (vervangt de vier gelijkwaardige oplossingen op de homepage; detailpagina's blijven). */
  /** "Wat we bouwen": de diensten per pijler, direct onder de hero (besluit 2026-12-17, storyline in kopersvragen). */
  services: {
    eyebrow: "Wat we voor je doen",
    h2: "AI-systemen voor het werk dat elke week terugkomt.",
    intro: "Elke dienst bouwen we rond één proces, testen we met je team en beheren we daarna. Kies waar je wilt beginnen.",
    link: "Alle diensten",
  },
  pillars: {
    eyebrow: "Waar we je mee helpen",
    h2: "Twee plekken waar je team tijd terugwint.",
    intro: "We beginnen altijd bij één proces dat elke week terugkomt.",
    items: [
      {
        id: "verkoop",
        title: "Meer tijd voor verkoop",
        body: "Welke bedrijven zijn nu interessant om te bellen? We verzamelen signalen, zoeken uit waarom een bedrijf past en zetten de volgende stap klaar in je CRM.",
        examples: ["Passende bedrijven vinden en beoordelen", "Signalen volgen, zoals vacatures en nieuws", "Internationaal benaderen, in de eigen taal", "De volgende stap klaar in je CRM"],
        proofLabel: "Gebouwd voor",
        caseSlugs: ["dome-auctions", "upply-jobs", "de-fotomeiden"],
        solution: "sales-gtm-intelligence",
        link: "Meer over verkoop",
      },
      {
        id: "aanvragen",
        title: "Meer aanvragen verwerken",
        body: "We halen gegevens uit mails en bijlagen, signaleren wat ontbreekt en zetten een concept klaar. Je binnendienst controleert de inhoud.",
        examples: ["Aanvragen en bijlagen uitlezen", "Ontbrekende gegevens signaleren", "Een conceptofferte of order klaarzetten", "Vragen die terugkomen beantwoorden, ook via WhatsApp"],
        proofLabel: "Zie het werken",
        caseSlugs: [],
        demoLink: "Bekijk de demo van offerte-intake",
        solution: "workflow-operations",
        link: "Meer over aanvragen",
      },
    ] as { id: string; title: string; body: string; examples: string[]; proofLabel: string; caseSlugs: string[]; demoLink?: string; solution: string; link: string }[],
    footnote: "Dashboards, WhatsApp-assistenten en eigen platformen bouwen we waar ze bij een van deze twee helpen.",
    allLink: "Alle oplossingen",
  },
  /** Interactieve demonstratie: voorbeeldgegevens, geen echte klant (label "Demonstratie"). */
  demo: {
    eyebrow: "Zo werkt het",
    h2: "Bekijk het werk, stap voor stap.",
    intro: "Kies een voorbeeld. Je ziet wat er binnenkomt, wat het systeem voorbereidt en wat je medewerker beslist.",
    label: "Demonstratie met voorbeeldgegevens",
    steps: { input: "Binnen", prep: "Voorbereid", check: "Bewust open gelaten", decide: "Je medewerker beslist" },
    cta: "Bespreek een voorbeeld als dit",
    items: [
      {
        id: "machine",
        tab: "Machinehandel",
        input: ["Gebruikte elektrische heftruck, 2,5 ton hefvermogen", "Bouwjaar 2019, 4.200 draaiuren", "Staat in Noord-Brabant"],
        prep: [
          "Kopersgroep 1: verhuurbedrijven voor intern transport in Nederland en België",
          "Kopersgroep 2: bouwmaterialengroothandels met een eigen magazijn",
          "Kopersgroep 3: handelaren in gebruikte heftrucks in Duitsland",
          "Per groep: waarom het past en een lijst bedrijven om te benaderen",
        ],
        check: "De staat van de accu en de masthoogte. Die controleert de verkoper voordat hij belt.",
        decide: "Welke groepen hij benadert, en het bericht per taal.",
        note: "Toepassing voor machinehandel. Geen resultaat van een klant.",
      },
      {
        id: "offerte",
        tab: "Offerte-intake",
        input: ["Mail: \"Graag een prijs voor onderstaande onderdelen\"", "Bijlage: lijst met 20 onderdelen, zonder artikelnummers"],
        prep: [
          "17 onderdelen gekoppeld aan het artikelbestand",
          "3 onderdelen niet eenduidig: maat of uitvoering ontbreekt",
          "Conceptofferte voor de 17 bekende regels",
          "Een gerichte vraag aan de klant over de 3 open regels",
        ],
        check: "Onbekende specificaties vult het systeem nooit zelf in. Die worden een vraag aan de klant.",
        decide: "Of de regels kloppen, wat er nog aangepast moet worden en wanneer de offerte de deur uitgaat.",
        note: "Voorbeeld van een offerte-intake. Geen resultaat van een klant.",
      },
      {
        id: "signaal",
        tab: "Commercieel signaal",
        input: ["Een installatiebedrijf plaatst drie vacatures voor servicemonteurs in vier weken", "Bron: eigen website en Indeed"],
        prep: [
          "Reden om contact te overwegen: ze groeien in service en hebben capaciteit nodig",
          "Past bij je klantprofiel: middelgroot, in je regio",
          "Concepttaak in je CRM: \"Bellen over capaciteit service\", met de bronnen erbij",
        ],
        check: "Het systeem belt en mailt niet zelf.",
        decide: "Of bellen nu zinvol is, en wat hij zegt.",
        note: "Voorbeeld van een commercieel signaal. Geen resultaat van een klant.",
      },
    ] as { id: "machine" | "offerte" | "signaal"; tab: string; input: string[]; prep: string[]; check: string; decide: string; note: string }[],
  },
  /** Eigen ondernemingen als onderscheid; geen persoonsnamen (besluit 2026-12-17). TourDex niet op de homepage. */
  ventures: {
    eyebrow: "Ook wij zijn ondernemers",
    h2: "We gebruiken het zelf, elke dag.",
    body: "Naast het werk voor klanten bouwen en draaien we eigen platformen voor werving en voor contact met medewerkers. We weten dus wat het vraagt om zo'n systeem na de lancering elke dag goed te laten werken. Die ervaring nemen we mee naar jouw bedrijf.",
    slugs: ["oozy", "hey-nilo"],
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
    h2: "Van eerste gesprek tot systeem dat draait.",
    intro: "Het gesprek en het korte plan zijn gratis. Betalen begint pas bij het bouwen.",
    items: [
      { title: "Bespreken", body: "Hoe vaak komt het werk voor, wie doet het en hoeveel tijd kost het? Daar gaat het gesprek van 20 minuten over." },
      { title: "Doorrekenen", body: "Wat kan er veranderen, welke kosten blijven en wanneer loont het? Dat zetten we in een kort plan." },
      { title: "Bouwen en testen", body: "Scope, vaste prijs en acceptatiecriteria liggen vooraf vast. We testen samen met de mensen die het werk doen." },
      { title: "Meten en beheren", body: "We vergelijken de uitkomst met de beginsituatie en spreken af wat we bewaken, verbeteren en apart offreren." },
    ],
    link: "Lees de aanpak",
  },
  /** Controle: de oude tagline verhuist hierheen (brief 2026-12-17). */
  whyLV: {
    eyebrow: "Je houdt de controle",
    h2: "AI doet het voorwerk. Jullie team beslist.",
    items: [
      { title: "Het systeem bereidt voor", body: "Het zoekt, leest en zet klaar. Wat de deur uitgaat, keurt een medewerker goed." },
      { title: "Vooraf afgesproken wat zelfstandig mag", body: "Wil je dat een stap zonder controle doorgaat, dan spreken we dat per stap af en testen we het eerst." },
      { title: "Wat onbekend is, blijft een vraag", body: "Ontbreekt er informatie, dan vraagt het systeem erom. Het vult niets zelf in." },
    ],
  },
  work: {
    eyebrow: "Resultaten",
    h2: "Wat we bouwden, voor klanten en voor onszelf.",
    intro: "Voor klanten en voor onszelf. Steeds bereidt het systeem voor en beslissen mensen.",
    /** Volgorde op de homepage (brief: commerciële relevantie). */
    slugs: ["upply-jobs", "de-fotomeiden", "hey-nilo", "oozy"],
    allLink: "Bekijk alle cases",
  },
  recognize: {
    h2: "Je team doet te veel werk dat slimmer kan.",
    intro: "Werk dat elke dag terugkomt, steeds op dezelfde manier. Precies daar begint het plan.",
    /** `icon`: sleutel voor het icoon in Home.tsx. */
    items: [
      { icon: "typen", text: "Aanvragen uit de mail overtypen in je systeem" },
      { icon: "bellen", text: "Offertes, leads en kandidaten die blijven liggen omdat niemand tijd heeft om op te volgen" },
      { icon: "excel", text: "Een Excel bijhouden die nooit helemaal klopt" },
      { icon: "vragen", text: "Steeds dezelfde vragen beantwoorden" },
    ] as { icon: RecognizeIcon; text: string }[],
  },
  steps: {
    h2: "Zo werkt het.",
    intro: "Vier stappen. Pas bij het bouwen ga je betalen.",
    freeLabel: "Gratis",
    items: [
      { title: "Gesprek", free: true, body: "In 20 minuten bespreken we welk herhalend werk je de meeste tijd kost." },
      { title: "Plan", free: true, body: "Daarna krijg je een kort plan: welk werk we eerst aanpakken, wat dat oplevert en wat de volgende stap is." },
      { title: "Bouwen", free: false, body: "Met een vaste scope en prijs vooraf richten we het in op je werkwijze, en je team test het. Een passende standaardoplossing kan doorgaans binnen 4–6 weken worden ingepland." },
      { title: "Beheer", free: false, body: "Na acceptatie beheren wij het en breiden we samen uit; pas dan starten de maandkosten." },
    ],
  },
  plan: {
    h2: "Na het gesprek: een kort plan.",
    intro: "Welk werk we eerst aanpakken, hoe we dat doen en wat de volgende stap is.",
    points: [
      "Gebaseerd op het werk dat je zelf noemt",
      "Eerst het werk dat het vaakst terugkomt",
      "Of het advies om het niet te doen, als het niet loont",
    ],
  },
  build: {
    h2: "Wat we voor je bouwen.",
    intro: "Vier soorten systemen. We beginnen steeds bij één proces dat elke week terugkomt.",
    tileLink: "Bekijk het voorbeeld",
    /** Homepage. De `tiles` hieronder zijn de vijf voorbeelden op /voorbeelden. */
    systems: [
      { id: "sales", object: "opvolging", title: "Sales en outreach", body: "Signalen, scores en conceptberichten, zodat je team weet wie nu interessant is en de eerste zin al klaarstaat.", link: "Bekijk de case van Upply Jobs", href: "/cases/upply-jobs" },
      { id: "werving", object: "klantvraag", title: "Werving en WhatsApp-assistenten", body: "Vragen beantwoorden en kandidaten opvolgen in het kanaal dat mensen toch al gebruiken. Het team ziet alles op één plek.", link: "Bekijk Oozy", href: "/cases/oozy" },
      { id: "aanvragen", object: "offerte", title: "Aanvragen en dossiers", body: "Mail en bijlagen uitgelezen en compleet klaargezet, zodat je team alleen controleert en aanvult.", link: "Bekijk het voorbeeld", href: "/voorbeelden#offerte" },
      { id: "platformen", object: "rapportage", title: "Dashboards en eigen platformen", body: "Cijfers uit verschillende bronnen in één overzicht, of een compleet eigen systeem als losse tools niet meer genoeg zijn.", link: "Bekijk het voorbeeld", href: "/voorbeelden#rapportage" },
    ] as { id: BuildSystemId; object: BuildTileId; title: string; body: string; link: string; href: string }[],
    tiles: [
      { id: "offerte", title: "Offertes en aanvragen", body: "Aanvragen uit mail en bijlagen uitgelezen en als concept klaargezet, zodat je team alleen controleert en aanvult." },
      { id: "klantvraag", title: "Klantvragen", body: "Vragen die steeds terugkomen krijgen een conceptantwoord uit je eigen informatie; je medewerker keurt het goed." },
      { id: "opvolging", title: "Opvolging", body: "Offertes en acties die blijven liggen, komen op tijd terug op de lijst." },
      { id: "rapportage", title: "Rapportages en overzicht", body: "Cijfers uit mailbox, Excel en ERP (via koppeling of export) in één overzicht, zonder knippen en plakken." },
      { id: "planning", title: "Planning", body: "Afspraken en inzet voorbereid op basis van wat er binnenkomt; je planner beslist." },
    ] as { id: BuildTileId; title: string; body: string }[],
    otherTitle: "Staat je werk er niet tussen?",
    otherBody: "Vaak lijkt het op een van deze voorbeelden. In het gesprek kijken we naar je eigen werk.",
  },
  /** Waarom bedrijven voor ons kiezen (naar de opbouw van nexus-ai.nl): vier redenen plus wat je altijd krijgt. Alleen claims die elders op de site staan. */
  why: {
    eyebrow: "Waarom Lead Velocity",
    h2: "Waarom bedrijven voor Lead Velocity kiezen.",
    intro: "Geen lang adviestraject vooraf, maar één proces dat werkt. Met een vaste prijs, en een team dat het daarna beheert.",
    points: [
      { title: "Eerst een plan, dan pas kosten", body: "Het strategiegesprek en het korte plan zijn gratis. Je weet welk werk eerst gaat en wat het oplevert, voordat je iets betaalt." },
      { title: "We bouwen ook voor onszelf", body: "Oozy, Hey Nilo en TourDex zijn onze eigen platformen. Daardoor weten we wat er nodig is om zoiets na de demo elke dag te laten draaien." },
      { title: "Gebouwd en in gebruik", body: "Outreach voor Dome Auctions, een laag bovenop Bullhorn voor Upply Jobs en ons recruitmentplatform Oozy draaien elke dag." },
      { title: "Bouwt op wat je al hebt", body: "CRM, ERP, mailbox of planningssysteem: we koppelen aan je bestaande software in plaats van alles te vervangen." },
    ],
    always: {
      title: "Wat je altijd krijgt",
      items: ["Vaste scope en prijs voordat we bouwen", "Testen met je eigen team vóór de oplevering", "Beheer en bijsturing na de livegang", "Code en data blijven van jou"],
    },
  },
  pricing: {
    eyebrow: "Samenwerken",
    h2: "Twee manieren om samen te werken, met een vaste prijs in het voorstel.",
    freeLine: "Het strategiegesprek en het plan zijn gratis.",
    link: "Hoe onze prijzen werken",
  },
  /** Twee vormen van samenwerken; bedragen uit pricing.ts (priceAnchor). */
  offer: [
    { id: "project", title: "Eén proces verbeteren", body: "Een afgebakende opdracht: we verbeteren één proces, met een vaste prijs vooraf, een test met je team en duidelijke afspraken over beheer.", priceKind: "anchor" as const },
    { id: "partner", title: "Een vaste AI-partner", body: "Na een eerste project kun je ons als vaste partner inzetten. We kiezen samen de volgende kansen, bouwen binnen een afgesproken capaciteit en beheren wat er draait. Uitbreidingen buiten die afspraak begroten we apart.", priceKind: "custom" as const },
  ],
  offerPrice: {
    anchorFrom: (setup: string) => `Projecten vanaf ${setup}`,
    anchorMonthly: (monthly: string) => `Beheer vanaf ${monthly} per maand, pas na acceptatie`,
    custom: "Maandbedrag op maat",
    customSub: "Afgestemd op de capaciteit die je nodig hebt",
    note: "Bedragen exclusief btw. Elke opdracht krijgt vooraf een voorstel met vaste scope en prijs. Verbruikskosten, zoals AI- of berichtkosten, staan in dat voorstel.",
  },
  faqEyebrow: "Vragen",
  faqTitle: "Vragen, beantwoord.",
  faqIds: ["kosten", "maandelijks", "software", "ai", "fouten", "inzet", "loont"] as const,
  closing: {
    h2: "Welk werk zou je morgen uit handen willen geven?",
    body: "Vertel ons welk werk elke week terugkomt. In 20 minuten kijken we of het de moeite waard is. Daarna krijg je een kort plan.",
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
  flowIntro: "De stappen uit de demo hierboven, op een rij. Je team doet de review; daarna staat de volgende stap klaar.",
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
  intro: "Vijf voorbeelden, steeds in drie stappen: wat binnenkomt, wat wij voorbereiden en wat je team beslist.",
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
  moreLinks: [
    { label: "Reken het door met de ROI-calculator", href: "/ai-roi-calculator" },
    { label: "Lees: wat kost AI-implementatie?", href: "/kennisbank/wat-kost-ai-implementatie" },
  ],
  seoDescription: `Projecten vanaf ${formatEuro(packages[0].setupFrom)}, beheer vanaf ${formatEuro(packages[0].monthlyFrom)} per maand, exclusief btw. Elke opdracht krijgt vooraf een vaste prijs. Het strategiegesprek en het plan zijn gratis.`,
  h1: "Een vaste prijs per opdracht, vooraf afgesproken.",
  intro: "Geen twee processen zijn gelijk, dus we werken niet met een prijslijst. Na het gesprek en het plan krijg je een voorstel met vaste scope en prijs. Je betaalt eenmalig voor het bouwen en daarna maandelijks voor het beheer, pas na acceptatie.",
  /** Wat de prijs van een opdracht bepaalt (vervangt de pakkettabel, besluit 2026-12-17). */
  driversTitle: "Wat de prijs bepaalt",
  driversIntro: "In het voorstel zie je per onderdeel waar de prijs vandaan komt.",
  drivers: [
    { title: "Hoeveel stappen het proces heeft", body: "Eén bron uitlezen en een concept klaarzetten is minder werk dan een proces van intake tot opvolging." },
    { title: "Welke systemen we koppelen", body: "Een CRM of mailbox met een goede koppeling is snel aangesloten. Oudere of eigen software vraagt meer." },
    { title: "Hoeveel controle er nodig is", body: "Waar fouten duur zijn, bouwen we meer controlemomenten en testen we op meer voorbeelden." },
    { title: "Hoeveel beheer er nodig is", body: "Het maandbedrag hangt af van volume, het aantal bronnen en hoe vaak er iets verandert." },
  ],
  setupLabel: "Inrichting vanaf",
  monthlyLabel: "Beheer per maand vanaf",
  matrixTitle: "Pakketten vergeleken",
  managementTitle: "Inbegrepen in het beheer",
  extraTitle: "Wat niet inbegrepen is",
  /** M10: waarom wij niet de goedkoopste losse tool zijn. */
  notATool: "Je betaalt niet voor een losse tool, maar voor een oplossing die getest is op je voorbeelden en daarna door ons wordt beheerd.",
  /** Bovenaan /prijzen (spec §3, §5): het gesprek en het plan kosten niets. */
  freeLine: "Het strategiegesprek en het plan zijn gratis. Betalen begint pas bij het bouwen.",
  freeCard: {
    title: "Gratis: strategiegesprek + kort plan",
    body: "In 20 minuten kijken we welk werk bij jou steeds terugkomt. Daarna krijg je een kort plan met wat we eerst aanpakken en wat dat ongeveer kost.",
  },
  /** Kop boven de pakketkaarten (alleen voor schermlezers; de H1 staat er direct boven). */
  packagesTitle: "Pakketten",
  eyebrow: "Prijzen",
  faqEyebrow: "Veelgestelde vragen",
  faqTitle: "Over kosten en scope.",
  termsTitle: "Voorwaarden",
  termsIntro: "Zo werken we, bij elke opdracht.",
  terms: [
    "Bedragen zijn vanaf-bedragen, exclusief btw.",
    "De scope leggen we vooraf vast in het voorstel.",
    "De maandkosten starten na acceptatie.",
    "Een passende standaardoplossing kan doorgaans binnen 4–6 weken worden ingepland. De exacte planning staat in het voorstel.",
  ],
  faqIds: ["kosten", "maandelijks", "uitbreiden", "loont", "oplevert"] as const,
};

/**
 * /aanpak (spec 2026-11-04 §5): gesprek → plan → bouwen → beheer, met per fase wat wij en wat jij doet.
 */
export const aanpakPage = {
  seoTitle: "AI implementeren in het MKB: onze aanpak | Lead Velocity",
  seoDescription: "Van gratis strategiegesprek en kort plan naar bouwen en beheer: per stap wat wij doen en wat jij doet. Betalen begint pas bij het bouwen.",
  eyebrow: "Aanpak",
  h1: "Eerst een plan. Daarna bouwen en beheren we het.",
  intro: "Vier stappen, met per stap duidelijk wat wij doen en wat jij doet. Het gesprek en het plan zijn gratis; betalen begint pas bij het bouwen.",
  phasesTitle: "Vier stappen, van gesprek tot beheer",
  weLabel: "Wat wij doen",
  youLabel: "Wat jij doet",
  decisionLabel: "Daarna beslis jij",
  freeLabel: "Gratis",
  phases: [
    {
      title: "Gesprek",
      free: true,
      we: "In 20 minuten kijken we welk herhalend werk bij je tijd kost, wat je software al doet en waar AI kan helpen.",
      you: "Vertellen welk werk bij jou steeds terugkomt. Voorbereiden hoeft niet.",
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
      we: "We maken een voorstel met vaste scope en prijs. Daarna richten we de oplossing in op je bronnen en werkwijze, en testen we op de afgesproken criteria.",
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
  planIntro: "Na het gesprek krijg je een kort plan. Concreet, op basis van het werk dat je zelf noemt, en zonder beloofde percentages.",
  planPoints: [
    { title: "Welk werk we eerst aanpakken", body: "Het werk dat het vaakst terugkomt en waar de gegevens al digitaal binnenkomen." },
    { title: "Wat het oplevert", body: "In woorden: wat je team niet meer hoeft te doen en wat het nog wel controleert." },
    { title: "Wat de volgende stap is", body: "Wat we zouden bouwen en in welke orde van grootte de prijs ligt. Of dat we het afraden." },
    { title: "Het plan is van jou", body: "Ook als je niet met ons verdergaat. Gebruik het intern of leg het voor aan je eigen IT-partner." },
  ],
  planNote: "Het plan is gratis. Je beslist zelf of je verder gaat.",
  managementTitle: "Wat beheer inhoudt",
  managementIntro: "Na de acceptatie beheren wij de oplossing. We houden die in de gaten en passen die aan als je werk verandert.",
  managementStart: "De maandkosten starten pas na acceptatie.",
  expandTitle: "Uitbreiden",
  expandBody: "Meer volume of kanalen: dat is het pakket Opschalen. Een nieuw proces krijgt een eigen scope en prijs.",
  pricingLink: "Hoe onze prijzen werken",
  /** Selectie uit CLAUDE.md §5; laat de lezer zelf zien of een gesprek zinvol is. */
  fit: {
    title: "Past dit bij jou?",
    intro: "Lees dit eerst. Dan weet je in een minuut of een gesprek zinvol is.",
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
      "Je alleen een losse tool of licentie zoekt",
    ],
    notDoLabel: "Wat we niet doen",
    notDo: [
      "Bouwen voordat scope en prijs vastliggen",
      "Vooraf besparingspercentages beloven",
      "Je software vervangen als dat niet nodig is",
    ],
  },
  /** Maakt de FAQ-argumenten (chatgpt, erp-module, aannemen) naast elkaar leesbaar. */
  compare: {
    title: "Wat past bij je werk?",
    intro: "Soms is iets anders beter. Dat zeggen we dan ook.",
    rowLabel: "Vergelijking",
    columns: ["Losse AI-tool", "ERP-module", "Iemand erbij", "Lead Velocity"],
    rows: [
      { label: "Goed voor", cells: ["Eén mail of tekst per keer", "Nette orders in dat ene pakket", "Werk waar mensen het verschil maken", "Terugkerend werk uit mail, pdf en Excel"] },
      { label: "Kent je werk", cells: ["Alleen wat iemand erin plakt", "Wat in het pakket staat", "Na het inwerken", "Ingericht op je bronnen en werkwijze"] },
      { label: "Houdt bij wat openstaat", cells: ["Nee", "Binnen het pakket", "Zolang die persoon het bijhoudt", "Ja, in één overzicht"] },
      { label: "Wie beheert het", cells: ["Iedere medewerker zelf", "Je leverancier", "Jij zelf", "Wij, na acceptatie"] },
      { label: "Als het stopt", cells: ["Ieders eigen werkwijze verdwijnt", "Het blijft bij het pakket", "De kennis vertrekt met die persoon", "Code en data blijven van jou"] },
    ],
  },
  faqTitle: "Vragen over de aanpak.",
  faqIds: ["inzet", "kosten", "maandelijks", "eigendom", "stoppen", "fouten", "doorlooptijd", "uitbreiden"] as const,
};

/** /contact: de directe routes; het gratis gesprek blijft de hoofdingang. */
export const contactPage = {
  seoTitle: "Contact: AI-bureau in Amsterdam | Lead Velocity",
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
  h1: "Je data, je systeem, jouw controle.",
  intro: "Wat wij bouwen werkt met je gegevens. Hier staat hoe we daarmee omgaan, en ook wat we niet hebben.",
  sections: [
    { title: "Eigendom", body: "De code en je data zijn eigendom van je bedrijf. Stop je met het beheer, dan dragen we ze over met de uitleg die nodig is om verder te gaan." },
    { title: "Wat het systeem zelf mag", body: "We beginnen met voorbereiden: het systeem zet concepten klaar en je medewerker keurt ze goed. Wat zelfstandig mag, spreken we per proces af en testen we eerst." },
    { title: "Welke gegevens we gebruiken", body: "Alleen de gegevens die nodig zijn voor het afgesproken proces. Toegang, verwerking en bewaartermijnen leggen we per inrichting vast." },
    { title: "Welke AI-diensten we gebruiken", body: "In het voorstel staat welke dienst we gebruiken en waar de gegevens worden verwerkt. We werken met zakelijke diensten die je gegevens niet gebruiken om modellen te trainen." },
    { title: "Verwerkersovereenkomst", body: "Verwerken we persoonsgegevens namens jou, dan leggen we dat vast in een verwerkersovereenkomst." },
    { title: "Wat we niet hebben", body: "We hebben geen ISO 27001-certificering. Stel je daar eisen aan, bespreek het dan in het gesprek. Dan kijken we samen of het past." },
  ],
  faqTitle: "Vragen over veiligheid.",
  faqIds: ["veilig", "ai", "fouten", "eigendom", "stoppen"] as const,
};

export const over = {
  seoTitle: "Over Lead Velocity: AI-bureau uit Amsterdam",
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
  seoDescription: "In 20 minuten bekijken we welk herhalend werk bij je tijd kost en waar AI helpt. Daarna krijg je een kort plan. Gratis en vrijblijvend.",
  eyebrow: "Gratis strategiegesprek + kort plan",
  h1: "Plan je gratis strategiegesprek.",
  intro: "In 20 minuten bekijken we welk werk bij jou steeds terugkomt en waar AI tijd kan schelen. Daarna krijg je een kort plan: wat we eerst aanpakken, wat het oplevert en wat de volgende stap is. Gratis en vrijblijvend.",
  /** Linkerkolom (C1, D9). Geen reactietermijn tot Bart die vastlegt. */
  nextTitle: "Zo gaat het verder",
  nextSteps: [
    "We lezen je aanvraag en nemen contact op via je voorkeur, mail of telefoon, om een moment te plannen.",
    "Een gesprek van 20 minuten over welk werk steeds terugkomt, wat je software al doet en waar AI helpt.",
    "Daarna ontvang je een kort plan: welk werk we eerst aanpakken, wat dat oplevert en wat de volgende stap is.",
    "Geen vervolgverplichting. Het gesprek en het plan zijn gratis; je beslist zelf of je verder gaat.",
  ] as [string, string, string, string],
  founderLine: "Je spreekt een strateeg van Lead Velocity.",
  /** Alternatief voor het formulier: direct een moment kiezen (contact.calendarUrl). */
  calendarLine: "Liever meteen een moment kiezen?",
  calendarLink: "Open de agenda",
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
    work: "Welk werk kost je team iedere week tijd?",
    workPlaceholder: "Bijvoorbeeld: offerteaanvragen komen per mail binnen met een lijst in de bijlage, en we typen alles over in ons systeem.",
    /** Invulhulp als de bezoeker vanuit een demo op de homepage komt (?source=demo_<id>). Bewerkbaar. */
    demoPrefill: {
      machine: "We willen sneller kopers vinden voor machines die we op voorraad hebben.",
      offerte: "Offerteaanvragen komen per mail binnen met een lijst in de bijlage, en we typen alles over.",
      signaal: "Ons verkoopteam zoekt zelf uit welke bedrijven nu interessant zijn om te bellen.",
    } as Record<string, string>,
    /** Invulhulp vanaf een dienstpagina; {dienst} = naam van de dienst. */
    servicePrefill: "Interesse in: {dienst}. Bij ons gaat het om ",
    workHelp: "Eén of twee zinnen is genoeg. De rest bespreken we in het gesprek.",
    preference: "Contactvoorkeur",
    preferenceEmail: "E-mail",
    preferenceCall: "Bel mij",
    phone: "Telefoon",
    more: "Liever gebeld, of meer context geven? (optioneel)",
    frequency: "Hoe vaak komt het voor?",
    software: "Huidige software",
    /** Eigen meldingen: het gedeelde schema geeft hier alleen Engelse standaardteksten. */
    softwareError: "Houd het kort: maximaal 300 tekens.",
    frequencyError: "Kies een van de opties.",
  },
  submit: "Vraag een gesprek aan",
  submitting: "Bezig met versturen…",
  /** Onder de verzendknop (C7). */
  submitReassure: "We nemen contact met je op om een moment te plannen. Het gesprek staat vast zodra we samen een tijd hebben afgesproken. Geen vervolgverplichting.",
  privacy: "We gebruiken je gegevens om op deze aanvraag te reageren.",
  privacyLink: "Lees onze privacyverklaring.",
  error: "Je aanvraag is niet verstuurd. Probeer het opnieuw of mail ons.",
  calendar: "Kies direct een tijd",
};

export const bedanktPage = {
  seoTitle: "Bedankt | Lead Velocity",
  h1: "Bedankt, je aanvraag is ontvangen.",
  body: "Kies hieronder direct een moment in onze agenda. Doe je dat niet, dan nemen we contact op via je gekozen contactvoorkeur.",
  /** Agendaknop (contact.calendarUrl); geen termijn op de site. */
  calendarCta: "Kies direct een moment",
  prepare: "Handig, niet verplicht: één voorbeeld van het werk dat steeds terugkomt.",
  phoneLabel: "Liever direct bellen?",
  cta: "Bekijk een passend voorbeeld",
  /** Verwijzing naar het voorbeeldplan (Task 4): zo ziet het plan na het gesprek eruit. */
  planTitle: "Na het gesprek: een kort plan",
  planBody: "Het plan is van jou, ook als je niet met ons verdergaat. Bekijk alvast een voorbeeld.",
  planLink: "Bekijk een voorbeeldplan",
  /** Eén klantcase om alvast te lezen; naam en samenvatting komen uit cases.ts. */
  caseSlug: "dome-auctions",
  caseLabel: "Klantcase",
  caseLink: "Lees de case",
};
