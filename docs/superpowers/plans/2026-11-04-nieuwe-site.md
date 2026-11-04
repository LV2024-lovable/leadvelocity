# Nieuwe site (AI-implementatiepartner) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** leadvelocity.nl ombouwen tot de site van een AI-implementatiepartner voor het brede MKB. Het verhaal is herhalend werk → gratis strategiegesprek + kort plan → bouwen → beheren. Het ontwerp volgt de lichte, tastbare OrbAI-stijl met lime als accent.

**Architecture:** We bouwen in de bestaande Vite/React-repo. Copy staat in `src/content/*`.
- Task 1 legt het fundament: tokens, letter, gedeelde componenten, routes, redirects, checks en funnel. Daarna compileren en werken alle bestaande pagina's in de nieuwe stijl.
- Task 2 levert het systeem voor 3D-objecten, met slots: CSS/SVG als basis en een optionele afbeelding per slot.
- Tasks 3–5 bouwen de nieuwe pagina's.
- Task 6 ruimt op.
- Task 7 maakt de AI-beelden, met een goedkeuringsmoment voor Bart.

**Tech Stack:** Vite 5, React 18, TypeScript, Tailwind v3, React Router v6, react-hook-form + zod, Supabase Edge Function `werkstroomcheck` (ongewijzigd). Checks draaien met `npx tsx`, de funnel met Playwright.

**Spec:** `docs/superpowers/specs/2026-11-04-ai-implementatiepartner-design.md`. Lees §2 (anti-doelen), §4 (stijl), §5 (structuur) en §9 (calls) volledig.

## Global Constraints

**Kleur en vorm**
- Basis wit en zeer lichtgrijs. Ink is `#111414`. Lime `#C8FF00` is het enige kleuraccent: als vlak achter ink-tekst of als accent op ink, nooit als tekst op wit of lichtgrijs.
- Geen serif-koppen, geen mono-labels als stijlelement, geen gradient-lijnen of paarse gloed.
- Geen "Welcome to"-pill-patroon zonder iets concreets ernaast.
- Tastbaarheid: zachte, diepe schaduwen, zwevende kaarten en knoppen met diepte. Font-weight nooit 800.

**Aanbod en content**
- Het strategiegesprek en het korte plan zijn gratis. Nergens op de site staat de analyse van €750, verrekening of een eerstejaarsregel.
- Pakketten en prijzen blijven ongewijzigd:
  - Start €2.950 + €595 per maand
  - Compleet €4.950 + €1.250 per maand
  - Opschalen €7.950 + €1.950 per maand
  - Maatwerk €12.500 + €2.500 per maand
  - Prijzen zijn "vanaf" en exclusief btw. De id's `voorbereiden`/`werkstroom`/`opschalen`/`custom` blijven.
- Maandkosten starten na acceptatie. Scope en prijs liggen vooraf vast. Geen garantie, geen reactietermijn.
- Geen verzonnen cijfers, logo's, reviews of klantaantallen. Voorbeelden zijn gelabeld als "Voorbeeld".
- Geen "werkstroom" in zichtbare copy. Geen hype-woorden (CLAUDE.md §6). Geen persoonsnamen buiten `/over`.

**Techniek**
- Copy en prijzen staan in `src/content/*`, nooit losse tekst of euro-literals in `src/components/site/*` of `src/pages/site/*`.
- De hoofdbundel blijft ≤ 150 kB gzip (`dist/assets/index-*.js`). Geen 3D- of WebGL-library. Animaties via CSS en de bestaande `Reveal`/`useReveal`, met `prefers-reduced-motion` gerespecteerd.
- WCAG AA-contrast, zichtbare focus, één H1 per pagina, geen overgeslagen kopniveaus, geen horizontale scroll op 360 px.
- Formulier: schema `supabase/functions/werkstroomcheck/schema.ts` en de functie blijven ongewijzigd. Behouden blijven prefill uit de query, honeypot, request-ID, telefoon alleen bij "Bel mij", lazy Supabase-import en double-submit-bescherming.

