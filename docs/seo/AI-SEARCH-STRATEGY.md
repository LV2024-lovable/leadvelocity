# Vindbaar in AI-zoekmachines

Datum: 2026-12-17. Feiten en bronnen staan in `RESEARCH-LOCAL-AI-SEARCH.md` (deel 3). Dit document zegt wat we ermee doen.

Vooraf: geen enkele maatregel hier garandeert een vermelding in een AI-antwoord. Google schrijft zelf dat optimaliseren voor AI-zoeken gewoon SEO is, dat er geen speciale bestanden of markup nodig zijn en dat je kritisch moet zijn op aanbieders die anders beweren.

## Wat de aanbieders zelf zeggen

- **Google (AI Overviews, AI Mode):** de pagina moet geïndexeerd zijn en met een snippet getoond mogen worden. Geen speciaal schema, geen `llms.txt`. Wat helpt: eigen, deskundige inhoud, crawlbaarheid, goede pagina-ervaring, een bedrijfsprofiel.
- **Bing/Copilot:** draait op de Bing-index. Aanmelden in Bing Webmaster Tools en IndexNow gebruiken versnelt opname.
- **ChatGPT, Claude, Perplexity:** eigen zoekcrawlers (OAI-SearchBot, Claude-SearchBot, PerplexityBot) die `robots.txt` volgen. Of ze JavaScript uitvoeren staat nergens; ga ervan uit dat alleen de HTML telt.
- **`llms.txt`:** een voorstel, geen standaard. Geen aanbieder bevestigt dat hij het bij andere sites uitleest.

## Wat we hebben gedaan

| Maatregel | Waarom |
|---|---|
| Alle indexeerbare pagina's hebben volledige tekst in de HTML (prerender) | Crawlers die geen JavaScript uitvoeren zien alles |
| Artikelen beginnen met een antwoord van twee tot vier zinnen | Een systeem dat één passage citeert, heeft een passage die op zichzelf staat |
| Datum van publicatie en laatste wijziging, zichtbaar en in de markup | Actualiteit is controleerbaar |
| Vraag-en-antwoordblokken op diensten en artikelen | Sluit aan op hoe vragen gesteld worden |
| Structured data met één vaste organisatie-`@id`; Service, Article, BreadcrumbList, WebApplication | Eenduidig wie de afzender is en wat de pagina is |
| Tabellen voor vergelijkingen (kosten, agent tegenover chatbot) | Gestructureerde feiten zijn makkelijker over te nemen |
| Bronnen bij claims over wetgeving | Controleerbaar |
| `robots.txt`: alle crawlers toegelaten, zoekcrawlers bij naam genoemd in het commentaar | Zie hieronder |
| `llms.txt` bijgewerkt met de nieuwe pagina's | Kost niets; geen verwachting |

## Crawlers: wat staat er en wat is niet besloten

`robots.txt` laat alles toe (`User-agent: *`, `Allow: /`). Dat was al zo; er is niets aan het beleid veranderd.

Gevolg: ook crawlers voor modeltraining (GPTBot, ClaudeBot, CCBot, meta-externalagent) en het stuurtoken Google-Extended vallen onder "toegestaan". Daarover is nooit een aparte keuze gemaakt.

**Keuze voor Bart.** Trainingscrawlers blokkeren raakt volgens de documentatie van de aanbieders de zichtbaarheid in zoeken niet. Toelaten vergroot de kans dat modellen de naam en het aanbod kennen zonder te zoeken; dat is aannemelijk maar niet te bewijzen of te meten. Voor een bureau dat gevonden wil worden is toelaten de gebruikelijke keuze. Tot er een besluit is, blijft het zoals het was.

## Wat we niet doen

- Geen verborgen tekst of aparte versies voor bots.
- Geen gekochte of opgezette vermeldingen. Google noemt dat uitdrukkelijk weinig zinvol.
- Geen tekst opknippen in losse brokjes voor machines.
- Geen claims over "gegarandeerd in ChatGPT".

## Wat hierna helpt

1. Search Console koppelen: daar staat een prestatierapport voor de generatieve AI-functies, met klikken.
2. Bing Webmaster Tools koppelen en de sitemap indienen. IndexNow kan later via een script na de build.
3. Echte vermeldingen op plekken die deze systemen lezen: partnerpagina's, branchemedia, klanten die naar ons verwijzen (`LINKBUILDING-OPPORTUNITIES.csv`). Alleen met akkoord per actie.
4. Een Google-bedrijfsprofiel, als het adres in aanmerking komt.

## Meten

- Verwijzers in analytics: `chatgpt.com`, `perplexity.ai`, `claude.ai`, `copilot.microsoft.com`, `gemini.google.com`. In Plausible zichtbaar onder bronnen zodra het aanstaat.
- Search Console: rapport generatieve AI.
- Handmatige steekproef per kwartaal: tien vaste vragen in ChatGPT, Perplexity, Claude en Google AI Mode; noteren of en hoe Lead Velocity genoemd wordt. Antwoorden wisselen per keer, dus dit is een indicatie.
