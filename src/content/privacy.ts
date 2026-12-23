import { analytics } from "./site";

export const privacy = {
  seoTitle: "Privacyverklaring | Lead Velocity",
  seoDescription: "Hoe Lead Velocity omgaat met de gegevens die je via deze website verstuurt.",
  h1: "Privacyverklaring",
  lastUpdated: "Laatst bijgewerkt: 23 december 2026",
  sections: [
    { title: "Wie wij zijn", body: "Lead Velocity is verantwoordelijk voor de verwerking van de gegevens die je via deze website verstuurt. Je bereikt ons via info@leadvelocity.nl." },
    { title: "Welke gegevens we verwerken", body: "Als je een gratis strategiegesprek aanvraagt, verwerken we je naam, bedrijf, zakelijk e-mailadres en de informatie die je zelf invult, zoals je telefoonnummer, contactvoorkeur en een omschrijving van het werk. We bewaren ook via welke pagina of campagne je bij het formulier kwam." },
    { title: "De gratis check op onze branchepagina's", body: "De vragen van de check beantwoord je zonder gegevens in te vullen. Zolang je alleen de check doet of de gids downloadt, slaan we je antwoorden niet op. Vraag je de gids per mail of een gesprek aan, dan bewaren we je antwoorden op de check, de drie aanbevelingen, je e-mailadres en wat je verder invult (naam, bedrijf, telefoonnummer en contactvoorkeur), plus via welke pagina of campagne je kwam. Je krijgt dan één bevestiging per mail." },
    { title: "Praktische voorbeelden per mail", body: "Bij de check kun je apart aanvinken dat je af en toe praktische voorbeelden per mail wilt ontvangen. Dat vakje staat standaard uit en is geen voorwaarde voor de gids of een gesprek. We leggen vast wanneer je toestemming gaf. Afmelden kan altijd, via een mail naar info@leadvelocity.nl." },
    { title: "Waarvoor we ze gebruiken", body: "We gebruiken deze gegevens om op je aanvraag te reageren, de gids te sturen die je aanvroeg en een gesprek af te spreken. We gebruiken ze niet voor andere doeleinden zonder je toestemming." },
    { title: "Hoe lang we ze bewaren", body: "We bewaren de gegevens zolang dat nodig is om je aanvraag af te handelen en een eventuele samenwerking voor te bereiden." },
    { title: "Met wie we ze delen", body: "We delen je gegevens alleen met dienstverleners die we nodig hebben om het formulier te verwerken, de gegevens op te slaan en mails te versturen. Zij verwerken de gegevens alleen in onze opdracht." },
    { title: "Analytics en cookies", body: analytics.plausibleScript
      ? "Deze website gebruikt geen analytics- of marketingcookies. We meten bezoek met Plausible Analytics, zonder cookies en zonder gegevens waarmee we je kunnen herkennen."
      : "Deze website gebruikt op dit moment geen analytics- of marketingcookies." },
    { title: "Je rechten", body: "Je kunt ons vragen je gegevens in te zien, te corrigeren of te verwijderen. Stuur daarvoor een e-mail naar info@leadvelocity.nl. Je hebt ook het recht een klacht in te dienen bij de Autoriteit Persoonsgegevens." },
  ],
};
