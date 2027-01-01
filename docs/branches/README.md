# Landingspagina's per branche

Stand 2027-01-02. Dit document beschrijft welke soorten landingspagina's er zijn, waar de inhoud staat en hoe je een branche toevoegt. Het vervangt de opzet in `docs/superpowers/specs/2026-11-04-branchepaginas-design.md` waar die twee elkaar tegenspreken.

## Drie soorten pagina's

| Soort | Doel | URL | Inhoud | Indexeerbaar |
|---|---|---|---|---|
| Branchepagina | Lead Velocity als partner voor één branche: wat er speelt, acht toepassingen over het hele bedrijf, één voorbeeld, aanpak | `/voorbeelden/<branche>` | `src/content/branches.ts` | Per branche, na akkoord op de copy |
| Use-casepagina (dienst) | Eén toepassing uitgediept, over branches heen | `/diensten/<slug>` | `src/content/services.ts` | Ja |
| Campagnepagina | Eén boodschap voor één campagne, met een eigen formulier of demo | `/campagnes/<id>`, `/automatisering/<slug>` | `src/content/campaigns.ts`, `src/content/niches/` | Nee (noindex) |

Regels die overlap voorkomen:

- Een branche heeft één pagina. De vier doelgroeppagina's van 2026-10 (`/groothandels` en de drie andere) verwijzen door naar hun branchepagina, met behoud van de querystring.
- Een toepassing wordt op één plek uitgediept: de dienstpagina. Een branchepagina beschrijft de toepassing in de taal van de branche en linkt met `service` naar de dienst. De dienstpagina linkt vanzelf terug ("Uitgewerkt per branche").
- Een campagnepagina is noindex en staat niet in menu, footer of sitemap. Zo concurreert hij niet met de branche- en dienstpagina's in Google.
- De nichepagina's onder `/automatisering` (kleine bedrijven, één proces met demo en check) staan beschreven in `docs/niches/README.md`.

## Opbouw van een branchepagina

Sjabloon: `src/pages/site/BranchPage.tsx`. Filter en kaarten: `src/components/branches/SolutionExplorer.tsx`.

1. Hero: pijn in de woorden van de branche, knop naar het strategiegesprek en een knop naar de toepassingen.
2. Wat er speelt en wat je herkent.
3. Toepassingen, te filteren op onderdeel van het bedrijf. Details (beslissing, bronnen, meting, pakket) klappen uit. Elke kaart heeft een eigen knop naar het formulier; de bron (`source`) bevat de branche en de toepassing.
4. Eén uitgewerkt voorbeeld, met per stap of het systeem of het team aan zet is. Gelabeld als illustratief.
5. Systemen in de branche, de vier fasen en waar we op letten.
6. Cases met dezelfde techniek (alleen als `caseSlugs` is ingevuld; cases uit een andere branche worden zo benoemd).
7. Eerste stap, vragen, diensten achter de toepassingen, andere branches, bronnen.

Alle toepassingen staan in de HTML, ook zonder JavaScript. De filter en de knop "Toon alle" op mobiel verbergen alleen.

## Een branche toevoegen

1. Voeg het id toe aan `BranchId` in `src/content/types.ts`.
2. Voeg het dossier toe in `src/content/branches.ts`, met `indexable: false`. Route, prerender, kaart op `/voorbeelden` en teruglinks op dienstpagina's volgen vanzelf.
3. Draai `npx tsx scripts/check-content.ts`, `npx tsc --noEmit -p tsconfig.app.json`, `npm run build` en `node scripts/check-seo.mjs`.
4. Bekijk de pagina op desktop en mobiel.
5. Na akkoord op de copy: `indexable: true` en de route in `indexableRoutes` (`src/content/site.ts`).

Wat de check bewaakt:

- Zeven tot negen toepassingen in minstens vier domeinen, waaronder verkoop. Geen domein heeft meer dan de helft. Een pagina kan dus niet om één toepassing draaien.
- Elke toepassing noemt wat het team beslist, wat we meten, waar het uit put en een pakket.
- `service` wijst naar een bestaande dienst en `caseSlugs` naar een gepubliceerde case.
- Het voorbeeld laat zien wat het team beslist. Er zijn vier fasen, minstens drie systemen, grenzen en drie vragen.
- SEO-titel tot 65 tekens, description van 70 tot 165 tekens, H1 tot 90 tekens.
- De algemene regels: geen bedragen, geen percentages, geen verboden woorden, "je" naar de lezer.

## Schrijfregels voor een dossier

- Begin bij het werk van de branche, niet bij de techniek. Een pijnpunt is een situatie die een planner of binnendienst herkent.
- Een toepassing zegt wat er nu misgaat, wat er daarna klaarstaat en wie beslist. Geen beloofde cijfers; wel wat je kunt meten.
- Prijzen, voorraad en planning komen uit de systemen van de klant, nooit uit het model. Zeg dat waar het ertoe doet.
- Systeemnamen zijn voorbeelden, geen referenties.
- Een feit over de branche krijgt een bron in `sources`. Is er geen bron, dan staat het feit er niet.
- Een nieuwe branche zonder sectoronderzoek blijft `indexable: false`.

## Meten

Elke knop geeft een `source` mee aan het formulier (`branche-<id>`, `branche-<id>-<toepassing>`, `branche-<id>-eerste-stap`, `branche-<id>-bottom`). In Plausible: `cta_click` met `cta_id`, bij een toepassing ook `usecase_id`, bij de filter `variant` met het domein. Zo is per branche te zien welke toepassingen interesse trekken.
