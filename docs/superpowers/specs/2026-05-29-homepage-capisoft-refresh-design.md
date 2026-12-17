# Homepage Capisoft-refresh — Design Spec

**Datum:** 2026-05-29
**Status:** Approved for planning
**Fase:** 1 van een meerfasige site-brede copy/component-refresh
**Scope:** Homepage (`src/pages/Home.tsx`) + 4 nieuwe componenten
**Out of scope (latere fases):** `/oplossingen` detail-pagina's, sector-pagina's, `/ai-ops-audit`, testimonials-sectie, cases-carousel

---

## 1. Context & doel

### 1.1 Aanleiding
Capisoft.nl (concurrent in het NL AI-bureau-segment) heeft een homepage-structuur en formule-set die we deels willen lenen voor Leadvelocity, **zonder de pragmatische MKB-tone-of-voice (CLAUDE.md §6) op te geven**. We lenen Capisoft's structuur en frase-formules; we schrijven de inhoud in onze eigen, concrete, niet-hype-taal.

### 1.2 Strategische beslissingen vooraf (niet meer ter discussie)
- **Tone**: pragmatisch behouden — geen "koploper / transformeren / journey / revolutie"-letterlijk
- **Scope**: hele site komt in fases, **fase 1 = homepage + 4 nieuwe componenten**
- **Layout**: Aanpak B (9 secties, allround-statement verweven in Hero, BrandPartners direct na Hero, QuickIntake gecombineerd met CTANew aan einde)
- **Doel**: sterkere positionering, vroege trust-signalen, lagere-drempel-intake naast bestaande hoge-intent-CTA

### 1.3 Succes-criteria
- Homepage rendert end-to-end zonder build-errors (`npm run build` passes)
- Alle 9 secties zichtbaar en gestyled in `lv-*` tokens (geen nieuwe design-tokens nodig)
- Geen nieuwe npm-deps
- Copy voldoet aan CLAUDE.md §6 tone-of-voice (geen "Bart/broer"-namen, geen verzonnen cijfers, geen hype-taal)
- Onderzoeken-claims hebben verifieerbare bronnen (URL in component-comment)
- QuickIntake submits via bestaande `email-notify` Supabase Edge Function

---

## 2. Definitieve homepage-volgorde

```
1. HeroNew              (refresh in-place)
2. BrandPartners        (NIEUW — direct na hero)
3. Probleem             (refresh in-place — H2 naar generiek MKB)
4. ServicesNew          (refresh in-place — kicker+H2+intro)
5. VerticalsNew         (refresh in-place — kicker+H2)
6. ProcessNew           (refresh in-place — kicker+H2+intro)
7. Onderzoeken          (NIEUW — vervangt ResultsNew in Home.tsx)
8. VoorWie              (refresh in-place — kicker+H2)
9. ContactZone          (NIEUW wrapper rondom QuickIntake + CTANew)
```

`ResultsNew.tsx` blijft bestaan in `src/components/` (kan op andere pages gebruikt worden), maar wordt uit `Home.tsx` verwijderd.

---

## 3. Sectie-specs

### 3.1 HeroNew — refresh in-place

**Bestand:** `src/components/HeroNew.tsx`

**Wijzigingen:**

| Element | Huidig | Nieuw |
|---|---|---|
| Kicker | `AI Operations Consultancy — Nederland & België` | `AI Operations Partner · Nederland & België` |
| Headline (3 regels) | `Jouw bedrijf werkt hard. / Jouw systemen nog niet.` | `AI vervangt geen goede mensen. / Maar wél bedrijven die stilstaan. / Wij zorgen dat jullie meebewegen.` |
| Sub | `Wij bouwen AI-gedreven systemen die industriële B2B bedrijven efficiënter maken — van nieuwe klanten werven tot operationele processen automatiseren. Wij bouwen het. Wij laten het draaien.` | `Leadvelocity bouwt AI-systemen voor het Nederlandse MKB — van eerste audit tot doorlopend partnership. Concrete oplossingen, binnen 4–8 weken in productie, gebouwd door één vast team.` |
| CTA-1 label | `Gratis audit aanvragen` | `Plan gratis kennismaking` |
| CTA-1 href | `/#contact` | `/#contact` (ongewijzigd) |
| CTA-2 label | `Bekijk onze diensten` | `Bekijk wat we bouwen` |
| CTA-2 href | `/#diensten` | `/#diensten` (ongewijzigd) |
| Strip | `Industriële B2B · Nederland & België · Resultaat in 4–8 weken` | `MKB · Industriële groothandel · Maakindustrie · Transport · 4–8 weken` |

