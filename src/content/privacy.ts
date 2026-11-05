import { analytics } from "./site";

export const privacy = {
  seoTitle: "Privacyverklaring | Lead Velocity",
  seoDescription: "Hoe Lead Velocity omgaat met de gegevens die je via deze website verstuurt.",
  h1: "Privacyverklaring",
  lastUpdated: "Laatst bijgewerkt: 4 november 2026",
  sections: [
    { title: "Wie wij zijn", body: "Lead Velocity is verantwoordelijk voor de verwerking van de gegevens die je via deze website verstuurt. Je bereikt ons via info@leadvelocity.nl." },
    { title: "Welke gegevens we verwerken", body: "Als je een gratis strategiegesprek aanvraagt, verwerken we je naam, bedrijf, zakelijk e-mailadres en de informatie die je zelf invult, zoals je telefoonnummer, contactvoorkeur en een omschrijving van het werk. We bewaren ook via welke pagina of campagne je bij het formulier kwam." },
    { title: "Waarvoor we ze gebruiken", body: "We gebruiken deze gegevens om op je aanvraag te reageren en een gesprek af te spreken. We gebruiken ze niet voor andere doeleinden zonder je toestemming." },
    { title: "Hoe lang we ze bewaren", body: "We bewaren de gegevens zolang dat nodig is om je aanvraag af te handelen en een eventuele samenwerking voor te bereiden." },
    { title: "Met wie we ze delen", body: "We delen je gegevens alleen met dienstverleners die we nodig hebben om het formulier te verwerken en je aanvraag per e-mail te ontvangen. Zij verwerken de gegevens alleen in onze opdracht." },
    { title: "Analytics en cookies", body: analytics.plausibleDomain
      ? "Deze website gebruikt geen analytics- of marketingcookies. We meten bezoek met Plausible Analytics, zonder cookies en zonder gegevens waarmee we je kunnen herkennen."
      : "Deze website gebruikt op dit moment geen analytics- of marketingcookies." },
    { title: "Je rechten", body: "Je kunt ons vragen je gegevens in te zien, te corrigeren of te verwijderen. Stuur daarvoor een e-mail naar info@leadvelocity.nl. Je hebt ook het recht een klacht in te dienen bij de Autoriteit Persoonsgegevens." },
  ],
};
