# Lead Velocity — Project Context voor Claude

> **Gezamenlijke reviewafspraken:** lees vóór iedere nieuwe taak ook [AGENTS.md](AGENTS.md) en [docs/ai-collaboration-protocol.md](docs/ai-collaboration-protocol.md). Deze documenten regelen samenwerking, taakoverdracht, wederzijdse reviews en releasegates. De bestaande inhoudelijke projectcontext hieronder blijft gelden; leg conflicten expliciet voor aan de eigenaar.

**Laatst bijgewerkt:** 2026-11-08

Dit document bevat alle context die Claude nodig heeft om zinvol mee te werken aan Lead Velocity. Lees het in z'n geheel voordat je begint met taken — positionering, product, tone-of-voice en do-not's staan hier allemaal.

---

## 1. Wat is Lead Velocity?

**Jouw AI-implementatiepartner voor het brede MKB.** (besluit Bart 2026-11-04, spec: [`docs/superpowers/specs/2026-11-04-ai-implementatiepartner-design.md`](./docs/superpowers/specs/2026-11-04-ai-implementatiepartner-design.md)) Wij zoeken samen uit waar AI het herhalend werk van een team scheelt, maken er een kort plan van, bouwen het en beheren het. Geen branche-keuze meer op de homepage; de vier doelgroeppagina's blijven bereikbaar via hun URL (buiten menu en footer).

Tagline en merkbelofte (besluit Bart 2026-11-05, vervangt "Minder uitzoekwerk. Meer werk gedaan."): **AI doet het voorwerk. Jullie team beslist.**