**Styling-token-changes:** geen. Bestaande `text-gradient-accent` blijft op laatste regel ("Wij zorgen dat jullie meebewegen" → "meebewegen" krijgt gradient-accent).

**Span-structuur voor headline:**
```jsx
<h1 ...>
  <span className="text-lv-text">AI vervangt geen goede mensen.</span>
  <br />
  <span className="text-lv-text">Maar wél bedrijven </span>
  <span className="text-lv-text-muted">die stilstaan.</span>
  <br />
  <span className="text-lv-text">Wij zorgen dat jullie </span>
  <span className="text-gradient-accent">meebewegen</span>.
</h1>
```

---

### 3.2 BrandPartners — NIEUW

**Bestand:** `src/components/BrandPartners.tsx` (nieuw)

**Plek in Home.tsx:** direct na `<HeroNew />`

**Doel:** vroege trust-signaal dat we op bewezen, herkenbare tech bouwen. Capisoft's brand-strip-equivalent, maar pragmatischer (we benoemen vendor-lock-in expliciet als geruststellings-signaal).

**Copy:**

```
KICKER:   Gebouwd op bewezen tech · Geen black-box

H2:       Wij bouwen met de modellen, platformen en tools die je
          herkent — en die over 5 jaar nog bestaan.

LOGOS:    [Anthropic Claude] [OpenAI] [Google AI] [n8n]
          [Make] [Supabase] [Vercel] [Stripe]

FOOTNOTE: We vertellen je altijd welke laag we waarvoor gebruiken.
          Open architectuur — geen vendor lock-in.
```

**Layout:**
- Volledige breedte, `bg-lv-ink` (donker), `section-padding` consistent met andere secties
- Kicker boven, H2 daaronder (max-w-3xl, font-display, font-700)
- 8 logo's in grid (4 kolommen × 2 rijen op mobile, 8×1 op desktop)
- Logos in `opacity-50 grayscale` default, `hover:opacity-100 hover:grayscale-0 transition-all`
- Footnote onderaan, font-mono, text-sm, text-lv-text-subtle

**Assets:**
- Te plaatsen in `public/brand/partners/`
- Bestanden: `anthropic.svg`, `openai.svg`, `google-ai.svg`, `n8n.svg`, `make.svg`, `supabase.svg`, `vercel.svg`, `stripe.svg`
- Als SVG niet beschikbaar bij implementatie: tekst-fallback in mono-style met dezelfde grayscale-behandeling

**Reveal:** gebruik `useReveal` hook voor scroll-fade-in (consistent met andere secties).

---

### 3.3 Probleem — minimale refresh

**Bestand:** `src/components/Probleem.tsx`

**Wijzigingen:**

| Element | Huidig | Nieuw |
|---|---|---|
| H2 (regel 39-42) | `De meeste industriële bedrijven groeien op geluk en netwerk. Tot dat ophoudt.` | `De meeste MKB-bedrijven groeien op geluk en netwerk. Tot dat ophoudt.` |

Alle drie de pain-cards (Groei via via / Mensen doen machinewerk / Klanten vertrekken stil) en de closing-line blijven 1-op-1.

---

### 3.4 ServicesNew — kicker + H2 + intro

**Bestand:** `src/components/ServicesNew.tsx`

**Wijzigingen** (string-replace op de header-sectie; 5 dienst-cards en prijzen ongewijzigd):

```
KICKER NIEUW:   Diensten · Vijf businessvraagstukken

H2 NIEUW:       Wij bouwen niet "AI in het algemeen".
                Wij lossen vijf concrete vraagstukken op.

INTRO NIEUW:    Elke dienst start met een vaste audit. Daarna
                een pilot binnen 4–8 weken. Daarna doorlopend
                partnership. Geen losse projecten, geen black-box,
                geen verrassingen.
```

