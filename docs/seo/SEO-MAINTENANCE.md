# SEO-onderhoud

Voor wie de site bijhoudt. Alles staat in de repo; er is geen CMS.

## Vaste controle voor elke wijziging

```
npx tsx scripts/check-content.ts
npm run build
node scripts/check-seo.mjs
```

Alle drie zonder fouten. Meldt de build "lastmod: N pagina('s) gewijzigd", draai dan `npm run seo:lastmod` en commit `src/content/lastmod.json`; zo krijgt alleen een gewijzigde pagina een nieuwe datum in de sitemap. `check-seo.mjs --table` toont per pagina de lengte van titel en description en het aantal inkomende links.

Lokaal bekijken: `npx vite preview` en adressen openen **met een slash aan het eind** (`/diensten/ai-agents/`). Zonder slash geeft de previewserver de homepage-HTML terug; dat is een eigenschap van de previewserver, niet van de site.

## Een artikel toevoegen

1. Hoofdterm kiezen uit `CONTENT-ROADMAP.md`; volume en zoekresultaat nakijken.
2. In `src/content/kennisbank.ts` een object toevoegen aan `articles`:
   - `slug`, `cluster`, `title` (de H1), `seoTitle` (tot 65 tekens), `seoDescription` (tot 165 tekens), `teaser`
   - `answer`: twee tot vier zinnen die de vraag beantwoorden
   - `published` en `updated` (JJJJ-MM-DD)
   - `blocks`: `h2`, `h3`, `p`, `ul`, `ol`, `table`, `note`. Links in tekst als `[label](/pad)`
   - `faqs`, `related`, `cta` (`calculator`, `gesprek` of `voorbeelden`), eventueel `sources`
3. Route, sitemap, structured data en overzicht volgen vanzelf.
4. Het artikel toevoegen aan `public/llms.txt` onder "Kennisbank".
5. Regels: geen procenten of cijfers zonder bron, geen persoonsnamen, prijzen alleen via `priceAnchor`. `check-content.ts` bewaakt dit.

## Een artikel bijwerken

Tekst aanpassen en `updated` op vandaag zetten. Alleen bij een inhoudelijke wijziging, niet bij een tikfout.

## Een dienstpagina toevoegen

1. Eerst nagaan of er geen bestaande pagina is voor dezelfde zoekterm (`KEYWORD-MAPPING.csv`).
2. Object toevoegen aan `services` in `src/content/services.ts`, in een bestaande groep.
3. Het pad toevoegen aan `indexableRoutes` in `src/content/site.ts`.
4. Regel toevoegen in `public/llms.txt` en in `KEYWORD-MAPPING.csv`.
5. Geen prijzen op de pagina; verwijzen naar `/prijzen`.

## Een pagina verwijderen of verhuizen

1. Regel toevoegen in `src/content/redirects.ts` (oud → nieuw).
2. Het oude pad uit `indexableRoutes` halen.
3. De build schrijft een doorverwijspagina. Interne links naar het oude adres aanpassen; `check-seo.mjs` meldt ze.

## Na een publicatie

1. Live nakijken: `curl -s https://leadvelocity.nl/sitemap.xml | grep -c "<loc>"` en één gewijzigde pagina.
2. Bing en andere IndexNow-deelnemers op de hoogte brengen, met akkoord van Bart: `npm run seo:indexnow -- --send` (alles) of met paden erachter (`-- --send /prijzen`). Zonder `--send` zie je alleen wat er verstuurd zou worden.
3. Google kent geen IndexNow: daar de sitemap in Search Console laten staan en voor een belangrijke nieuwe pagina "Indexering aanvragen".

## Maandelijks

- Search Console: indexering, nieuwe zoekopdrachten, pagina's met vertoningen maar weinig klikken (titel en description herzien).
- Twee tot vier artikelen uit de roadmap.
- `CHANGELOG.md` bijwerken.

## Per kwartaal

- Lighthouse op home, een dienstpagina, een artikel, de calculator en `/prijzen`:
  `npx lighthouse@12 <url> --throttling-method=devtools`
- Artikelen ouder dan een jaar nalopen op actualiteit; `updated` aanpassen na herziening.
- Pagina's zonder vertoningen na zes maanden: samenvoegen, herschrijven of weghalen.
- Feiten over crawlers en AI-zoeken opnieuw nakijken in de officiële documentatie (`RESEARCH-LOCAL-AI-SEARCH.md` noemt de bronnen). Dit verandert snel.

## Niet doen

- Geen pagina's per stad of per branche × dienst.
- Geen verzonnen cijfers, reviews of sterren, ook niet in structured data.
- `robots.txt` niet aanpassen zonder besluit van Bart.
- Niet naar `main` pushen zonder akkoord: dat zet de site live.