Homepage (besluit Bart 2026-12-17, vervangt 2026-11-05/08): H1 "Meer gedaan krijgen met hetzelfde team."; de volgorde volgt nexus-ai.nl: hero, namenstrook (klanten en eigen platformen, als tekst), vier korte kaarten (drie groepen diensten plus het gratis kort plan), waarom bedrijven voor Lead Velocity kiezen (vier redenen plus "Wat je altijd krijgt", `home.why`; besluit 2026-12-18), één resultaat (Dome), aanpak, controle (kop = tagline, `home.whyLV`), resultaten (cases), wat we voor je doen (vier pijlers in een 2x2-raster, diensten als links), slotblok. Demo, prijsanker en vragen staan niet meer op de homepage (wel op /voorbeelden, /prijzen en de andere pagina's).

Dienstpagina's (besluit Bart 2026-12-17): vijftien pagina's onder `/diensten/<slug>` plus het overzicht `/diensten`, elk gericht op één zoekterm, met een vaste opbouw (wat is het, wat levert het op, hoe werkt het, oud tegenover nieuw, voor wie, wat je team beslist, cases, vragen, verwante diensten). Copy in `src/content/services.ts`, sjabloon `src/pages/site/Dienst.tsx`, footerkolom "Diensten". Op dienstpagina's mag "automatisering" wel in kop en SEO-titel (uitzondering op §9); er staan geen prijzen op (alleen een verwijzing naar `/prijzen`). Beide regels bewaakt `check-content.ts`. De tagline "AI doet het voorwerk. Jullie team beslist." staat als kop van het controleblok. Prijzen (ook op `/prijzen`): geen pakkettabellen meer zichtbaar, alleen "Projecten vanaf" en "Beheer vanaf" uit `priceAnchor` in `pricing.ts`; de pakketten blijven daar voor `?package=`-links en de check. Oudere notitie, 2026-11-05: H1 gelijk aan de tagline. Sub: wij bouwen en beheren AI-systemen voor het MKB, van sales en werving tot aanvragen en klantvragen; code en data blijven van jullie. Volgorde (besluit Bart 2026-11-08, na de impeccable-critique: eerst het probleem, dan de oplossing): hero, herkenning (kop "Jullie team doet te veel werk dat slimmer kan."), zo werkt het (gesprek, plan, bouwen, beheer), kort plan, wat we bouwen (vier soorten systemen: sales en outreach, werving en WhatsApp-assistenten, aanvragen en dossiers, dashboards en eigen platformen), cases (klanten voorop, eigen platformen apart), waarom, prijzen, vragen, slotblok. Teksten in `src/content/pages.ts` (`home`).

**Leidende bron:** [`docs/strategy/2026-10-09-website-gtm-handover.md`](./docs/strategy/2026-10-09-website-gtm-handover.md). Bij twijfel over positionering, copy, prijzen of claims gaat dat document voor.

**Bron van waarheid voor copy en prijzen op de site:** `src/content/*`. Check: `npx tsx scripts/check-content.ts`.

---

## 2. Merkbelofte en boodschap (handover §3)

Merkbelofte: **AI doet het voorwerk. Jullie team beslist.**

Homepage-hero: zie §1 (besluit 2026-11-05).

Ondersteunende uitleg: **Wij automatiseren terugkerend werk rond aanvragen, klantcommunicatie en opvolging. Ingericht op jullie werkwijze, met jullie team in controle.**

Concrete voorbeelden: ontbrekende gegevens verzamelen, mails en bijlagen samenbrengen, informatie uit bronnen ophalen, geschikte bedrijven onderzoeken, conceptberichten voorbereiden en open acties bewaken.

Redenen om te kiezen: afgebakende start, tastbaar voorbeeld, aansluiting op bestaand werk, bronvermelding waar nodig, meetbaar resultaat, gecontroleerde oplevering en actief beheer.

**Niet gebruiken als hoofdboodschap:** digitale transformatie, revolutie, toekomstbestendig, AI-powered growth engine, eindeloze mogelijkheden, personeel vervangen of volledig autonoom bedrijf. Interne termen als 'saai' en 'oudbollig' komen niet in de site.

Iedere pagina beantwoordt: welk werk, voor wie, wat verandert, wat blijft bij het team, hoe starten we en wat is de volgende stap?

---

## 3. Wat we verkopen — gratis gesprek en plan, daarna vier pakketten

Prijzen staan in `src/content/pricing.ts` (vanaf, excl. btw). Wijzig je een prijs, wijzig hem daar én hier; de check controleert dat. Pakketnamen Start · Compleet · Opschalen · Maatwerk (besluit Bart 2026-10-12); de interne id's (`voorbereiden`, `werkstroom`, `opschalen`, `custom`) blijven gelijk voor bestaande `?package=`-links en worden nergens getoond.

- **Start — €2.950 + €595** per maand — relevante informatie en concepten voor de volgende stap klaarzetten voor je team
- **Compleet — €4.950 + €1.250** per maand — aanbevolen start; één proces van intake tot afgesproken opvolging
- **Opschalen — €7.950 + €1.950** per maand — een bewezen oplossing uitbreiden
- **Maatwerk — €12.500 + €2.500** per maand — meerdere processen of bijzondere koppelingen

Funnel (besluit Bart 2026-11-04): gratis strategiegesprek (20 min) → gratis kort plan (welk werk eerst, wat het oplevert kwalitatief, volgende stap) → vaste scope en prijs → inrichting → acceptatie → maandkosten → uitbreiding. De betaalde analyse van €750, de verrekening en de eerstejaarsregel zijn van de site en uit `pricing.ts`; `check-content.ts` bewaakt dat ze niet terugkomen. Betalen begint pas bij het bouwen. Geen garantie of reactietermijn op de site tot de contracttekst er is.

Vier procesfamilies: aanvragen en dossiers · communicatie en opvolging · data en inzicht · commerciële voorbereiding.

---

## 4. Wie we echt zijn (capabilities)

Dit is wat we aantoonbaar kunnen bouwen vandaag:

- **Dashboards die meerdere bronnen samenbrengen** — ERP + webshop + Excel + CRM + finance → live zicht. Universele MKB-pijnoplosser.
- **Applicaties:** chatbots, prospecting-tools, scrapers, AI-assistenten, sales intelligence, tracking-systemen
- **Voice agents** (zeldzame kunde in NL — differentiator)
- **Volledige interne platformen:** custom CRM, ATS (recruitment management), B2B-klantportalen
- **Data-analyse** — waaronder energieverbruik (CSRD/scope-1 relevant)

---

## 5. Doelgroep

Eerste selectiehypothese: circa 10–75 medewerkers, minstens twee mensen in het betreffende kantoorproces, digitaal binnenkomende informatie en genoeg herhaling. Buyer: eigenaar/directeur, of binnendienst-, aftersales-, service- of operationeel manager met de directie voor budget.

Vier categorieën (noindex nichepagina's bereikbaar via URL en outreach, geen ingang meer op de site): technische groothandels · importeurs en distributeurs · service en onderhoud · maatwerk en montage. Fietsen, koffieapparatuur en kozijnen zijn voorbeelden binnen categorieën, geen losse niches.

---

## 6. Tone of voice — kritische regels

### DO

- **Nederlands, zakelijk, direct.** Werkwoord vooraan. Cijfers in de eerste alinea.
- **Spreek in "wij" en "ons".** Geen persoonsnamen op de site. We zijn Lead Velocity, een bureau.
- **Tweede persoon naar lezer: altijd "je"** (besluit Bart 2026-12-17): "je team", "je bedrijf", "bij jou". Geen "jullie" voor de lezer. Uitzondering: vragen die de lezer aan ons stelt ("Wanneer kunnen jullie beginnen?"), daar is "jullie" Lead Velocity. De merkbelofte "AI doet het voorwerk. Jullie team beslist." staat nog op "Jullie" tot Bart anders beslist.
- **Concreet over pijn en resultaat.** *"Van Excel-chaos naar real-time zicht"* > *"Wij helpen organisaties bij hun digitale reis."*
- **Sector-jargon waar relevant** (zie per vertical: `docs/outreach/sequence-*.md`)
- **Benchmarks alleen met bron** — en alleen waar een claim het nodig heeft, niet overal
- **Scenario-cases expliciet gelabeld** als *voorbeeld* of *scenario*

### DON'T

- ❌ **Geen persoonsnamen op de site** (besluit Bart 2026-12-17, vervangt 2026-11-04 en 2026-11-08): niet op `/over`, niet bij het gesprek, niet in de structured data of `llms.txt`. Het team staat op `/over` als disciplines (Strategie, Bouw, Data, Beheer), zonder namen, foto's of aantallen die we niet hebben. `check-content.ts` bewaakt dit.
- ❌ **Geen "50-250 FTE"** in klant-copy — zeg "MKB"
- ❌ **Geen bronvermelding overal.** Alleen waar een claim het nodig heeft, bij voorkeur gebundeld op één plek; elders niet
- ❌ **Geen verzonnen cijfers.** Nooit "50+ klanten geholpen" of "3x meer leads" zonder staving
- ❌ **Geen "maximaal 8 klanten" / "geen retainer-valstrikken"-taal** — we willen juist retainers, niet ertegen inschoppen
- ❌ **Geen hype-taal:** "digitale transformatie", "journey", "synergie", "cutting-edge", "disruptive", "next-gen", "revolutionair", "paradigmaverschuiving", "holistisch", "roadmap"
- ❌ **Geen "Amerikaanse superlatieven"** of vertaalde US-cliche's ("unlocking value", "unleash potential")
- ❌ **Geen beloftes die we niet kunnen staven** ("40% binnen 30 dagen")
- ❌ **Geen freelancer- of 2-persoonsframing in commerciële copy** — we zijn Lead Velocity, een bureau met een team (besluit Bart 2026-11-08), niet "Bart + broer" of "een klein clubje".
- ❌ **Geen "werkstroom" in zichtbare copy** (besluit Bart 2026-10-12) — zeg "oplossing" of "proces". De check in `scripts/check-content.ts` bewaakt dit.

### Tone-check voor elke copy-wijziging

Vraag jezelf voor elk blok af:
1. Kan een NL-COO (45+, pragmatisch, skeptisch over hype) dit serieus lezen?
2. Is elke claim verdedigbaar met een bron of scenario-label?
3. Spreken we "wij/ons" en niet persoonlijk/individu?
4. Is MKB (niet "50-250 FTE") het label voor doelgroep?

---

## 7. Technische context (codebase)

### Stack
- **Vite 5** + **React 18** + **TypeScript**
- **React Router v6** (BrowserRouter, hash-links voor same-page, path-routes voor aparte pages)
- **Tailwind CSS** met custom `lv-*` kleuren (zie `tailwind.config.ts`)
- **shadcn/ui** componenten (beschikbaar onder `src/components/ui/`)
- **Supabase** voor formulier-aanvragen + Edge Functions
- **Resend** via Supabase Edge Functions (`werkstroomcheck`, `email-notify`) → `info@leadvelocity.nl`
- **Font:** Geist (koppen en tekst, koppen op 500) en Geist Mono (labels van 12px in hoofdletters), zelf gehost in `public/fonts`. Ontwerpsysteem: `docs/design-system.md`; componenten in `src/components/nx/*`
- **Structured data:** `src/content/schema.ts`, via de `schema`-prop van `Seo`. Adres (Dynamostraat 44, Amsterdam) staat erin; postcode en KvK pas na aanlevering door Bart
- **Meting:** Plausible via `src/lib/track.ts`; staat aan via `analytics.plausibleScript` in `src/content/site.ts` (script van Bart, 2026-12-18; leeg = uit, privacytekst volgt automatisch). Gebeurtenissen: cta_click (cta_id, ook agenda_bedankt en agenda_strategiegesprek), form_start, form_submit_success, form_submit_error, contact_click (channel telefoon, mail, agenda of whatsapp). Contactmenu (2026-12-23): zwevende knop `ContactDock` op elke route behalve /strategiegesprek en /bedankt, met agenda, bellen en WhatsApp; de headerknoppen openen hem via `data-contact-menu`; openen telt als cta_click `contact_menu` (ook vanuit de header; daarnaast telt de headerknop zelf als `header`, `menu` of `mobile_menu`). Agenda: `contact.calendarUrl` (Google Agenda) op /bedankt en /strategiegesprek. Vanaf een dienstpagina vult het formulier de dienst alvast in (`checkPage.form.servicePrefill`)
- **Hosting:** Cloudflare Pages (sinds 2027-01-02; project `leadvelocity`, gekoppeld aan GitHub). **Een merge op `main` gaat vanzelf live**; er is geen losse publicatiestap meer, dus een merge is een livegang en vraagt het akkoord van Bart. Elke PR krijgt een previewadres op `*.pages.dev`. DNS staat bij Cloudflare, het domein zelf bij GoDaddy. De build schrijft `dist/<route>.html`, echte 301's in `_redirects` (uit `src/content/redirects.ts`), `404.html` en `public/_headers`. Lokaal nabootsen: `npm run build` en `npx wrangler pages dev dist`. Na een merge live controleren (bijv. met curl). Details: `docs/hosting/cloudflare-pages.md`

### Routes (fase 1)

`/` · `/diensten` (+ 22 dienstpagina's uit `src/content/services.ts`; zeven toegevoegd in het SEO-werk van 2026-12-17, groep "Advies en implementatie" erbij) · `/kennisbank` (+ artikelen uit `src/content/kennisbank.ts`) · `/ai-roi-calculator` (`src/content/tools.ts`) · `/ai-bureau-amsterdam` (`src/content/local.ts`, de enige lokale pagina) · `/oplossingen` (+ vier oplossingspagina's uit `src/content/solutions.ts`) · `/aanpak` · `/cases` (+ `/cases/*`) · `/voorbeelden` · `/prijzen` · `/over` · `/contact` · `/veiligheid` · `/strategiegesprek` (formulier) · `/bedankt` (noindex) · `/privacy`. Buiten menu en footer, noindex: `/inzichten` en het artikel daarop (bereikbaar via URL) en `/campagnes/*` (4). De vier doelgroeppagina's (`/groothandels`, `/importeurs-distributeurs`, `/service-onderhoud`, `/maatwerk-montage`) verwijzen sinds 2027-01-02 door naar hun branchepagina. Branchepagina's onder `/voorbeelden/<branche>` (tien dossiers in `src/content/branches.ts`, sjabloon `BranchPage` in de nx-stijl; bouw en afbouw, installatietechniek, werving en zakelijke dienstverlening nog noindex). Elke branche heeft zeven tot negen toepassingen in minstens vier domeinen, waaronder verkoop; een toepassing linkt met `service` naar een dienstpagina en die linkt terug. Handleiding: `docs/branches/README.md`. Menu (redesign 2026-12, Diensten erbij 2026-12-17): Home · Diensten · Oplossingen (megamenu) · Cases · Aanpak · Prijzen · Over ons · Contact. Oude routes (o.a. `/samenwerken`, `/adviesgesprek`, `/werkstroomcheck`, `/voor-wie`; `/oplossingen/*` met een onbekende slug naar `/oplossingen`) verwijzen door met behoud van de querystring: `src/content/redirects.ts`. Archief (transport, maakindustrie, CSRD, OEE, vrachtwagenheffing, whitepapers, promptpacks): bereikbaar maar `noindex`, via `archivedRoutes` in `src/content/site.ts`.

### Nichepagina's (branch `feat/niche-automation-engine`, 2026-12-23)

`/automatisering` en `/automatisering/<slug>`: vijf niches (restaurants, keukenzaken, garages, verhuisbedrijven, vve-beheer), allemaal noindex en buiten menu, footer en sitemap. Eén sjabloon; een niche is één bestand in `src/content/niches/`. Na een wijziging draai je `npm run niches:manifest`, `npm run niches:guides`, `npm run check:niches` en `npm test`. In koppen en SEO-titels van nichepagina's mag "automatiseren" (zelfde uitzondering als dienstpagina's). Het pilotaanbod (€0 inrichting) staat achter `VITE_PILOT_PREVIEW` en is in productie uit, zonder tekst in de bundel. De aanvragen lopen via de Edge Function `niche-intake` (testmodus standaard, `NICHE_MAIL_MODE=live` alleen met akkoord). Migratie en functie zijn gedeployed op 2026-12-23 (functie versie 1); mail staat live sinds 2026-12-23 (`NICHE_MAIL_MODE=live`, akkoord Bart). Terugdraaien: `supabase secrets set NICHE_MAIL_MODE=off`. Handleiding, deployvolgorde en open vragen: `docs/niches/README.md`.

Campagnelanding `/automatisering/restaurants-gastenlijst` (2027-01-01, noindex, buiten menu, sitemap en overzicht): QR-code op tafel en eigen gastenlijst; copy in `src/content/niches/restaurants-gastenlijst.ts`, sjabloon `src/pages/site/NicheLanding.tsx`. Gratis inrichten staat hier wel op de pagina (akkoord Bart). Het formulier stuurt een terugbelverzoek (intent `callback`: naam, restaurant, telefoon, optioneel klusje) naar `niche-intake`; alleen een interne melding, geen mail naar de aanvrager. Migratie `20270101120000_niche_callback.sql` en functie (versie 5) gedeployed op 2027-01-02, met een geslaagde proefaanvraag. Supabase-project `gkjgrmnvfmlhinxordtz` stond op 2027-01-01 gepauzeerd (alle formulieren lagen plat) en is door Bart heractiveerd; bij storingen eerst de projectstatus controleren.

### Structuur

- `src/content/*` — alle copy, prijzen, demo's, campagnes (getypeerd)
- `src/components/site/*` — SiteHeader, SiteFooter, ObjectSlot (3D-objecten: CSS/SVG-fallback plus optionele afbeelding per slot, `src/content/objects.ts`), SamplePlan, DemoStepper, PricingCards, CheckForm, …
- `src/pages/site/*` — paginasjablonen (Home, Aanpak, Voorbeelden, Prijzen, Strategiegesprek, CategoryPage, CampaignPage, …)
- `supabase/functions/werkstroomcheck` — aanvraag opslaan + mail via Resend

### SEO (branch `seo-groei`, 2026-12-17)

Canonieke host is `https://leadvelocity.nl` zonder `www` (`SITE_URL`). Eén routelijst voor prerender en sitemap: `allIndexableRoutes` in `src/content/routes.ts`; de build schrijft `sitemap.xml`, `404.html` en doorverwijspagina's. Na elke build: `node scripts/check-seo.mjs`. In koppen en titels van kennisbankartikelen mag "automatiseren" (zelfde uitzondering als dienstpagina's). Artikelen hebben de organisatie als auteur, geen persoon. Strategie, roadmap, onderhoud en open beslissingen: `docs/seo/` (begin bij `SEO-PROGRESS.md`).