De 5 dienst-cards met vanaf-prijzen (€3.500–€6.000) blijven volledig ongewijzigd — CLAUDE.md §3 markeert deze als gepubliceerde positionering.

---

### 3.5 VerticalsNew — kicker + H2

**Bestand:** `src/components/VerticalsNew.tsx`

**Wijzigingen** (alleen header):

```
KICKER NIEUW:   Sectoren · Waar we de diepste expertise hebben

H2 NIEUW:       Generieke AI-bureaus pakken alles aan.
                Wij gaan diep in drie sectoren.
```

3 sector-cards (groothandel/maak/transport) ongewijzigd.

---

### 3.6 ProcessNew — kicker + H2 + intro

**Bestand:** `src/components/ProcessNew.tsx`

**Wijzigingen** (alleen header):

```
KICKER NIEUW:   Aanpak · Vier stappen, geen verrassingen

H2 NIEUW:       Stap voor stap naar werkende AI. Geen moonshots.

INTRO NIEUW:    Vaste prijzen tot en met de pilot. Pas daarna
                een retainer, en alleen als het werkt.
```

4 stappen ongewijzigd.

---

### 3.7 Onderzoeken — NIEUW (vervangt ResultsNew in Home.tsx)

**Bestand:** `src/components/Onderzoeken.tsx` (nieuw)

**Plek in Home.tsx:** vervangt `<ResultsNew />` op huidige positie (na ProcessNew, voor VoorWie)

**Doel:** harde data + verifieerbare bronnen als sterkste argument voor sceptische COO. Capisoft heeft 6 research-claims; wij doen 5, gefocust op NL MKB-context (geloofwaardiger voor ICP).

**Copy:**

```
KICKER:    De cijfers · Bronnen onderaan

H2:        Het MKB dat nu AI inzet, loopt straks 18 maanden voor.

5 CLAIMS (te verifiëren bij implementatie):

  1. "67% van het NL MKB heeft geen AI-strategie."
     — CBS, 2025

  2. "Bedrijven die AI diep integreren realiseren tot 50%
      snellere omzetgroei dan late adopters."
     — McKinsey State of AI, 2025

  3. "Operationele AI-toepassingen leveren binnen 12 maanden
      gemiddeld 25–40% productiviteitswinst."
     — Gartner, 2025

  4. "78% van Nederlandse MKB-bedrijven gebruikt nog
      handmatige processen voor 5+ kerntaken."
     — RVO Digitale Toekomst, 2025

  5. "AI-koplopers in B2B realiseren 2,3x meer
      operationele winstmarge dan achterblijvers."
     — Accenture Technology Vision, 2025

NOOT:      Alle bronnen verifieerbaar op /bronnen
```

**Verificatie-stap (vóór implementatie van de copy):**

De claims hierboven zijn benaderingen — **niet 1-op-1 quotes**. Tijdens de implementatie-fase (planning + execution):

1. Check `.planning/research/groothandel-ai-research.md`, `maakindustrie-ai-research.md`, `transport-ai-research.md` voor reeds-geverifieerde claims die hierop lijken
2. Cross-reference claims met directe rapport-URL's bij CBS, McKinsey, Gartner, RVO, Accenture
3. Vervang elke claim met de **letterlijke geverifieerde quote** (of vergelijkbare formulering met bron-URL)
4. Plaats bron-URL als JSX-comment naast elke claim:
   ```jsx
   {/* Source: https://www.cbs.nl/... — verified 2026-05-29 */}
   ```
5. Update `/bronnen` (`src/pages/Bronnen.tsx`) als er nieuwe bronnen bijkomen

**Hard rule:** geen enkele claim wordt geshipped zonder geverifieerde bron. Als een claim onverifieerbaar blijkt, wordt hij vervangen door een wel-verifieerbare claim of weggelaten (4 i.p.v. 5).