**Git**
- Nooit stagen: `.env`, `bun.lockb`, `.superpowers/`, `data/prospects/*`, `scripts/seed-lead-os.ts`, `.mcp.json`.
- Alleen expliciete paden, nooit `git add -A` of `commit -a`.
- Commit-trailer: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

**Commando's**
- Checks:

  ```bash
  npx tsx scripts/check-content.ts && npx tsx scripts/check-lib.ts && npx tsx scripts/check-redirects.ts && npx tsx scripts/check-werkstroomcheck-schema.ts && npm run build
  ```

- Funnel: `PLAYWRIGHT_MODULE=<scratchpad>/pw/node_modules/playwright/index.mjs CHROME_PATH="/Users/bartwilbrink/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing" OUT_DIR=<scratchpad>/funnel node scripts/e2e/funnel.mjs`
  - Als Playwright ontbreekt: `npm i playwright@1` in een eigen map in de scratchpad.
  - De dev-server draait op `http://localhost:5179` (`npm run dev -- --port 5179`).
- Screenshots: per taak viewport-grote shots op 1440×900 en 390×844 van de geraakte pagina's. Scroll eerst helemaal door vanwege de reveal-animaties, en bekijk ze.

## Review Focus

1. **Outreach-links van vóór de ombouw** (`/adviesgesprek?category=groothandels&package=werkstroom`, `/werkstroomcheck?source=x`, `/samenwerken`) komen op de juiste nieuwe pagina uit, met behoud van de query, en het formulier wordt vooraf ingevuld. → Task 1
2. **Een bezoeker die op een oude doelgroep- of campagnepagina landt,** ziet de nieuwe stijl, nergens €750, en knoppen naar `/strategiegesprek`. De pagina is noindex. → Task 6
3. **Een slot zonder afbeelding of met een kapotte afbeelding** toont het CSS/SVG-object, zonder lege ruimte of layoutsprong. → Task 2
4. **Lime-vlakken met tekst halen AA** (zwarte tekst op lime). Witte tekst op lime komt nergens voor. → Task 1 (contrasttest)
5. **Mobiel (360–390 px):** het hero-object duwt de knop niet onder de vouw, en kaarten en bento stapelen zonder overflow. → Task 3

---

### Task 1: Fundament — stijl, gedeelde componenten, routes, checks en funnel

**Files:**
- Modify:
  - `tailwind.config.ts` (tokens)
  - `index.html` (font-link, meta-beschrijving)
  - `src/index.css`
- Modify (componenten): `src/components/site/{Section,CtaLink,SiteHeader,SiteFooter,ClosingCta,PricingCards,Pill,StickyMobileCta}.tsx`, plus alles wat nodig is om te compileren.
- Modify (content):
  - `src/content/site.ts` (`mainNav`, `footerNav`, `ctaLabels`, `indexableRoutes`, `archivedRoutes`)
  - `src/content/pricing.ts`: verwijder het gebruik van `analysis`/`firstYear*` uit de UI. Het type mag blijven als niets het meer toont; anders verwijderen.
  - `src/content/redirects.ts`
- Create: `src/pages/site/Strategiegesprek.tsx` (verplaatst van `Adviesgesprek.tsx`) en `src/pages/site/Aanpak.tsx` (tijdelijk de bestaande Samenwerken-inhoud in de nieuwe stijl; Task 4 herschrijft hem).
- Modify: `src/App.tsx`
- Test: `scripts/check-content.ts`, `scripts/check-redirects.ts`, `scripts/e2e/funnel.mjs`

