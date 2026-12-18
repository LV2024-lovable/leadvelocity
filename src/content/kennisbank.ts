import { formatEuro, priceAnchor } from "./pricing";

/**
 * Kennisbank onder /kennisbank/<slug>. Eén artikel = één object in `articles`; route, sitemap, prerender,
 * structured data en het overzicht volgen vanzelf (zie content/routes.ts en pages/site/KennisbankArtikel.tsx).
 *
 * Regels:
 * - Elk artikel beantwoordt één zoekvraag en begint met een kort antwoord dat op zichzelf te lezen is.
 * - Geen cijfers zonder bron. Eigen prijzen komen uit pricing.ts; wat we niet weten, zeggen we.
 * - Geen persoonsnamen: de auteur is Lead Velocity (besluit 2026-12-17).
 * - Links in tekst: [label](/pad). Alleen interne paden of volledige https-URL's.
 * - `updated` alleen aanpassen als de inhoud echt is gewijzigd; de datum staat op de pagina en in de sitemap.
 * "Automatiseren" mag hier in titels (uitzondering voor vindbaarheid, net als bij de dienstpagina's).
 */
export type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  | { type: "note"; title: string; text: string };

export type ArticleCta = "calculator" | "gesprek" | "voorbeelden";

export type Article = {
  slug: string;
  cluster: ClusterId;
  /** Zichtbare titel (de H1). */
  title: string;
  seoTitle: string;
  seoDescription: string;
  /** Eén regel voor het overzicht. */
  teaser: string;
  /** Kort antwoord bovenaan: twee tot vier zinnen die de vraag beantwoorden. */
  answer: string;
  published: string;
  updated: string;
  blocks: Block[];
  faqs: { q: string; a: string }[];
  /** Verder lezen: diensten, cases, tools en andere artikelen. */
  related: { label: string; href: string }[];
  cta: ArticleCta;
  sources?: { label: string; url: string }[];
};

export type ClusterId = "implementatie" | "processen" | "agents" | "keuzes";

export const knowledgePath = (slug: string) => `/kennisbank/${slug}`;

export const knowledgePage = {
  seoTitle: "Kennisbank: AI in het mkb, zonder omwegen | Lead Velocity",
  seoDescription: "Praktische antwoorden over AI in het mkb: wat het kost, welke processen geschikt zijn, wat een AI-agent is en hoe je het rendement berekent.",
  eyebrow: "Kennisbank",
  title: "Antwoorden op de vragen die je vóór de start hebt.",
  intro: "Wat kost het, waar begin je, wat levert het op en wanneer moet je het juist niet doen. Geschreven vanuit het werk dat we bouwen en beheren, zonder cijfers die we niet kunnen onderbouwen.",
  clusters: [
    { id: "implementatie" as ClusterId, label: "Kosten en rendement" },
    { id: "processen" as ClusterId, label: "Processen en toepassingen" },
    { id: "agents" as ClusterId, label: "AI-agents" },
    { id: "keuzes" as ClusterId, label: "Keuzes en vergelijkingen" },
  ],
  labels: {
    answer: "Kort antwoord",
    contents: "In dit artikel",
    by: "Door Lead Velocity",
    published: "Gepubliceerd",
    updated: "Bijgewerkt",
    faq: "Vragen",
    faqTitle: "Nog een paar vragen.",
    related: "Verder lezen",
    relatedTitle: "Wat hierbij hoort.",
    sources: "Bronnen",
    read: "Lees het artikel",
    all: "Alle artikelen",
    breadcrumb: "Kennisbank",
    method: "Hoe we dit schrijven: vanuit systemen die we zelf bouwen en beheren. Eigen prijzen komen van onze prijspagina; cijfers van anderen noemen we alleen met bron.",
  },
  cta: {
    calculator: { title: "Reken het door voor je eigen proces.", body: "Vul in hoe vaak het werk terugkomt en hoe lang het duurt. Je ziet direct de uren, de waarde daarvan en de terugverdientijd.", button: "Open de ROI-calculator", href: "/ai-roi-calculator" },
    gesprek: { title: "Benieuwd wat dit voor je eigen proces betekent?", body: "In twintig minuten kijken we naar het werk dat bij jou steeds terugkomt. Daarna krijg je een kort plan. Beide zijn gratis.", button: "Plan een gratis strategiegesprek", href: "/strategiegesprek" },
    voorbeelden: { title: "Zien hoe het er in de praktijk uitziet?", body: "Vijf uitgewerkte voorbeelden, van offerteaanvraag tot planning. Elk laat zien wat het systeem voorbereidt en wat je team beslist.", button: "Bekijk de voorbeelden", href: "/voorbeelden" },
  },
};

const setup = formatEuro(priceAnchor.setupFrom);
const monthly = formatEuro(priceAnchor.monthlyFrom);

