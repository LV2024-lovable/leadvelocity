# Nichepagina's (niche-engine)

Branch `feat/niche-automation-engine`, 2026-12-23. Uitwerking van fase 1 en LV-08/09 uit het build brief van 23-12-2026.

Eén sjabloon bedient alle niches. Een niche is één configbestand: copy, zeven processen, een demo met drie fictieve situaties, de vragen van de check, de matching en de gids. Componenten, backend, pdf en checks lezen allemaal uit die config.

## Routes

- `/automatisering`: overzicht (noindex zolang geen niche indexeerbaar is)
- `/automatisering/<slug>`: nichepagina. Nu actief: `restaurants`, `keukenzaken`, `garages`, `verhuisbedrijven`, `vve-beheer`
- `/gidsen/<slug>-v<versie>.pdf`: branchegids

Alle nichepagina's staan op `noindex, follow`, buiten menu, footer en sitemap. Indexeren gaat per niche via `indexable: true`, en de check accepteert dat alleen met `ALLOW_INDEXABLE_NICHES=1`. Dat is een bewuste stap na akkoord.

Opbouw van een pagina: hero → herkenning → interactieve demo → zeven processen → aanbod → gratis check → gids → samenwerking → vragen → slotblok.

## Waar staat wat

| Pad | Wat |
|---|---|
| `src/content/niches/<slug>.ts` | De niche: alle copy en configuratie |
| `src/content/niches/shared.ts` | Gedeelde teksten, labels, pilotaanbod (achter de vlag), FAQ |
| `src/content/niches/index.ts` | Registry (`niches`), paden, manifest voor de backend |
| `src/content/niches/types.ts` | Datacontract (`Niche`, `UseCase`, `DemoConfig`) |
| `src/components/niches/*` | Demo, procesraster, check (wizard), secties |
| `src/pages/site/NichePage.tsx`, `Niches.tsx` | Sjabloon en overzicht |
| `src/lib/niches/*` | Demo-engine, aanbevelingen, attributie, verzending, tests |
| `supabase/functions/niche-intake/` | Edge Function: `recommend.ts` en `schema.ts` (gedeeld met de site), `core.ts` (logica, getest), `index.ts` (Deno-bedrading), `manifest.json` (gegenereerd) |
| `supabase/migrations/20261223120000_niche_requests.sql` | Tabellen `niche_requests` en `request_jobs` (RLS aan, geen toegang voor anon) |
| `scripts/check-niches.ts` | Inhoud- en kwaliteitscheck |
| `scripts/niches-manifest.ts` | Schrijft `manifest.json` voor de functie |
| `scripts/generate-niche-guides.ts` | Maakt de pdf's (lokale Chrome, headless) |

## Een nieuwe niche toevoegen

1. Kopieer een bestaand nichebestand naar `src/content/niches/<slug>.ts` en vul het in. Gebruik `enabled: true`, `indexable: false` en `contentVersion: 1`.
2. Voeg de niche toe aan `niches` in `src/content/niches/index.ts`.
3. Draai `npm run niches:manifest` en `npm run niches:guides`.
4. Draai `npm run check:niches` en `npm test`, en los alles op wat de check meldt.
5. Draai `npm run build`, dan `npm run check:niches -- --dist` en `node scripts/check-seo.mjs`.
6. Bekijk de pagina en de pdf op mobiel en desktop.

Regels die de check bewaakt:

- Precies zeven processen; de hero en de demo wijzen naar bestaande processen.
- De demo heeft drie situaties (normaal, iets ontbreekt, uitzondering) die op de juiste status uitkomen. Elke uitzondering heeft een uitleg.
- Bronnen zijn herkenbaar fictief: "fictief", "voorbeeld", `example.invalid` of `06-00000000`.
- De matching verwijst alleen naar bestaande opties en processen.
- Geen prijzen of euro's, geen percentages, geen garanties, geen hype, geen persoonsnamen, geen "werkstroom" en geen "jullie" naar de lezer. In een fictieve klantmail aan het bedrijf mag "jullie" wel.
- Een SEO-titel van maximaal 65 tekens en een description van 70 tot 165 tekens.
- Een actueel manifest en een geldige pdf.

Na een inhoudelijke wijziging verhoog je `contentVersion`. De gids krijgt dan een nieuwe bestandsnaam, en oude links blijven werken zolang het oude bestand blijft staan.

## Aanbevelingen

`recommend.ts` is deterministisch, zonder AI en zonder netwerk. De site en de functie gebruiken dezelfde code; de functie rekent zelf opnieuw en vertrouwt niet op wat de browser stuurt.

- De punten: gekozen pijn +5, doel +3, kanaal +2 en hoge frequentie +1 bij een herhalend proces. Bij minder dan twee signalen staat er "voorlopig".
- Elk proces krijgt een van vier labels:
  - "Mogelijk passend als standaardoplossing"
  - "Koppeling controleren", als systeemtoegang nodig en onzeker is
  - "Maatwerk"
  - "Eerst samen het protocol en de grenzen bepalen", bij `safetyCritical`, zoals VvE-meldingen

## Pilotaanbod (vlag)