### Prerender

`vite build` schrijft via `scripts/prerender-plugin.ts` per route uit `indexableRoutes` en `nicheRoutes` een eigen `<route>.html` met tekst en head-tags; lazy routes (archief), `/brand` en `/bedankt` krijgen een lege pagina met noindex en een eigen canonical (`shellRoutes` in `src/entry-server.tsx`), omdat de host anders de homepage-HTML teruggeeft. Lastmod in de sitemap komt per pagina uit `src/content/lastmod.json`; na een inhoudelijke wijziging `npm run seo:lastmod` draaien en het bestand committen. IndexNow voor Bing: `npm run seo:indexnow` (proefrun; `-- --send` alleen na publicatie en met akkoord van Bart). Nieuwe pagina's hoeven alleen in die lijsten. `public/llms.txt` noemt de prijzen; de check bewaakt dat.

### Formulier-integratie

Het aanvraagformulier (`/strategiegesprek`; `/adviesgesprek` verwijst door, `src/components/site/CheckForm.tsx`) post naar de Edge Function `supabase/functions/werkstroomcheck`. Die valideert, slaat de aanvraag op in tabel `werkstroomcheck_requests` (migratie `supabase/migrations/20261009120000_werkstroomcheck_requests.sql`, met defaults voor eigenaar en volgende actie) en mailt via Resend naar `info@leadvelocity.nl`. Functie en migratie zijn gedeployed (functie versie 2 op 2026-12-18); een nieuwe deploy alleen met akkoord van Bart.