export const articles: Article[] = [
  {
    slug: "wat-kost-ai-implementatie",
    cluster: "implementatie",
    title: "Wat kost AI-implementatie voor een mkb-bedrijf?",
    seoTitle: "Wat kost AI-implementatie in het mkb? | Lead Velocity",
    seoDescription: `Wat AI-implementatie kost, hangt af van proces, bronnen, koppelingen en beheer. Bij ons: projecten vanaf ${setup}, beheer vanaf ${monthly} per maand.`,
    teaser: "Waar de prijs van afhangt, welke kosten vaak vergeten worden en wat je vooraf vast kunt leggen.",
    answer: `De kosten bestaan uit twee delen: eenmalig bouwen en maandelijks beheren. Bij ons begint een project bij ${setup} en beheer bij ${monthly} per maand, exclusief btw. Wat je precies betaalt, hangt vooral af van het aantal bronnen en koppelingen, de variatie in het werk en hoeveel het systeem zelfstandig mag doen. Een vaste prijs vooraf is mogelijk zodra het proces is afgebakend.`,
    published: "2026-12-17",
    updated: "2026-12-17",
    blocks: [
      { type: "h2", text: "De twee soorten kosten" },
      { type: "p", text: "AI-implementatie kost geld op twee momenten. Eerst bij het bouwen: het proces uitwerken, het systeem inrichten, koppelen aan je software en testen met je team. Daarna elke maand: het systeem in de gaten houden, bijstellen als bronnen of werkwijzen veranderen, en het verbruik van de AI-modellen zelf." },
      { type: "p", text: `Wij werken met een vaste prijs per opdracht. Een project begint bij ${setup}, beheer bij ${monthly} per maand, beide exclusief btw. Het gesprek en het korte plan daarvoor zijn gratis; betalen begint pas bij het bouwen. Hoe dat in elkaar zit, staat op de pagina [prijzen](/prijzen).` },
      { type: "h2", text: "Vijf dingen die de prijs bepalen" },
      { type: "table", caption: "Wat de prijs van een AI-implementatie omhoog of omlaag brengt", head: ["Factor", "Lager", "Hoger"], rows: [
        ["Het proces", "Eén proces met een duidelijk begin en eind", "Meerdere processen of veel uitzonderingen"],
        ["De bronnen", "Eén mailbox of één formulier", "Mail, telefoon, WhatsApp en portalen door elkaar"],
        ["De koppelingen", "Software met een bestaande koppeling of export", "Een pakket zonder koppeling, of maatwerk aan beide kanten"],
        ["De controle", "Het systeem zet klaar, een medewerker keurt goed", "Het systeem voert zelf acties uit, met afspraken en tests per actie"],
        ["Het volume", "Tientallen aanvragen per week", "Honderden per dag, met pieken"],
      ] },
      { type: "p", text: "De eerste factor weegt het zwaarst. Een proces dat elke week op dezelfde manier terugkomt, is goedkoper te bouwen dan drie processen die half op elkaar lijken. Daarom beginnen we met één proces en breiden we pas uit als dat werkt." },
      { type: "h2", text: "Kosten die vaak vergeten worden" },
      { type: "ul", items: [
        "Verbruik van AI-modellen. Elke verwerkte mail of elk gesprek kost een klein bedrag. Bij normaal mkb-volume is dat een bescheiden post, maar leg vooraf vast wie het betaalt en wat er gebeurt als het volume groeit.",
        "Licenties van je bestaande software. Soms is een hoger abonnement nodig om een koppeling te mogen gebruiken.",
        "Berichtkosten. Sms, WhatsApp Business en telefonie rekenen per bericht of per minuut.",
        "Tijd van je eigen team. Iemand moet voorbeelden aanleveren, meekijken bij het testen en beslissen over uitzonderingen. Reken op een paar uur per week tijdens het bouwen.",
        "Wijzigingen na oplevering. Een nieuw proces of een nieuwe koppeling is meerwerk. Kleine aanpassingen horen in het beheer te zitten.",
      ] },
      { type: "h2", text: "Vaste prijs of uurtje-factuurtje?" },
      { type: "p", text: "Een vaste prijs kan alleen als vooraf vastligt wat wordt opgeleverd. Dat is ook het nut ervan: het dwingt beide kanten om het proces eerst scherp te krijgen. Bij werk op uurbasis ligt het risico van een vage opdracht bij jou." },
      { type: "p", text: "Wij leggen in het voorstel vast wat het systeem doet, welke bronnen en koppelingen erbij horen, wat niet is inbegrepen en wanneer het beheer start. Code en data blijven van jou; ook dat hoort in het voorstel te staan. Meer daarover lees je bij [veiligheid en data](/veiligheid)." },
      { type: "h2", text: "Wanneer is het zijn geld waard?" },
      { type: "p", text: "Dat hangt af van hoe vaak het werk terugkomt en hoeveel tijd het per keer kost. Een taak van tien minuten die tweehonderd keer per week voorkomt, is een ander verhaal dan een taak van een uur die één keer per maand speelt. Met de [ROI-calculator](/ai-roi-calculator) reken je het door met je eigen getallen, en in [hoe bereken je de ROI van AI](/kennisbank/roi-van-ai-berekenen) lees je welke aannames ertoe doen." },
      { type: "note", title: "Wanneer wij het afraden", text: "Als het werk te weinig voorkomt, als elke aanvraag anders is of als de gegevens die nodig zijn nergens digitaal staan. Dan kost het bouwen meer dan het oplevert, en zeggen we dat in het gesprek." },
    ],
    faqs: [
      { q: "Kan ik klein beginnen?", a: "Ja, en dat raden we aan. Begin met één proces, één kanaal en één team. Werkt het, dan breid je uit met een tweede kanaal of een tweede proces." },
      { q: "Zit het verbruik van de AI-modellen in de maandprijs?", a: "Dat leggen we per opdracht vast in het voorstel, samen met wat er gebeurt als het volume sterk groeit. Zo kom je niet voor verrassingen te staan." },
      { q: "Wat gebeurt er als we stoppen met het beheer?", a: "De code en de data zijn van jou. Je kunt het systeem zelf beheren of door een andere partij laten beheren." },
      { q: "Is er subsidie voor AI in het mkb?", a: "Er bestaan regelingen voor innovatie en digitalisering, maar de voorwaarden wisselen per regeling en per jaar. Vraag je accountant of de RVO wat op dat moment geldt; wij rekenen in een voorstel niet met subsidie." },
    ],
    related: [
      { label: "Prijzen: zo werkt een vaste prijs per opdracht", href: "/prijzen" },
      { label: "ROI-calculator: reken het door voor je eigen proces", href: "/ai-roi-calculator" },
      { label: "AI-implementatie: wat we doen, van gesprek tot beheer", href: "/diensten/ai-implementatie" },
      { label: "Zelf AI implementeren of uitbesteden?", href: "/kennisbank/ai-implementeren-zelf-of-uitbesteden" },
    ],
    cta: "calculator",
  },
  {
    slug: "roi-van-ai-berekenen",
    cluster: "implementatie",
    title: "Hoe bereken je de ROI van AI?",
    seoTitle: "ROI van AI berekenen: zo reken je eerlijk | Lead Velocity",
    seoDescription: "De ROI van AI bereken je in vier stappen: uren per jaar, het deel dat het systeem overneemt, de waarde van die uren en de kosten.",
    teaser: "Vier stappen, drie soorten opbrengst en de aannames waar de uitkomst op staat of valt.",
    answer: "Reken eerst uit hoeveel uur per jaar het werk nu kost: aantal keer per week, maal de tijd per keer, maal het aantal werkweken. Schat dan welk deel het systeem overneemt en wat een uur van je team kost. Zet daar de bouwkosten en de maandelijkse kosten tegenover. Houd vrijgespeelde tijd en echte kostenbesparing uit elkaar: uren die vrijkomen zijn pas geld als je ze ergens anders voor gebruikt of als je er iets voor uitspaart.",
    published: "2026-12-17",
    updated: "2026-12-17",
    blocks: [
      { type: "h2", text: "Stap 1: hoeveel uur kost het werk nu?" },
      { type: "p", text: "Neem één taak die steeds terugkomt, bijvoorbeeld een offerteaanvraag verwerken. Tel hoe vaak dat per week gebeurt en meet een week lang hoe lang het echt duurt, inclusief opzoeken, navragen en overtypen. Schattingen uit het hoofd vallen bijna altijd te laag uit, omdat het opzoekwerk niet wordt meegeteld." },
      { type: "p", text: "De som is eenvoudig: aantal keer per week, maal minuten per keer, gedeeld door zestig, maal het aantal werkweken per jaar. Tachtig aanvragen per week van twaalf minuten is zestien uur per week. Over zesenveertig werkweken is dat ruim zevenhonderd uur per jaar." },
      { type: "h2", text: "Stap 2: welk deel neemt het systeem over?" },
      { type: "p", text: "Nooit alles. Een medewerker blijft controleren en beslissen, en een deel van de aanvragen is te afwijkend om voor te bereiden. Wees hier voorzichtig. Wij noemen vooraf geen vast aandeel, omdat het per proces verschilt; in de test met echte voorbeelden wordt het zichtbaar. Reken bij twijfel met een laag en een hoog scenario." },
      { type: "h2", text: "Stap 3: wat is een uur waard?" },
      { type: "p", text: "Gebruik de loonkosten per uur, dus inclusief werkgeverslasten, en niet het bruto uurloon. Je salarisadministratie of accountant weet dit getal. Het tarief waarvoor je iemand aan een klant doorbelast, is hier niet het juiste getal, tenzij de vrijgekomen uren ook echt declarabel worden." },
      { type: "h2", text: "Stap 4: wat kost het?" },
      { type: "p", text: "Tel de eenmalige bouwkosten en twaalf keer de maandelijkse kosten op. Neem ook de uren van je eigen team tijdens het bouwen mee. Welke posten vaak worden vergeten, staat in [wat kost AI-implementatie](/kennisbank/wat-kost-ai-implementatie)." },
      { type: "h2", text: "Drie soorten opbrengst, niet door elkaar halen" },
      { type: "table", caption: "Het verschil tussen tijd, capaciteit en kostenbesparing", head: ["Soort", "Wat het is", "Wanneer het geld is"], rows: [
        ["Tijdsbesparing", "Uren die het team niet meer aan deze taak kwijt is", "Nog niet. Het is een aantal uren."],
        ["Capaciteitswaarde", "Die uren maal de loonkosten per uur", "Als de uren naar ander werk gaan dat iets oplevert: meer offertes, snellere opvolging, minder achterstand"],
        ["Kostenbesparing", "Kosten die je werkelijk niet meer maakt", "Als je minder inhuurt, minder overwerk betaalt of een vacature niet hoeft te vervullen"],
      ] },
      { type: "p", text: "De meeste mkb-bedrijven die wij spreken, willen niemand ontslaan. Ze komen mensen tekort. Dan is de opbrengst vooral capaciteit: hetzelfde team verwerkt meer, of houdt tijd over voor klanten. Dat is waardevol, maar het staat niet als besparing op de winst-en-verliesrekening. Reken jezelf dus niet rijk met een bedrag dat je nergens terugziet." },
      { type: "h2", text: "Terugverdientijd" },
      { type: "p", text: "Deel de bouwkosten door wat het systeem per maand netto oplevert: de maandelijkse waarde min de maandelijkse kosten. Is dat getal negatief, dan verdient het zich bij deze aannames niet terug en moet je het proces, het volume of de aanpak opnieuw bekijken." },
      { type: "h2", text: "Wat niet in de som past" },
      { type: "ul", items: [
        "Snelheid. Een klant die binnen het uur een offerte krijgt, kiest vaker voor jou. Dat is echt, maar zonder eigen meting kun je er geen getal op zetten.",
        "Fouten. Minder overtypen betekent minder herstelwerk. Tel het pas mee als je weet hoeveel fouten je nu maakt.",
        "Afhankelijkheid. Als het werk nu in het hoofd van één collega zit, is vastleggen ook een verzekering.",
      ] },
      { type: "note", title: "Onze eigen regel", text: "Wij beloven vooraf geen opbrengst in geld. We spreken af wat we meten, meten dat vóór en na de oplevering, en laten de cijfers van jouw eigen proces het werk doen." },
    ],
    faqs: [
      { q: "Wat is een redelijke terugverdientijd?", a: "Daar is geen vaste norm voor. Kijk naar wat in je bedrijf gebruikelijk is voor investeringen in software of machines. Belangrijker is of de aannames kloppen: meet het volume en de tijd per taak voordat je rekent." },
      { q: "Moet ik rekenen met het bruto uurloon?", a: "Nee, met de loonkosten per uur: salaris plus werkgeverslasten, vakantiegeld en pensioen. Dat getal ligt duidelijk hoger dan het bruto uurloon." },
      { q: "Wat als het systeem minder overneemt dan gedacht?", a: "Daarom reken je met een laag en een hoog scenario, en begin je met één proces. Na de test met echte voorbeelden weet je welk scenario het dichtst bij de praktijk ligt." },
    ],
    related: [
      { label: "ROI-calculator: vul je eigen getallen in", href: "/ai-roi-calculator" },
      { label: "Wat kost AI-implementatie voor een mkb-bedrijf?", href: "/kennisbank/wat-kost-ai-implementatie" },
      { label: "Welke bedrijfsprocessen kun je automatiseren met AI?", href: "/kennisbank/welke-bedrijfsprocessen-automatiseren-met-ai" },
      { label: "Aanpak: wat we meten en wanneer", href: "/aanpak" },
    ],
    cta: "calculator",
  },
  {
    slug: "welke-bedrijfsprocessen-automatiseren-met-ai",
    cluster: "processen",
    title: "Welke bedrijfsprocessen kun je automatiseren met AI?",
    seoTitle: "Welke bedrijfsprocessen automatiseren met AI? | Lead Velocity",
    seoDescription: "Geschikte processen komen vaak terug, beginnen digitaal en volgen een patroon. Vijf kenmerken, voorbeelden per afdeling en wanneer het niet loont.",
    teaser: "Vijf kenmerken van een geschikt proces, voorbeelden per afdeling en wanneer je het beter laat.",
    answer: "Geschikt zijn processen die vaak terugkomen, digitaal binnenkomen en een herkenbaar patroon hebben, ook als de invoer rommelig is. Denk aan offerteaanvragen, orders per mail, klantvragen, opvolging van offertes en rapportages. Minder geschikt is werk dat zelden voorkomt, elke keer anders is of leunt op kennis die nergens is vastgelegd. AI doet daarbij het voorwerk; een medewerker controleert en beslist.",
    published: "2026-12-17",
    updated: "2026-12-17",
    blocks: [
      { type: "h2", text: "Vijf kenmerken van een geschikt proces" },
      { type: "ol", items: [
        "Het komt vaak terug. Dagelijks of wekelijks, door meer dan één persoon.",
        "Het begint digitaal. Een mail, een formulier, een WhatsApp-bericht, een bestand of een telefoongesprek dat kan worden uitgeschreven.",
        "Er zit een patroon in. De aanvragen verschillen, maar de stappen zijn steeds dezelfde: lezen, opzoeken, aanvullen, antwoorden.",
        "De benodigde gegevens bestaan. Artikelen, prijzen, klanten en afspraken staan in een systeem of bestand, niet alleen in iemands hoofd.",
        "Een fout is te herstellen. Er zit een medewerker tussen het voorwerk en de klant.",
      ] },
      { type: "p", text: "Voldoet een proces aan vier van de vijf, dan is het de moeite waard om door te rekenen. Het verschil met klassieke automatisering zit in het derde punt: gewone software heeft nette, vaste invoer nodig. AI kan ook overweg met een mail waarin de helft ontbreekt, of een foto van een typeplaatje." },
      { type: "h2", text: "Voorbeelden per afdeling" },
      { type: "table", caption: "Processen die we in het mkb het vaakst tegenkomen", head: ["Afdeling", "Proces", "Wat AI voorbereidt", "Wat je team beslist"], rows: [
        ["Verkoop binnendienst", "Offerteaanvragen", "Aanvraag uitlezen, artikelen en prijzen opzoeken, concept-offerte klaarzetten", "Prijs, korting en verzenden"],
        ["Verkoop buitendienst", "Prospects vinden en benaderen", "Bedrijven onderzoeken, een aanleiding zoeken, eerste bericht opstellen", "Wie benaderd wordt en wat er uitgaat"],
        ["Orderverwerking", "Orders per mail of PDF", "Orderregels overnemen, afwijkingen markeren", "Akkoord en uitzonderingen"],
        ["Klantenservice", "Terugkerende klantvragen", "Antwoord opzoeken in eigen bronnen, concept klaarzetten of direct antwoorden binnen afspraken", "Lastige gevallen en klachten"],
        ["Planning en service", "Meldingen en afspraken", "Melding compleet maken, afspraak voorstellen en bevestigen", "Prioriteit en inzet van mensen"],
        ["Werving", "Sollicitanten opvolgen", "Eerste vragen stellen, gegevens vastleggen, gesprek inplannen", "Wie doorgaat"],
        ["Directie", "Rapportages", "Cijfers uit meerdere systemen samenbrengen", "Wat ermee gebeurt"],
      ] },
      { type: "p", text: "Uitgewerkt tot op de stap zie je dit bij de [voorbeelden](/voorbeelden). Welke diensten erbij horen: [procesautomatisering](/diensten/procesautomatisering) voor aanvragen en orders, [AI-agents](/diensten/ai-agents) voor werk in je eigen systemen, een [AI-telefonist](/diensten/ai-telefonist) of [WhatsApp-assistent](/diensten/whatsapp-assistent) voor de eerste lijn, en [dashboards](/diensten/dashboards-rapportages) voor rapportages." },
      { type: "h2", text: "Waar je beter niet begint" },
      { type: "ul", items: [
        "Werk dat een paar keer per jaar voorkomt. Het bouwen kost dan meer dan het oplevert.",
        "Beslissingen met grote gevolgen voor mensen, zoals aannemen, ontslaan of krediet weigeren. AI kan informatie klaarzetten; de beslissing hoort bij een mens.",
        "Processen die zelf niet kloppen. Een rommelig proces wordt met AI een snel rommelig proces. Eerst het proces, dan het systeem.",
        "Werk waarvoor de gegevens ontbreken. Zonder actuele prijzen of voorraad kan geen systeem een goede offerte voorbereiden.",
      ] },
      { type: "h2", text: "Hoe kies je het eerste proces?" },
      { type: "p", text: "Maak een lijst van het werk waar twee of meer mensen elke week tijd aan kwijt zijn. Zet er per taak bij hoe vaak het voorkomt en hoe lang het duurt. Kies het proces met veel volume en weinig risico, niet het proces dat het meest irriteert. Een eerste succes dat het team dagelijks merkt, maakt de tweede stap makkelijker." },
      { type: "p", text: "Wil je weten of het zich terugverdient, vul dan het volume en de tijd per taak in bij de [ROI-calculator](/ai-roi-calculator). In het [strategiegesprek](/strategiegesprek) lopen we je lijst langs en zeggen we ook welke processen we zouden laten liggen." },
      { type: "note", title: "Let op de regels", text: "Sinds februari 2025 vraagt de Europese AI-verordening dat organisaties die AI gebruiken zorgen voor voldoende kennis bij de mensen die ermee werken. Voor de meeste toepassingen in dit artikel gelden verder lichte eisen, maar leg vast wat het systeem doet en wie controleert." },
    ],
    faqs: [
      { q: "Moeten onze gegevens eerst op orde zijn?", a: "Niet perfect. Het systeem moet wel ergens de juiste artikelen, prijzen of klantgegevens kunnen vinden. Wat ontbreekt, wordt bij de eerste test snel zichtbaar, en dat is vaak al nuttig om te weten." },
      { q: "Werkt dit met onze bestaande software?", a: "In de meeste gevallen wel. Waar een koppeling bestaat, gebruiken we die. Waar die er niet is, werken we met een export en import, of bouwen we een koppeling." },
      { q: "Hoeveel processen kun je tegelijk aanpakken?", a: "Begin met één. Een tweede proces gaat sneller, omdat de koppelingen en de afspraken over controle er dan al liggen." },
      { q: "Vervangt dit medewerkers?", a: "Daar is het niet voor bedoeld. Het systeem doet het voorwerk; je team controleert, beslist en heeft meer tijd voor klanten. De bedrijven die wij spreken komen eerder mensen tekort dan dat ze er te veel hebben." },
    ],
    related: [
      { label: "Voorbeelden: vijf processen uitgewerkt", href: "/voorbeelden" },
      { label: "Procesautomatisering met AI", href: "/diensten/procesautomatisering" },
      { label: "Documentverwerking met AI", href: "/diensten/documentverwerking" },
      { label: "Wat is een AI-agent?", href: "/kennisbank/wat-is-een-ai-agent" },
      { label: "Hoe bereken je de ROI van AI?", href: "/kennisbank/roi-van-ai-berekenen" },
    ],
    cta: "voorbeelden",
    sources: [
      { label: "Verordening (EU) 2024/1689 (AI-verordening), artikel 4 en artikel 113", url: "https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32024R1689" },
    ],
  },
  {
    slug: "wat-is-een-ai-agent",
    cluster: "agents",
    title: "Wat is een AI-agent? En wanneer is een chatbot genoeg?",
    seoTitle: "Wat is een AI-agent? Verschil met een chatbot | Lead Velocity",
    seoDescription: "Een AI-agent voert taken uit in je systemen; een chatbot beantwoordt vragen. Het verschil, voorbeelden uit het mkb en wat een agent zelf mag.",
    teaser: "Het verschil tussen antwoorden en uitvoeren, met voorbeelden en de grenzen die je vooraf afspreekt.",
    answer: "Een AI-agent is software die een taak uitvoert in plaats van alleen een antwoord te geven. De agent leest een aanvraag, zoekt gegevens op in je systemen, zet een concept klaar of werkt een record bij, en houdt bij wat nog openstaat. Een chatbot beantwoordt vragen in een gesprek. Heb je alleen veel dezelfde vragen, dan is een chatbot genoeg. Moet er na het antwoord nog iets gebeuren, dan heb je een agent nodig.",
    published: "2026-12-17",
    updated: "2026-12-17",
    blocks: [
      { type: "h2", text: "Het verschil in één tabel" },
      { type: "table", caption: "Chatbot, klassieke automatisering en AI-agent naast elkaar", head: ["", "Chatbot", "Klassieke automatisering", "AI-agent"], rows: [
        ["Wat het doet", "Beantwoordt vragen", "Voert vaste stappen uit", "Voert een taak uit, ook bij wisselende invoer"],
        ["Invoer", "Een vraag in een gesprek", "Nette, vaste gegevens", "Mails, bijlagen, gesprekken, records"],
        ["Werkt in je systemen", "Meestal niet", "Ja, volgens vaste regels", "Ja, binnen afgesproken grenzen"],
        ["Kan omgaan met uitzonderingen", "Beperkt", "Nee, loopt vast", "Herkent ze en legt ze voor"],
        ["Typisch gebruik", "Veelgestelde vragen", "Factuur boeken, data doorzetten", "Aanvraag verwerken, offerte opvolgen, lead onderzoeken"],
      ] },
      { type: "h2", text: "Wat een agent doet, stap voor stap" },
      { type: "p", text: "Neem een offerteaanvraag die per mail binnenkomt. Een agent leest de mail en de bijlage, herkent om welke artikelen het gaat, zoekt prijzen en voorraad op, merkt dat het afleveradres ontbreekt, zet een concept-offerte klaar en een korte vraag aan de klant over het adres. Je medewerker ziet het geheel, past aan wat nodig is en verstuurt." },
      { type: "p", text: "De agent gebruikt daarvoor een taalmodel om te begrijpen wat er staat, en gereedschap om iets te doen: je CRM lezen, een record bijwerken, een mail opstellen. Welk gereedschap de agent krijgt, bepaalt wat hij kan. Dat is ook waar je de grenzen legt." },
      { type: "h2", text: "Wat een agent zelf mag" },
      { type: "p", text: "Dit is de belangrijkste keuze bij het bouwen, en ze is niet technisch. Wij werken met drie niveaus." },
      { type: "ol", items: [
        "Klaarzetten. De agent bereidt voor; er gaat niets uit zonder akkoord van een medewerker. Hier begint bijna elk project.",
        "Zelf doen binnen afspraken. De agent mag vastgelegde handelingen zelf uitvoeren, zoals een afspraak bevestigen of een standaardvraag beantwoorden. De rest legt hij voor.",
        "Zelfstandig met controle achteraf. Alleen voor handelingen met weinig risico en na een testperiode, met een logboek van alles wat is gedaan.",
      ] },
      { type: "p", text: "Prijzen, kortingen, klachten en alles wat een klantrelatie raakt, blijft bij je team. Dat is geen beperking van de techniek maar een afspraak. Hoe we dat vastleggen, lees je bij [veiligheid en data](/veiligheid)." },
      { type: "h2", text: "Voorbeelden uit ons eigen werk" },
      { type: "ul", items: [
        "Voor [Dome Auctions](/cases/dome-auctions) zoekt het systeem per veiling uit welke bedrijven een koper kunnen zijn en stelt het de eerste berichten op in de taal van de ontvanger. Het team beslist wat er uitgaat.",
        "Voor [Upply Jobs](/cases/upply-jobs) bouwden we een laag bovenop hun bestaande recruitmentsysteem die sales voorbereidt.",
        "Een [AI-telefonist](/diensten/ai-telefonist) is een agent met een stem: hij neemt op, beantwoordt vragen, legt gegevens vast en zet door naar een medewerker.",
      ] },
      { type: "h2", text: "Wanneer is een chatbot genoeg?" },
      { type: "p", text: "Als het werk ophoudt bij het antwoord. Openingstijden, levertijden, hoe een retour werkt: een goede chatbot of [WhatsApp-assistent](/diensten/whatsapp-assistent) met toegang tot je eigen informatie lost dat op. Zodra er iets moet worden opgezocht in een systeem, vastgelegd of opgevolgd, schiet een chatbot tekort en praat je over een agent." },
      { type: "h2", text: "Wat het vraagt van je bedrijf" },
      { type: "ul", items: [
        "Toegang tot de systemen waar de agent in moet werken, met eigen rechten die je kunt intrekken.",
        "Echte voorbeelden om mee te testen, inclusief de lastige.",
        "Iemand die tijdens het bouwen beslist over uitzonderingen.",
        "Afspraken over wat de agent logt en wie dat kan inzien.",
      ] },
    ],
    faqs: [
      { q: "Is een AI-agent hetzelfde als ChatGPT?", a: "Nee. ChatGPT en Claude zijn taalmodellen met een gespreksvenster. Een agent gebruikt zo'n model als onderdeel, en heeft daarnaast toegang tot je systemen en vaste afspraken over wat hij mag doen." },
      { q: "Kan een agent fouten maken?", a: "Ja. Daarom geeft een goed gebouwde agent aan wat hij niet zeker weet, gaat er bij het begin niets de deur uit zonder akkoord, en wordt alles gelogd. Fouten uit de testperiode gebruiken we om hem bij te stellen." },
      { q: "Welk AI-model gebruiken jullie?", a: "Dat hangt af van de taak. We kiezen per onderdeel het model dat het werk goed en betaalbaar doet, en bouwen zo dat het model later te vervangen is." },
      { q: "Wat kost een AI-agent?", a: "Dat hangt af van het aantal bronnen, de koppelingen en wat de agent zelf mag. Elke opdracht krijgt vooraf een vaste prijs; op de prijspagina staat waar projecten en beheer beginnen." },
    ],
    related: [
      { label: "AI-agents laten bouwen", href: "/diensten/ai-agents" },
      { label: "AI-chatbot voor klantvragen", href: "/diensten/ai-chatbot" },
      { label: "Case Dome Auctions: outreach per veiling", href: "/cases/dome-auctions" },
      { label: "Welke bedrijfsprocessen kun je automatiseren met AI?", href: "/kennisbank/welke-bedrijfsprocessen-automatiseren-met-ai" },
      { label: "Prijzen", href: "/prijzen" },
    ],
    cta: "voorbeelden",
  },
  {
    slug: "ai-implementeren-zelf-of-uitbesteden",
    cluster: "keuzes",
    title: "Zelf AI implementeren of uitbesteden?",
    seoTitle: "Zelf AI implementeren of uitbesteden? Zo kies je | Lead Velocity",
    seoDescription: "Zelf doen, iemand aannemen of een AI-bureau inschakelen: wat past bij je team en proces. Met een vergelijking en acht vragen voor elk bureau.",
    teaser: "Drie routes naast elkaar, en acht vragen die je elk AI-bureau moet stellen.",
    answer: "Zelf doen past als je iemand in huis hebt met tijd en technische kennis, en als het om losse taken gaat. Iemand aannemen past als AI een vast onderdeel van je bedrijf wordt en je genoeg werk hebt voor een volledige functie. Uitbesteden past als je een proces wilt laten werken zonder zelf een team op te bouwen. Let bij uitbesteden vooral op drie dingen: van wie de code en data zijn, wie het beheert en of de prijs vooraf vastligt.",
    published: "2026-12-17",
    updated: "2026-12-17",
    blocks: [
      { type: "h2", text: "Drie routes naast elkaar" },
      { type: "table", caption: "Zelf doen, aannemen of uitbesteden", head: ["", "Zelf doen", "Iemand aannemen", "Uitbesteden aan een bureau"], rows: [
        ["Past bij", "Losse taken, eerste proeven", "AI als vast onderdeel van het bedrijf", "Eén of meer processen die moeten gaan werken"],
        ["Wat je nodig hebt", "Een collega met tijd en technische kennis", "Genoeg werk voor een volledige functie, en iemand die kan aansturen", "Een duidelijk proces en een aanspreekpunt"],
        ["Snelheid", "Hangt af van de tijd die overblijft", "Eerst werven en inwerken", "Start zodra de opdracht vastligt"],
        ["Risico", "Het blijft liggen als het druk wordt", "Kennis zit bij één persoon", "Afhankelijkheid, tenzij code en data van jou zijn"],
        ["Beheer", "Dezelfde collega, naast het gewone werk", "In huis", "Bij het bureau, of later zelf"],
      ] },
      { type: "h2", text: "Wanneer zelf doen prima is" },
      { type: "p", text: "Voor veel dingen heb je geen bureau nodig. Een medewerker die met ChatGPT, Claude of Copilot een tekst voorbereidt, een samenvatting maakt of een formule laat uitleggen, heeft vooral een goede werkinstructie nodig en afspraken over welke gegevens erin mogen. Ook een eenvoudige koppeling met een tool als n8n of Make kan een handige collega zelf bouwen." },
      { type: "p", text: "Het wordt anders zodra het systeem elke dag moet draaien, aan je CRM of ERP hangt en klanten er iets van merken. Dan gaat het om testen, bewaken, fouten opvangen en bijhouden als er iets verandert. Dat is het werk dat naast een volle agenda blijft liggen." },
      { type: "h2", text: "Wanneer een eigen specialist loont" },
      { type: "p", text: "Als AI een kern van je product of dienst wordt, wil je de kennis in huis. Houd er rekening mee dat één specialist zelden alles kan: processen uitwerken, bouwen, koppelen, beveiligen en beheren zijn verschillende vakken. Veel bedrijven beginnen daarom met een bureau en nemen later iemand aan die het overneemt. Dat kan alleen als de code en de documentatie van jou zijn." },
      { type: "h2", text: "Acht vragen voor elk AI-bureau" },
      { type: "ol", items: [
        "Van wie zijn de code en de data na oplevering?",
        "Krijg ik vooraf een vaste prijs, en wat valt daarbuiten?",
        "Wie beheert het systeem, en wat zit er in het beheer?",
        "Wat mag het systeem zelf doen, en waar beslist mijn team?",
        "Kan ik een systeem zien dat bij een klant in gebruik is?",
        "Wat gebeurt er als het model of een koppeling verandert?",
        "Waar staan mijn gegevens en wie kan erbij?",
        "Wat is jullie advies als mijn proces er niet geschikt voor is?",
      ] },
      { type: "p", text: "Een bureau dat op de laatste vraag geen antwoord heeft, verkoopt uren. Onze eigen antwoorden staan op [aanpak](/aanpak), [prijzen](/prijzen) en [veiligheid en data](/veiligheid), en in de [cases](/cases) zie je wat er draait." },
      { type: "h2", text: "Hoe wij het doen" },
      { type: "p", text: "Wij zijn een [AI-bureau in Amsterdam](/ai-bureau-amsterdam) dat voor het mkb bouwt en beheert. Het begint met een gratis gesprek van twintig minuten en een kort plan. Daarna volgt een voorstel met een vaste prijs. Code en data zijn van jou, en je kunt het beheer later zelf overnemen. Past het proces niet, dan zeggen we dat in het gesprek." },
    ],
    faqs: [
      { q: "Kunnen we beginnen met een bureau en het later zelf doen?", a: "Ja, als dat vooraf is afgesproken. Vraag om de code, de documentatie en een overdracht. Bij ons zijn code en data vanaf het begin van jou." },
      { q: "Hebben we een IT-afdeling nodig?", a: "Nee. Je hebt wel iemand nodig die toegang tot de systemen kan regelen en iemand die het proces kent. Vaak is dat een binnendienstmanager of de eigenaar zelf." },
      { q: "Is een standaardpakket niet goedkoper?", a: "Soms wel, en dan raden we dat aan. Een pakket past als je proces lijkt op dat van iedereen. Maatwerk past als het proces juist is waarmee je je onderscheidt, of als het aan je bestaande systemen moet hangen." },
    ],
    related: [
      { label: "AI-implementatie voor het mkb", href: "/diensten/ai-implementatie" },
      { label: "AI-consultancy: eerst weten waar je begint", href: "/diensten/ai-consultancy" },
      { label: "AI-bureau in Amsterdam", href: "/ai-bureau-amsterdam" },
      { label: "Wat kost AI-implementatie voor een mkb-bedrijf?", href: "/kennisbank/wat-kost-ai-implementatie" },
      { label: "Aanpak: vier stappen van gesprek tot beheer", href: "/aanpak" },
    ],
    cta: "gesprek",
  },
];

export const knowledgeRoutes = ["/kennisbank", ...articles.map((a) => knowledgePath(a.slug))];
