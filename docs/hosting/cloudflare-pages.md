# Hosting op Cloudflare Pages

De site is een statische build (Vite plus prerender). Cloudflare Pages bouwt hem vanuit GitHub en serveert de map `dist`. Formulieren lopen via Supabase en Resend en staan los van de hosting.

Status: live sinds 2027-01-02. `leadvelocity.nl` draait op het Pages-project `leadvelocity`; de DNS staat bij Cloudflare, het domein zelf bij GoDaddy. De stappen hieronder zijn uitgevoerd en blijven staan als naslag. Lovable kan na een week zonder problemen worden opgezegd.

## Wat de build voor Cloudflare doet

Cloudflare Pages zet tijdens het bouwen `CF_PAGES=1`. De prerender (`scripts/prerender-plugin.ts`) schrijft dan:

- **`<route>.html` in plaats van `<route>/index.html`.** Pages serveert een `index.html` in een map alleen op het adres met schuine streep. Onze canonieke adressen hebben geen streep.
- **`_redirects`** met een 301 per oude URL uit `src/content/redirects.ts`. De querystring gaat mee. Jokerregels (`/oplossingen/*`) staan er niet in, want een regel gaat altijd vóór een bestaand bestand.
- **`404.html`**, die Pages bij een onbekend adres met status 404 teruggeeft.

`public/_headers` zet de cachetijd voor `/assets` en `/fonts`, drie beveiligingsheaders en `noindex` op de `*.pages.dev`-adressen.

Zonder `CF_PAGES` bouwt `npm run build` de oude indeling (`<route>/index.html` met doorverwijspagina's), die de site op Lovable gebruikte. De lokale checks draaien daar nog op. Die tak kan weg in de opruimtaak hieronder.

## Lokaal nabootsen

```bash
npm run build:cf
node scripts/check-seo.mjs
npx wrangler pages dev dist
```

Controleer daarna bijvoorbeeld:

```bash
curl -sI localhost:8788/diensten | head -1                    # 200
curl -sI "localhost:8788/groothandels?utm_campaign=x"         # 301 met querystring
curl -sI localhost:8788/bestaat-niet | head -1                # 404
```

## Overstap in stappen

Uitgevoerd op 2027-01-02. De tekst beschrijft de situatie vóór de overstap en blijft staan als naslag.

1. **Project aanmaken.** Cloudflare-dashboard, Workers & Pages, Create, Pages, Connect to Git, repo `leadvelocity`.
   - Production branch: `main`
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node-versie: volgt `.node-version` (22)
   - Omgevingsvariabelen: geen. Laat `VITE_PILOT_PREVIEW` leeg.
2. **Controleren op het `*.pages.dev`-adres.** Pagina's, doorverwijzingen, 404, sitemap, het formulier op `/strategiegesprek`. De formulieren op de nichepagina's werken daar niet: `niche-intake` staat alleen `https://leadvelocity.nl` toe (`ALLOWED_ORIGINS`).
3. **Domein koppelen.** Het domein verhuizen naar Cloudflare als registrar kan niet (`.nl` wordt daar niet ondersteund) en is ook niet nodig: het domein blijft bij de huidige registrar, alleen de DNS gaat naar Cloudflare.
   - Kies in Cloudflare "Add a domain" (gratis plan) voor `leadvelocity.nl`. Cloudflare leest de bestaande records in; loop ze na en vul aan wat ontbreekt, vooral de mailrecords (MX, SPF, DKIM van Resend, DMARC, BIMI).
   - Zet bij de registrar de twee nameservers van Cloudflare in. Dit is het moment van de overstap voor de DNS; de site zelf wijst dan nog naar Lovable, omdat de records zijn overgenomen.
   - Voeg daarna in het Pages-project onder Custom domains `leadvelocity.nl` en `www.leadvelocity.nl` toe. Cloudflare vervangt dan zelf de records van de site. Een hoofddomein zonder `www` kan alleen aan Pages worden gekoppeld als de DNS bij Cloudflare staat.
4. **`www` naar het hoofddomein.** `_redirects` kan geen domeinen doorsturen. Maak in Cloudflare een Redirect Rule: `www.leadvelocity.nl/*` naar `https://leadvelocity.nl/$1`, status 301.
5. **Live controleren.**
   ```bash
   curl -sI https://leadvelocity.nl/diensten | head -1
   curl -sI https://leadvelocity.nl/bestaat-niet | head -1
   curl -sI "https://leadvelocity.nl/adviesgesprek?package=werkstroom" | grep -i -E "^HTTP|^location"
   curl -sI https://www.leadvelocity.nl/prijzen | grep -i -E "^HTTP|^location"
   ```
   Doe daarna één proefaanvraag via het formulier.
6. **Lovable opzeggen** na een week zonder problemen. Terugdraaien tot die tijd: de DNS-records terugzetten.

## Na de overstap

- Een merge op `main` gaat vanzelf live. Elke PR krijgt een eigen previewadres.
- Opruimen in een aparte taak: de oude indeling in de prerender, de map `public/lovable-uploads` (39 afbeeldingen, nergens in de code gebruikt), de Edge Function `hr-chat` (gebruikt een sleutel van Lovable) en de naam van de GitHub-organisatie.