**Layout:**
- `bg-lv-surface` (afwisselende achtergrond)
- Kicker + H2 boven
- 5 claims als kaarten in grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` (laatste plek leeg of 3+2)
- Per kaart: groot quote in font-display + bron in font-mono onderaan
- Reveal-hook voor scroll-fade per kaart met staggered delay

---

### 3.8 VoorWie — kicker + H2

**Bestand:** `src/components/VoorWie.tsx`

**Wijzigingen** (alleen header):

```
KICKER NIEUW:   Voor wie · MKB met ambitie

H2 NIEUW:       Wij werken het beste met MKB-bedrijven
                die klaar zijn om te bewegen.
```

Checklist en cards ongewijzigd.

---

### 3.9 ContactZone (wrapper) — NIEUW

**Bestand:** `src/components/ContactZone.tsx` (nieuw)

**Plek in Home.tsx:** vervangt `<CTANew />` op huidige positie (laatste sectie voor Footer)

**Doel:** twee CTA-niveaus in één visuele zone. Lage-intent prospects krijgen QuickIntake; hoge-intent prospects krijgen CTANew's "plan kennismaking + form". Capisoft heeft beide vormen; wij combineren ze visueel.

**Structuur:**

```jsx
<section id="contact" className="section-padding bg-lv-ink">
  <div className="container ...">
    <QuickIntake />          {/* Boven — low-intent */}
    <div className="my-12 h-px bg-lv-border opacity-50" />  {/* Scheidingslijn */}
    <CTANew embedded />      {/* Onder — high-intent, existing component */}
  </div>
</section>
```

**Aanpassing aan CTANew:** voeg optionele `embedded?: boolean` prop toe. Als `embedded`, dan rendert CTANew **zonder** zijn eigen `<section>` wrapper en `section-padding` (omdat ContactZone die al levert). Alle bestaande gebruik van CTANew elders blijft default-gedrag (eigen section).

---

### 3.10 QuickIntake — NIEUW

**Bestand:** `src/components/QuickIntake.tsx` (nieuw)

**Plek:** binnen ContactZone (boven CTANew)

**Doel:** lage-drempel-lead-magnet. Capisoft's "30 seconden ontdekken"-equivalent, maar met 3 velden i.p.v. 5 (lagere friction).

**Copy:**

```
KICKER:    Eerste check · 60 seconden

H2:        Niet zeker of AI iets oplevert voor jullie?
           Zet 3 vinkjes en we sturen een eerste inschatting.

VELDEN:
  1. Sector         dropdown [Groothandel | Maakindustrie | Transport | Anders]
  2. Grootste pijn  dropdown [Sales & pipeline | Operations | Inkoop | HR & onboarding | Klantenservice]
  3. E-mail         text input

BUTTON:    Stuur me een inschatting →

NOOT:      Geen sales-call. Geen nieuwsbrief. Eén e-mail terug
           binnen 24u met wat we zouden onderzoeken — en wat niet.
