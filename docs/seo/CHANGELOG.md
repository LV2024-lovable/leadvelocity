# Wijzigingen SEO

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

