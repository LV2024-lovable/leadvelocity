import { addressLine } from "./site";

/**
 * Eén vestigingspagina, voor de plaats waar we echt zitten (Amsterdam). Geen pagina's per stad:
 * we hebben één kantoor en werken voor heel Nederland.
 */
export const localPage = {
  path: "/ai-bureau-amsterdam",
  seoTitle: "AI-bureau in Amsterdam voor het mkb | Lead Velocity",
  seoDescription: "Lead Velocity is een AI-bureau (AI agency) in Amsterdam. Wij bouwen en beheren AI-systemen voor het mkb: AI-agents, procesautomatisering en leadgeneratie.",
  eyebrow: "AI-bureau Amsterdam",
  title: "Een AI-bureau in Amsterdam dat bouwt en beheert.",
  intro: `Lead Velocity is een AI-bureau aan de ${addressLine}. Wij zoeken met je uit waar AI het herhalend werk van je team scheelt, bouwen het systeem en beheren het daarna. Voor mkb-bedrijven in Amsterdam en de rest van Nederland.`,
  whatTitle: "Wat doet een AI-bureau?",
  what: "Een AI-bureau, ook wel AI agency genoemd, helpt bedrijven AI in hun dagelijkse werk te krijgen. Sommige bureaus adviseren alleen, andere verkopen een eigen product. Wij bouwen maatwerk rond één proces tegelijk: het systeem leest, zoekt op en zet klaar, en je team controleert en beslist. Daarna houden we het in beheer, zodat het blijft werken als er iets verandert.",
  facts: [
    { label: "Kantoor", value: addressLine },
    { label: "Werkgebied", value: "Amsterdam en heel Nederland; ook klanten in België" },
    { label: "Voor wie", value: "Mkb-bedrijven met terugkerend kantoor- of verkoopwerk" },
    { label: "Start", value: "Gratis strategiegesprek van 20 minuten en een kort plan" },
    { label: "Eigendom", value: "Code en data zijn van de klant" },
  ],
  buildTitle: "Wat we bouwen",
  buildIntro: "Drie soorten werk, steeds met beheer erna.",
  build: [
    { title: "Meer tijd voor verkoop", body: "Passende bedrijven vinden, signalen volgen en het eerste bericht klaarzetten.", links: [{ label: "B2B-leadgeneratie", href: "/diensten/leadgeneratie" }, { label: "AI-outreach", href: "/diensten/ai-outreach" }, { label: "Offertes maken met AI", href: "/diensten/offertes-maken-met-ai" }] },
    { title: "Meer aanvragen verwerken", body: "Mail, bijlagen, telefoon en WhatsApp verwerkt en klaargezet in je eigen systeem.", links: [{ label: "Procesautomatisering", href: "/diensten/procesautomatisering" }, { label: "AI-agents", href: "/diensten/ai-agents" }, { label: "AI-telefonist", href: "/diensten/ai-telefonist" }, { label: "AI-chatbot", href: "/diensten/ai-chatbot" }] },
    { title: "Advies en basis", body: "Weten waar je begint, en de systemen waar het werk op draait.", links: [{ label: "AI-implementatie", href: "/diensten/ai-implementatie" }, { label: "AI-consultancy", href: "/diensten/ai-consultancy" }, { label: "Dashboards", href: "/diensten/dashboards-rapportages" }, { label: "API-koppelingen", href: "/diensten/api-koppelingen" }] },
  ],
  whyTitle: "Waarom bedrijven voor ons kiezen",
  why: [
    { title: "We bouwen zelf", body: "Advies en uitvoering zitten in één team. Wat we voorstellen, kunnen we ook maken en beheren." },
    { title: "Vaste prijs vooraf", body: "Elke opdracht krijgt een voorstel met een vaste prijs. Gesprek en plan zijn gratis." },
    { title: "Je team beslist", body: "Vooraf ligt vast wat het systeem zelf mag. Wat naar klanten gaat, keurt een medewerker goed." },
    { title: "Geen lock-in", body: "Code en data zijn van jou. Je kunt het beheer later zelf overnemen." },
  ],
  casesTitle: "Werk dat draait",
  casesIntro: "Klantwerk en eigen platformen, apart benoemd.",
  caseSlugs: ["dome-auctions", "upply-jobs", "de-fotomeiden"],
  visitTitle: "Langskomen of online",
  visit: "Het eerste gesprek duurt twintig minuten en is meestal online. Kom je liever langs in Amsterdam, dan kan dat op afspraak. Voor klanten buiten de Randstad werken we op afstand en komen we langs wanneer dat nodig is, bijvoorbeeld bij de start of de oplevering.",
  faqs: [
    { q: "Werken jullie alleen voor bedrijven in Amsterdam?", a: "Nee. Ons kantoor staat in Amsterdam, maar we werken voor mkb-bedrijven in heel Nederland en hebben ook klanten in België. Het meeste werk gaat op afstand." },
    { q: "Wat is het verschil tussen een AI-bureau en een AI-consultant?", a: "Een consultant adviseert; een bureau bouwt ook. Wij doen beide in één team: het advies is een kort plan, en hetzelfde team bouwt en beheert het systeem." },
    { q: "Kan ik langskomen op kantoor?", a: "Ja, op afspraak. Plan eerst een strategiegesprek; dan spreken we af of dat online of in Amsterdam gebeurt." },
    { q: "Voor welke bedrijven werken jullie?", a: "Voor mkb-bedrijven met werk dat elke week terugkomt, zoals groothandels, importeurs, service- en installatiebedrijven, maakbedrijven, recruitmentbureaus en zakelijke dienstverleners." },
  ],
  closingTitle: "Zullen we kijken naar het werk dat bij jou terugkomt?",
  labels: { facts: "In het kort", build: "Diensten", why: "Werkwijze", cases: "Cases", allCases: "Alle cases", visit: "Bezoek", contact: "Contactgegevens", allServices: "Alle diensten", faq: "Vragen", faqTitle: "Vragen over ons bureau." },
};
