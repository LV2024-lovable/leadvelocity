# Technische SEO

Datum: 2026-12-17, bijgewerkt 2027-01-02 (lege noindex-pagina's, lastmod per pagina, IndexNow).

## Opbouw

- Vite 5, React 18, TypeScript. De site is een SPA met prerender bij de build.
- `scripts/prerender-plugin.ts` rendert elke route uit `allIndexableRoutes` (`src/content/routes.ts`) en `nicheRoutes` naar `dist/<pad>.html`, met tekst en head-tags.
- De browser neemt de HTML over (hydration) als `#root[data-route]` gelijk is aan het pad.
- Hosting: Cloudflare Pages (sinds 2027-01-02). De 301's (`_redirects`), de 404 (`404.html`) en de headers (`public/_headers`) komen uit de repo. Zie `docs/hosting/cloudflare-pages.md`.

## Host en canonical

- Canonieke host: `https://leadvelocity.nl` (zonder `www`). `www` verwijst op hostingniveau met een 301 door.
- `SITE_URL` in `src/content/site.ts` is de enige plek. Canonicals, Open Graph, structured data, sitemap en `llms.txt` volgen.
- Canonical staat in de vooraf gerenderde HTML, zonder slash aan het eind.

## Routes

| Lijst | Bestand | Betekenis |
|---|---|---|
| `indexableRoutes` | `src/content/site.ts` | Vaste pagina's en dienstpagina's |
| `knowledgeRoutes` | `src/content/kennisbank.ts` | `/kennisbank` plus artikelen, afgeleid van `articles` |
| `toolRoutes` | `src/content/tools.ts` | `/ai-roi-calculator` |
| `allIndexableRoutes` | `src/content/routes.ts` | Alles hierboven; bron voor prerender en sitemap |
| `nicheRoutes` | `src/content/site.ts` | Prerender, maar noindex en niet in de sitemap |
| `archivedRoutes` | `src/content/site.ts` | Laden pas in de browser, noindex |
| `shellRoutes` | `src/entry-server.tsx` | Archief, `/brand` en `/bedankt`: de build schrijft een lege pagina met noindex en een eigen canonical |

De actuele aantallen staan in de uitvoer van `npm run build` en `node scripts/check-seo.mjs`.

Cloudflare Pages geeft bij een pad zonder eigen bestand `dist/404.html` terug met status 404. Daarom krijgt elke route die de app kent een eigen bestand: volledig voorgerenderd of een lege noindex-pagina. Oude adressen staan niet als bestand in `dist`, maar als regel in `dist/_redirects`.

## Sitemap en robots

- `dist/sitemap.xml` wordt bij de build geschreven uit `sitemapEntries`. `lastmod`: de datum `updated` van een artikel, anders de datum uit `src/content/lastmod.json`. Dat bestand houdt per route een vingerafdruk van titel, description en zichtbare tekst bij; alleen een pagina die echt is gewijzigd krijgt een nieuwe datum. Bijwerken: `npm run seo:lastmod`. Is het bestand niet bijgewerkt, dan waarschuwt de build en krijgt de gewijzigde pagina de datum van de laatste contentcommit.
- IndexNow (Bing, Yandex, Naver, Seznam; niet Google): sleutelbestand `public/fac907135ffb7489bb7e22c7bc9d05ad.txt`, melden met `npm run seo:indexnow -- --send` na een publicatie. Zonder `--send` is het een proefrun. De sleutel is openbaar; dat hoort zo.
- `public/sitemap.xml` bestaat nog voor de ontwikkelserver en voor `check-redirects.ts`; bijwerken met `npx tsx scripts/generate-sitemap.ts`. De build overschrijft hem in `dist`.
- `public/robots.txt`: alles toegestaan, verwijzing naar de sitemap.

## Doorverwijzingen en 404

- `src/content/redirects.ts` bevat de oude adressen. De build schrijft er `dist/_redirects` uit: een 301 per adres, met en zonder schuine streep. Cloudflare neemt de querystring mee. Jokerpaden (`/oplossingen/*`) staan er niet in, omdat een regel vóór een bestaand bestand gaat; zo'n pad krijgt een 404, waarna React Router de bezoeker in de browser doorstuurt.
- `check-seo.mjs` controleert `_redirects`: code 301, geen jokers, elk doel is een pagina en geen bron is zelf een pagina. Het actuele aantal staat in de uitvoer van `npm run build`.
- `dist/404.html`: de foutpagina, met noindex.

**Opgelost (2027-01-02):** de site draait op Cloudflare Pages. Oude URL's geven een echte 301 met behoud van de querystring en een onbekend adres geeft status 404; live gecontroleerd met curl. Zie `docs/hosting/cloudflare-pages.md`.

**Historisch (Lovable, tot 2027-01-02):** een echte 301 en een echte 404-status kunnen niet vanuit de repo. Volgens de documentatie van Lovable (docs.lovable.dev/features/hosting, gelezen op 2027-01-02) hebben `404.html` en `_redirects` geen effect en is er geen instelling; een echte 404 kan volgens die documentatie alleen na een overstap naar TanStack Start. Tot dan geeft een onbekend adres status 200 (gemeten op 2027-01-02: nog zo; een onbekend bestand met extensie geeft wel een 404). Nagaan na de eerste deploy van deze branch: `curl -I https://leadvelocity.nl/bestaat-niet`.

## Structured data

Alles in `src/content/schema.ts`, als JSON-LD in de vooraf gerenderde HTML.

| Pagina | Typen |
|---|---|
| Alle | Organization (`/#organization`), WebSite |
| Dienstpagina | Service (provider: organisatie), BreadcrumbList, FAQPage |
| Kennisbank | CollectionPage met de artikelen |
| Artikel | Article (datePublished, dateModified, auteur en uitgever: organisatie), BreadcrumbList, FAQPage |
| Calculator | WebApplication (gratis), FAQPage |
| `/ai-bureau-amsterdam` | ProfessionalService (onderdeel van de organisatie), BreadcrumbList |

Niet opgenomen, bewust: personen, beoordelingen, sterren, prijzen per dienst, postcode, KvK. Die gegevens zijn er niet of mogen niet op de site.

Nog te doen na livegang: de belangrijkste paginasoorten door de Rich Results Test van Google halen. Lokaal is de JSON-LD alleen op geldige JSON en aanwezigheid gecontroleerd.

## Snelheid

Labmetingen staan in `SEO-AUDIT.md`. Velddata zijn er niet.

Wat is aangepast:
- Eerste scherm animeert met CSS (`.nx-hero`), niet meer afhankelijk van de JavaScript-bundel.
- Reservelettertype "Geist Fallback" (Arial met de maten van Geist) in de inline stijl van `index.html`, per gewicht afgesteld. Staat in de fontstack in `tailwind.config.ts`.
- Homepage-kop: breedte in `em` in plaats van `ch`, zodat de regelafbreking niet van het lettertype afhangt. Gevolg: op telefoons van 412 px en breder breekt de kop nu in vier regels af, zoals al op smallere telefoons.

Wat open staat:
- Eén bundel van ongeveer 848 kB (247 kB gzip). Voorstel: content per route laden met `React.lazy` voor paginasjablonen, of de contentmodules splitsen.
- Cachetijd van lettertypen en bestanden met een hash in de naam: instelling van de hosting.
- Op enkele schermbreedtes (360, 390 px) breekt op drie pagina's één regel anders af tussen reserve- en definitief lettertype.

## Controles

| Commando | Wat |
|---|---|
| `npx tsx scripts/check-content.ts` | Copyregels uit `CLAUDE.md` |
| `npm run build` | Build en prerender |
| `node scripts/check-seo.mjs` | Na de build: titel, description, canonical, H1, JSON-LD, host, sitemap, interne links, weespagina's. `--table` geeft een overzicht per pagina |
| `npx tsx scripts/check-redirects.ts` | Verouderd: meldt dienstroutes en `/oplossingen` ten onrechte als fout. Stond al zo op main |