**Interfaces:**
- Produces:
  - Tailwind-tokens `lv-bg` (wit), `lv-surface` (lichtgrijs), `lv-ink` `#111414`, `lv-lime` `#C8FF00`, `lv-muted` en `lv-line`.
  - Schaduwen `shadow-float` (kaart) en `shadow-button` (primaire knop).
  - Radius-tokens voor kaarten en knoppen.
  - Letter: Inter Tight (Google Fonts, 400/500/600) als `font-sans` en `font-display`.
  - Componenten:
    - `<Card float? className>`: een zwevende kaart.
    - `<CtaLink variant="primary"|"secondary"|"lime">`: zwarte knop met diepte, lichte knop, lime-vlak met ink-tekst.
    - `<Section tone="bg"|"surface"|"ink">`.
    - `<Eyebrow>`: kleine sans in ink/muted, geen mono.
  - `ctaLabels.primary = "Plan je gratis strategiegesprek"`, `ctaLabels.short = "Gratis gesprek"`, `ctaLabels.micro = "Gratis · 30 minuten · daarna een kort plan"`.
    - **Controller-ruling:** het huidige formulier spreekt over 20 minuten. Dat houden we aan: `"Gratis · 20 minuten · daarna een kort plan"`.
  - `mainNav`: Aanpak `/aanpak` · Voorbeelden `/voorbeelden` · Prijzen `/prijzen` · Over `/over`.
  - Routes `/strategiegesprek` en `/aanpak`. Een helper `checkHref(ctx)` wijst naar `/strategiegesprek`, met dezelfde querystring als nu.

- [ ] **Step 1: Herschrijf de checks en de funnel naar het doel (failing)**
  - `check-content.ts`:
    - Verwijder checks op `storyLabels`, `analysis`, eerstejaarsregels, voorbeeldanalyse, de oude H1-formule en categorie-oplossingen in de hero.
    - Voeg toe:
      - geen `750` of "analyse" in zichtbare content-strings, behalve in `archivedRoutes`-pagina's;
      - `ctaLabels.primary === "Plan je gratis strategiegesprek"`;
      - `mainNav`-labels gelijk aan `Aanpak|Voorbeelden|Prijzen|Over`;
      - pakketprijzen exact zoals in Global Constraints.
    - Behoud de checks op werkstroom, hype en namen.
  - `check-redirects.ts`: de redirects `/adviesgesprek`, `/werkstroomcheck`, `/ai-kansenscan*`, `/lp/assessment` → `/strategiegesprek`; `/samenwerken`, `/werkwijze`, `/onze-aanpak`, `/ai-ops-audit` → `/aanpak`; `/voor-wie`, `/oplossingen` en `/oplossingen/*` → `/`. Geen ketens. Sitemap gelijk aan `indexableRoutes`.
  - `funnel.mjs`:
    - Verwijder tests die aan de oude structuur hangen: story-volgorde, NumberedTabs, PartnerTrack, segment-hero, doelgroepkaarten en voorbeeldanalyse.
    - Behoud de generieke tests:
      - laden, één H1, geen horizontale scroll;
      - interne links;
      - noindex;
      - redirects met query;
      - prefill, validatie, telefoon bij "Bel mij", serverfout en succes met de gestubde functie;
      - toetsenbordfocus;
      - koppen zonder overgeslagen niveaus;
      - nergens "werkstroom".
    - Zet de route-lijst op: `/`, `/aanpak`, `/voorbeelden`, `/prijzen`, `/over`, `/strategiegesprek`, `/bedankt`, `/privacy`, `/inzichten`.
    - Nieuwe tests:
      - `redirect /adviesgesprek?category=groothandels&package=werkstroom → /strategiegesprek` met behoud van de query en een vooraf ingevuld pakket (Review Focus 1);
      - `redirect /samenwerken → /aanpak`;
      - `geen 750 of 'analyse' op hoofdpagina's`;
      - `header: Aanpak|Voorbeelden|Prijzen|Over + knop`;
      - `lime-vlakken: tekstcontrast ≥ 4.5`: bereken voor elk element met lime-achtergrond het contrast van de tekstkleur ten opzichte van `#C8FF00` (Review Focus 4).
- [ ] **Step 2: Draai de checks en de funnel, en verwacht FAIL**
  - Run: de checks en de funnel.
  - Verwacht: FAIL op de nieuwe routes, labels, nav, €750 en redirects.