`supabase/functions/email-notify/` bedient alleen nog de behouden formulieren buiten de check: whitepaper-, promptpack-, content-upgrade- en nieuwsbriefaanvragen.

**Vereisten:**
- `RESEND_API_KEY` environment-secret in Supabase
- Domein `leadvelocity.nl` geverifieerd in Resend (SPF/DKIM)

Als een formulier niet werkt → check eerst de deploy en deze twee.

**Beveiliging van de formulierfuncties (2026-12-18):** de functies draaien zonder login, dus iedereen kan ze aanroepen. `supabase/functions/_shared/guard.ts` begrenst daarom het aantal aanroepen per afzender, per ontvanger en in totaal, via de tabel `mail_events` (migratie `20261218120000_mail_events.sql`; alleen hashes, alleen service role). Een mail naar een adres uit de aanvraag gaat alleen de deur uit als die controle slaagt. Nieuwe tabellen krijgen RLS zonder policy voor `anon`; nooit `USING (true)`. De drie oude migraties met open policies (demo-tabellen, nooit live) zijn verwijderd; `supabase db push` past nu alleen `werkstroomcheck_requests` en `mail_events` toe. Volgorde bij deploy: eerst `supabase db push`, dan de functies. Sleutels staan alleen in Supabase-secrets; `.env` staat in `.gitignore`.

