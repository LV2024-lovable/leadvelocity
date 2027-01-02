# SEO-voortgang

Laatst bijgewerkt: 2027-01-02. De branches `seo-groei`, `seo-404-titels` en `seo-titels-kruimels-snelheid` staan live; `seo-indexering` (2027-01-02) nog niet. Zie `CHANGELOG.md` voor de laatste meting.

## Onderzocht

| Wat | Hoe | Uitkomst |
|---|---|---|
| Techniek van de live site | curl, Lighthouse | `SEO-AUDIT.md` |
| Zoekwoorden | Google Ads-volumes NL via DataForSEO (o11); 748 termen, 506 met volume | `KEYWORD-RESEARCH.csv`, `KEYWORD-MAPPING.csv` |
| Concurrenten | 38 zoekresultaten via Serper (o11); 20 bureaus bekeken | `COMPETITOR-ANALYSIS.md` |
| Linkkansen | Openbare bronnen; 48 kansen | `LINKBUILDING-OPPORTUNITIES.csv` |
| Lokale SEO en AI-zoeken | Officiële documentatie van Google, Bing, OpenAI, Anthropic, Perplexity | `RESEARCH-LOCAL-AI-SEARCH.md` |

Kosten externe data: ongeveer USD 0,37 uit de o11-wallet. Er was geen budget afgesproken.

## Gebouwd

Zie `CHANGELOG.md`. Kort: canonieke host hersteld, eerste scherm zichtbaar zonder JavaScript, sitemap en doorverwijspagina's uit de build, structured data per paginasoort, zeven dienstpagina's, kennisbank met vijf artikelen, ROI-calculator, één lokale pagina, een eigen SEO-controle.

## Getest

| Test | Uitkomst |
|---|---|
| `npx tsc --noEmit` | Geen fouten |
| `npx tsx scripts/check-content.ts` | Slaagt |
| `npm run build` | 68 pagina's, sitemap met 58 URL's, 22 doorverwijzingen, 404.html |
| `node scripts/check-seo.mjs` | Geen fouten, 23 waarschuwingen over lengte van titel of description |
| Lighthouse mobiel, echte vertraging, acht pagina's | Performance 98–99, SEO 100, Best practices 100, Toegankelijkheid 96–100, LCP 1,7–2,1 s, CLS 0–0,01 |
| Schermafbeeldingen 390 en 1440 px, zes pagina's | Geen horizontale overloop, geen consolefouten |
| `npm run lint` | Twee fouten in bestaande shadcn-bestanden, niet van dit werk |
| `npx tsx scripts/check-redirects.ts` | Faalt, zoals op main: de controle is verouderd |

Niet getest: gedrag op de echte hosting (statuscodes, cache), Rich Results Test van Google, het formulier end-to-end vanaf de nieuwe pagina's, schermlezers, andere browsers dan Chromium. Geen vergelijking beeld-voor-beeld tussen live en de branch; alleen een controle op het oog van zes pagina's.

## Problemen onderweg

- Lighthouse met gesimuleerde vertraging geeft tegen localhost onbruikbare cijfers; gemeten met echte vertraging.
- De previewserver geeft zonder slash aan het eind de homepage-HTML terug. Leek een hydration-fout, was het niet.
- Het reservelettertype kan niet op elke schermbreedte exact dezelfde regelafbreking geven. Restverschuiving is klein en binnen de norm.
- `main` kreeg tijdens het werk twee merges; samengevoegd, conflicten in `services.ts`, `site.ts`, `llms.txt` en de sitemap opgelost met behoud van beide.

## Open

| Wat | Wie | Prio |
|---|---|---|
| Branch beoordelen en live zetten | Bart | 1 |
| Search Console en Bing Webmaster Tools koppelen, sitemap indienen; op 2027-01-02 toont Google de nieuwe pagina's, het aantal is zonder Search Console niet te bepalen | Bart (DNS) | 1 |
| Na publicatie van `seo-indexering`: IndexNow-melding versturen (`npm run seo:indexnow -- --send`) | Bart (akkoord) | 1 |
| Plausible aanzetten | Bart | 1 |
| Echte 404 en 301: opgelost op 2027-01-02 met de overstap naar Cloudflare Pages (`docs/hosting/cloudflare-pages.md`); een overstap naar TanStack Start is hiervoor niet meer nodig | Gedaan | 2 |
| Rich Results Test na livegang | Na deploy | 1 |
| Oudere dienstpagina's en cases onderling linken (`INTERNAL-LINKING.md`) | Vervolg | 2 |
| Bundel opsplitsen | Vervolg | 2 |
| Artikelen 6–45 uit de roadmap | Vervolg | 2 |
| `check-redirects.ts` herstellen | Vervolg | 3 |
| Zoekwoorddata voor drie pagina's van main (kopers voor voorraad, afspraken bevestigen, sollicitanten nabellen) | Vervolg | 3 |
| `KEYWORD-MAPPING.csv` steekproefsgewijs nalopen; de toewijzing is met patroonregels gedaan | Vervolg | 3 |

## Toegang die ontbreekt

Search Console, Bing Webmaster Tools, analytics, DNS, hostinginstellingen, een linkdatabase. Daardoor: geen velddata, geen rankings, geen indexeringsstatus, geen backlinkprofiel.

## Beslissingen voor Bart

1. **Persoonsnamen.** De opdracht vroeg om een oprichter met naam (auteur bij artikelen, Person in de structured data). `CLAUDE.md` verbiedt namen op de site sinds 2026-12-17. Gevolgd: geen namen; auteur is Lead Velocity. De meeste concurrenten tonen wel een persoon. Blijft dit zo?
2. **"Automatiseren" in titels van kennisbankartikelen.** Toegestaan in de controle, omdat mensen zo zoeken. Akkoord?
3. **Trainingscrawlers.** Nu toegestaan omdat alles is toegestaan; nooit apart besloten. Zo laten of blokkeren? Zie `AI-SEARCH-STRATEGY.md`.
4. **Google-bedrijfsprofiel.** Is Dynamostraat 44 een kantoor waar tijdens openingstijden iemand van Lead Velocity zit? Alleen dan komt het in aanmerking.
5. **Postcode en KvK.** Nog steeds niet op de site; nodig voor vermeldingen elders.
6. **Kleurcontrast van de oranje en blauwe labels.** Aanpassen raakt de huisstijl.
7. **Homepage-kop op mobiel:** vier regels in plaats van drie op grotere telefoons. Akkoord?
8. **Twee paren pagina's die op elkaar lijken:** offertes maken / offertes opvolgen, AI-telefonist / leads nabellen. Nu elk met een eigen zoekterm; na drie maanden data beslissen of samenvoegen beter is.
9. **Vermeldingen aanvragen** (n8n-partners, Supabase, Clutch, klanten): niets gedaan; per actie akkoord nodig.
10. **Prijzen op dienstpagina's.** Concurrenten tonen ze; de afspraak is van niet. Kostenvragen lopen nu via `/prijzen` en het kostenartikel.

## Aannames om na te kijken

- Zoekvolumes zijn bandbreedtes; "ai agency 5.400" en "ai agent 5.400" delen mogelijk dezelfde.
- Uit het concurrentieonderzoek: aantallen als "13 van de 20 hebben een calculator" zijn op één moment geteld.
- Uit het linkonderzoek: voorwaarden van partnerprogramma's (n8n: minstens drie klanten; Claude Partner Network mogelijk tien of meer medewerkers) kunnen veranderen; nakijken voor aanmelding.
- "FAQ-resultaten worden door Google niet meer getoond": uit vakmedia en de wijzigingslijst van Google, zie het onderzoeksdocument.
