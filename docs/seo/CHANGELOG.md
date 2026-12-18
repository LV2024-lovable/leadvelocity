# Wijzigingen SEO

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
