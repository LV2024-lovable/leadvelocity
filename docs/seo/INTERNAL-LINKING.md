# Interne links

Datum: 2026-12-17.

## Model

```
Home
├─ /diensten ── 22 dienstpagina's (koopintentie)
├─ /oplossingen ── 4 oplossingspagina's (thema's)
├─ /cases ── 6 cases (bewijs)
├─ /kennisbank ── artikelen (vragen)
├─ /ai-roi-calculator (hulpmiddel)
├─ /prijzen, /aanpak, /over, /contact, /veiligheid
└─ /ai-bureau-amsterdam (lokaal)
```

Richting van de links: artikelen en hulpmiddelen wijzen naar dienstpagina's; dienstpagina's wijzen naar cases, naar elkaar en naar het gesprek. Zo komt de waarde van informatieve pagina's terecht bij de pagina's die moeten verkopen.

## Regels

1. Elke indexeerbare pagina heeft minstens één inkomende link vanaf een andere pagina dan de sitemap. `check-seo.mjs` meldt weespagina's.
2. Elk artikel linkt naar één hoofddienst in de lopende tekst, naar twee tot vier verwante pagina's onderaan en naar gesprek, calculator of voorbeelden (veld `cta`).
3. Elke dienstpagina linkt naar verwante diensten (bestaand blok), naar minstens één case en, waar het artikel bestaat, naar het kennisbankartikel over dezelfde vraag (veld `readMore`).
4. Ankertekst beschrijft de bestemming: "AI-agents laten bouwen", niet "klik hier". Twee pagina's die op elkaar lijken krijgen verschillende ankerteksten (offertes maken / offertes opvolgen).
5. Links naar noindex-pagina's (doelgroep- en campagnepagina's, archief) alleen waar een bezoeker er iets aan heeft; niet in menu of footer.
6. Geen lijsten met tientallen links onderaan pagina's.

## Wat er nu staat

| Van | Naar | Hoe |
|---|---|---|
| Menu | Diensten, Oplossingen, Cases, Aanpak, Prijzen, Over ons, Contact | Ongewijzigd |
| Footer | Kennisbank, ROI-calculator, AI-bureau in Amsterdam (bij het adres) | Toegevoegd |
| `/diensten` | Alle 22 dienstpagina's, per groep | Vierde groep "Advies en implementatie" toegevoegd |
| Zeven nieuwe dienstpagina's | Verwante diensten, kennisbankartikel, cases | Velden `readMore` en `integrations`, nieuw blok in `Dienst.tsx` |
| `/prijzen` | Calculator en het kostenartikel | `prijzenPage.moreLinks` |
| `/kennisbank` | Alle artikelen per cluster, calculator | Sjabloon |
| Artikelen | Dienst, calculator of gesprek, verwante artikelen | Links in de tekst en blok "Verder lezen" |
| `/ai-roi-calculator` | Gesprek (met bron `roi_calculator`), artikel over ROI | Sjabloon |
| `/ai-bureau-amsterdam` | Diensten, cases, contact | Sjabloon |

## Nog te doen

| Wat | Waarom | Prio |
|---|---|---|
| De vijftien oudere dienstpagina's een `readMore` geven naar het passende artikel en naar de nieuwe adviespagina's | Ze linken nu alleen via "verwante diensten" | 1 |
| Cases laten linken naar de dienst die erbij hoort (Dome → AI-outreach, Upply → recruitmentsoftware) | Bewijs en aanbod verbinden | 1 |
| `/aanpak` laten linken naar `/diensten/ai-implementatie` en het artikel "zelf of uitbesteden" | Zelfde onderwerp | 2 |
| `/veiligheid` laten linken naar de artikelen over AI Act en AVG zodra die er zijn | Cluster 6 | 2 |
| Homepage: één link naar de kennisbank of calculator in een bestaand blok | Nu alleen via de footer bereikbaar | 2, keuze Bart: de homepage-volgorde is net vastgesteld |
| Branchepagina's onder `/voorbeelden` laten linken naar twee passende diensten | Verbindt branche met aanbod | 3 |

## Controle

`node scripts/check-seo.mjs` na elke build: kapotte interne links en weespagina's zijn fouten.
