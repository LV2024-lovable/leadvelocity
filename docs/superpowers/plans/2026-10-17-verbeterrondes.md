# Verbeterrondes na audits (2026-10-17) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:subagent-driven-development. Elke ronde is één taak met eigen review.

**Doel:** de site agency-waardig, effectiever (conversie) en scherper op de markt maken, op basis van drie audits:
- `docs/superpowers/audits/2026-10-17-design.md` (D1–D12)
- `docs/superpowers/audits/2026-10-17-cro.md` (C1–C12)
- `docs/superpowers/audits/2026-10-17-marktfit.md` (M1–M12)

Een verwijzing als "D3" betekent item 3 uit de design-audit. Lees per ronde alleen de genoemde items, en neem de daar voorgestelde Tailwind-wijzigingen en Nederlandse copy over, tenzij deze plantekst iets anders bepaalt.

**Branch:** `verbeteringen` (bevat al `38daf67`, de bundelverkleining).

## Global Constraints

- **Vaste besluiten van Bart, niet wijzigen:**
  - De H1-formule "Jouw AI-partner voor [doelgroep]." met `audienceGeneric` "het MKB". M1 wordt dus alleen uitgevoerd via eyebrow en sub, niet via de H1.
  - De pakketnamen, prijzen en pakketinhoud in `src/content/pricing.ts`.
  - Het gratis adviesgesprek als enige ingang.
  - De rode-draadvolgorde Herkenbaar → Wat we bouwen → Voorbeelden → Samenwerken → Prijzen → Vragen, met `storyLabels`. Nieuwe secties passen binnen een bestaande stap; er komt geen extra `data-story`.
- **Geen verzonnen bewijs:** geen cijfers, cases, logo's, testimonials, sterren of garanties.
- **Bronnen:** enige toegestane nieuwe bronclaim is de UWV-regel uit M3, op één plek, met link.
- **Rekensommen:** het eerstejaarstotaal (M10) is een rekensom. Bereken het in code uit `pricing.ts`, nooit als letterlijk bedrag.
- **Geen persoonsnamen** buiten `/over` en `home.about*`. "De oprichter" zonder naam mag wel.
- **Niet publiceren tot Bart beslist:**
  - een reactietermijn ("binnen één werkdag");
  - een agenda-URL;
  - looptijd, opzegtermijn en overdracht bij stoppen (M8: FAQ `stoppen` niet toevoegen);
  - verwerkersovereenkomst-teksten;
  - de terugvordering bij de fabrikant (M5, importeurs);
  - een KvK-nummer (D12: alleen ©, Privacy en LinkedIn).
- **Copy:**
  - Alle copy staat in `src/content/*`, nooit losse tekst in `src/components/site/*` of `src/pages/site/*`.
  - Toon volgens `CLAUDE.md` §6.
  - Geen "werkstroom" in zichtbare tekst; geen "automatiser" in h1, h2 of seoTitle.
- **Stijl:**
  - Orrin-look.
  - Nooit font-weight 800.
  - Knoppen `rounded-[10px]`.
  - Lime alleen als klein accent.
  - Animaties via `Reveal` en zonder beweging bij `prefers-reduced-motion`.
- **Tests:**
  - Alle checks en de build blijven groen: `npx tsx scripts/check-{content,lib,redirects,werkstroomcheck-schema}.ts && npm run build`.
  - De funnelcheck blijft volledig groen. Bestaande tests mogen worden bijgewerkt, nooit afgezwakt.
  - Nieuw gedrag krijgt een nieuwe test.
  - Commando's:

    ```bash
    PLAYWRIGHT_MODULE=/private/tmp/claude-501/-Users-bartwilbrink-leadvelocity/a5f3b28a-c974-4d76-b7e4-04eec632a6f8/scratchpad/shot/node_modules/playwright/index.mjs \
    CHROME_PATH="/Users/bartwilbrink/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing" \
    OUT_DIR=/private/tmp/claude-501/-Users-bartwilbrink-leadvelocity/a5f3b28a-c974-4d76-b7e4-04eec632a6f8/scratchpad/funnel node scripts/e2e/funnel.mjs
    ```

  - De dev-server draait op `http://localhost:5179`.
