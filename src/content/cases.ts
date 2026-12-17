/**
 * Cases. Alleen `published: true` komt op de site; zet dat pas met goedgekeurde cijfers (besluit Bart 2026-11-04:
 * Bart levert de cijfers en het akkoord). In dev is een verborgen case wel te bekijken.
 */
export type CaseStudy = {
  slug: string;
  published: boolean;
  /** Klant of eigen werk: eigen producten tonen we nooit als klantcase. */
  kind: "Klant" | "Eigen platform" | "Eigen product";
  client: string;
  /** Eén regel op de overzichten. */
  summary: string;
  sector: string;
  seoTitle: string;
  seoDescription: string;
  title: string;
  intro: string;
  /** Periode bij de cijfers, bijvoorbeeld "maart tot oktober 2026". */
  period: string | null;
  metrics: { label: string; value: string | null }[];
  challenge: string;
  built: string[];
  /** Alleen invullen als dit echt zo gaat. */
  teamDecides: string | null;
  result: string | null;
  quote: { text: string; name: string; role: string } | null;
};

export const casePage = {
  seoTitle: "AI-cases en eigen platformen | Lead Velocity",
  seoDescription: "Wat we bouwden voor klanten en voor onszelf: outreach, sales layers, recruitmentplatformen, WhatsApp-assistenten en een stadsapp.",
  eyebrow: "Cases",
  h1: "Wat we bouwden.",
  intro: "Voor klanten en voor onszelf. Steeds met hetzelfde uitgangspunt: het systeem bereidt voor, mensen beslissen.",
  allLink: "Bekijk alle cases",
  backLink: "Alle cases",
  readLink: "Bekijk de case",
  /** Blok op /voorbeelden. */
  overviewTitle: "Bij klanten",
  /** Tweede groep in de caselijst: eigen platformen en producten, nooit als klantcase. */
  ownTitle: "Onze eigen platformen",
  overviewLink: "Lees de case",
  periodLabel: "Periode:",
  challengeTitle: "De uitdaging",
  builtTitle: "Wat we bouwden",
  decidesTitle: "Wat het team beslist",
  resultTitle: "Het resultaat",
};

export const casePath = (slug: string) => `/cases/${slug}`;

