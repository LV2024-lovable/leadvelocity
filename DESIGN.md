---
name: Lead Velocity
description: AI doet het voorwerk. Jullie team beslist.
colors:
  signaallime: "#C8FF00"
  ink: "#111414"
  wit: "#FFFFFF"
  lichtgrijs: "#F4F5F5"
  kaartgrijs: "#EEF0EF"
  lijn: "#E3E6E5"
  leestekst: "#3E4645"
  gedempt: "#5B6362"
  vaag: "#8A9290"
  lime-zacht: "#F1FFC2"
  lime-inkt: "#4D6B00"
  fout: "#DC2626"
typography:
  display:
    fontFamily: "Inter Tight, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.4rem, 6vw, 4.4rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Inter Tight, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2rem, 4.4vw, 3.3rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Inter Tight, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "21px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body-lg:
    fontFamily: "Inter Tight, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Inter Tight, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter Tight, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "13.5px"
    fontWeight: 500
    letterSpacing: "-0.005em"
rounded:
  nav-chip: "10px"
  button: "12px"
  field: "12px"
  glass: "16px"
  card: "24px"
  panel: "32px"
  pill: "9999px"
spacing:
  gutter: "20px"
  gutter-sm: "24px"
  section: "64px"
  section-md: "96px"
  section-lg: "128px"
  container: "1152px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.wit}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "#000000"
  button-secondary:
    backgroundColor: "{colors.wit}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "12px 20px"
  button-secondary-hover:
    backgroundColor: "{colors.lichtgrijs}"
  button-lime:
    backgroundColor: "{colors.signaallime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "12px 20px"
  card:
    backgroundColor: "{colors.wit}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
  panel-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.wit}"
    rounded: "{rounded.panel}"
  pill:
    backgroundColor: "{colors.wit}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  input:
    backgroundColor: "{colors.wit}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "12px 16px"
---

# Design System: Lead Velocity

## Overview

**Creative North Star: "Het Opgeruimde Bureau"**

Een rustig, zakelijk bureau waar alles op zijn plek ligt en niets schreeuwt. Het oppervlak is wit en zeer lichtgrijs, de tekst is bijna-zwart ink, en losse vlakken (kaarten, glazen menupanelen, pillen) liggen net boven de pagina met een zachte, diepe schaduw. De bezoeker, een pragmatische MKB-beslisser, moet in één blik zien welk werk er verandert en wat de volgende stap is; de vorm ondersteunt dat door ordening, niet door versiering.

Er is één accent: Signaallime. Het markeert het ene ding dat er op een scherm toe doet en verschijnt nooit als tekstkleur op wit. Eén schreefloze letter (Inter Tight) draagt zowel koppen als tekst; hiërarchie komt uit grootte, strakke spatiëring en gewicht 500, nooit uit zwaarte. Beweging is tastbaar en rustig: een kleine lift bij hover, een lichte indruk bij klikken, en altijd een stille versie bij "minder beweging".

Vervangen en niet terughalen: de Orrin-look van 2026-10-12 (serif, ExposureArt) en mono-labels als stijlelement.

**Key Characteristics:**
- Wit en lichtgrijs als ondergrond, ink voor contrast, ink-vlakken voor nadruk.
- Signaallime als enige kleur, alleen als vlak of stip.
- Zwevende kaarten met zachte, diepe, gelaagde schaduw.
- Losse glazen menupanelen boven de pagina.
- Eén letter, Inter Tight, gewicht 400/500/600; nooit 800.
- Ronde, vriendelijke hoeken; groter vlak, grotere straal.

## Colors

Een bijna-monochroom palet van wit, grijs en ink met één elektrisch accent.