- [ ] **Step 3: Implementeer tokens, letter en gedeelde componenten (spec §4) en de routes/redirects/content uit Interfaces**
  - Alle bestaande pagina's moeten compileren en in de nieuwe stijl renderen.
  - Haal overal de €750, de verrekening, de eerstejaarsregels en de voorbeeldanalyse uit de UI. De pagina `/prijzen` krijgt een tijdelijke regel "Het strategiegesprek en het plan zijn gratis".
  - Het formulier verhuist naar `/strategiegesprek` met de copy "gratis strategiegesprek + kort plan". De categorie wordt een optioneel veld "Soort bedrijf", met de bestaande opties plus "Anders". Het schema blijft gelijk.
- [ ] **Step 4: Draai de checks, de build en de funnel, en verwacht PASS. Bundel ≤ 150 kB gzip.**
- [ ] **Step 5: Commit** — "Fundament nieuwe site: stijl, componenten, routes, checks"

### Task 2: 3D-objecten met slots

**Files:**
- Create:
  - `src/components/site/ObjectSlot.tsx`
  - `src/components/site/objects/*.tsx` (CSS/SVG-objecten)
  - `src/content/objects.ts`
  - `public/objects/.gitkeep`
- Test: `scripts/e2e/funnel.mjs`, `scripts/check-content.ts`

**Interfaces:**
- Produces:
  - `type ObjectSlotId = "hero" | "plan" | "inbox" | "clock" | "check" | "offerte" | "klantvraag" | "opvolging" | "rapportage" | "planning"`.
  - `<ObjectSlot id={ObjectSlotId} className? priority?: boolean />`. Rendert `src/content/objects.ts[id].image`, een pad onder `/objects/` of `null`, als `<img>` met vaste `width`/`height`, `loading="lazy"` tenzij `priority`, en een beschrijvende `alt` uit content. Zonder afbeelding, of bij `onError`, rendert hij het CSS/SVG-object `objects[id].fallback`.
  - Het wrapper-element heeft `data-object-slot={id}` en vaste afmetingen (`aspect-ratio`), zodat de layout niet verspringt.
- CSS/SVG-objecten in kleistijl: wit en lichtgrijs met zachte binnen- en buitenschaduwen, en lime als klein accent.
  - **hero:** een rommelige stapel taak- en mailkaartjes die met een zachte CSS-animatie in een geordende lijst schuift. De animatie staat uit bij reduced motion.
  - **plan:** een document met drie stappen.
  - De overige objecten zijn eenvoudige iconische vormen.
- `objects.ts` start met `image: null` voor alle slots.

- [ ] **Step 1: Failing tests**
  - `funnel.mjs`:
    - `ObjectSlot: fallback zichtbaar zonder afbeelding`. Op een testpagina of `/` geldt voor `[data-object-slot=hero]`: hoogte > 200 bij 1440 en geen `img`.
    - `ObjectSlot: kapotte afbeelding valt terug`. Onderschep met `page.route` een request naar `/objects/hero.webp` en geef 404 terug, zet `image` via een testquery `?objtest=broken` die alleen in DEV werkt, en controleer daarna dat de fallback zichtbaar is en de slothoogte gelijk blijft (Review Focus 3).
  - `check-content.ts`: elk `ObjectSlotId` heeft een `alt` en een `fallback`.
- [ ] **Step 2: Run → FAIL**
- [ ] **Step 3: Implementeer `ObjectSlot` en de objecten**
  - Gebruik `Reveal` voor de entree.
  - Het hero-object animeert alleen met `transform` en `opacity`.
- [ ] **Step 4: Run → PASS.** Screenshots van alle objecten op een tijdelijke DEV-only route `/_objects`, die niet in de sitemap staat en verwijderd wordt in Task 6. Bekijk ze op de OrbAI-uitstraling.
- [ ] **Step 5: Commit** — "3D-objecten: slots met CSS/SVG-basis en optionele afbeelding"

### Task 3: Homepage

