# Meetplan

Datum: 2026-12-17.

## Stand

| Middel | Stand | Nodig |
|---|---|---|
| Plausible (zonder cookies) | Ingebouwd, staat uit | `analytics.plausibleDomain` invullen in `src/content/site.ts`; account bij Plausible. De privacytekst volgt automatisch |
| Google Search Console | Geen toegang | Domein verifiëren via DNS (bij voorkeur als domeinproperty), sitemap indienen |
| Bing Webmaster Tools | Geen toegang | Importeren vanuit Search Console kan in één stap |
| Velddata Core Web Vitals (CrUX) | Niet beschikbaar | Komt vanzelf in Search Console bij genoeg bezoek |
| Positiemeting | Niet ingericht | Search Console is voorlopig genoeg |

Zonder deze drie is er geen nulmeting. Alles in `SEO-AUDIT.md` is labmeting en handmatige controle.

## Gebeurtenissen

Alle gebeurtenissen lopen via `track()` in `src/lib/track.ts`. Er gaan alleen niet-persoonlijke parameters mee (paginasoort, categorie, proces, campagne, pakket, knop, demo, stap, kanaal). Geen namen, mailadressen, telefoonnummers of formulierinhoud. De invoer van de calculator wordt niet verstuurd.

| Gebeurtenis | Wanneer | Rol |
|---|---|---|
| `form_submit_success` | Aanvraag strategiegesprek verstuurd | **Conversie** (de enige) |
| `form_start` | Eerste veld van het formulier aangeraakt | Stap in de funnel |
| `form_submit_error` | Versturen mislukt | Bewaking |
| `cta_click` | Klik op een knop met `cta_id` | Stap in de funnel |
| `contact_click` | Klik op telefoon of mail | Zachte conversie, apart tellen |
| `calculator_start` | Eerste wijziging in de ROI-calculator | Nieuw |
| `calculator_result` | Anderhalve seconde na de eerste wijziging: de bezoeker heeft een eigen uitkomst gezien (één keer per bezoek) | Nieuw |
| `demo_open`, `demo_step` | Demo geopend, stap bekeken | Betrokkenheid |
| `meeting_booked` | Gereserveerd voor de agenda-koppeling | Nog niet in gebruik |

Dubbel tellen voorkomen: alleen `form_submit_success` telt als conversie. `/bedankt` is geen tweede doel. `cta_click` naar het formulier is een stap, geen conversie.

De bron van een aanvraag zit in de link naar het formulier (`?source=`), bijvoorbeeld `roi_calculator`. Zo is te zien welke pagina de aanvraag opleverde zonder iets persoonlijks te meten.

## Wat we volgen

**Per maand, uit Search Console**
- Vertoningen, klikken en gemiddelde positie per paginasoort: diensten, kennisbank, calculator, lokaal, cases.
- Zoekopdrachten per pagina, naast de hoofdterm in `KEYWORD-MAPPING.csv`.
- Indexering: aantal geïndexeerde pagina's tegenover 58 in de sitemap; meldingen over doorverwijzingen, soft 404's en "gecrawld, niet geïndexeerd".
- Core Web Vitals (veld), zodra er data is.
- Rapport generatieve AI-functies.

**Per maand, uit Plausible**
- Organische bezoeken per landingspagina.
- Aanvragen per landingspagina en per bron.
- Gebruik van de calculator: start, uitkomst, doorklik naar het gesprek.
- Verwijzers uit AI-diensten: `chatgpt.com`, `perplexity.ai`, `claude.ai`, `copilot.microsoft.com`, `gemini.google.com`.

**Per kwartaal**
- Steekproef in AI-zoekmachines (zie `AI-SEARCH-STRATEGY.md`).
- Nieuwe verwijzende domeinen (Search Console, rapport Links).
- Lighthouse op vijf vaste pagina's, met echte vertraging.

## Doelen

Er zijn geen streefcijfers vastgelegd, omdat er geen nulmeting is. Voorstel: drie maanden na livegang de eerste cijfers als nulmeting nemen en dan doelen stellen per paginasoort.

Wat wel nu al geldt, als ondergrens:
- Alle 58 pagina's uit de sitemap geïndexeerd binnen acht weken na indienen.
- Geen fouten in `check-seo.mjs` bij elke build.
- LCP onder 2,5 s en CLS onder 0,1 in het lab op de vijf vaste pagina's.

## Toegang die ontbreekt

Search Console, Bing Webmaster Tools, Plausible, DNS-beheer (voor verificatie), hostinginstellingen bij Cloudflare (statuscodes, cache), een linkdatabase (Ahrefs of vergelijkbaar; de koppeling is aanwezig maar niet geautoriseerd).