### Primary
- **Signaallime** (#C8FF00): de markering. Als vlak achter ink-tekst (lime-knop, selectie), als kleine stip in pillen, logo en header-knop, of als accent op een ink-vlak. Nooit als tekst of lijn op wit.

### Neutral
- **Ink** (#111414): koppen, tekst, primaire knop, contrastvlakken (sectie-tone `ink`, slotblok, citaat op `/over`) en de focusring.
- **Wit** (#FFFFFF): paginagrond, kaarten, invoervelden, secundaire knop.
- **Lichtgrijs** (#F4F5F5): afwisselende sectiegrond (`surface`) en hover van de secundaire knop.
- **Kaartgrijs** (#EEF0EF): ingezette vlakken binnen een kaart of tegel.
- **Lijn** (#E3E6E5): randen van velden, scheidingslijnen en fijne ringen.
- **Leestekst** (#3E4645): lopende tekst en intro's onder koppen.
- **Gedempt** (#5B6362): eyebrows, placeholders, bijschriften.
- **Vaag** (#8A9290): de minst belangrijke metadata; niet voor lopende tekst.
- **Lime-zacht** (#F1FFC2) en **Lime-inkt** (#4D6B00): de enige leesbare lime-tinten op wit, voor een zachte badge of status.
- **Fout** (#B91C1C): randen en meldingen bij foutieve invoer.

### Named Rules
**The Signaallime Rule.** Lime is een vlak of een stip, nooit tekst op wit. Een scherm heeft hooguit één lime-vlak dat om aandacht vraagt.

**The Ink Contrast Rule.** Nadruk komt van een ink-vlak, niet van een tweede kleur. Wil je iets zwaarder maken, maak het donker.

## Typography

**Display Font:** Inter Tight (met system-ui, -apple-system, Segoe UI)
**Body Font:** Inter Tight (zelfde stapel; zelf gehost in `public/fonts`)

**Character:** Eén strakke, schreefloze letter die zakelijk en direct leest. Grote koppen met negatieve spatiëring geven rust en zelfvertrouwen zonder zwaar te worden.

### Hierarchy
- **Display** (500, clamp 2.4–4.4rem, 1.02): de H1 van een hero. Compacte hero met twee kolommen: clamp 2.3–3.8rem.
- **Headline** (500, clamp 2–3.3rem, 1.05): sectiekoppen (H2), met `text-balance`.
- **Title** (500, ~19–21px, 1.2): koppen in kaarten en tegels.
- **Body-lg** (400, 17px, 1.625): intro onder een kop, max ~42rem breed.
- **Body** (400, 15–15.5px, 1.6): lopende tekst, knoppen en velden.
- **Label** (500, 12.5–13.5px): eyebrow-pillen, kleine labels, metadata.

### Named Rules
**The Never-800 Rule.** Koppen staan op gewicht 500, het logo op 600. 700 is het plafond; 800 nooit.

**The One Letter Rule.** Geen tweede familie, geen serif, geen mono als stijlelement. Mono bestaat alleen voor echte code.

## Layout

Eén gecentreerde kolom van maximaal 1152px (`max-w-6xl`) met zijmarges van 20px, 24px vanaf `sm`. Secties hebben een vast ritme: 64px boven en onder op mobiel, 96px vanaf `md`, 128px voor een ruimere band (`size="lg"`). Secties wisselen van grond (wit, lichtgrijs, ink) om ritme te geven in plaats van lijnen.

De header zweeft: hij is 72px hoog en schuift over de eerste sectie heen, die zijn eigen achtergrond tot bovenaan houdt en zijn inhoud eronder vandaan schuift. Op desktop staat het menu in drie kolommen (logo, menu, knop); onder `lg` wordt het een menuknop met een uitklappend glaspaneel. Rasters wrappen en stapelen op smalle schermen; een vaste mobiele CTA-balk verschijnt waar die nodig is.

## Elevation & Depth

Het systeem is gelaagd: vlakken zweven net boven de pagina met zachte, diepe, meerlaagse schaduwen in ink-tint, nooit hard of grijs. Diepte reageert op interactie: kaarten tillen 4px op en krijgen een diepere schaduw bij hover. Het glas van het menu combineert vervaging met een fijne ring en een witte binnenrand.

### Shadow Vocabulary
- **Zwevend** (`box-shadow: 0 1px 2px rgba(17,20,20,0.04), 0 10px 24px -12px rgba(17,20,20,0.14), 0 36px 72px -36px rgba(17,20,20,0.22)`): kaarten in rust.
- **Zwevend hoog** (`box-shadow: 0 2px 4px rgba(17,20,20,0.05), 0 16px 32px -14px rgba(17,20,20,0.18), 0 48px 88px -40px rgba(17,20,20,0.28)`): kaart bij hover, ink-panelen.
- **Knop** (`box-shadow: inset 0 1px 0 rgba(255,255,255,0.14), 0 1px 2px rgba(17,20,20,0.20), 0 8px 18px -6px rgba(17,20,20,0.45)`): primaire en lime-knop.
- **Knop licht** (`box-shadow: 0 1px 2px rgba(17,20,20,0.06), 0 6px 14px -6px rgba(17,20,20,0.20)`): secundaire knop, pillen, actieve menu-chip.
- **Glas** (`background: rgba(255,255,255,0.72); backdrop-filter: blur(22px) saturate(185%)`, met ring en witte binnenrand): menupanelen. Wordt dieper als de pagina gescrold is; zonder backdrop-filter valt het terug op 96% wit.

### Named Rules
**The Soft Depth Rule.** Schaduwen zijn altijd ink-getint en meerlaags: een kleine contactschaduw plus een grote, zachte val. Geen enkele harde schaduw.

## Shapes

Ronde, vriendelijke hoeken die meegroeien met het vlak: menu-chip 10px, knoppen en velden 12px, glaspanelen 16px, kaarten 24px, grote ink-panelen (slotblok, citaat) 32px, pillen en stippen volledig rond. Randen zijn fijne ringen (1px zwart op 4–7% dekking) in plaats van zichtbare lijnen; alleen invoervelden hebben een echte rand in Lijn.

## Components

### Buttons
Tastbaar en rustig.
- **Shape:** zacht afgerond (12px), 12px × 20px binnenruimte, 15px gewicht 500, pijl-icoon rechts dat 2px opschuift bij hover.
- **Primary:** ink-vlak met witte tekst en de knopschaduw; hover naar zwart.
- **Secondary:** wit met ink-tekst, fijne ring en lichte schaduw; hover naar lichtgrijs; standaard zonder pijl.
- **Lime:** Signaallime met ink-tekst; alleen op een donkere ondergrond of als enige highlight.
- **Text:** ink-tekstlink met onderstreping bij hover.
- **Hover / Focus:** 1px lift bij hover, indruk naar 98% bij klikken; focus is een ink-ring van 2px met 2px witte afstand. Bij minder beweging blijft alleen de kleurwissel.

### Chips
- **Pill:** wit, volledig rond, 12.5px gewicht 500, lichte schaduw en fijne ring; optioneel een lime-stip. Wordt gebruikt als eyebrow boven sectiekoppen. Op donker: zwart op 60% met vervaging en witte ring.

### Cards / Containers
- **Corner Style:** 24px.
- **Background:** wit, of lichtgrijs/kaartgrijs voor ingezette vlakken.
- **Shadow Strategy:** Zwevend in rust, Zwevend hoog bij hover met 4px lift (zie Elevation & Depth).
- **Border:** fijne ring op 4% zwart.
- **Ink-paneel:** ink-vlak met 32px hoeken en Zwevend hoog, voor het slotblok en het citaat.

### Inputs / Fields
- **Style:** wit, 1px rand in Lijn, 12px hoeken, 12px × 16px binnenruimte, 15.5px tekst, minimale contactschaduw; label erboven op 14px gewicht 500.
- **Focus:** rand wordt ink.
- **Error:** rand in Fout met melding onder het veld; `aria-invalid` gezet.
- **Segmented keuze:** lichtgrijze houder met ring, opties als 12px-vlakken.

### Navigation
- **Desktop:** losse glazen vlakken voor logo, menu en knop. Een witte chip schuift onder de menulinks mee met de muis (15px gewicht 500; actief in ink, overige ink op 80%).
- **Mobiel:** glazen menuknop van 44px; het menu klapt uit als sterker glaspaneel met 24px hoeken, met links op 17px en de actieve link op een wit vlak.
- **Logo:** woordmerk op 19px gewicht 600 met een lime-stip ervoor.

### Objectslot (signature)
Tastbare 3D-objecten in tegels ("Wat we bouwen"): een CSS/SVG-fallback met optioneel beeld per slot (`src/content/objects.ts`). Bij hover schalen ze licht en draaien ze 1.5°, alleen bij hover-apparaten zonder voorkeur voor minder beweging.

## Do's and Don'ts

### Do:
- **Do** gebruik Signaallime (#C8FF00) alleen als vlak achter ink-tekst, als stip of als accent op ink.
- **Do** geef nadruk met een ink-vlak (#111414) in plaats van een extra kleur.
- **Do** laat kaarten zweven met de Zwevend-schaduw en 24px hoeken; til ze 4px op bij hover.
- **Do** zet koppen in Inter Tight 500 met -0.03em spatiëring.
- **Do** geef elke animatie een stille versie bij `prefers-reduced-motion`.
- **Do** houd het sectieritme van 64/96/128px en een container van 1152px aan.

### Don't:
- **Don't** zet lime als tekst- of lijnkleur op wit.
- **Don't** gebruik font-weight 800, een serif of mono-labels als stijlelement.
- **Don't** introduceer een tweede accentkleur.
- **Don't** gebruik harde of grijze schaduwen; altijd ink-getint en meerlaags.
- **Don't** haal de Orrin-look (serif, ExposureArt) terug.