```

**Submit-flow:**

```typescript
await supabase.functions.invoke('email-notify', {
  body: {
    sourceHint: 'Quick-intake homepage',
    payload: {
      sector,
      pijn,
      email,
    },
  },
});
```

**Validatie:**
- E-mail: simpele regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Sector + pijn: verplicht (dropdown default = "Kies een optie")
- Bij submit: button disabled + spinner, op success: replace form met `"Bedankt — je hoort binnen 24 uur van ons."`

**State:**
- `useState` voor de 3 velden + `status: 'idle' | 'submitting' | 'success' | 'error'`
- Geen externe state-library nodig

**Styling:**
- Gebruikt bestaande shadcn/ui `Select`, `Input`, `Button` componenten als beschikbaar (check `src/components/ui/`)
- Anders: native `<select>` en `<input>` met Tailwind in `lv-*` tokens
- Reveal-hook voor scroll-fade

---

## 4. File-mapping samengevat

### Nieuwe files
```
src/components/BrandPartners.tsx
src/components/Onderzoeken.tsx
src/components/QuickIntake.tsx
src/components/ContactZone.tsx
public/brand/partners/anthropic.svg
public/brand/partners/openai.svg
public/brand/partners/google-ai.svg
public/brand/partners/n8n.svg
public/brand/partners/make.svg
public/brand/partners/supabase.svg
public/brand/partners/vercel.svg
public/brand/partners/stripe.svg
```

### Gewijzigde files
```
src/pages/Home.tsx             — imports + render-volgorde
src/components/HeroNew.tsx     — kicker, headline, sub, CTA-labels, strip
src/components/Probleem.tsx    — H2 string-replace
src/components/ServicesNew.tsx — kicker + H2 + intro
src/components/VerticalsNew.tsx — kicker + H2
src/components/ProcessNew.tsx  — kicker + H2 + intro
src/components/VoorWie.tsx     — kicker + H2
src/components/CTANew.tsx      — H2 + sub + optionele `embedded` prop
```

### Niet gewijzigd
```
src/components/ResultsNew.tsx  — blijft bestaan voor gebruik elders, alleen uit Home.tsx
src/components/NavbarNew.tsx
src/components/FooterNew.tsx
src/components/ContactForm.tsx — wordt hergebruikt door CTANew
```

---

## 5. Out-of-scope (latere fases)

| Fase | Scope |
|---|---|
| 2 | `/oplossingen` detail-pagina's (5 stuks) krijgen brand-partner-rij + onderzoeken-strip als hergebruikbare blokken |
| 3 | Sector-pagina's (`/groothandel`, `/maakindustrie`, `/transport`) krijgen dezelfde behandeling |
| 4 | `/ai-ops-audit` page krijgt copy-refresh + nieuwe componenten |
| Later | Testimonials-sectie (pas wanneer pilot-klant publiceer-toestemming geeft) |
| Later | Cases-carousel (pas wanneer eerste klant publiceren mag) |

---

## 6. Risico's & aannames

### Aannames die geverifieerd moeten worden tijdens implementatie

1. **Onderzoeken-claims** zijn benaderingen; alle 5 worden vervangen door geverifieerde bron-quotes vóór ship. Geen claim shipped zonder URL-bron.
2. **Brand-partner-logos** als SVG beschikbaar via officiële sources (Anthropic press-kit, OpenAI brand-page, etc.). Als niet beschikbaar: tekst-fallback in mono-style.
3. **Supabase Edge Function `email-notify`** accepteert `sourceHint` + flexibele `payload`-object. Zo niet: kleine aanpassing aan Edge Function (`supabase/functions/email-notify/`).
4. **shadcn/ui Select component** beschikbaar in `src/components/ui/`. Zo niet: native `<select>` fallback.

### Risico's

| Risico | Mitigatie |
|---|---|
| Onderzoeken-claims niet verifieerbaar | Vervang door verifieerbare claim of laat sectie op 4 claims; nooit verzonnen cijfer shippen (CLAUDE.md §6 hard rule) |
| Brand-partner-logos copyright-issue | Gebruik alleen officiële press-kit-assets; bij twijfel: tekst-fallback |
| Homepage te lang scroll | Visueel gemonitord tijdens dev-server; eventueel section-padding compacter waar nodig |
| Bestaande ResultsNew breekt elders door verwijdering uit Home.tsx | Niet verwijderen — alleen import uit Home.tsx verwijderen; component blijft beschikbaar |

---

## 7. Verificatie-checklist (vóór ship)

- [ ] `npm run build` slaagt zonder errors
- [ ] Homepage render-volgorde matcht §2
- [ ] Hero-copy matcht §3.1 letterlijk
- [ ] BrandPartners toont 8 logos (of tekst-fallbacks)
- [ ] Probleem H2 zegt "MKB-bedrijven" (niet "industriële")
- [ ] ServicesNew vanaf-prijzen ongewijzigd zichtbaar
- [ ] VerticalsNew 3 cards renderen ongewijzigd
- [ ] ProcessNew 4 stappen renderen ongewijzigd
- [ ] Onderzoeken toont 5 claims, elk met bron-URL als JSX-comment
- [ ] VoorWie checklist ongewijzigd
- [ ] QuickIntake submit slaagt → email landt bij info@leadvelocity.nl
- [ ] CTANew form submit slaagt onveranderd
- [ ] Tone-check sectie 6 CLAUDE.md (geen Bart, geen "50-250 FTE", geen hype, geen verzonnen cijfers)
- [ ] Visuele review op mobile + desktop dev-server vóór commit