- **Screenshots:**
  - Maak per ronde schermafbeeldingen ter grootte van één viewport, op 1440×900 en 390×844, van de pagina's die je raakt.
  - Scroll de pagina eerst helemaal door vanwege de scroll-reveal.
  - Sla ze op in de scratchpad (`…/scratchpad/funnel/`) en bekijk ze. Er mag geen horizontale scroll zijn op 360 px.
- **Git:**
  - Stage alleen expliciet genoemde bestanden.
  - Nooit `.env`, `bun.lockb`, `data/prospects/*`, `scripts/seed-lead-os.ts`, `.mcp.json`, `.superpowers/` of `e2e-shots/`.
  - Nooit `git add -A` of `commit -a`.
  - Commit-trailer: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

---

### Task 1: Ronde 1 — Gedeelde basis

**Items:** D3, D5, D7 (+ D12 aboutLine in het slotblok), D12 (footer en DemoStepper-tablabel), D6, C2

- **Section-ritme (D3):** standaard `py-16 md:py-24`. Optioneel `size="lg"`. Haal de losse padding-overrides op Home en Samenwerken weg waar ze alleen compenseerden.
- **Header (D5):**
  - Achtergrond `bg-lv-paper/90 backdrop-blur-xl`.
  - Een haarlijn verschijnt pas na het scrollen.
  - Toon op mobiel een compacte knop "Adviesgesprek". Voeg `ctaLabels.compact` toe aan `site.ts`.
- **`ClosingCta`-component (D7):**
  - Gebaseerd op het slotblok van Home: ExposureArt, de H2 `home.closing.h2`, de body, een knop en de microregel.
  - Props: `tone`, `source`, en optioneel `title`/`body`.
  - De about-regel komt in het paneel.
  - Gebruik het op Home, op de doelgroeppagina's (in de eigen tint, ter vervanging van het zwarte blok), op Prijzen, Voorbeelden, Samenwerken, Voor wie en Over.
  - Niet gebruiken op Adviesgesprek, Bedankt, Privacy en de campagnes.
  - Behoud de keuzeregel "Of kies je situatie" alleen op Home.
- **Footer (D12):**
  - Onderste rij met © {jaar} Lead Velocity, Privacy en LinkedIn. Het jaar komt uit `new Date()`, de labels uit content.
  - Op mobiel `grid-cols-2`.
- **DemoStepper (D12):** het tablabel mag op 390 px niet over twee regels lopen.
- **NumberedTabs (D6):** zonder gekozen doelgroep toont het eerste tabblad zichtbaar actief, zonder de H1 van de hero te veranderen.
- **Vaste onderbalk op mobiel (C2):**
  - Alleen onder `md`.
  - Verschijnt na de hero, als `window.scrollY` > 600.
  - Verborgen op `/adviesgesprek`, `/bedankt` en de campagnepagina's, en zolang het slotblok of de footer in beeld is (IntersectionObserver).
  - Inhoud: `ctaLabels.primary` en `ctaLabels.micro`, met `ctaId="sticky-mobile"`.
  - Houdt rekening met `env(safe-area-inset-bottom)`.
- **Tests:**
  - De onderbalk verschijnt op 390 px na het scrollen op `/` en ontbreekt op `/adviesgesprek`.
  - Het slotblok staat op `/prijzen`, `/voorbeelden` en `/samenwerken`.
  - De footer heeft ©.
  - Het eerste tabblad heeft `aria-pressed` of een active-state attribuut. Kies `data-active`.

### Task 2: Ronde 2 — Hero's en paginalayout

**Items:** D1, D2, D4 (a, b, c en d), D8, D10, D11

- **Home-hero (D1):**
  - Compacter: aan de bovenkant moeten op 1440×900 minstens 280 px van het beeld met de demokaart zichtbaar zijn.
  - De keuzeknoppen blijven onder de knoppen staan, niet in het beeld. Zo blijven de bestaande tests en de `aria-label`s geldig.
  - Op mobiel moet de bovenkant van het beeld net zichtbaar zijn.
