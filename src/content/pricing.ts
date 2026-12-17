import type { Package } from "./types";

/** "€12.500" — NL-notatie, geen decimalen. */
export function formatEuro(bedrag: number): string {
  return "€" + String(Math.round(bedrag)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export const packages: Package[] = [
  {
    id: "voorbereiden",
    name: "Start",
    setupFrom: 2950,
    monthlyFrom: 595,
    promise: "Past als jullie team vooral tijd verliest aan uitzoeken. Wij zetten de informatie en een concept klaar; jullie team maakt het af.",
    includes: [
      "Eén bestaande standaardoplossing",
      "Eén invoerkanaal en één team",
      "Informatie structureren en ontbrekende gegevens markeren",
      "Concept voor de volgende stap, met controle door je medewerker",
      "Resultaatrapport",
    ],
    notIncluded: ["Nieuwe complexe connectoren"],
    changeHoursPerMonth: 0.5,
    ctaLabel: "Bespreek Start",
  },
  {
    id: "werkstroom",
    name: "Compleet",
    setupFrom: 4950,
    monthlyFrom: 1250,
    promise: "Past als één proces van begin tot eind moet lopen, van binnenkomst tot afgesproken opvolging.",
    includes: [
      "Eén proces en één team",
      "Intake en compleetheid",
      "Relevante bronnen",
      "Conceptcommunicatie met review",
      "Status en afgesproken opvolging",
    ],
    notIncluded: ["Automatische externe acties zonder afgesproken test en autorisatie"],
    changeHoursPerMonth: 1,
    badge: "Aanbevolen start",
    ctaLabel: "Bespreek Compleet",
  },
  {
    id: "opschalen",
    name: "Opschalen",
    setupFrom: 7950,
    monthlyFrom: 1950,
    promise: "Past als een oplossing al werkt en naar meer volume, kanalen of teams moet.",
    includes: [
      "Dezelfde bewezen oplossing met extra capaciteit",
      "Twee afgesproken kanalen of teams",
      "Uitgebreidere overdracht en rapportage",
    ],
    notIncluded: ["Drie nieuwe maatwerkprocessen"],
    changeHoursPerMonth: 2,
    ctaLabel: "Bespreek Opschalen",
  },
  {
    id: "custom",
    name: "Maatwerk",
    setupFrom: 12500,
    monthlyFrom: 2500,
    promise: "Past als het om meerdere processen, bijzondere koppelingen of een eigen platform gaat.",
    includes: [
      "Betaald ontwerp",
      "Meerdere processen",
      "Bijzondere organisatie- of systeemvereisten",
    ],
    notIncluded: ["Automatisch inbegrepen 24/7 SLA, SSO of onbeperkte integraties"],
    ctaLabel: "Bespreek maatwerk",
  },
];

export const standardPackages = packages.filter((p) => p.id !== "custom");
export const customPackage = packages.find((p) => p.id === "custom")!;

export const managementIncludes = [
  "Monitoring",
  "Incidentafhandeling",
  "Bronupdates",
  "Rapportage",
  "Support tijdens kantooruren",
  "Kleine instellingenwijzigingen binnen het afgesproken budget, zonder rollover",
];

export const costMicrocopy =
  "Prijzen vanaf, exclusief btw. De prijs hangt vooral af van het aantal aanvragen, het aantal bronnen en of er een koppeling met jullie pakket nodig is; dat leggen we vooraf vast, net als het verbruik. Bestaande softwarelicenties en bijzondere data- of berichtkosten kunnen aanvullend zijn.";

/** Rij- en kolomlabels van de vergelijking op /prijzen (tabel vanaf md, kaarten op mobiel). */
export const scopeTableLabels = {
  region: "Pakketten vergeleken",
  setup: "Inrichting vanaf",
  monthly: "Beheer per maand vanaf",
  changes: "Kleine wijzigingen per maand",
  changesInProposal: "In het voorstel",
  hours: "uur",
  includes: "Wat erin zit",
  notIncluded: "Niet inbegrepen",
};

export const scopeLine = "We leggen vooraf vast wat wordt opgeleverd en wanneer de maanddienst start.";

export const extraWork = "Nieuwe processen en connectorontwikkeling zijn meerwerk.";

/** Eén vanaf-anker op de site (besluit Bart 2026-12-17: geen pakkettabellen meer zichtbaar; veel werk is projectbasis). Het laagste pakket. */
export const priceAnchor = { setupFrom: packages[0].setupFrom, monthlyFrom: packages[0].monthlyFrom };