### Do's & Don'ts bij code

- **Copy en prijzen in `src/content/*`.** Componenten en paginasjablonen (`src/components/site/*`, `src/pages/site/*`) lezen daaruit; geen euro-literals of losse copy in de sjablonen.
- **Gebruik `useReveal`-hook** voor scroll-animaties, niet losse IntersectionObserver-code.
- **Nieuwe pages via `/` in `App.tsx`** toevoegen, niet via dynamic imports tenzij bundle-size issue is.
- **Geen shadcn/ui-componenten customen direct.** Liever `className=` toevoegen of wrapper-component maken.
- **Font weight nooit 800** voor headlines — gebruikt we 600/700 (bij 800 wordt de kop te zwaar).

---

## 8. Belangrijke documenten in de repo

| Pad | Wat |
|---|---|
| [`docs/strategy/2026-10-09-website-gtm-handover.md`](./docs/strategy/2026-10-09-website-gtm-handover.md) | **Leidend:** website- en go-to-market-handover (positionering, copy, prijzen, routes) |
| [`docs/strategy/2026-10-11-messaging-strategie.md`](./docs/strategy/2026-10-11-messaging-strategie.md) | Messagingstrategie: leidend voor copy en hero |
| [`docs/strategy/2026-04-20-leadvelocity-masterplan.md`](./docs/strategy/2026-04-20-leadvelocity-masterplan.md) | Strategisch masterplan v1 — POV, doelgroep, aanbod, 3-jaars roadmap, pad C |
| [`docs/strategy/2026-10-08-positionering-v2.md`](./docs/strategy/2026-10-08-positionering-v2.md) | Addendum positionering v2 (2026-10-08) — vervangen door de handover van 2026-10-09 |
| [`docs/outreach/README.md`](./docs/outreach/README.md) | Overview van outreach-stack |
| [`docs/outreach/playbook.md`](./docs/outreach/playbook.md) | Scrape-to-opening 3-min-proces |
| [`docs/outreach/sequence-groothandel.md`](./docs/outreach/sequence-groothandel.md) | Groothandel 5-touch campaign |
| [`docs/outreach/sequence-maakindustrie.md`](./docs/outreach/sequence-maakindustrie.md) | Maakindustrie 5-touch campaign |
| [`docs/outreach/sequence-transport.md`](./docs/outreach/sequence-transport.md) | Transport 5-touch campaign |