- **Doelgroep-hero (D2):**
  - Twee kolommen.
  - Rechts ExposureArt in de eigen tint, met daarin `DemoStepper compact` van de demo van die doelgroep.
  - De pillenrij in het beeld vervalt.
  - Het label "AI-partner voor …" blijft.
- **"Herken je dit?" (D4a):** wordt een redactionele lijst op Home en de doelgroeppagina's.
- **Samenwerken (D8, D4b):**
  - Een tijdlijn in plaats van grijze rijen.
  - Een groepskop alleen als een fase meer dan één stap heeft.
  - Op deze pagina toont PartnerTrack wel de kaarten, maar niet nogmaals een H2-kop. Voeg daarvoor een prop `hideHead` toe.
- **Voorbeelden (D10):**
  - Elke demo krijgt een ExposureArt-tint.
  - De tekst staat sticky links.
  - Bovenaan komt een springbalk naar de 4 doelgroepen.
- **Prijzen (D11):**
  - Lijsten in de tabel.
  - De badge `whitespace-nowrap`.
  - De dubbele `costMicrocopy` weg.
  - Op mobiel kaarten in plaats van de tabel, of een tabel met een fade-masker.
- **Tests:**
  - Op de doelgroeppagina's staat een DemoStepper in de hero (eerste sectie).
  - Op `/voorbeelden` staan 4 springlinks.
  - Bestaande volgordetests blijven groen.

### Task 3: Ronde 3 — Laatste meter: formulier en bedankpagina

**Items:** C1, C3, C4, C7, C10, C12, D9

- **`/adviesgesprek` linkerkolom (C1, D9):**
  - "Zo gaat het verder" met 4 stappen. Stap 2 zonder termijn.
  - De regel "Je spreekt de oprichter van Lead Velocity, geen verkoper."
  - Het telefoonnummer uit `contact`.
  - Op desktop sticky. Op mobiel compact boven het formulier.
- **Formulier (C3, C4, D9):**
  - Vijf velden zichtbaar.
  - Telefoon alleen bij "Bel mij".
  - Categorie en proces verborgen als de link ze al invult. Ze worden wel meegestuurd.
  - Frequentie en software in een `<details>` "Meer context geven (optioneel)".
  - Een placeholder en hulptekst bij het werkveld. De placeholder is generiek, of per categorie uit content.
  - Radioknoppen als segmentpillen. Selects met eigen chevron.
  - Het schema blijft ongewijzigd.
  - De bestaande prefill- en validatietests blijven groen; pas selectors alleen aan waar de opmaak verandert.
- **Microcopy (C7):**
  - Onder de primaire knoppen komt "20 minuten, gratis. Past het niet, dan zeggen we dat, en stopt het daar."
  - Het bedrag van €750 schuift naar een tweede regel, of naar de context van Samenwerken en Prijzen. Het blijft berekend uit `pricing.ts`.
  - Onder de verzendknop: "Geen vervolgverplichting. Je zit nergens aan vast tot je een voorstel tekent."
- **Campagnes (C10):** `primaryLabel` wordt `ctaLabels.primary` met een campagnemicroregel. De adviesgesprek-sectie krijgt 3 stappen en een knop.
- **`/bedankt` (C12):**
  - Een "Handig om klaar te hebben"-blok uit `home.fits.need`.
  - Het telefoonnummer.
  - Geen termijn en geen agenda.
- **Tests:**
  - Het formulier toont 5 velden, plus telefoon na "Bel mij".
  - Bij `?category=` zijn de categorie- en procesvelden verborgen en worden ze toch verstuurd. Controleer dat in de gestubde request body.
  - `/bedankt` toont het voorbereidingsblok.

### Task 4: Ronde 4 — Boodschap en marktfit

**Items:** M2, M3, M4, M5 (zonder importeurs), M6, C9, M10, M11, M12, M9, en M1/C6 alleen via eyebrow en sub