**Files:**
- Modify: `src/pages/site/Home.tsx` (volledig herschrijven) en `src/content/pages.ts` (`home`)
- Create: `src/content/sample-plan.ts` (het voorbeeld-AI-plan; vervangt het gebruik van `sample-analysis.ts`)
- Test: `scripts/e2e/funnel.mjs`, `scripts/check-content.ts`

**Interfaces:**
- Consumes: `Card`, `CtaLink`, `Section`, `Eyebrow`, `ObjectSlot` en `ctaLabels`.
- Produces:
  - `samplePlan: { label: "Voorbeeld"; title; company; items: { werk: string; aanpak: string; eerst: boolean }[]; nextStep: string }` in `sample-plan.ts`.
  - `<SamplePlan compact? />` in `src/components/site/SamplePlan.tsx`. Task 4 hergebruikt dit.

Secties en volgorde volgens spec §5. Elke sectie heeft `data-section` met de namen `hero`, `herken`, `werkwijze`, `plan`, `bouwen`, `waarom`, `prijzen` en `vragen`, en daarna het slotblok.

Copy (definitief tenzij Bart het bij de review anders wil):
- **H1:** "Jullie team doet te veel werk dat slimmer kan."
- **Sub:** "Wij zoeken samen uit waar AI jullie echt tijd scheelt, maken er een kort plan van en zetten het daarna voor jullie neer. Jullie team houdt de controle."
- **Hero-microregel:** `ctaLabels.micro`.
- **Herken je dit?** Vier kaarten:
  - "Aanvragen uit de mail overtypen in jullie systeem"
  - "Klanten en leveranciers nabellen over hetzelfde"
  - "Een Excel bijhouden die nooit helemaal klopt"
  - "Steeds dezelfde vragen beantwoorden"
- **Zo werkt het:** vier stappen.
  1. Gesprek (gratis)
  2. Plan (gratis)
  3. Bouwen
  4. Beheer
  - Elke stap heeft één zin uit de spec §3 en §5.
- **Het plan:** `<SamplePlan />`, gelabeld als "Voorbeeld".
- **Wat we bouwen:** een bento met vijf tegels: offertes en aanvragen, klantvragen, opvolging, rapportages en overzicht, planning. Elke tegel heeft een `ObjectSlot`, één zin en een link naar `/voorbeelden#<id>`.
- **Waarom wij:** vier punten volgens spec §5.6.
- **Prijzen:** `PricingCards` compact, met erboven "Het strategiegesprek en het plan zijn gratis."
- **Vragen:** de FAQ-ids `kosten`, `maandelijks`, `software`, `ai`, `fouten`, `inzet` en `loont`. Pas antwoorden aan die nog naar de analyse verwijzen.
- **Slot:** `ClosingCta`.

- [ ] **Step 1: Failing tests**
  - `homepage: secties in volgorde hero,herken,werkwijze,plan,bouwen,waarom,prijzen,vragen`.
  - `homepage: H1 exact`.
  - `homepage: 'gratis' staat bij stap 1 en 2`.
  - `homepage: voorbeeldplan gelabeld 'Voorbeeld'`.
  - `homepage: 5 bento-tegels met ObjectSlot en link naar /voorbeelden#…`.
  - `390px: primaire knop in eerste viewport` (Review Focus 5).
  - check-content: in `samplePlan` geen cijfers met % en geen "bespaart", "besparing", "ROI" of "rendement".
- [ ] **Step 2: Run → FAIL**
- [ ] **Step 3: Implementeer.** Varieer het ritme: volle breedte afwisselen met smal, en de bento asymmetrisch.
- [ ] **Step 4: Run → PASS** en screenshots op 1440 en 390. Controleer de anti-doelen uit spec §2.
- [ ] **Step 5: Commit** — "Homepage nieuwe site"

### Task 4: Aanpak, Voorbeelden, Prijzen, Strategiegesprek, Over, Privacy en Bedankt

