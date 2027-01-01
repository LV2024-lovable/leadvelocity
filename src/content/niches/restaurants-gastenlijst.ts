import type { NicheLanding } from "./types";

/**
 * Restaurantlanding "stille avonden" (brief Bart 2027-01-01): QR-code op tafel, eigen gastenlijst, één bericht op een
 * rustige avond. Noindex, buiten menu en sitemap; voor outreach. Copy letterlijk uit de brief; de FAQ-antwoorden en
 * formulierteksten zijn aangevuld in dezelfde toon. Het gratis inrichten is akkoord van Bart (2027-01-01).
 */
export const restaurantsGastenlijst: NicheLanding = {
  slug: "restaurants-gastenlijst",
  nicheSlug: "restaurants",
  enabled: true,
  seo: {
    title: "QR-code op tafel voor een volle zaak | Lead Velocity",
    description: "Gasten scannen een QR-code op tafel en laten hun nummer achter. Is het stil, dan stuur je ze in één keer een bericht. Wij bouwen de eerste gratis.",
  },
  hero: {
    eyebrow: "Voor restaurants in Amsterdam en de Randstad",
    title: "Eén QR-code op tafel. Een volle zaak op je rustige avonden.",
    subtitle: "Gasten scannen de code en laten hun nummer achter. Is het dinsdag stil? Dan stuur je ze in één keer een bericht. Geen app, geen nieuw kassasysteem.",
    cta: "Bouw hem gratis voor mijn zaak",
    ctaNote: "De eerste automatisering bouwen wij kosteloos. Jij beslist daarna of je verder wilt.",
    visual: {
      label: "Voorbeeld",
      cardTitle: "Blijf op de hoogte",
      cardBody: "Scan en mis geen avond met plek",
      chatName: "Je restaurant",
      message: "Vanavond nog plek. Kom je tussen 18:00 en 20:00, dan is het dessert van ons. Reserveren? Stuur JA.",
    },
  },
  steps: {
    eyebrow: "Zo werkt het",
    title: "Zo werkt het, in drie stappen",
    items: [
      { title: "QR-code op elke tafel", body: "Een kaartje in jouw huisstijl. De gast vult naam en nummer in en geeft toestemming." },
      { title: "Je lijst groeit vanzelf", body: "De lijst is van jou, niet van een bezorgplatform of reserveringssite." },
      { title: "Stille avond? Eén bericht", body: "Via WhatsApp of sms. Reacties komen binnen op je eigen telefoon." },
    ],
  },
  calculator: {
    eyebrow: "Rekenvoorbeeld",
    title: "Reken het zelf na",
    label: "Rekenvoorbeeld, geen belofte",
    intro: "Vul je eigen getallen in. Het is een rekensom, geen voorspelling van wat jij gaat verdienen.",
    fields: [
      { key: "guests", label: "Gasten op je lijst", suffix: "gasten", value: 300, min: 0, max: 100000, step: 10 },
      { key: "response", label: "Hoeveel op de 100 reageren", suffix: "op de 100", value: 5, min: 0, max: 100, step: 1 },
      { key: "party", label: "Personen per reactie", suffix: "personen", value: 2, min: 1, max: 20, step: 1 },
      { key: "spend", label: "Besteding per persoon (€)", suffix: "per persoon", value: 45, min: 0, max: 1000, step: 1 },
    ],
    resultLabel: "Extra omzet op die avond",
  },
  scope: {
    eyebrow: "Wat je krijgt",
    doTitle: "Wat wij gratis bouwen",
    doItems: [
      "Tafelkaartjes met QR-code",
      "Aanmeldpagina met AVG-toestemming",
      "Koppeling met WhatsApp of sms",
      "Berichten voor stille avonden",
      "Uitschrijven met één antwoord",
    ],
    dontTitle: "Wat het niet is",
    dontItems: [
      "Geen app voor gasten",
      "Geen nieuw kassa- of reserveringssysteem",
      "Geen werk voor de bediening",
      "Geen contract om te starten",
    ],
  },
  faq: {
    eyebrow: "Vragen",
    title: "Wat restaurants ons vragen",
    items: [
      { q: "Mag dit van de AVG?", a: "Ja, als de gast zelf toestemming geeft. Dat gebeurt op de aanmeldpagina, en uitschrijven kan altijd met één antwoord." },
      { q: "Waarom is de eerste gratis?", a: "We laten liever zien dat het werkt dan dat we het beloven. Het bouwen kost je niets; het versturen van berichten kost een klein bedrag per bericht bij WhatsApp of de sms-aanbieder." },
      { q: "Hoeveel tijd kost het mij?", a: "Een kort belletje en één keer de kaartjes op tafel zetten. De rest doen wij." },
      { q: "Van wie zijn de gegevens?", a: "Van jou. De lijst staat op jouw naam en stop je, dan neem je hem gewoon mee." },
    ],
  },
  form: {
    title: "Laat hem gratis bouwen voor jouw zaak",
    line: "Liever iets anders van je bord? Zeg welk klusje je het meest haat, dan bouwen we dat.",
    fields: {
      name: "Naam",
      company: "Restaurant",
      phone: "Telefoon",
      note: "Welk klusje zou je het liefst nooit meer doen?",
      optional: "(optioneel)",
    },
    submit: "Bel mij terug",
    submitting: "Versturen…",
    privacy: "We gebruiken je gegevens alleen om je terug te bellen.",
    privacyLink: "Privacy",
    success: "Dank je. We bellen je zo snel mogelijk terug.",
    successTestmode: "Dank je, je aanvraag is ontvangen. (Testomgeving: er is geen melding verstuurd.)",
    error: "Versturen lukte niet. Probeer het nog eens, of bel of mail ons direct:",
    rateLimited: "Je hebt net al een aanvraag verstuurd. Bel of mail ons gerust direct:",
    errors: { name: "Vul je naam in", company: "Vul de naam van je restaurant in", phone: "Vul je telefoonnummer in" },
  },
};