### Research-documenten (niet in git — lokaal in `.planning/research/`)

- `groothandel-ai-research.md` — 3200 woorden, sourced benchmarks
- `maakindustrie-ai-research.md` — 3100 woorden, sourced benchmarks
- `transport-ai-research.md` — 3100 woorden, sourced benchmarks

Gebruik deze voor nieuwe copy, use-cases, blog-content. Elke sector heeft TL;DR "Top-5 insights voor copy" bovenaan.

---

## 9. Beslissingen al genomen

- **De handover van 2026-10-09 is leidend** voor positionering, copy, prijzen en routes.
- **Vier categorieën als noindex nichepagina's, één pakketstructuur, één proces per campagne.**
- **Gratis strategiegesprek is de enige ingang** (knoplabels uit `ctaLabels` in `src/content/site.ts`; "werkstroomcheck" staat nergens in copy). Oude URL's `/adviesgesprek`, `/werkstroomcheck` en de AI-kansenscan verwijzen door naar `/strategiegesprek`, met behoud van querystring.
- **Geen garantie op de site** tot de contracttekst er is.
- **Geen verzonnen bewijs:** demo's zijn gelabeld "Illustratieve demo"; cases en logo's alleen met goedgekeurde gegevens.
- **Huisstijl (redesign 2026-12, keuze Bart "volledige referentielook"; vervangt de lichte stijl van 2026-11-04):** redactioneel met panelen, naar de referentie nexuxlab.com (alleen stijl en interactie, geen tekst, beeld of logo's overgenomen). Night `#0b0b0d` en grijs `#f4f4f4` als panelen, ink `#0e0e0e`, blauw `#3a7af2` voor de primaire knop, oranje `#f04b18` alleen als klein accent (tag-vierkantje, onderstreping, nummering). Geist en Geist Mono, font-weight nooit 800. Header: pil na scroll, kleurt mee met `data-tone` van de sectie eronder. Beweging (reveals, vastgepinde secties, Lenis) altijd met een stille versie bij "minder beweging". Knoplabels: "Plan een gratis strategiegesprek" (primair), "Plan een gesprek" (header). Details: `docs/design-system.md`, QA: `docs/redesign-qa-report.md`.
- Geen nep-bewijs (logo's, sterren, cijfers, cases) — de spec van 2026-10-12.
- **Rode draad (vervangen 2026-11-04):** de vaste verhaallabels (`storyLabels`) zijn vervallen; elke pagina volgt zijn eigen ritme uit de spec. "Oplossing" = wat we bouwen. Geen "automatisering" in koppen of SEO-titels.
- **Nieuwe positionering en aanbod (besluit Bart 2026-11-04):** AI-implementatiepartner voor het brede MKB; gratis strategiegesprek en kort plan; geen analyse van €750; pakketten en prijzen ongewijzigd; formulier op `/strategiegesprek`. Zie de spec in `docs/superpowers/specs/2026-11-04-ai-implementatiepartner-design.md`.
- **Eigendom (besluit Bart 2026-11-04):** code en data zijn eigendom van de klant. De contracttekst moet dit volgen.
- **Cases (besluit Bart 2026-11-04):** de zes door Bart genoemde bedrijven mogen als case. Live teksten staan in `src/content/cases.ts`; cijfers alleen van Bart. Interne opzetten met open vragen staan lokaal in `.planning/cases/` (niet in git; deze repo is publiek). Eigen producten krijgen het label eigen product, geen klantcase.
- **Bureau en team (besluit Bart 2026-12-17, vervangt 2026-11-08):** Lead Velocity presenteert zich als bureau (agency), niet als zzp'er of eenmanszaak. Geen persoonsnamen op de site; team als disciplines op `/over`; bij het gesprek "Je spreekt een strateeg van Lead Velocity". Adres: Dynamostraat 44, Amsterdam, op `/contact`, in de footer en in de structured data; geen postcode en geen KvK tot Bart ze aanlevert (niet verzinnen). Het merk blijft publiek faceless: geen persoonlijke LinkedIn of personal branding. Outreach wordt ondertekend met voornaam namens Lead Velocity ("Bart, Lead Velocity"). Open: het 06-nummer vervangen door een vast nummer zodra dat er is.
- **Path C** — hybride 12-maanden lean, beslisdatum juni 2027.

---

## 10. Open werkpunten

Zie `docs/superpowers/2026-10-09-livegang.md` voor livegang-afhankelijkheden (prijsakkoord, privacytekst, functie-deploy, contactgegevens, foto, agenda, 301's, analytics). Fase 2: `/campagnes/commerciele-voorbereiding`, `/resultaten/*` (alleen echt bewijs), claim-audit van `/inzichten`.

**Open voor Bart (na de ombouw van 2026-11-04):**
- Maatwerk-pakket: de regel "Betaald ontwerp" (`src/content/pricing.ts`) is nog niet bevestigd; nu het plan gratis is, kan die woordkeuze verwarren.
- Reactietermijn na een aanvraag: bewust niet op de site; leg vast of we er een noemen.
- Agenda-URL (`contact.calendarUrl` in `src/content/site.ts`); nu alleen de aanvraagflow.
- Contracttermen (acceptatie, garantie, opzegging): tot die er zijn staat er niets over op de site.
- Edge Function `werkstroomcheck` (versie 2, gedeployed 2026-12-18 met akkoord van Bart): melding naar info@ met onderwerp "Strategiegesprek: <bedrijf>", en een bevestiging aan de aanvrager met de agendalink (zonder de ingevulde tekst). Agenda-URL en telefoon staan daar ook hard in; gelijk houden met `src/content/site.ts`. Nog doen: één echte proefaanvraag.
- AI-beelden voor de objectslots (Task 7) en akkoord daarop.

---

## 11. Commerciële workflow-context

### Hoe een klant typisch bij ons komt
1. Outreach of website → campagne- of categoriepagina → gelabelde demo
2. Gratis strategiegesprek (20 min) → gratis kort plan
3. Vaste scope en prijs → bouwen → acceptatie → beheer (maandkosten) → uitbreiding

### Contact-routing
- Formulieren landen in **info@leadvelocity.nl** via Supabase/Resend
- Telefoon: **+31 6 25 47 15 28** (Bart, directe lijn)
- LinkedIn company: `linkedin.com/company/leadvelocity-2/`
- Adres: **Dynamostraat 44, Amsterdam** (postcode en KvK volgen)

### Wat NIET doen in klantgesprek
- Geen maatwerk-scope committen vóór het plan en een vast voorstel
- Werk buiten de standaard-scope van een pakket niet ter plekke prijzen — vooraf apart offreren
- Geen beloftes die we nog niet 3x hebben geleverd

---

## 12. Typische taken waar Claude bij helpt

**Hoge frequentie:**
- Nieuwe copy (pagina, sectie, blog) schrijven of reviseren → check tone-of-voice sectie 6
- Sector-specifieke content maken → gebruik `.planning/research/*.md` als bron
- Nieuwe landing page (campaign, vertical, product) scaffolden
- Contactformulier-velden of validaties aanpassen

**Gemiddelde frequentie:**
- Outreach-sequence iteraties na reply-data
- Whitepaper-concept schrijven
- LinkedIn-content brainstormen
- Research-document samenvatten naar copy-blok

**Lagere frequentie:**
- Technische stack-wijzigingen (font, kleuren, components library)
- SEO-structuur (meta-tags, sitemap, schema.org)
- E-mail-integratie uitbreiden (nieuwe templates, workflows)
- Supabase Edge Function wijzigingen

---

## 13. Werkstijl-afspraken

- **Altijd checken of de copy voldoet aan tone-of-voice sectie 6** vóór commit
- **Geen persoonsnamen in klant-copy** (zie §6)
- **Bij twijfel over positionering of prijzen**: check de handover [`docs/strategy/2026-10-09-website-gtm-handover.md`](./docs/strategy/2026-10-09-website-gtm-handover.md) en [`src/content/pricing.ts`](./src/content/pricing.ts); het masterplan alleen nog voor Path C
- **Bij twijfel over use-cases/cijfers**: check research-docs (`.planning/research/*.md`)
- **Bij twijfel over outreach-wording**: check sequence-docs (`docs/outreach/sequence-*.md`)
- **Commits zijn logisch gegroepeerd** (één feature/sectie per commit), conventional-commits niet verplicht
- **Geen code-wijzigingen zonder build-check** (`npm run build`) voor commit

---

*Einde project-context. Laatst bijgewerkt: 2026-11-08. Update dit document wanneer positionering, aanbod of werkstijl significant verandert.*
