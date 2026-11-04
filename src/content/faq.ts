import type { FaqId, FaqItem } from "./types";

export const faqs: FaqItem[] = [
  { id: "software", q: "Moeten we onze software vervangen?", a: "We kijken eerst wat jullie huidige software kan en waar nog handwerk overblijft. Een oplossing kan ernaast worden ingericht als de benodigde gegevens en koppelingen beschikbaar zijn." },
  { id: "zelfstandig", q: "Wat doet het systeem zelfstandig?", a: "Dat leggen we per proces vast. We beginnen met voorbereiding en medewerkercontrole. Alleen afgesproken, geteste handelingen worden later automatisch uitgevoerd." },
  { id: "oplevert", q: "Hoe weten we of het genoeg oplevert?", a: "We meten de huidige behandeltijd en toetsen met representatieve voorbeelden. Controle, correcties en uitzonderingen tellen mee in de netto uitkomst." },
  { id: "kosten", q: "Wat kost de eerste stap?", a: "Het strategiegesprek en het korte plan zijn gratis. Betalen begint pas bij het bouwen: een vaste prijs voor de inrichting en daarna een maandbedrag voor het beheer." },
  { id: "maandelijks", q: "Waarom betalen we maandelijks?", a: "Voor het beheren van de ingerichte oplossing: monitoring, incidentafhandeling, afgesproken bronupdates, rapportage en kleine instellingenwijzigingen. De precieze scope staat in het voorstel." },
  { id: "uitbreiden", q: "Kunnen we later uitbreiden?", a: "Ja. We beginnen bij één oplossing. Extra capaciteit of aangrenzende processen krijgen een eigen scope en prijs." },
  { id: "whatsapp", q: "Kan WhatsApp onderdeel zijn?", a: "Ja, als dat past bij jullie proces en de technische en communicatievoorwaarden. We bekijken eerst welk nummer, welke flow en welke overdracht nodig zijn." },
  { id: "loont", q: "Wat als AI bij ons weinig oplevert?", a: "Dan zeggen we dat in het gesprek of in het plan, en bouwen we niets. Soms is een bestaande softwarefunctie of een kleine procesaanpassing de betere stap." },
  { id: "veilig", q: "Zijn onze gegevens veilig?", a: "Toegang, verwerking, bewaartermijnen en verantwoordelijkheden worden per inrichting vastgelegd. We gebruiken alleen gegevens die nodig zijn voor het afgesproken proces." },
  { id: "ai", q: "Gebruiken jullie AI? En wat gebeurt er met onze data?", a: "Ja, waar het helpt: om tekst uit mails en bijlagen te lezen en concepten te schrijven. Daarnaast gebruiken we vaste regels. We gebruiken alleen de gegevens die nodig zijn voor het afgesproken proces, en leggen toegang, verwerking en bewaartermijnen per inrichting vast." },
  { id: "mensen", q: "Vervangt dit mijn mensen?", a: "Nee. Het systeem doet het voorwerk; jullie medewerkers controleren, beslissen en houden het klantcontact. Zo houden ze meer tijd over voor verkopen en helpen." },
  // Status quo (M2).
  { id: "aannemen", q: "Waarom niet gewoon iemand extra aannemen?", a: "Dat kan, als je die persoon vindt. Een extra medewerker gaat ook overtypen en nabellen. Wij halen dat voorwerk weg, zodat de mensen die je hebt toekomen aan prijzen, adviseren en klantcontact." },
  { id: "chatgpt", q: "Waarom niet gewoon ChatGPT of Copilot gebruiken?", a: "Prima voor één mail. Maar het kent jullie artikelen, eisen en klanten niet, het houdt niet bij wat nog openstaat, en iedere medewerker doet het anders. Wij richten één vaste werkwijze in op jullie eigen bronnen, met een overzicht van wat openstaat." },
  { id: "erp-module", q: "Waarom niet gewoon een module van ons ERP?", a: "Kijk daar eerst naar; dat doen we in het strategiegesprek ook. ERP-modules werken vaak alleen voor nette orders in dat ene pakket. Aanvragen die per mail, pdf of Excel binnenkomen en eerst compleet moeten worden, vallen daar vaak buiten." },
  // Bezwaren (M6, C9)
  { id: "fouten", q: "Wat als het systeem iets verkeerd leest?", a: "Dan ziet je medewerker dat in het concept, want niets gaat zonder controle de deur uit, tenzij we dat samen hebben afgesproken en getest. Ontbrekende of onduidelijke gegevens worden gemarkeerd. In de acceptatie testen we op jullie eigen voorbeelden, en correcties tellen mee in de meting." },
  { id: "rommelig", q: "Onze aanvragen zijn rommelig. Werkt dit dan wel?", a: "Dat toetsen we eerst met jullie eigen voorbeelden, voordat er iets gebouwd wordt. Wat ontbreekt of onduidelijk is, wordt gemarkeerd voor jullie team. Is de variatie te groot, dan zeggen we dat in het plan." },
  { id: "inzet", q: "Hoeveel tijd kost het ons?", a: "Voor het gesprek alleen 20 minuten. Bij het bouwen: één persoon die beslist en meedenkt, voorbeelden van het werk, en doorgaans twee gerichte werksessies. Daarna testen met het team." },
  { id: "doorlooptijd", q: "Hoe lang duurt het voordat het werkt?", a: "Een passende standaardoplossing kan doorgaans binnen 4–6 weken worden ingepland, na akkoord op het voorstel. De exacte planning staat in het voorstel; voor de eerste klanten maken we een eigen planning." },
];

export function faqById(id: FaqId): FaqItem {
  const f = faqs.find((x) => x.id === id);
  if (!f) throw new Error(`Onbekende FAQ: ${id}`);
  return f;
}
