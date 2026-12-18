# SEO-audit leadvelocity.nl

Datum: 2026-12-17. Branch: `seo-groei`. Niets hiervan staat op productie.

## Hoe is gemeten

- Live site (`https://leadvelocity.nl`) opgehaald met curl en bekeken met Lighthouse 12 (mobiel, labmeting).
- Lokale build (`npm run build`, daarna `vite preview`) met dezelfde Lighthouse-instellingen.
- Zoekresultaten: 38 Nederlandse zoekopdrachten via Serper (o11). Zoekvolumes: Google Ads-data voor Nederland via DataForSEO (o11).
- Eigen controle na de build: `node scripts/check-seo.mjs` (titel, description, canonical, H1, JSON-LD, sitemap, interne links, weespagina's).

Wat niet gemeten kon worden: velddata (CrUX), Search Console, Bing Webmaster Tools en analytics. Er is geen toegang en Plausible staat uit. Alle snelheidscijfers hieronder zijn labmetingen, geen metingen bij echte bezoekers. Rankings zijn niet gemeten, behalve de vaststelling dat leadvelocity.nl in geen van de 38 bekeken zoekresultaten stond.

## Nulmeting (live, vóór de wijzigingen)

| Pagina | Methode | Performance | Toegankelijkheid | Best practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|---|
| Home | Lighthouse, gesimuleerde vertraging | 88 | 97 | 100 | 100 | 3,1 s | 0 |
| /diensten/ai-agents | Lighthouse, gesimuleerde vertraging | 93 | – | – | – | 2,9 s | – |
| Home | Lighthouse, echte vertraging (devtools) | 79 | – | – | – | 5,3 s | – |
| /diensten/ai-agents | Lighthouse, echte vertraging (devtools) | 79 | – | – | – | 5,2 s | – |

De meting met echte vertraging is de eerlijkste: de tekst in het eerste scherm bleef onzichtbaar tot 213 kB JavaScript was geladen.

## Na de wijzigingen (lokale build, echte vertraging, mobiel)

| Pagina | Performance | Toegankelijkheid | Best practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| Home | 98 | 97 | 100 | 100 | 2,1 s | 0 |
| /diensten/ai-agents | 99 | 96 | 100 | 100 | 1,7 s | 0,001 |
| /diensten/ai-consultancy | 98 | 96 | 100 | 100 | 1,8 s | 0,002 |
| /kennisbank | 99 | 96 | 100 | 100 | 1,7 s | 0,001 |
| /kennisbank/wat-kost-ai-implementatie | 98 | 96 | 100 | 100 | 2,1 s | 0 |
| /ai-roi-calculator | 99 | 96 | 100 | 100 | 1,8 s | 0,01 |
| /prijzen | 99 | 100 | 100 | 100 | 1,8 s | 0,001 |
| /ai-bureau-amsterdam | 99 | 96 | 100 | 100 | 1,7 s | 0,001 |

Kanttekening: lokaal is er geen netwerkafstand tot de server. Op productie komt de reactietijd van de hosting erbij. Meet opnieuw na livegang. INP is in het lab niet te meten; de vervanger (Total Blocking Time) was 0 tot 10 ms.

Doelen uit de opdracht: SEO 100 gehaald, Performance 95+ gehaald, Best practices 95+ gehaald, LCP onder 2,5 s gehaald, CLS onder 0,1 gehaald. Toegankelijkheid 95+ gehaald; het enige resterende punt is kleurcontrast (zie M7).

## Bevindingen

Status: **opgelost** (in deze branch), **deels**, **open**.

### Kritiek

| # | Bevinding | Gevolg | Werk | Status |
|---|---|---|---|---|
| K1 | Canonicals, sitemap, structured data en `llms.txt` wezen naar `www.leadvelocity.nl`, terwijl `www` met een 301 doorverwijst naar het domein zonder `www`. | Elke canonical wees naar een adres dat doorverwijst. Google moet dan zelf kiezen welke versie telt; sitemap-URL's worden als "doorverwezen" gemeld. | Klein | Opgelost: `SITE_URL` is `https://leadvelocity.nl`, alle verwijzingen volgen. `check-seo.mjs` faalt als `www.` terugkomt. |
| K2 | Tekst in het eerste scherm was onzichtbaar tot de JavaScript-bundel geladen was (reveal-animatie startte pas via JS). | LCP 5,2–5,3 s bij echte vertraging. Bezoekers op mobiel zien seconden lang een leeg donker vlak. | Klein | Opgelost: het eerste scherm animeert met CSS en wacht niet op JS. Zelfde beweging, vertraging per element afgetopt op 0,3 s. |

### Hoog

| # | Bevinding | Gevolg | Werk | Status |
|---|---|---|---|---|
| H1 | Geen pagina voor de zoektermen met het meeste commerciële volume: ai consultancy (880), ai implementatie (140), ai chatbot, documentverwerking, offertes maken met AI (70), claude/chatgpt voor bedrijven, n8n. | Geen kans op die zoekopdrachten. | Groot | Opgelost: zeven dienstpagina's toegevoegd in het bestaande sjabloon. |
| H2 | Geen informatieve content. Vragen als "wat is een ai agent" (880) en "wat kost ai" hadden geen pagina. | Geen instroom bovenin de funnel, niets om naar te verwijzen of te citeren. | Groot | Deels: `/kennisbank` met vijf volledige artikelen; roadmap met 45 onderwerpen. |
| H3 | Onbekende adressen geven status 200 met de homepage-HTML (soft 404). | Google kan onzin-URL's indexeren of de site als onbetrouwbaar zien. | Hosting | Deels: de build schrijft `404.html` (noindex). Of Lovable die serveert met status 404 is niet te testen zonder deploy. Open voor hosting. |
| H4 | Doorverwijzingen van oude adressen (`/adviesgesprek`, `/werkstroomcheck`, …) werkten alleen in de browser na het laden van JS. | Zoekmachines zien een 200 met de homepage in plaats van een doorverwijzing; oude links geven geen waarde door. | Middel | Deels: de build schrijft per oude URL een pagina met canonical naar het nieuwe adres en een directe doorverwijzing. Een echte 301 kan alleen op hostingniveau. |
| H5 | Geen meting: Plausible staat uit, geen Search Console, geen Bing Webmaster Tools. | Resultaat van dit werk is niet te meten; problemen met indexering blijven onzichtbaar. | Klein | Open: actie voor Bart. Zie `MEASUREMENT-PLAN.md`. |
| H6 | leadvelocity.nl stond in geen van de 38 bekeken zoekresultaten. | Vertrekpunt is nul organische zichtbaarheid op commerciële termen. | – | Vaststelling. |
| H7 | Geen interactief hulpmiddel; 13 van de 20 bekeken concurrenten hebben een scan of calculator. | Minder redenen om terug te komen of te linken; bezoekers die nog niet willen bellen hebben geen tussenstap. | Middel | Opgelost: `/ai-roi-calculator`, uitkomst zonder contactgegevens. |

### Midden

| # | Bevinding | Gevolg | Werk | Status |
|---|---|---|---|---|
| M1 | Titels en descriptions van dienstpagina's sloten niet aan op hoe mensen zoeken ("AI-telefonist" zonder "telefoonassistent", "leadgeneratie" zonder "B2B"). | Lagere relevantie en doorklik. | Klein | Opgelost voor de dienstpagina's. Er blijven 23 waarschuwingen over lengte (titel boven 65 of description boven 165 tekens), vooral op `/oplossingen/*`, `/voorbeelden/*` en de vijf nieuwste pagina's van main. Niet aangepast: bestaande copy. |
| M2 | Structured data alleen voor organisatie en FAQ. Geen Service, Article, BreadcrumbList of WebApplication. | Zoekmachines moeten de paginasoort raden; geen kruimelpad in resultaten. | Klein | Opgelost: `serviceSchema`, `articleSchema`, `knowledgeIndexSchema`, `calculatorSchema`, `localSchema` in `src/content/schema.ts`, alle gekoppeld aan één organisatie-`@id`. |
| M3 | Sitemap was een handmatig bijgehouden bestand zonder betrouwbare `lastmod`. | Nieuwe pagina's worden vergeten (gebeurde al). | Klein | Opgelost: de build schrijft `dist/sitemap.xml` uit dezelfde lijst als de routes; `lastmod` komt uit de artikeldatum of de laatste contentcommit. |
| M4 | Alle content zit in één JavaScript-bestand (ongeveer 848 kB, 247 kB gzip). | Trage interactie op zwakke telefoons; groeit met elke pagina. | Middel | Open. Na K2 raakt dit de eerste weergave niet meer, wel de tijd tot interactie. Voorstel: content per route laden. |
| M5 | Lettertype wisselde zichtbaar en verschoof tekst (CLS tot 0,117 nadat K2 was opgelost). | Verspringende tekst. | Klein | Opgelost: reservelettertype met dezelfde maten ("Geist Fallback"), homepage-kop met vaste breedte in `em`. Op enkele schermbreedtes kan één regel nog anders afbreken. |
| M6 | Lettertypen en statische bestanden hebben geen lange cachetijd. | Herhaalbezoek laadt onnodig opnieuw. | Hosting | Open: instelling van Lovable/Cloudflare. |
| M7 | Kleurcontrast: oranje en blauwe labels (`nx-label`) halen de norm niet. | Toegankelijkheid 96–97 in plaats van 100. | Klein | Open: raakt de huisstijlkleuren, dus een keuze voor Bart. |
| M8 | Archiefpagina's (`/inzichten` en ouder) hebben geen eigen HTML; vóór JS krijgt een crawler de homepage. | Ze zijn noindex, dus beperkt risico. Wel verwarrend voor crawlers. | Klein | Open, lage prioriteit. |
| M9 | `scripts/check-redirects.ts` meldt fouten die er niet zijn (dienstroutes uit de contentlijst, `/oplossingen`). | De controle is niet meer bruikbaar als poort. | Klein | Open: bestond al op main. `check-seo.mjs` dekt het belangrijkste nu af. |
| M10 | Geen lokale pagina, terwijl er gezocht wordt op "ai bureau" (140) en "ai agency amsterdam" (50). | Geen kans op lokale zoekopdrachten. | Klein | Opgelost: één pagina `/ai-bureau-amsterdam`. Geen stadspagina's zonder vestiging. |

### Laag

| # | Bevinding | Status |
|---|---|---|
| L1 | Adressen met en zonder slash aan het eind geven dezelfde pagina. | Afgedekt door de canonical. |
| L2 | `llms.txt` wordt door geen enkele aanbieder officieel uitgelezen. | Blijft staan, bijgewerkt. Kost niets. |
| L3 | FAQ-markup levert bij Google geen uitgebreid resultaat meer op. | Markup blijft: onschadelijk, andere systemen kunnen het lezen. |
| L4 | Geen Google-bedrijfsprofiel gevonden. | Open: hangt af van wat Dynamostraat 44 is. Zie `RESEARCH-LOCAL-AI-SEARCH.md` §2.1. |
| L5 | Geen backlinkprofiel gemeten (geen toegang tot een linkdatabase). | Open. Kansen staan in `LINKBUILDING-OPPORTUNITIES.csv`. |

## Wat goed was en zo blijft

- Vooraf gerenderde HTML per route: crawlers zien tekst zonder JavaScript.
- Eén H1 per pagina, logische koppen, Nederlandse `lang`.
- Copy centraal in `src/content/*`, bewaakt door `check-content.ts`.
- Geen verzonnen bewijs, cases met echte bedrijven.
- HTTPS, geen gemengde inhoud, Best practices 100.