Het pilotaanbod van €0 inrichting staat standaard uit. `VITE_PILOT_PREVIEW=true` zet het aan voor een previewbuild, met een melding "Preview: nog niet vrijgegeven". Vite vervangt de vlag bij het bouwen door een vaste waarde (`__LV_PILOT_PREVIEW__` in `vite.config.ts`). Daardoor staat de pilottekst in productie niet in de JS-bundel en niet in de HTML. Dat is gecontroleerd.

Preview bouwen: `VITE_PILOT_PREVIEW=true npx vite build`. Let op: de prerender schrijft altijd naar `dist/`, dus bouw daarna opnieuw met `npm run build` voordat je iets met `dist/` doet.

## Backend: `niche-intake`

Een aparte functie; `werkstroomcheck` blijft ongewijzigd. De flow:

1. Validatie: strikt schema en allowlists uit het manifest, body maximaal 16 kB.
2. Honeypot: bij een treffer een stille 200.
3. Limieten via `_shared/guard.ts`:
   - per afzender en in totaal
   - mail per ontvanger en in totaal
   - Faalt de limietcontrole zelf, dan wordt de aanvraag wel opgeslagen, maar gaat er geen mail naar de aanvrager.
4. De aanbevelingen worden opnieuw berekend.
5. Opslaan in `niche_requests`, met `request_id` als idempotentiesleutel. Een dubbele aanvraag krijgt 200 met `duplicate: true` en geen tweede mail.
6. Mailtaken in `request_jobs`, met de status `sent`, `failed`, `uncertain` (bij een time-out wordt niet automatisch opnieuw verstuurd) of `skipped_testmode`.

**Testmodus:** `NICHE_MAIL_MODE` is standaard `off`. Aanvragen worden dan opgeslagen en er gaat geen mail uit. Alleen `NICHE_MAIL_MODE=live` met een `RESEND_API_KEY` verstuurt mail, en dat pas na akkoord van Bart.

**CORS:** alleen `ALLOWED_ORIGINS`, standaard `https://leadvelocity.nl`.

Er gaat geen PII naar analytics. Events: `niche_view`, `demo_open/step/complete`, `check_start/complete`, `guide_download`, `guide_request_success`, `session_request_success`, `calendar_click`. Ze bevatten alleen de slug, het proces-id, de offerversie, het scenario en de fit.

## Deploy en rollback (alleen met akkoord van Bart)

Stap 1 tot en met 3 zijn gedaan op 2026-12-23, met akkoord van Bart: de migratie is toegepast, `niche-intake` draait als versie 1 in testmodus en één fictieve proefaanvraag is opgeslagen met `utm_source=proef` en de jobs op `skipped_testmode`. Stap 4 is gedaan op 2026-12-23, met akkoord van Bart: `NICHE_MAIL_MODE=live`, één proefmail naar info@ (beide mails `sent`), en de proefaanvragen zijn verwijderd. De volgorde:

1. `supabase db push`: past de migratie `20261223120000_niche_requests.sql` toe.
2. `supabase functions deploy niche-intake`, met `NICHE_MAIL_MODE` op `off` of niet gezet.
3. Eén proefaanvraag via een preview: de rij staat in `niche_requests`, de jobs staan op `skipped_testmode`.
4. Pas daarna, met apart akkoord: `NICHE_MAIL_MODE=live`, één echte proefmail, controleren.
5. De site: mergen naar `main`. Cloudflare Pages deployt automatisch, dus dit is de livegang.

Rollback:

- De site: revert de merge-commit op `main`. De nichepagina's zijn noindex en zitten nergens in de navigatie, dus er linkt niets naar.
- De functie: zet `NICHE_MAIL_MODE=off` (dan stopt direct alle mail) of verwijder de functie. De formulieren tonen dan een foutmelding met het mailadres als alternatief.
- De tabellen kunnen blijven staan; ze zijn niet bereikbaar voor anon.

## Testen

- `npm test`: demo-engine, aanbevelingen (de cases uit het brief), attributie en de backendkern met nepdiensten (validatie, honeypot, limieten, idempotentie, mailfouten, testmodus, escaping).
- `npm run check:niches` (met `-- --dist` na een build): inhoud, prerender, robots en sitemap.
- Deno-typecheck van de functie: in een kopie buiten de repo met `DENO_NO_PACKAGE_JSON=1 deno check --no-config index.ts`. In de repo zelf zoekt Deno zod in `node_modules`.

## Open vragen voor Bart

1. **Pilotaanbod:** de beheerprijzen, looptijd, opzegging en supportcapaciteit. Tot die er zijn, blijft de vlag uit.
2. **Migratie en functie-deploy:** akkoord op stap 1 tot en met 3 hierboven.
3. **Mail live:** akkoord op `NICHE_MAIL_MODE=live` en controle van de mailteksten in `core.ts` (gids per mail, sessiebevestiging, interne melding).
4. **Privacytekst:** de nieuwe datastroom (check-antwoorden, contactgegevens, optionele marketingtoestemming) moet in `/privacy`. `NICHE_PRIVACY_VERSION` gaat mee bij elke aanvraag.
5. **Bewaartermijn** van `niche_requests`: nog niet vastgelegd en nog niet geautomatiseerd.
6. **Indexering:** welke niches, en wanneer, `indexable: true` krijgen.
7. **Keukenzaken:** in de copy staat "ontwerpgesprek", omdat "adviesgesprek" sitebreed verboden is. Is die term goed?
