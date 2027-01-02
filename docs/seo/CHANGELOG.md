# Wijzigingen SEO

## 2027-01-02 · overstap naar Cloudflare Pages

### Aangepast
- De site draait op Cloudflare Pages in plaats van Lovable (PR #52 en #57). De build schrijft `dist/<route>.html`, `dist/_redirects` en `dist/404.html`; `public/_headers` zet cache en beveiligingsheaders.
- Hiermee zijn twee open punten uit het blok hieronder opgelost: oude adressen geven een echte 301 met behoud van de querystring, en een onbekend pad geeft status 404. Een overstap naar TanStack Start is daarvoor niet meer nodig.

### Gemeten op de live site
- Pagina's status 200 zonder schuine streep; een adres met streep gaat met een 308 naar het adres zonder. Oude adressen 301, onbekend pad 404, `www` en `http` 301 naar `https://leadvelocity.nl`. 63 URL's in de sitemap.
- Niet gemeten: het effect op indexering. Search Console en Bing Webmaster Tools zijn nog niet gekoppeld.

## 2027-01-02 · branch `seo-indexering`

### Gemeten op de live site
- 63 URL's in de sitemap, allemaal status 200, eigen canonical zonder `www`, één H1, unieke titel en description, geldige JSON-LD, minstens drie inkomende interne links. `www` en `http` geven een 301 naar `https://leadvelocity.nl`.
- `site:leadvelocity.nl` (Serper via o11): Google toont de nieuwe pagina's (homepage, diensten, cases, kennisbank, prijzen, voorbeelden). Op 2026-12-22 waren dat er vier, allemaal oud. Het exacte aantal is zonder Search Console niet te bepalen.
- Routes zonder eigen bestand kregen van de host de homepage-HTML, met de titel en canonical van de homepage en zonder noindex: de dertien archiefroutes (`/inzichten`, whitepapers, promptpacks), `/bedankt` en `/brand`. Pas na het laden van de bundel zette de app noindex.
- De sitemap gaf alle 52 pagina's zonder eigen datum dezelfde lastmod, die bij elke contentcommit voor allemaal versprong.
- Een onbekend pad zonder extensie geeft nog steeds status 200 met de homepage-HTML. Een onbekend bestand (bijvoorbeeld `/x.txt`) geeft wel een 404.

### Aangepast
- De build schrijft voor de vijftien routes hierboven een lege pagina met `noindex, follow` en een eigen canonical (`shellRoutes` in `src/entry-server.tsx`). De app vult de pagina in de browser; de head-tags worden overgenomen, dus geen dubbele canonical. `/bedankt` is bewust niet volledig voorgerenderd: dat gaf een hydratiefout.
- Lastmod per pagina: `src/content/lastmod.json` houdt per route een vingerafdruk van titel, description en zichtbare tekst bij, met de datum van de laatste wijziging. Bijwerken met `npm run seo:lastmod`. Artikelen houden hun eigen `updated`.
- IndexNow voor Bing en andere deelnemers: sleutelbestand in `public/` en `scripts/indexnow.mjs` (`npm run seo:indexnow`, standaard een proefrun). Nog niets gemeld; dat kan pas na publicatie en met akkoord.
- `check-seo.mjs`: kent de lege noindex-pagina's en controleert dat elke sitemap-URL een geldige lastmod heeft die niet in de toekomst ligt.

### Getest
- `npm run build`: 80 routes, 15 lege noindex-pagina's, 63 URL's in de sitemap. `check-seo.mjs`: geen fouten, geen waarschuwingen. `tsc`, `check-content.ts`, `check:niches` en `npm test` (61 tests) slagen.
- Chromium tegen `vite preview`: `/inzichten`, `/bedankt`, `/brand` en een whitepaper tonen hun inhoud, met één canonical en één robots-tag, zonder consolefouten; `/`, `/prijzen` en een dienstpagina ongewijzigd.
- Niet getest: gedrag op de hosting van Lovable na publicatie, en een echte IndexNow-melding.

### Blijft open (hosting of Bart)
- Echte 404-status voor onbekende paden (opgelost op 2027-01-02, zie het blok hierboven). Toen: kan niet op de huidige hosting. De documentatie van Lovable (docs.lovable.dev/features/hosting, gelezen op 2027-01-02) zegt dat een React + Vite-app voor elk adres `index.html` teruggeeft, dat een `404.html` of `_redirects` geen effect heeft en dat er geen instelling voor is. De enige genoemde route is een overstap naar TanStack Start (rendering op de server). Dat is een beslissing voor Bart; tot dan zet de app noindex op onbekende paden en kan Search Console ze als "Soft 404" tonen.
- Search Console en Bing Webmaster Tools koppelen en de sitemap indienen.

## 2026-12-23 · branch `seo-titels-kruimels-snelheid`

### Gemeten vooraf
- Live (Lighthouse mobiel): homepage prestaties 83, LCP 3,8 s; `/diensten/ai-implementatie` 92, LCP 2,9 s. Oorzaak: de app-bundel (~290 KB gzip) werd vóór de eerste weergave opgehaald en uitgevoerd, terwijl de HTML al vooraf gerenderd klaarstaat.
- Build: 63 pagina's, elk één H1, geen overgeslagen kopniveaus, geen pagina's zonder interne links, geen kapotte interne links, niets onder 400 woorden, titels en descriptions uniek. BreadcrumbList op 39 van 63 pagina's; nergens een zichtbaar kruimelpad.
- Drie titels concurreerden met eigen pagina's: `/over` en `/contact` ("AI-bureau Amsterdam", hoort bij `/ai-bureau-amsterdam`) en `/aanpak` ("AI implementeren in het MKB", hoort bij `/diensten/ai-implementatie`).

### Aangepast
- Titels: `/aanpak` "Onze aanpak: van gesprek en plan tot beheer", `/contact` "Contact: telefoon, e-mail en adres", `/over` "Over ons: wie we zijn en hoe we werken".
- Kruimelpad: `src/content/breadcrumbs.ts` is de enige bron. `Seo` zet een BreadcrumbList (vanaf Home) op elke indexeerbare pagina behalve de homepage; detailpagina's geven hun naam mee met `crumb`. De losse BreadcrumbLists in `schema.ts` zijn weg. Zichtbaar pad boven de H1 op dienst-, oplossing-, kennisbank- en casepagina's (vervangt de terugknop op cases).
- Snelheid: `src/main.tsx` laadt alleen de CSS en start de app (`src/boot.tsx`) na de eerste weergave; `cssCodeSplit: false` houdt alle CSS in één stylesheet in de head. Lokaal gemeten (Lighthouse mobiel, gecomprimeerd geserveerd, mediaan van 3): homepage 86 naar 98, LCP 3,4 naar 2,0 s; dienstpagina 88 naar 99, LCP 3,2 naar 1,8 s. Knoppen en menu werken zodra de bundel binnen is.

### Gemeten na livegang (PR #37, gepubliceerd in Lovable op 2026-12-23)
- Live gecontroleerd: nieuwe titels op `/aanpak`, `/contact` en `/over`; BreadcrumbList vanaf Home op o.a. `/diensten/ai-implementatie`, `/cases/dome-auctions` en `/prijzen`; de site laadt de nieuwe `style-*.css` en de kleine `index-*.js`.
- Lighthouse 12 mobiel op https://leadvelocity.nl, mediaan van 3: homepage 83 naar 99, LCP 3,8 naar 1,9 s (FCP 1,5 s); `/diensten/ai-implementatie` 92 naar 99, LCP 2,9 naar 1,6 s (FCP 1,1 s). Beide onder de 2,5 s die Google goed noemt.

## 2026-12-22 · branch `seo-404-titels`

### Gemeten op de live site
- `site:leadvelocity.nl` (Serper via o11, USD 0,01): Google kent 4 pagina's, allemaal oud (www-homepage, `/voor-wie`, `/service-onderhoud`, `/privacy`). De sitemap heeft 63 URL's. Op negen kerntermen (o.a. ai bureau, ai implementatie, ai agent laten maken) staan we niet in de top 10; op "lead velocity" op 1.
- Onbekend pad: Lovable geeft status 200 met de homepage-HTML. Na renderen zet de app `noindex, follow`, de 404-tekst en een eigen canonical (gecontroleerd in Chromium). `/404.html` staat online maar wordt niet gebruikt voor onbekende paden. Een echte 404-status kan alleen via de hosting.

### Aangepast
- 23 te lange titels en descriptions ingekort (diensten, oplossingen, branchepagina's, voorbeelden, homepage, case De Fotomeiden); `index.html` volgt de nieuwe homepage-description.
- Interne links naar drie artikelen met maar twee verwijzingen: AI-bureau kiezen, AI-toepassingen, Claude of ChatGPT. Procesautomatisering kreeg een blok "Verder lezen".
- `check-seo.mjs`: 0 waarschuwingen (was 26).

## 2026-12-17 · branch `seo-groei` (niet live)

Samengevoegd met `main` tot en met c3789fe (vijf dienstpagina's en nieuwe homepage-volgorde van die dag).

### Techniek
- Canonieke host naar `https://leadvelocity.nl`: `SITE_URL`, `index.html`, `llms.txt`, `robots.txt`, `SchemaMarkup.tsx`, e2e-script.
- Build schrijft `sitemap.xml` (58 URL's, met `lastmod`), `404.html` (noindex) en 22 doorverwijspagina's voor oude adressen.
- Eén routelijst voor prerender en sitemap: `src/content/routes.ts`.
- Eerste scherm zichtbaar zonder JavaScript (CSS-animatie op `.nx-hero`).
- Reservelettertype "Geist Fallback" tegen verspringende tekst; homepage-kop met breedte in `em`.
- Nieuwe controle `scripts/check-seo.mjs`.

### Structured data
- `serviceSchema`, `articleSchema`, `knowledgeIndexSchema`, `calculatorSchema`, `localSchema`; `breadcrumb` hergebruikt; `knowsAbout` uitgebreid.

### Nieuwe pagina's (15)
- Diensten: `ai-implementatie`, `ai-consultancy`, `claude-chatgpt-voor-bedrijven`, `ai-chatbot`, `documentverwerking`, `offertes-maken-met-ai`, `n8n-automatisering`. Nieuwe groep "Advies en implementatie".
- `/kennisbank` met vijf artikelen: wat kost AI-implementatie, ROI van AI berekenen, welke bedrijfsprocessen automatiseren, wat is een AI-agent, zelf of uitbesteden.
- `/ai-roi-calculator`.
- `/ai-bureau-amsterdam`.

### Bestaande pagina's
- Titels en descriptions van tien dienstpagina's, `/diensten`, home, `/over` en `/contact` afgestemd op zoekwoorddata. Zichtbare tekst en H1's niet gewijzigd, behalve de intro van `/diensten` (geen aantal meer).
- Dienstsjabloon: optionele blokken "Werkt samen met" en "Verder lezen".
- `/prijzen`: links naar de calculator en het kostenartikel.
- Footer: Kennisbank, ROI-calculator, AI-bureau in Amsterdam.
- Homepage mobiel: kop breekt op telefoons vanaf 412 px in vier regels af in plaats van drie.
- Eerste scherm: vertraging per element in de animatie afgetopt op 0,3 s.

### Meting
- Gebeurtenissen `calculator_start` en `calculator_result`.

### Controles
- `check-content.ts`: "automatiseren" mag in koppen en titels van kennisbankartikelen (naast dienstpagina's).
- `check-redirects.ts` en `generate-sitemap.ts` lezen `allIndexableRoutes`.

### Documentatie
- Alles in `docs/seo/`.

### Niet gewijzigd
- Prijzen, pakketten, menu, formulier, Supabase-functies, crawlerbeleid, noindex-pagina's, bestaande cases en copy.

## 2026-12-18. Kennisbank, reeks 2

### Nieuw
- Vijf artikelen in `src/content/kennisbank.ts`: `ai-toepassingen-mkb-voorbeelden`, `ai-bureau-kiezen`, `wat-is-n8n`, `claude-of-chatgpt-voor-je-bedrijf`, `ai-agent-maken`.
- `public/llms.txt`, `CONTENT-ROADMAP.md` en `KEYWORD-MAPPING.csv` bijgewerkt.

### Bronnen
- Feiten over n8n (licentie, hosting, prijsmodel), Zapier en Make (prijsmodel) en over het gebruik van gegevens bij Anthropic en OpenAI zijn op 2026-12-18 nagelezen op de pagina's van de leveranciers; de links staan onder de artikelen. Bij een wijziging van die voorwaarden de artikelen en `updated` aanpassen.

### Niet gedaan
- Zoekresultaten per hoofdterm zijn niet opnieuw nagekeken (stap 1 van de werkwijze); volumes komen uit het onderzoek van 2026-12-17.