- **Status quo (M2):**
  - Sectie "Waarom niet gewoon…" binnen de stap Herkenbaar, direct onder "Herken je dit?", op Home.
  - Plus de FAQ-items `aannemen`, `chatgpt` en `erp-module`.
- **Kosten van niets doen (M3):**
  - Een nieuwe `costLine`.
  - Een `whyNow` met de UWV-bron en een link, alleen op Home binnen Herkenbaar.
- **Systemen (M4):** `home.fits.points` met Outlook/Gmail, Excel/pdf en Exact/AFAS/Business Central/SAP Business One. "Koppelen waar dat kan" zonder integratiebelofte.
- **Pijnen per doelgroep (M5):** de nieuwe situaties voor groothandels, service en maatwerk. Importeurs blijft ongewijzigd.
- **FAQ (M6, C9):**
  - Nieuwe items `fouten`, `doorlooptijd`, `inzet` en `rommelig`.
  - Plaats ze in `home.faqIds` en in de relevante `faqIds` van de doelgroepen.
  - Maximaal 8 FAQ's op Home: schrap wat het minst helpt.
- **Prijzen (M10):**
  - Het jargon "templateproces" en "conceptacties" eruit.
  - Een eerstejaarsregel, berekend als inrichting + 12 × beheer. Toon het als "vanaf" en "bij 12 maanden beheer".
  - Prijsbepalers erbij.
  - De regel "waarom niet een losse tool".
- **Onderscheid (M11):** `home.difference` als intro onder de H2 van "Wat we bouwen", niet als nieuwe sectie.
- **Maatwerk (M12):** de 4e oplossing van maatwerk wordt "Offerte na inmeting opvolgen".
- **SEO (M9):**
  - SEO-titels per doelgroep op het werk.
  - `noindex` op de transport-, maakindustrie-, CSRD-, OEE- en vrachtwagenheffingartikelen, de whitepapers en de promptpacks. Ze blijven bereikbaar.
  - Haal ze uit `indexableRoutes` en genereer de sitemap opnieuw.
  - Er komen geen nieuwe artikelen in deze ronde.
- **Hero (M1, C6):**
  - `home.hero.eyebrow`: "Aanvragen, claims en meldingen: compleet en opgevolgd".
  - Generieke sub: "Wij halen het overtypen, nabellen en nazoeken uit aanvragen, claims en meldingen. Jullie team controleert en verstuurt; wij richten het in en beheren het."
- **Checks:** `check-content` krijgt checks voor de nieuwe FAQ-ids en voor het eerstejaarsbedrag, dat uit `pricing.ts` moet komen.
- **Tests:** homepagetests op de "Waarom niet gewoon"-sectie en op de 4 nieuwe FAQ-vragen.

### Task 5: Ronde 5 — Voorbeeldanalyse als tastbaar bewijs

**Items:** C8, M7

- **Component `SampleAnalysis`:** een gestileerd, gelabeld voorbeeldrapport ("Voorbeeld van een analyse · fictieve gegevens") voor een fictieve groothandel. Het rapport bevat:
  - een mini-proceskaart: 5 stappen, met wie wat doet;
  - een nulmetingstabel met de kolommen "Wat we meten" en "Voorbeeldwaarde (fictief)";
  - "Wel automatiseren" en "Niet automatiseren";
  - acceptatiecriteria;
  - een regel "vaste prijs volgt in het voorstel".
- **Voorbeeldwaarden:** duidelijk fictief en in het label gemarkeerd. Ze worden nergens als prestatieclaim gebruikt.
- **Content:** alle tekst in `src/content/sample-analysis.ts`.
- **Plaatsing:**
  - op `/prijzen` bij de analyse;
  - op `/samenwerken` onder de fase Analyse en inrichting;
  - compact als link op `/adviesgesprek`.
- **`prijzenPage.analysisBody`:** volgens M7.
- **Tests:** het voorbeeld staat op `/prijzen` en `/samenwerken`, met het label "fictieve gegevens".
