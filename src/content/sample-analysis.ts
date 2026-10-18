/**
 * Voorbeeldanalyse (ronde 5, C8 en M7): laat zien hoe een analyse eruitziet.
 * Alle namen en waarden zijn fictief. Het voorbeeld gebruikt hetzelfde fictieve
 * Voorbeeldbedrijf A als de demo offerte-intake. Alleen meetkolommen, geen
 * uitkomsten: de businesscase rekenen we in een echte analyse op eigen cijfers door.
 */

export const SAMPLE_ANALYSIS_LABEL = "Voorbeeld van een analyse";

export interface SampleAnalysis {
  label: string;
  heading: string;
  intro: string;
  title: string;
  /** Toegankelijke naam van het voorbeelddocument. */
  ariaLabel: string;
  company: string;
  scope: string;
  process: { title: string; whoLabel: string; steps: { step: string; who: string }[] };
  baseline: { title: string; columns: [string, string]; rows: [string, string][]; note: string };
  inputCheck: { title: string; items: string[] };
  automate: { yes: { title: string; items: string[] }; no: { title: string; items: string[] } };
  businesscase: { title: string; body: string };
  acceptance: { title: string; items: string[] };
  priceLine: string;
  footnote: string;
  toggle: { open: string; close: string };
  /** Compacte verwijzing op /adviesgesprek. */
  teaser: { title: string; link: string; href: string };
}

export const sampleAnalysis: SampleAnalysis = {
  label: SAMPLE_ANALYSIS_LABEL,
  heading: "Zo ziet een analyse eruit.",
  intro: "Een voorbeeld van wat je na de analyse in handen hebt, voor een technische groothandel. In jullie analyse staan hier jullie eigen aanvragen en cijfers.",
  title: "Analyse offerteaanvragen",
  ariaLabel: `Analyse offerteaanvragen — ${SAMPLE_ANALYSIS_LABEL}`,
  company: "Voorbeeldbedrijf A · technische groothandel",
  scope: "Proces: offerteaanvragen per e-mail, van binnenkomst tot verstuurde offerte.",
  process: {
    title: "Proceskaart",
    whoLabel: "Wie",
    steps: [
      { step: "Aanvraag komt binnen per e-mail, vaak met een Excel-lijst", who: "Binnendienst" },
      { step: "Klant, artikelen en aantallen overnemen in het ERP", who: "Binnendienst" },
      { step: "Ontbrekende gegevens navragen bij de klant", who: "Binnendienst" },
      { step: "Prijs, alternatief en levertijd bepalen", who: "Binnendienst met inkoop" },
      { step: "Offerte versturen en opvolgen", who: "Accountmanager" },
    ],
  },
  baseline: {
    title: "Nulmeting",
    columns: ["Wat we meten", "Voorbeeldwaarde"],
    rows: [
      ["Omvang van de steekproef", "40 aanvragen uit één week"],
      ["Offerteaanvragen per week", "40"],
      ["Aanvragen die niet compleet binnenkomen", "10 van de 40"],
      ["Gegeven dat het vaakst ontbreekt", "Gewenste leverdatum"],
      ["Gemiddelde voorbereidingstijd per aanvraag", "20 minuten"],
    ],
    note: "Afgeronde voorbeeldwaarden. In jullie analyse meten we op een steekproef van jullie eigen aanvragen.",
  },
  inputCheck: {
    title: "Input- en toegangscheck",
    items: [
      "Leestoegang tot de gedeelde offerte-inbox",
      "Een export van de artikellijst uit het ERP",
      "Een vaste contactpersoon bij de binnendienst",
    ],
  },
  automate: {
    yes: {
      title: "Wel automatiseren",
      items: [
        "Aanvraag en bijlage uitlezen en in één overzicht klaarzetten",
        "Ontbrekende gegevens signaleren en een conceptvraag voorbereiden",
        "Bijhouden welke aanvragen nog open staan",
      ],
    },
    no: {
      title: "Niet automatiseren",
      items: [
        "Prijs, korting en alternatieven: die blijven bij de binnendienst",
        "Berichten aan klanten versturen zonder akkoord van een medewerker",
        "Projectaanvragen met tekeningen en afwijkende eisen",
      ],
    },
  },
  businesscase: {
    title: "Businesscase",
    body: "In dit voorbeeld laten we hem weg. In jullie analyse rekenen we hem uit op jullie eigen cijfers.",
  },
  acceptance: {
    title: "Acceptatiecriteria",
    items: [
      "Op een testset van 30 eigen aanvragen staan klant, artikel en aantal juist klaar",
      "Een ontbrekende leverdatum wordt in de testset gesignaleerd",
      "Geen bericht gaat naar een klant zonder akkoord van een medewerker",
      "De binnendienst kan elke voorbereiding aanpassen of afwijzen",
    ],
  },
  priceLine: "Vaste prijs en scope volgen in het voorstel.",
  footnote: "Dit is een voorbeeld. In jullie analyse staan jullie eigen aanvragen en cijfers.",
  toggle: { open: "Toon het hele voorbeeld", close: "Toon minder" },
  teaser: {
    title: "Zo ziet een analyse eruit",
    link: "Bekijk een voorbeeld van een analyse",
    href: "/prijzen#voorbeeldanalyse",
  },
};
