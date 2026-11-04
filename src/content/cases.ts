/**
 * Cases. Alleen `published: true` komt op de site; zet dat pas met goedgekeurde cijfers (besluit Bart 2026-11-04:
 * Bart levert de cijfers en het akkoord). In dev is een verborgen case wel te bekijken.
 */
export type CaseStudy = {
  slug: string;
  published: boolean;
  client: string;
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
  teamDecides: string;
  result: string | null;
  quote: { text: string; name: string; role: string } | null;
};

export const casePage = {
  eyebrow: "Case",
  /** Blok op /voorbeelden. */
  overviewTitle: "Bij klanten",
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
    client: "Dome Auctions",
    sector: "Industriële veilingen",
    seoTitle: "Case Dome Auctions | Lead Velocity",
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
];

export const publishedCases = cases.filter((c) => c.published);
export const publishedCaseRoutes = cases.filter((c) => c.published).map((c) => casePath(c.slug));