**Files:**
- Modify:
  - `src/pages/site/{Aanpak,Voorbeelden,Prijzen,Strategiegesprek,Over,Privacy,Bedankt}.tsx`
  - `src/content/pages.ts`
  - `src/content/demos.ts` (nieuwe voorbeelden)
  - `src/components/site/{DemoStepper,CheckForm,ScopeTable}.tsx` (stijl)
- Test: `scripts/e2e/funnel.mjs`, `scripts/check-content.ts`

**Interfaces:**
- Consumes: `SamplePlan`, `ObjectSlot`, `Card`, `CtaLink` en `ClosingCta`.
- Produces: `demos` met de ids `offerte`, `klantvraag`, `opvolging`, `rapportage` en `planning`. Elke demo heeft de velden van de huidige `Demo`, minus `categoryId`. `/voorbeelden#<id>` werkt.

**Pagina's:**
- **`/aanpak`:** vier fasen met "Wat wij doen" en "Wat jullie doen". Daarna "Wat staat er in het plan" met `SamplePlan`, "Wat beheer inhoudt", de FAQ en `ClosingCta`. Hergebruik bestaande teksten uit `samenwerken`/`partnership` waar ze kloppen, zonder de analyse.
- **`/voorbeelden`:**
  - vijf voorbeelden met `DemoStepper` in de nieuwe stijl, elk gelabeld "Voorbeeld";
  - fictieve bedrijven zonder resultaatcijfers;
  - een springbalk;
  - `ClosingCta`.
- **`/prijzen`:**
  - bovenaan een `Card` "Gratis: strategiegesprek + kort plan" met een knop;
  - daarna de pakketten en de ScopeTable;
  - voorwaarden zonder analyse;
  - FAQ en `ClosingCta`.
- **`/strategiegesprek`:**
  - links "Zo gaat het verder" in vier stappen: we lezen je aanvraag en nemen contact op; een gesprek van 20 minuten; je ontvangt een kort plan; geen vervolgverplichting;
  - de regel "Je spreekt de oprichter van Lead Velocity, geen verkoper.";
  - het telefoonnummer en een link "Bekijk een voorbeeldplan" naar `/aanpak#plan`;
  - rechts het formulier.
- **`/over`, `/privacy` en `/bedankt`:** bestaande teksten in de nieuwe stijl. Op `/bedankt` alleen de verwijzing naar het plan toevoegen.

- [ ] **Step 1: Failing tests**
  - `/aanpak: 4 fasen + voorbeeldplan + FAQ`.
  - `/voorbeelden: 5 voorbeelden met id, elk 'Voorbeeld'-label, springlinks werken`.
  - `/prijzen: gratis-kaart vóór de pakketten, 4 pakketten met exacte prijzen`.
  - `/strategiegesprek: 4 stappen, geen 'bevestiging', geen termijn, formulier verstuurt met verborgen velden` (gestubd).
  - check-content: demo-strings bevatten geen % en geen "bespaart".
- [ ] **Step 2: Run → FAIL**
- [ ] **Step 3: Implementeer**
- [ ] **Step 4: Run → PASS** en screenshots van alle zeven pagina's op 1440 en 390.
- [ ] **Step 5: Commit** — "Aanpak, voorbeelden, prijzen, strategiegesprek in nieuwe stijl"

### Task 5: Oude pagina's, inzichten en noindex

**Files:**
- Modify:
  - `src/pages/site/{CategoryPage,CampaignPage}.tsx`
  - `src/pages/Inzichten.tsx` en de artikel-layout (`BlogPost`)
  - `src/content/{categories,campaigns,site}.ts`
  - `src/components/site/Seo.tsx` (noindex-lijst)
- Test: `scripts/e2e/funnel.mjs`, `scripts/check-redirects.ts`