export const cases: CaseStudy[] = [
  {
    slug: "dome-auctions",
    published: true,
    kind: "Klant",
    client: "Dome Auctions",
    summary: "Elke veiling de juiste kopers, in hun eigen taal.",
    sector: "Industriële veilingen",
    seoTitle: "Case Dome Auctions: AI-outreach per veiling | Lead Velocity",
    seoDescription: "Hoe Dome Auctions per veiling de juiste kopers benadert, in hun eigen taal, met een team dat beslist wat er de deur uitgaat.",
    title: "Elke veiling de juiste kopers, in hun eigen taal.",
    intro: "Dome Auctions verkoopt industriële machines uit Europese productielocaties. Elke veiling vraagt om andere kopers, in andere landen. Wij bouwden één omgeving waarin de benadering per veiling wordt voorbereid, en het team beslist wat er de deur uitgaat.",
    period: "meer dan een jaar",
    metrics: [
      { label: "campagnes", value: "200+" },
      { label: "landen bereikt", value: "40" },
    ],
    challenge: "Elke veiling heeft een eigen doelgroep en een korte looptijd. De juiste bedrijven moeten op tijd worden gevonden en in hun eigen taal worden benaderd. Reacties komen in meerdere talen terug en moeten bij de juiste veiling terechtkomen.",
    built: [
      "Eén omgeving per veiling, met contacten, campagnes en kavels bij elkaar",
      "Mails per taal, met een persoonlijke eerste zin die AI voorbereidt",
      "Controle op verzendcapaciteit en spam voordat er iets verstuurd wordt",
      "Reacties die automatisch terugkomen en vertaald worden",
      "Rapportage per veiling",
    ],
    teamDecides: "Campagnes starten, contacten doorzetten en mailversies goedkeuren doet een mens.",
    result: null,
    quote: null,
  },
  {
    slug: "upply-jobs",
    published: true,
    kind: "Klant",
    client: "Upply Jobs",
    summary: "Bovenop Bullhorn: elke ochtend weten welke bedrijven nu mensen zoeken.",
    sector: "Recruitment",
    seoTitle: "Case Upply Jobs: sales layer op Bullhorn | Lead Velocity",
    seoDescription: "Een sales layer bovenop Bullhorn voor een Belgisch recruitmentbureau: signalen, scores en conceptberichten, met de recruiter aan het stuur.",
    title: "Elke ochtend weten welke bedrijven nu mensen zoeken.",
    intro: "Upply Jobs is een Belgisch recruitmentbureau, gespecialiseerd in IT-infrastructuur. De recruiters werken in Bullhorn, en dat blijft zo. Wij bouwden er een sales layer bovenop die laat zien welke bedrijven nu mensen zoeken en de volgende stap klaarzet.",
    period: null,
    metrics: [],
    challenge: "Een vacature is een koopsignaal, maar die signalen staan verspreid over vacaturesites en bedrijfswebsites. Elke dag handmatig zoeken kost recruiters tijd die van hun gesprekken afgaat, en een signaal dat te laat wordt gezien is een gemiste kans.",
    built: [
      "Signalen uit Jobat, VDAB, Indeed en bedrijfswebsites",
      "Een score per bedrijf: hoe goed past het en hoe dringend is het?",
      "Conceptberichten voor de eerste benadering",
      "Een overzicht met signalen, bedrijven en pipeline, plus een dagelijkse samenvatting per mail",
      "Een koppeling met Bullhorn, zodat scores en notities terugkomen in het systeem dat recruiters al gebruiken",
    ],
    teamDecides: "De sales layer verstuurt niets zelf. Berichten blijven concepten; de recruiter kiest wie wat ontvangt.",
    result: null,
    quote: null,
  },
  {
    slug: "de-fotomeiden",
    published: true,
    kind: "Klant",
    client: "De Fotomeiden",
    summary: "De Belgische markt in kaart: welke bedrijven passen, en voor elk een eigen eerste zin.",
    sector: "Events",
    seoTitle: "Case De Fotomeiden: de Belgische markt in kaart | Lead Velocity",
    seoDescription: "Hoe we voor De Fotomeiden de Belgische eventmarkt in kaart brachten: per bedrijf beoordeeld of het past, met een persoonlijke eerste zin op basis van de eigen website.",
    title: "De Belgische markt in kaart gebracht, bedrijf voor bedrijf.",
    intro: "De Fotomeiden sturen fotografen naar events, waar gasten ter plekke een gebrandede polaroid krijgen. Om voet aan de grond te krijgen in België moest de juiste groep bedrijven snel in beeld komen, zonder bekende naam in die markt.",
    period: null,
    metrics: [],
    challenge: "In een nieuw land ken je de markt niet en kent de markt jou niet. De campagne liep door heel België, in drie lagen: eventlocaties, eventbureaus en alles daaromheen wat voor De Fotomeiden interessant is. Een bericht valt alleen op als het laat zien dat je weet wat dat bedrijf doet, en dat kost per bedrijf veel handwerk.",
    built: [
      "Een tool die per bedrijf de website en de belangrijkste subpagina's leest",
      "AI die beoordeelt of het bedrijf past, en specialisatie, type events en een recent project ophaalt",
      "Per bedrijf een persoonlijke eerste zin",
      "Een lijst die klaarstaat voor de campagne",
    ],
    teamDecides: "Welke bedrijven de campagne ingaan en of de eerste zin klopt. De AI geeft per bedrijf een oordeel en een reden; het team beslist.",
    result: null,
    quote: null,
  },
  {
    slug: "oozy",
    published: true,
    kind: "Eigen platform",
    client: "Oozy",
    summary: "Een recruitmentplatform: elke kandidaat op het juiste moment de juiste aandacht.",
    sector: "Recruitment",
    seoTitle: "Oozy: ons AI-recruitmentplatform | Lead Velocity",
    seoDescription: "Oozy is ons eigen platform voor recruitmentteams: opvolging via WhatsApp, een uitlegbare volgende stap per kandidaat en de recruiter aan het stuur.",
    title: "Elke kandidaat op het juiste moment de juiste aandacht.",
    intro: "Oozy is een platform voor recruitmentteams die veel mensen werven in Nederland en België, zoals chauffeurs en ander uitvoerend werk. Het brengt ATS, spreadsheets, WhatsApp en mail samen op één plek waar duidelijk is wie nu aandacht nodig heeft en waarom.",
    period: null,
    metrics: [],
    challenge: "Bij veel sollicitaties is snelheid alles. Kandidaten haken af tussen sollicitatie en vervolgstap, omdat opvolging traag is en de communicatie over verschillende systemen verspreid zit.",
    built: [
      "Een actielijst die per kandidaat uitlegt waarom die nu aandacht nodig heeft",
      "Opvolging en voorkwalificatie via WhatsApp",
      "Eerdere kandidaten opnieuw benaderen als er iets passends is",
      "Zelf een gesprek inplannen, met opvolging bij no-shows",
      "Geschikt voor bedrijven die zelf werven en voor bureaus die voor klanten plaatsen",
    ],
    teamDecides: "Oozy wijst niemand volledig zelfstandig af. Elk advies is uitlegbaar en kan worden overruled, en hoeveel er automatisch gaat stelt het team zelf in.",
    result: null,
    quote: null,
  },
  {
    slug: "hey-nilo",
    published: true,
    kind: "Eigen platform",
    client: "Hey Nilo",
    summary: "Een AI-assistent op WhatsApp met dashboard, voor HR-teams en uitzendbureaus.",
    sector: "HR en uitzenden",
    seoTitle: "Hey Nilo: AI-assistent op WhatsApp | Lead Velocity",
    seoDescription: "Hey Nilo is ons eigen platform voor HR-teams en uitzendbureaus: een AI-assistent op WhatsApp met dashboard, met de planner aan het stuur.",
    title: "Vragen en diensten via WhatsApp, met de planner aan het stuur.",
    intro: "Hey Nilo is een AI-assistent op WhatsApp met een dashboard, voor HR-teams en uitzendbureaus. Medewerkers en kandidaten krijgen antwoord in het kanaal dat ze toch al gebruiken, en het team ziet alles op één plek.",
    period: null,
    metrics: [],
    challenge: "Uitzendbureaus krijgen de hele dag dezelfde vragen, verspreid over inboxen, telefoons en spreadsheets. Dat kost planners en HR-medewerkers tijd die ze liever aan mensen besteden.",
    built: [
      "Een WhatsApp-inbox met AI-antwoorden uit een eigen kennisbank",
      "Herinneringen rond diensten, gekoppeld aan het planningssysteem Fleks",
      "Interesse in diensten registreren, zodat de planner dat meteen ziet",
      "Een dashboard met inbox, rollen en logboek",
    ],
    teamDecides: "Bij een lastige vraag draagt de AI het hele gesprek over aan een medewerker. Nilo registreert alleen interesse in een dienst; het inplannen doet de planner.",
    result: null,
    quote: null,
  },
  {
    slug: "tourdex",
    published: true,
    kind: "Eigen product",
    client: "TourDex",
    summary: "Een complete stadsapp, met redactie, partnersite en betalingen eromheen.",
    sector: "Reizen en vrije tijd",
    seoTitle: "TourDex, onze stadsapp | Lead Velocity",
    seoDescription: "TourDex is een stadsapp die we zelf bedachten en bouwden: inchecken en verzamelen, met een redactie die elke plek controleert en een eigen partnersite.",
    title: "Van idee tot complete stadsapp, met een redactie aan het stuur.",
    intro: "TourDex is een gratis app om steden te ontdekken: lopen, inchecken, verzamelen en je paspoort vullen. Wij bouwden niet alleen de app, maar alles eromheen: de redactie, de partnersite en de cijfers. Het laat zien wat we doen als we alles zelf in handen hebben.",
    period: null,
    metrics: [],
    challenge: "Een gids is alleen goed als hij klopt en actueel blijft. Met de hand is dat voor meerdere steden niet te doen; volledig met AI wordt het een lijst zonder smaak. De oplossing moest AI en mensen combineren.",
    built: [
      "Inchecken op locatie, quests en een paspoort",
      "Signalen over nieuwe plekken uit media, kaartdata en eigen gebruik, die als kandidaat binnenkomen",
      "Een reviewscherm voor de redactie, en signalering van gesloten of verouderde plekken",
      "Labels als Nieuw, Trending en Tijdelijk, zodat je de stad ziet veranderen",
      "Een partnersite waar een bedrijf direct een voorstel op maat krijgt, met een eigen dashboard en QR-kit",
    ],
    teamDecides: "Elke plek wordt door een mens gecontroleerd voordat hij live gaat. Alleen de redactie kent onderscheidingen toe; partners kunnen die niet kopen. De lancering van een stad blijft een redactiebesluit.",
    result: null,
    quote: null,
  },
];

export const publishedCases = cases.filter((c) => c.published);
export const publishedCaseRoutes = cases.filter((c) => c.published).map((c) => casePath(c.slug));
