import type { Campaign, CampaignId } from "./types";

/** Gedeelde copy van de campagnepagina's. De primaire knop is overal `ctaLabels.primary` (C10). */
export const campaignCopy = {
  demoLabel: "Bekijk het voorbeeld",
  demoEyebrow: "Voorbeeld",
  humanTitle: "Wat we voorbereiden. Wat je team beslist.",
  priceTitle: "Prijsindicatie en scope",
  /** Bedragen komen uit pricing.ts (standardPackages[0]). */
  priceLine: (setup: string, monthly: string) => `Inrichting vanaf ${setup}, beheer vanaf ${monthly} per maand.`,
  faqEyebrow: "Veelgestelde vragen",
  faqTitle: "Wat je waarschijnlijk wilt weten.",
  howTitle: "Hoe het gratis strategiegesprek werkt",
  howIntro: "In 20 minuten bekijken we welk werk bij jullie steeds terugkomt, wat jullie huidige software al doet en of automatiseren loont. Gratis en vrijblijvend.",
  howSteps: [
    "Je vraagt het gesprek aan met een kort formulier. We nemen contact op om een moment te plannen.",
    "In 20 minuten bespreken we één proces: wat binnenkomt, wat jullie software al doet en of automatiseren loont.",
    "Daarna krijg je een kort plan: wat we eerst aanpakken en wat de volgende stap is. Past het niet, dan zeggen we dat. Geen vervolgverplichting.",
  ] as [string, string, string],
};

export const campaigns: Campaign[] = [
  {
    id: "offerte-intake",
    categoryId: "groothandels",
    demoId: "offerte-intake",
    seoTitle: "Offerte-intake voor groothandels | Lead Velocity",
    seoDescription: "Informatie uit offerteaanvragen verzamelen en ontbrekende velden zichtbaar maken, voordat je binnendienst de offerte voorbereidt.",
    h1: "Minder handwerk tussen aanvraag en offertevoorbereiding.",
    sub: "Informatie uit aanvragen en bijlagen verzamelen, ontbrekende gegevens zichtbaar maken en open offertes opvolgen.",
    ctaMicro: "20 minuten over jullie offertestroom · vrijblijvend",
    message: "Informatie verzamelen en ontbrekende velden zichtbaar maken.",
    tasks: ["Productreferenties en aantallen overnemen", "Ontbrekende informatie navragen", "Werkelijk open offertes volgen"],
    faqIds: ["software", "zelfstandig", "kosten"],
    noindex: true,
  },
  {
    id: "aftersales",
    categoryId: "importeurs-distributeurs",
    demoId: "aftersales",
    seoTitle: "Complete aftersalesclaims | Lead Velocity",
    seoDescription: "Bewijsstukken en gegevens bij elkaar voordat je team een claim beoordeelt.",
    h1: "Complete claims voordat je team ze beoordeelt.",
    sub: "Serienummer, model en bewijsstukken verzamelen en de juiste procedure erbij zoeken, zodat je team de claim kan beoordelen.",
    ctaMicro: "20 minuten over jullie claimproces · vrijblijvend",
    message: "Bewijsstukken en gegevens bij elkaar.",
    tasks: ["Serienummer en model verzamelen", "Bewijsstukken opvragen", "Statusvragen voorbereiden"],
    faqIds: ["software", "zelfstandig", "kosten"],
    noindex: true,
  },
  {
    id: "service-intake",
    categoryId: "service-onderhoud",
    demoId: "service-intake",
    seoTitle: "Complete servicemeldingen | Lead Velocity",
    seoDescription: "Identificatie en klachtomschrijving verzamelen voordat je servicedesk een melding oppakt.",
    h1: "Minder nabellen om een servicemelding compleet te krijgen.",
    sub: "Klant-, locatie- en apparatuurgegevens verzamelen en de melding samenvatten voordat je servicedesk hem oppakt.",
    ctaMicro: "20 minuten over jullie service-intake · vrijblijvend",
    message: "Identificatie en klachtomschrijving verzamelen.",
    tasks: ["Ontbrekende machinegegevens opvragen", "Melding samenvatten", "Doorzetten naar de juiste eigenaar"],
    faqIds: ["software", "zelfstandig", "kosten"],
    noindex: true,
  },
  {
    id: "project-intake",
    categoryId: "maatwerk-montage",
    demoId: "project-intake",
    seoTitle: "Complete projectaanvragen | Lead Velocity",
    seoDescription: "Documenten, wensen en de volgende stap bij elkaar, zodat je team verder kan met gesprek, opname of offerte.",
    h1: "Projectaanvragen waar je team mee verder kan.",
    sub: "Wensen, foto's en documenten bundelen en de volgende stap voorbereiden: gesprek, opname of offerte.",
    ctaMicro: "20 minuten over jullie projectintake · vrijblijvend",
    message: "Documenten, wensen en volgende stap.",
    tasks: ["Adres en wensen bundelen", "Ontbrekende documenten markeren", "Open aanvragen volgen"],
    faqIds: ["software", "zelfstandig", "kosten"],
    noindex: true,
  },
];

export function campaignById(id: CampaignId): Campaign | undefined {
  return campaigns.find((c) => c.id === id);
}