**Doelgroep- en campagnepagina's:**
- Restyle via de gedeelde componenten.
- Alle knoppen gaan naar `/strategiegesprek` met hun huidige context-query.
- Haal de €750, `storyLabels`, `PartnerTrack` en het label "AI-partner voor …" weg.
- Toon onder de bestaande hero-, oplossingen- en demo-inhoud het `SamplePlan`-teaser-blok en `ClosingCta`.
- Ze komen in een nieuwe lijst `nicheRoutes` in `site.ts`. `Seo` zet noindex voor `archivedRoutes` en `nicheRoutes`, en `indexableRoutes` bevat ze niet.

**Inzichten** en de artikelen krijgen de nieuwe stijl. De inhoud blijft ongewijzigd.

- [ ] **Step 1: Failing tests**
  - Voor alle 8 niche-routes (4 doelgroepen + 4 campagnes): `noindex`, geen "750", alle `a[href*='adviesgesprek']` = 0, minstens één link naar `/strategiegesprek` met behoud van de context (Review Focus 2).
  - `/inzichten laadt in nieuwe stijl, geen archieflinks`.
- [ ] **Step 2: Run → FAIL**
- [ ] **Step 3: Implementeer**
- [ ] **Step 4: Run → PASS**, plus de sitemap opnieuw gegenereerd (`npx tsx scripts/generate-sitemap.ts`) en check-redirects groen.
- [ ] **Step 5: Commit** — "Nichepagina's en inzichten in nieuwe stijl, noindex"

### Task 6: Opruimen en documentatie

**Files:**
- Delete:
  - de componenten en content die nergens meer gebruikt worden (controleer met `grep` vóór elke verwijdering): `ExposureArt`, `NumberedTabs`, `PartnerTrack`, `SituationList`, `SampleAnalysis`, `sample-analysis.ts`, `storyLabels`, de oude `Samenwerken.tsx` en `Adviesgesprek.tsx`;
  - de route `/_objects`.
- Modify:
  - `CLAUDE.md`: §1/§2 nieuwe positionering en hero, §3 aanbod zonder analyse, §7 routes en stijl, §9 besluit 2026-11-04 met verwijzing naar de spec;
  - het afwijkingenblok in de handover;
  - `docs/superpowers/2026-10-09-livegang.md`: alleen waar routes of de analyse genoemd worden.
- Test: alle checks en de funnel.

- [ ] **Step 1:** Voer de verwijderingen één voor één uit. Na elke verwijdering moet `npm run build` slagen.
- [ ] **Step 2:** Werk de documentatie bij. Houd het kort en feitelijk.
- [ ] **Step 3:** Draai alle checks, de build en de full funnel → PASS. Bundel ≤ 150 kB gzip.
- [ ] **Step 4: Commit** — "Opruimen oude stijl en documentatie bijgewerkt"

### Task 7: AI-beelden (goedkeuringsmoment Bart)

**Files:**
- Create: `public/objects/<slot>.webp` (alleen goedgekeurd)
- Modify: `src/content/objects.ts` (`image`-paden)

- [ ] **Step 1:** Genereer per slot uit `hero`, `plan`, `offerte`, `klantvraag`, `opvolging`, `rapportage` en `planning` twee of drie kandidaten met een AI-beeldgenerator.
  - Stijl: zachte kleistijl, wit en lichtgrijs, één klein lime-`#C8FF00`-accent, studiolicht, lege achtergrond die bij `lv-bg` past, geen tekst, geen logo's en geen mensen.
  - Gebruik dezelfde prompt-basis voor alle slots, zodat de serie consistent is.
- [ ] **Step 2:** Zet de kandidaten naast de CSS/SVG-basis in een vergelijkingspagina in de scratchpad, open die voor Bart en **wacht op zijn keuze per slot**. Dit is het goedkeuringsmoment: zonder akkoord gaat er niets in de repo.
- [ ] **Step 3:** Zet de goedgekeurde beelden om naar WebP, maximaal 1200 px breed en ≤ 120 kB per stuk. Plaats ze in `public/objects/` en vul de `image`-paden in.
- [ ] **Step 4:** Draai de checks en de funnel → PASS, en maak screenshots.
- [ ] **Step 5: Commit** — "3D-beelden toegevoegd (goedgekeurd door Bart)"
