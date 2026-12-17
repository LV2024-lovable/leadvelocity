# Homepage Capisoft-refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refresh `src/pages/Home.tsx` met 5 copy-aanpassingen aan bestaande componenten + 4 nieuwe componenten (BrandPartners, Onderzoeken, QuickIntake, ContactZone), conform `docs/superpowers/specs/2026-05-29-homepage-capisoft-refresh-design.md`.

**Architecture:** Pure frontend, geen backend-wijzigingen behalve hergebruik van bestaande Supabase `email-notify` Edge Function voor QuickIntake. Bestaande Tailwind `lv-*` tokens en `useReveal` scroll-animatie hook hergebruiken. Geen nieuwe npm-deps.

**Tech Stack:** Vite 5 · React 18 · TypeScript · Tailwind CSS · shadcn/ui · Supabase Edge Functions (Resend) · `lucide-react` icons

**Verification model:** Geen unit-tests in deze codebase. Per task: (1) `npm run build` slaagt zonder errors, (2) `npm run lint` slaagt, (3) bij eind van plan een dev-server visuele check voor de homepage.

**Commit-stijl:** één commit per task (CLAUDE.md §13: "Commits zijn logisch gegroepeerd, één feature/sectie per commit"). Conventional commits niet verplicht maar prefix met `refresh:` / `feat:` voor leesbaarheid.

---

## File Structure

### Nieuwe files
| Pad | Verantwoordelijkheid |
|---|---|
| `src/components/BrandPartners.tsx` | Logo-strip + intro copy, geen state |
| `src/components/Onderzoeken.tsx` | 5 research-claims met geverifieerde bronnen, geen state |
| `src/components/QuickIntake.tsx` | 3-veld low-friction form met Supabase submit |
| `src/components/ContactZone.tsx` | Wrapper-section rondom QuickIntake + CTANew |
| `public/brand/partners/*.svg` | 8 partner-logos (Anthropic, OpenAI, Google AI, n8n, Make, Supabase, Vercel, Stripe) |

### Gewijzigde files
| Pad | Wijziging |
|---|---|
| `src/components/HeroNew.tsx` | Kicker, headline (3-zin POV), sub, CTA-labels, strip |
| `src/components/Probleem.tsx` | H2: "industriële" → "MKB" |
| `src/components/ServicesNew.tsx` | Kicker, H2 (2-zin), intro |
| `src/components/VerticalsNew.tsx` | Kicker, H2 (2-zin) |
| `src/components/ProcessNew.tsx` | Kicker, H2 (1-zin), intro toevoegen |
| `src/components/VoorWie.tsx` | Kicker, H2 |
| `src/components/CTANew.tsx` | H2, sub, optionele `embedded?: boolean` prop |
| `src/pages/Home.tsx` | Imports + render-volgorde |

### Niet gewijzigd
- `src/components/ResultsNew.tsx` (component blijft bestaan, alleen uit Home.tsx geremoved)
- `src/components/NavbarNew.tsx`, `FooterNew.tsx`, `ContactForm.tsx`
- `supabase/functions/email-notify/` (Edge Function ongewijzigd — payload-schema blijft `{ name, company, email, phone, message }`)

---

## Task 1: Refresh Probleem H2

**Files:**
- Modify: `src/components/Probleem.tsx:40` (de string `"De meeste industriële bedrijven groeien op geluk en netwerk."`)

- [ ] **Step 1: Edit H2 string**

Open `src/components/Probleem.tsx`. Op regel 40 staat:

```jsx
De meeste industriële bedrijven groeien op geluk en netwerk.{' '}
```

Vervang door:

```jsx
De meeste MKB-bedrijven groeien op geluk en netwerk.{' '}
```

Niets anders wijzigen.

- [ ] **Step 2: Run build to verify**

Run: `npm run build`
Expected: build succeeds with no errors.

- [ ] **Step 3: Run lint to verify**

Run: `npm run lint`
Expected: no new lint warnings introduced.

- [ ] **Step 4: Commit**

```bash
git add src/components/Probleem.tsx
git commit -m "refresh: Probleem H2 generieker (MKB i.p.v. industriële)"
```

---

## Task 2: Refresh ServicesNew kicker, H2, intro

**Files:**
- Modify: `src/components/ServicesNew.tsx:55,58-61,62-64`

- [ ] **Step 1: Edit kicker on line 55**

Huidige string op regel 55:

```jsx
Wat we bouwen
```

Vervang door:

```jsx
Diensten · Vijf businessvraagstukken
```

- [ ] **Step 2: Edit H2 on lines 58-61**

Huidig blok regels 58-61:

```jsx
<h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-700 text-lv-text mb-6 leading-[1.1]">
  Vijf systemen.{' '}
  <span className="text-gradient-accent">Eén partner.</span>
</h2>
```

Vervang door:

```jsx
<h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-700 text-lv-text mb-6 leading-[1.1]">
  Wij bouwen niet "AI in het algemeen".{' '}
  <span className="text-gradient-accent">Wij lossen vijf concrete vraagstukken op.</span>
</h2>
```

- [ ] **Step 3: Edit intro paragraph on lines 62-64**

Huidig blok:

```jsx
<p className="font-body text-lg text-lv-text-muted leading-relaxed max-w-3xl">
  Wij pakken de twee grootste verliespunten aan in het industriële MKB: commerciële stilstand en operationele inefficiëntie.
</p>
```

Vervang door:

```jsx
<p className="font-body text-lg text-lv-text-muted leading-relaxed max-w-3xl">
  Elke dienst start met een vaste audit. Daarna een pilot binnen 4–8 weken. Daarna doorlopend partnership. Geen losse projecten, geen black-box, geen verrassingen.
</p>
```

De 5 `diensten` array-entries (regels 5-41) en alle card-rendering blijven 1-op-1 ongewijzigd.

- [ ] **Step 4: Run build to verify**

Run: `npm run build`
Expected: build succeeds.

- [ ] **Step 5: Commit**

```bash
git add src/components/ServicesNew.tsx
git commit -m "refresh: ServicesNew kicker + H2 + intro (Capisoft-formule)"
```

---

## Task 3: Refresh VerticalsNew kicker + H2

**Files:**
- Modify: `src/components/VerticalsNew.tsx:60,63-66`

- [ ] **Step 1: Edit kicker on line 60**

Huidige string op regel 60:

```jsx
Voor wie wij bouwen
```

Vervang door:

```jsx
Sectoren · Waar we de diepste expertise hebben
```

- [ ] **Step 2: Edit H2 on lines 63-66**

Huidig blok:

```jsx
<h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-700 text-lv-text mb-6 leading-[1.1]">
  AI werkt overal in het MKB.{' '}
  <span className="text-lv-text-muted">In deze drie sectoren kennen wij het speelveld het best.</span>
</h2>
```

Vervang door:

```jsx
<h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-700 text-lv-text mb-6 leading-[1.1]">
  Generieke AI-bureaus pakken alles aan.{' '}
  <span className="text-lv-text-muted">Wij gaan diep in drie sectoren.</span>
</h2>
```

Intro-paragraph regels 67-69 blijft ongewijzigd. 3 vertical-cards (regels 5-45 + rendering) blijven 1-op-1.

- [ ] **Step 3: Run build**

Run: `npm run build`
Expected: build succeeds.

- [ ] **Step 4: Commit**

```bash
git add src/components/VerticalsNew.tsx
git commit -m "refresh: VerticalsNew kicker + H2 (tegenstelling-formule)"
```

---

## Task 4: Refresh ProcessNew kicker, H2, intro toevoegen

**Files:**
- Modify: `src/components/ProcessNew.tsx:46,49-53` + nieuw `<p>` na H2

- [ ] **Step 1: Edit kicker on line 46**

Huidige string op regel 46:

```jsx
Hoe het werkt
```

Vervang door:

```jsx
Aanpak · Vier stappen, geen verrassingen
```

- [ ] **Step 2: Edit H2 on lines 49-53**

Huidig blok:

```jsx
<h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-700 text-lv-text leading-[1.1]">
  Wij beginnen klein.{' '}
  <span className="text-lv-text-muted">Wij leveren snel.</span>{' '}
  <span className="text-gradient-accent">Wij blijven.</span>
</h2>
```

Vervang door (H2 wordt korter + nieuwe intro-paragraph eronder):

```jsx
<h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-700 text-lv-text leading-[1.1] mb-6">
  Stap voor stap naar{' '}
  <span className="text-gradient-accent">werkende AI</span>.{' '}
  <span className="text-lv-text-muted">Geen moonshots.</span>
</h2>
<p className="font-body text-lg text-lv-text-muted leading-relaxed max-w-3xl">
  Vaste prijzen tot en met de pilot. Pas daarna een retainer, en alleen als het werkt.
</p>
```

(Let op: H2 krijgt `mb-6` toegevoegd om de nieuwe paragraph ruimte te geven; voorheen had de buitenste div al `mb-16 md:mb-20`, dat blijft.)

4 step-cards (regels 5-30 + rendering) blijven 1-op-1.

- [ ] **Step 3: Run build**

Run: `npm run build`
Expected: build succeeds.

- [ ] **Step 4: Commit**

```bash
git add src/components/ProcessNew.tsx
git commit -m "refresh: ProcessNew kicker + H2 + intro toevoegen"
```

---

## Task 5: Refresh VoorWie kicker + H2

**Files:**
- Modify: `src/components/VoorWie.tsx:26,29-32`

- [ ] **Step 1: Edit kicker on line 26**

Huidige string op regel 26:

```jsx
Voor wie
```

Vervang door:

```jsx
Voor wie · MKB met ambitie
```

- [ ] **Step 2: Edit H2 on lines 29-32**

Huidig blok:

```jsx
<h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-700 text-lv-text leading-[1.1]">
  Wij werken met industriële MKB-bedrijven die klaar zijn{' '}
  <span className="text-lv-text-muted">om te stoppen met improviseren.</span>
</h2>
```

Vervang door:

```jsx
<h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-700 text-lv-text leading-[1.1]">
  Wij werken het beste met MKB-bedrijven{' '}
  <span className="text-lv-text-muted">die klaar zijn om te bewegen.</span>
</h2>
```

Checklist (regels 5-11) en "Niet voor"-note (regels 54-64) blijven 1-op-1.

- [ ] **Step 3: Run build**

Run: `npm run build`
Expected: build succeeds.

- [ ] **Step 4: Commit**

```bash
git add src/components/VoorWie.tsx
git commit -m "refresh: VoorWie kicker + H2 (MKB met ambitie)"
```

---

## Task 6: Refresh HeroNew (kicker, 3-zin POV-headline, sub, CTA's, strip)

**Files:**
- Modify: `src/components/HeroNew.tsx:22-23,27-35,42,54,61,70-74`

- [ ] **Step 1: Edit kicker text on lines 22-23**

Huidige string (regels 22-23):

```jsx
<span className="font-mono text-[0.7rem] sm:text-xs uppercase tracking-widest text-lv-accent">
  AI Operations Consultancy &mdash; Nederland &amp; België
</span>
```

Vervang door:

```jsx
<span className="font-mono text-[0.7rem] sm:text-xs uppercase tracking-widest text-lv-accent">
  AI Operations Partner · Nederland &amp; België
</span>
```

- [ ] **Step 2: Replace headline structure on lines 27-35**

Huidige headline (regels 27-35):

```jsx
<h1
  className="text-[2.75rem] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] font-display font-700 leading-[1.05] tracking-tight mb-8 opacity-0 animate-fade-in-up"
  style={{ animationDelay: '0.2s' }}
>
  <span className="text-lv-text">Jouw bedrijf werkt hard.</span>
  <br />
  <span className="text-lv-text">Jouw systemen </span>
  <span className="text-gradient-accent">nog niet.</span>
</h1>
```

Vervang door (kleinere font-size omdat 3 regels lager moeten passen — `xl:text-[5.5rem]` → `xl:text-[4.5rem]`):

```jsx
<h1
  className="text-[2.25rem] sm:text-4xl md:text-5xl lg:text-6xl xl:text-[4.5rem] font-display font-700 leading-[1.08] tracking-tight mb-8 opacity-0 animate-fade-in-up"
  style={{ animationDelay: '0.2s' }}
>
  <span className="text-lv-text">AI vervangt geen goede mensen.</span>
  <br />
  <span className="text-lv-text">Maar wél bedrijven </span>
  <span className="text-lv-text-muted">die stilstaan.</span>
  <br />
  <span className="text-lv-text">Wij zorgen dat jullie </span>
  <span className="text-gradient-accent">meebewegen</span>
  <span className="text-lv-text">.</span>
</h1>
```

- [ ] **Step 3: Replace sub-headline on line 42**

Huidige string (regel 42 binnen `<p>`):

```jsx
Wij bouwen AI-gedreven systemen die industriële B2B bedrijven efficiënter maken &mdash; van nieuwe klanten werven tot operationele processen automatiseren. Wij bouwen het. Wij laten het draaien.
```

Vervang door:

```jsx
Leadvelocity bouwt AI-systemen voor het Nederlandse MKB &mdash; van eerste audit tot doorlopend partnership. Concrete oplossingen, binnen 4&ndash;8 weken in productie, gebouwd door één vast team.
```

- [ ] **Step 4: Edit CTA-1 label on line 54**

Huidige string op regel 54:

```jsx
Gratis audit aanvragen
```

Vervang door:

```jsx
Plan gratis kennismaking
```

- [ ] **Step 5: Edit CTA-2 label on line 61**

Huidige string op regel 61:

```jsx
Bekijk onze diensten
```

Vervang door:

```jsx
Bekijk wat we bouwen
```

- [ ] **Step 6: Edit social-proof strip on lines 70-74**

Huidig blok (regels 70-74):

```jsx
<span>Industriële B2B</span>
<span className="text-lv-border">·</span>
<span>Nederland &amp; België</span>
<span className="text-lv-border">·</span>
<span>Resultaat in 4&ndash;8 weken</span>
```

Vervang door:

```jsx
<span>MKB</span>
<span className="text-lv-border">·</span>
<span>Industriële groothandel</span>
<span className="text-lv-border">·</span>
<span>Maakindustrie</span>
<span className="text-lv-border">·</span>
<span>Transport</span>
<span className="text-lv-border">·</span>
<span>4&ndash;8 weken</span>
```

- [ ] **Step 7: Run build to verify**

Run: `npm run build`
Expected: build succeeds, no TypeScript errors.

- [ ] **Step 8: Run dev server, eye-check Hero**

Run: `npm run dev` (in background or separate terminal)
Open `http://localhost:5173/home` (or whichever route Home.tsx is mounted at — check `src/App.tsx`).

Expected visual check:
- Kicker shows "AI Operations Partner · Nederland & België"
- Headline shows 3 regels op desktop, breekt soepel op mobile (>2 regels per zin OK)
- "meebewegen" heeft accent-gradient (groen)
- "die stilstaan" is gedimd (text-lv-text-muted)
- CTAs zeggen "Plan gratis kennismaking" en "Bekijk wat we bouwen"
- Strip toont: MKB · Industriële groothandel · Maakindustrie · Transport · 4–8 weken

Stop dev-server na visuele check.

- [ ] **Step 9: Commit**

```bash
git add src/components/HeroNew.tsx
git commit -m "refresh: HeroNew naar 3-zin POV-headline + allround-positionering"
```

---

## Task 7: Refresh CTANew + voeg embedded prop toe

**Files:**
- Modify: `src/components/CTANew.tsx:6,10,31-37`

- [ ] **Step 1: Add embedded prop to component signature**

Op regel 6 staat:

```jsx
const CTANew = () => {
```

Vervang door:

```jsx
type Props = {
  /** When true, render without the outer <section> wrapper (assumes parent provides it) */
  embedded?: boolean;
};

const CTANew: React.FC<Props> = ({ embedded = false }) => {
```

- [ ] **Step 2: Make outer section conditional**

Op regel 10 staat:

```jsx
<section id="contact" className="section-padding relative">
  <div className="container mx-auto px-4 md:px-6">
```

Vervang door:

```jsx
{(() => {
  const inner = (
    <div className="container mx-auto px-4 md:px-6">
```

Aan het einde van de functie (vlak voor `);` van de outer return op regel 119) is er:

```jsx
    </div>
  </section>
);
```

Vervang door:

```jsx
    </div>
  );
  if (embedded) return inner;
  return (
    <section id="contact" className="section-padding relative">
      {inner}
    </section>
  );
})()}
```

Maar dit IIFE-pattern is rommelig. **Cleaner herwerk** — vervang het hele return-block:

Huidig start van return (regels 9-11):

```jsx
return (
  <section id="contact" className="section-padding relative">
    <div className="container mx-auto px-4 md:px-6">
```

en het einde (rond regels 117-120):

```jsx
      </div>
    </section>
  );
};
```

Hervorm naar:

```jsx
  const inner = (
    <div className="container mx-auto px-4 md:px-6">
      {/* ... bestaande content ... */}
    </div>
  );

  if (embedded) return inner;

  return (
    <section id="contact" className="section-padding relative">
      {inner}
    </section>
  );
};
```

Concreet: knip de hele JSX-content tussen `<div className="container ...">` en `</div>` (regels 11-117 inclusief), wikkel het in een `inner` const variabele bovenaan de functie, en gebruik de conditional return.

- [ ] **Step 3: Edit H2 on lines 31-34**

Huidig blok:

```jsx
<h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-700 text-lv-text mb-5 leading-[1.1]">
  Laat ons eens{' '}
  <span className="text-gradient-accent">meekijken</span>.
</h2>
```

Vervang door:

```jsx
<h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-700 text-lv-text mb-5 leading-[1.1]">
  Klaar om voorop te lopen in{' '}
  <span className="text-gradient-accent">jullie sector</span>?
</h2>
```

- [ ] **Step 4: Edit sub-paragraph on lines 35-37**

Huidig blok:

```jsx
<p className="font-body text-base md:text-lg text-lv-text-muted leading-relaxed max-w-lg">
  Vertel kort waar jullie staan en we komen binnen één werkdag terug met een eerste reactie. Geen verkooppraatje.
</p>
```

Vervang door:

```jsx
<p className="font-body text-base md:text-lg text-lv-text-muted leading-relaxed max-w-lg">
  Vertel kort waar jullie staan. Binnen één werkdag een eerste reactie &mdash; geen verkooppraatje.
</p>
```

- [ ] **Step 5: Run build**

Run: `npm run build`
Expected: build succeeds. TypeScript should be happy with the new `Props` type.

- [ ] **Step 6: Commit**

```bash
git add src/components/CTANew.tsx
git commit -m "refresh: CTANew H2/sub + embedded prop voor ContactZone-wrapper"
```

---

## Task 8: Bouw BrandPartners component + source 8 partner-logos

**Files:**
- Create: `src/components/BrandPartners.tsx`
- Create: `public/brand/partners/anthropic.svg`, `openai.svg`, `google-ai.svg`, `n8n.svg`, `make.svg`, `supabase.svg`, `vercel.svg`, `stripe.svg`

- [ ] **Step 1: Source 8 partner-logos**

Download de officiële brand-SVG van elke partner. Sourcing-volgorde:

1. **Anthropic** — https://www.anthropic.com/brand → "Claude" wordmark SVG
2. **OpenAI** — https://openai.com/brand → wordmark SVG
3. **Google AI** — https://about.google/brand-resource-center/ → Google AI lockup SVG
4. **n8n** — https://n8n.io/press → logo SVG
5. **Make** — https://www.make.com/en/brand → logo SVG
6. **Supabase** — https://supabase.com/brand-assets → wordmark SVG
7. **Vercel** — https://vercel.com/design/brands → wordmark SVG
8. **Stripe** — https://stripe.com/newsroom/information → wordmark SVG

Plaats elke file als `public/brand/partners/<name>.svg`. Filenames: `anthropic.svg`, `openai.svg`, `google-ai.svg`, `n8n.svg`, `make.svg`, `supabase.svg`, `vercel.svg`, `stripe.svg`.

**Fallback bij niet-beschikbaarheid:** als een officiële SVG niet beschikbaar is binnen 5 min zoeken, sla die specifieke logo over (rest moet 7+ zijn), of gebruik een tekst-only div met de naam in font-mono (zie Step 2 fallback-pattern).

- [ ] **Step 2: Create BrandPartners.tsx**

Maak nieuw bestand `src/components/BrandPartners.tsx` met onderstaande inhoud:

```jsx
import React from 'react';
import { useReveal } from '../hooks/useReveal';

const partners = [
  { name: 'Anthropic Claude', file: 'anthropic.svg' },
  { name: 'OpenAI', file: 'openai.svg' },
  { name: 'Google AI', file: 'google-ai.svg' },
  { name: 'n8n', file: 'n8n.svg' },
  { name: 'Make', file: 'make.svg' },
  { name: 'Supabase', file: 'supabase.svg' },
  { name: 'Vercel', file: 'vercel.svg' },
  { name: 'Stripe', file: 'stripe.svg' },
];

const BrandPartners = () => {
  const headerRef = useReveal();
  const gridRef = useReveal(0.1);
  const noteRef = useReveal(0.2);

  return (
    <section className="section-padding relative bg-lv-ink border-t border-lv-border-subtle">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div ref={headerRef} className="reveal mb-12 md:mb-16 max-w-4xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-lv-accent" />
            <span className="font-mono text-xs uppercase tracking-widest text-lv-accent">
              Gebouwd op bewezen tech · Geen black-box
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-700 text-lv-text leading-[1.15] max-w-3xl">
            Wij bouwen met de modellen, platformen en tools die je{' '}
            <span className="text-lv-text-muted">herkent &mdash; en die over 5 jaar nog bestaan.</span>
          </h2>
        </div>

        {/* Logo grid */}
        <div
          ref={gridRef}
          className="reveal grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-8 md:gap-10 items-center"
        >
          {partners.map((p) => (
            <div
              key={p.name}
              className="flex items-center justify-center h-12 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300"
              title={p.name}
            >
              <img
                src={`/brand/partners/${p.file}`}
                alt={p.name}
                className="max-h-8 md:max-h-10 w-auto"
                onError={(e) => {
                  // Fallback: replace broken img with text
                  const el = e.currentTarget;
                  const parent = el.parentElement;
                  if (parent) {
                    parent.innerHTML = `<span class="font-mono text-xs uppercase tracking-widest text-lv-text-subtle">${p.name}</span>`;
                  }
                }}
              />
            </div>
          ))}
        </div>

        {/* Footnote */}
        <div ref={noteRef} className="reveal mt-12 md:mt-16 max-w-2xl">
          <p className="font-body text-sm md:text-base text-lv-text-subtle leading-relaxed">
            We vertellen je altijd welke laag we waarvoor gebruiken. Open architectuur &mdash; geen vendor lock-in.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BrandPartners;
```

- [ ] **Step 3: Run build**

Run: `npm run build`
Expected: build succeeds. Geen TypeScript errors.

- [ ] **Step 4: Commit**

```bash
git add src/components/BrandPartners.tsx public/brand/partners/
git commit -m "feat: BrandPartners component met 8 partner-logos"
```

---

## Task 9: Bouw Onderzoeken component (vervangt ResultsNew in Home.tsx)

**Files:**
- Create: `src/components/Onderzoeken.tsx`

- [ ] **Step 1: Verifieer elke claim — hard rule, geen onverifieerbare cijfers shippen**

Voor elke van de 5 claims hieronder, doe deze verificatie-stap **vóór** je de component schrijft:

1. **Claim 1 (CBS 67% MKB geen AI-strategie)**
   - Zoek primair op `cbs.nl` of `monitor.cbs.nl` naar recent CBS-rapport over AI-adoptie MKB
   - Als geen exacte 67%-cijfer gevonden: gebruik het wel-gevonden CBS-cijfer (bijv. 60% / 70%) of vervang door wat CBS wel zegt
   - Noteer URL als JSX-comment

2. **Claim 2 (McKinsey 50% snellere omzetgroei)**
   - Zoek "State of AI in 2025" of "McKinsey State of AI" rapport
   - Als het exacte cijfer 50% niet matcht: gebruik het geverifieerde cijfer
   - Noteer URL als JSX-comment

3. **Claim 3 (Gartner 25-40% productiviteit binnen 12 maanden)**
   - Zoek op gartner.com naar AI-productiviteits-onderzoek 2025
   - Als geen exact 25-40%-bereik gevonden: gebruik wat Gartner wel publiceert
   - Noteer URL als JSX-comment

4. **Claim 4 (RVO 78% NL MKB handmatige processen 5+ taken)**
   - Zoek op `rvo.nl` naar "Digitale Toekomst" / "MKB digitalisering" rapport
   - Als exact cijfer niet matcht: gebruik wat RVO publiceert
   - Noteer URL als JSX-comment

5. **Claim 5 (Accenture 2,3x winstmarge AI-koplopers B2B)**
   - Zoek "Accenture Technology Vision 2025" of "Accenture AI Maturity"
   - Als exact cijfer niet matcht: gebruik wat Accenture wel publiceert
   - Noteer URL als JSX-comment

Bekijk ook eerst `/Users/bartwilbrink/leadvelocity/.planning/research/groothandel-ai-research.md`, `maakindustrie-ai-research.md`, `transport-ai-research.md` voor reeds-geverifieerde claims die hierop lijken.

**Hard rule (CLAUDE.md §6):** als een claim niet verifieerbaar is binnen redelijke tijd, vervang door een wel-verifieerbare claim. Liever 4 stevige claims dan 5 zwakke.

Schrijf de uiteindelijke 5 (of 4) claims op met bron-URL voordat je naar Step 2 gaat.

- [ ] **Step 2: Create Onderzoeken.tsx**

Maak nieuw bestand `src/components/Onderzoeken.tsx` met onderstaande inhoud. Vervang de placeholder `quote` en `source` per claim met de in Step 1 geverifieerde tekst en bron-URL.

```jsx
import React from 'react';
import { useReveal } from '../hooks/useReveal';

const claims = [
  {
    // Source: <VERIFIED-URL-1> — verified 2026-05-29
    quote: '<GEVERIFIEERDE QUOTE 1>',
    source: 'CBS, 2025',
  },
  {
    // Source: <VERIFIED-URL-2> — verified 2026-05-29
    quote: '<GEVERIFIEERDE QUOTE 2>',
    source: 'McKinsey State of AI, 2025',
  },
  {
    // Source: <VERIFIED-URL-3> — verified 2026-05-29
    quote: '<GEVERIFIEERDE QUOTE 3>',
    source: 'Gartner, 2025',
  },
  {
    // Source: <VERIFIED-URL-4> — verified 2026-05-29
    quote: '<GEVERIFIEERDE QUOTE 4>',
    source: 'RVO Digitale Toekomst, 2025',
  },
  {
    // Source: <VERIFIED-URL-5> — verified 2026-05-29
    quote: '<GEVERIFIEERDE QUOTE 5>',
    source: 'Accenture Technology Vision, 2025',
  },
];

const Onderzoeken = () => {
  const headerRef = useReveal();
  const noteRef = useReveal(0.3);

  return (
    <section id="onderzoeken" className="section-padding relative bg-lv-surface">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lv-accent/20 to-transparent" />

      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div ref={headerRef} className="reveal mb-16 md:mb-20 max-w-4xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-lv-accent" />
            <span className="font-mono text-xs uppercase tracking-widest text-lv-accent">
              De cijfers · Bronnen onderaan
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-700 text-lv-text leading-[1.1]">
            Het MKB dat nu AI inzet,{' '}
            <span className="text-gradient-accent">loopt straks 18 maanden voor</span>.
          </h2>
        </div>

        {/* Claims grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {claims.map((c, i) => {
            const cardRef = useReveal(i * 0.08);
            return (
              <div
                key={c.source}
                ref={cardRef}
                className="reveal p-8 md:p-10 rounded-2xl border border-lv-border-subtle bg-lv-ink hover:border-lv-accent/30 transition-colors duration-300 flex flex-col justify-between"
              >
                <p className="font-display text-lg md:text-xl font-600 text-lv-text leading-snug mb-8">
                  &ldquo;{c.quote}&rdquo;
                </p>
                <p className="font-mono text-xs uppercase tracking-widest text-lv-accent">
                  — {c.source}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footnote */}
        <div ref={noteRef} className="reveal mt-12 md:mt-16">
          <p className="font-body text-sm text-lv-text-subtle">
            Alle bronnen verifieerbaar op{' '}
            <a href="/bronnen" className="text-lv-accent hover:underline">/bronnen</a>.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Onderzoeken;
```

- [ ] **Step 3: Update /bronnen page (src/pages/Bronnen.tsx) als er nieuwe bronnen bijkomen**

Open `src/pages/Bronnen.tsx`. Voor elke claim in Onderzoeken die nog **niet** in de Bronnen-pagina staat, voeg een entry toe in het format dat al gebruikt wordt op die pagina (lees eerst de file om het format te zien).

Als alle 5 claim-bronnen al gedekt zijn op Bronnen.tsx: skip deze step.

- [ ] **Step 4: Run build**

Run: `npm run build`
Expected: build succeeds. Geen onvervangen `<GEVERIFIEERDE QUOTE>`-placeholders meer in het bestand — grep:

Run: `grep -n "GEVERIFIEERDE" src/components/Onderzoeken.tsx`
Expected: 0 matches (alle placeholders vervangen).

- [ ] **Step 5: Commit**

```bash
git add src/components/Onderzoeken.tsx src/pages/Bronnen.tsx
git commit -m "feat: Onderzoeken component met 5 geverifieerde NL MKB AI-claims"
```

---

## Task 10: Bouw QuickIntake component

**Files:**
- Create: `src/components/QuickIntake.tsx`

- [ ] **Step 1: Create QuickIntake.tsx**

Maak nieuw bestand `src/components/QuickIntake.tsx`. Pattern volgt `ContactForm.tsx` (zelfde `email-notify` Edge Function, zelfde payload-schema). 3 velden + dropdown-defaults.

```jsx
import React, { useState } from 'react';
import { ArrowUpRight, Check, Loader2 } from 'lucide-react';
import { supabase } from '../integrations/supabase/client';
import { toast } from 'sonner';
import { useReveal } from '../hooks/useReveal';

const sectors = ['Groothandel', 'Maakindustrie', 'Transport', 'Anders'] as const;
const pijnpunten = [
  'Sales & pipeline',
  'Operations',
  'Inkoop',
  'HR & onboarding',
  'Klantenservice',
] as const;

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const QuickIntake = () => {
  const [sector, setSector] = useState<string>('');
  const [pijn, setPijn] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const blockRef = useReveal();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!sector || !pijn || !email.trim()) {
      toast.error('Vul sector, pijn en e-mail in.');
      return;
    }
    if (!isValidEmail(email)) {
      toast.error('Dat lijkt geen geldig e-mailadres.');
      return;
    }

    setSubmitting(true);
    try {
      const message = `Quick-intake homepage\n\nSector: ${sector}\nGrootste pijn: ${pijn}`;
      const { error } = await supabase.functions.invoke('email-notify', {
        body: {
          name: '(Quick-intake)',
          company: '',
          email: email.trim(),
          phone: '',
          message,
        },
      });
      if (error) throw error;

      setSubmitted(true);
      setSector('');
      setPijn('');
      setEmail('');
      toast.success('Bedankt — je hoort binnen 24 uur van ons.');
    } catch (err) {
      console.error('QuickIntake error:', err);
      toast.error('Er ging iets mis. Probeer het nog eens of mail direct naar info@leadvelocity.nl.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    'w-full px-4 py-3 rounded-lg border bg-lv-ink border-lv-border text-lv-text placeholder:text-lv-text-subtle font-body text-base focus:outline-none focus:border-lv-accent/50 focus:ring-1 focus:ring-lv-accent/20 transition-colors';

  return (
    <div ref={blockRef} className="reveal">
      <div className="flex items-center gap-3 mb-6">
        <div className="h-px w-12 bg-lv-accent" />
        <span className="font-mono text-xs uppercase tracking-widest text-lv-accent">
          Eerste check · 60 seconden
        </span>
      </div>
      <h3 className="font-display text-2xl md:text-3xl lg:text-4xl font-700 text-lv-text leading-[1.15] mb-4">
        Niet zeker of AI iets oplevert voor jullie?{' '}
        <span className="text-lv-text-muted">Zet 3 vinkjes en we sturen een eerste inschatting.</span>
      </h3>

      {submitted ? (
        <div className="mt-6 p-6 rounded-2xl bg-lv-accent/[0.06] border border-lv-accent/30">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-lv-accent/10 border border-lv-accent/30 flex items-center justify-center flex-shrink-0">
              <Check className="w-5 h-5 text-lv-accent" />
            </div>
            <div>
              <h4 className="font-display text-lg font-700 text-lv-text mb-1">Bedankt!</h4>
              <p className="font-body text-base text-lv-text-muted">
                Je hoort binnen 24 uur van ons. Eén e-mail terug — geen sales-call.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div>
            <label htmlFor="qi-sector" className="block font-body text-xs font-600 text-lv-text-subtle uppercase tracking-wider mb-2">
              Sector *
            </label>
            <select
              id="qi-sector"
              required
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className={inputBase}
            >
              <option value="">Kies sector</option>
              {sectors.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="qi-pijn" className="block font-body text-xs font-600 text-lv-text-subtle uppercase tracking-wider mb-2">
              Grootste pijn *
            </label>
            <select
              id="qi-pijn"
              required
              value={pijn}
              onChange={(e) => setPijn(e.target.value)}
              className={inputBase}
            >
              <option value="">Kies pijn</option>
              {pijnpunten.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="qi-email" className="block font-body text-xs font-600 text-lv-text-subtle uppercase tracking-wider mb-2">
              E-mail *
            </label>
            <input
              id="qi-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="naam@bedrijf.nl"
              className={inputBase}
              autoComplete="email"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="h-[50px] inline-flex items-center justify-center gap-2 px-6 bg-lv-accent text-lv-ink font-display font-700 text-base rounded-lg hover:shadow-[0_0_30px_rgba(200,255,0,0.3)] transition-all duration-300 group disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                ...
              </>
            ) : (
              <>
                Stuur inschatting
                <ArrowUpRight className="w-5 h-5" />
              </>
            )}
          </button>
        </form>
      )}

      <p className="font-body text-xs text-lv-text-subtle mt-6 leading-relaxed max-w-2xl">
        Geen sales-call. Geen nieuwsbrief. Eén e-mail terug binnen 24u met wat we zouden onderzoeken &mdash; en wat niet.
      </p>
    </div>
  );
};

export default QuickIntake;
```

- [ ] **Step 2: Run build**

Run: `npm run build`
Expected: build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/QuickIntake.tsx
git commit -m "feat: QuickIntake low-friction 3-veld lead-form"
```

---

## Task 11: Bouw ContactZone wrapper

**Files:**
- Create: `src/components/ContactZone.tsx`

- [ ] **Step 1: Create ContactZone.tsx**

Maak nieuw bestand `src/components/ContactZone.tsx`:

```jsx
import React from 'react';
import QuickIntake from './QuickIntake';
import CTANew from './CTANew';

const ContactZone = () => {
  return (
    <section id="contact" className="section-padding relative bg-lv-ink">
      <div className="container mx-auto px-4 md:px-6">
        {/* Low-intent quick-intake */}
        <div className="max-w-5xl">
          <QuickIntake />
        </div>

        {/* Visuele scheidingslijn */}
        <div className="my-16 md:my-20 h-px bg-lv-border opacity-50" />

        {/* High-intent contact + form (CTANew embedded) */}
        <CTANew embedded />
      </div>
    </section>
  );
};

export default ContactZone;
```

- [ ] **Step 2: Run build**

Run: `npm run build`
Expected: build succeeds. Geen duplicate `id="contact"` collision — CTANew in embedded-mode rendert geen eigen section, dus alleen ContactZone heeft `id="contact"`.

- [ ] **Step 3: Commit**

```bash
git add src/components/ContactZone.tsx
git commit -m "feat: ContactZone wrapper rondom QuickIntake + CTANew"
```

---

## Task 12: Wire-up Home.tsx + finale visuele verificatie

**Files:**
- Modify: `src/pages/Home.tsx`

- [ ] **Step 1: Update imports en JSX in Home.tsx**

Open `src/pages/Home.tsx`. Vervang de huidige imports en JSX volledig met:

```jsx
import React from 'react';
import NavbarNew from '../components/NavbarNew';
import HeroNew from '../components/HeroNew';
import BrandPartners from '../components/BrandPartners';
import Probleem from '../components/Probleem';
import ServicesNew from '../components/ServicesNew';
import VerticalsNew from '../components/VerticalsNew';
import ProcessNew from '../components/ProcessNew';
import Onderzoeken from '../components/Onderzoeken';
import VoorWie from '../components/VoorWie';
import ContactZone from '../components/ContactZone';
import FooterNew from '../components/FooterNew';

const Home = () => {
  return (
    <div className="min-h-screen bg-lv-ink">
      <NavbarNew />
      <main>
        <HeroNew />
        <BrandPartners />
        <Probleem />
        <ServicesNew />
        <VerticalsNew />
        <ProcessNew />
        <Onderzoeken />
        <VoorWie />
        <ContactZone />
      </main>
      <FooterNew />
    </div>
  );
};

export default Home;
```

Belangrijk: `ResultsNew` en `CTANew` imports zijn weg uit Home.tsx (CTANew wordt nu indirect via ContactZone gerendeerd; ResultsNew is verplaatst maar niet verwijderd uit de codebase).

- [ ] **Step 2: Run build**

Run: `npm run build`
Expected: build succeeds.

- [ ] **Step 3: Run lint**

Run: `npm run lint`
Expected: geen nieuwe warnings.

- [ ] **Step 4: Start dev-server en doe volledige visuele checklist**

Run: `npm run dev` (in background of separate terminal)
Open in browser: `http://localhost:5173/` (of de actuele route waarop `Home` mount — check `src/App.tsx` als `/` niet werkt; mogelijk `/home`).

**Visuele checklist — loop door alle 9 secties:**

1. **HeroNew**
   - Kicker: "AI Operations Partner · Nederland & België"
   - Headline 3 regels: "AI vervangt geen goede mensen. / Maar wél bedrijven die stilstaan. / Wij zorgen dat jullie meebewegen."
   - Sub: "Leadvelocity bouwt AI-systemen voor het Nederlandse MKB..."
   - CTAs: "Plan gratis kennismaking" + "Bekijk wat we bouwen"
   - Strip: MKB · Industriële groothandel · Maakindustrie · Transport · 4–8 weken

2. **BrandPartners**
   - 8 logos zichtbaar (of fallback-tekst als logos missen)
   - Logos in grayscale, kleur op hover
   - H2: "Wij bouwen met de modellen, platformen en tools die je herkent — en die over 5 jaar nog bestaan."
   - Footnote zichtbaar onderin

3. **Probleem**
   - H2 zegt "MKB-bedrijven" (niet "industriële bedrijven")
   - 3 pain-cards ongewijzigd

4. **ServicesNew**
   - Kicker: "Diensten · Vijf businessvraagstukken"
   - H2: "Wij bouwen niet 'AI in het algemeen'. Wij lossen vijf concrete vraagstukken op."
   - Intro: "Elke dienst start met een vaste audit..."
   - 5 dienst-cards ongewijzigd, prijzen zichtbaar

5. **VerticalsNew**
   - Kicker: "Sectoren · Waar we de diepste expertise hebben"
   - H2: "Generieke AI-bureaus pakken alles aan. Wij gaan diep in drie sectoren."
   - 3 sector-cards ongewijzigd

6. **ProcessNew**
   - Kicker: "Aanpak · Vier stappen, geen verrassingen"
   - H2: "Stap voor stap naar werkende AI. Geen moonshots."
   - Intro: "Vaste prijzen tot en met de pilot..."
   - 4 stap-cards ongewijzigd

7. **Onderzoeken**
   - Kicker: "De cijfers · Bronnen onderaan"
   - H2: "Het MKB dat nu AI inzet, loopt straks 18 maanden voor."
   - 5 claim-cards met geverifieerde quotes en bronnen
   - Geen `<GEVERIFIEERDE QUOTE>` placeholders zichtbaar
   - Link naar /bronnen onderaan

8. **VoorWie**
   - Kicker: "Voor wie · MKB met ambitie"
   - H2: "Wij werken het beste met MKB-bedrijven die klaar zijn om te bewegen."
   - Checklist ongewijzigd, "Niet voor"-note ongewijzigd

9. **ContactZone**
   - QuickIntake bovenin: 3 velden (Sector dropdown, Pijn dropdown, E-mail input) + "Stuur inschatting" knop
   - Scheidingslijn in het midden
   - CTANew eronder: H2 "Klaar om voorop te lopen in jullie sector?" + form + contact-cards
   - Slechts één section met `id="contact"` (de outer ContactZone)

**Test QuickIntake submit:** vul sector + pijn + e-mail in, klik submit. Verwacht: success-state met "Bedankt — je hoort binnen 24 uur van ons."

**Test CTANew form submit:** vul naam + email + bericht in, submit. Verwacht: existing success-state ("Dank je — je bericht is binnen.").

**Mobiel-check (browser-devtools, 375px breedte):**
- Hero 3-zin headline blijft leesbaar (geen overlappende regels)
- BrandPartners logo-grid valt naar 2 kolommen × 4 rijen
- QuickIntake form valt naar 1 kolom (sector, pijn, email, button onder elkaar)

Bij visuele issues: fix inline, herhaal build, commit aparte fix-commits.

Stop dev-server na verificatie.

- [ ] **Step 5: Commit Home.tsx wire-up**

```bash
git add src/pages/Home.tsx
git commit -m "feat: wire homepage 9-section flow (BrandPartners, Onderzoeken, ContactZone)"
```

- [ ] **Step 6: Eind-controle git log**

Run: `git log --oneline -15`
Expected: 12 nieuwe commits, alle met `refresh:` of `feat:` prefix, één per task.

---

## Self-Review uitgevoerd

**Spec-coverage check** tegen `docs/superpowers/specs/2026-05-29-homepage-capisoft-refresh-design.md`:

| Spec-sectie | Task | Status |
|---|---|---|
| 3.1 HeroNew refresh | Task 6 | ✅ |
| 3.2 BrandPartners NIEUW | Task 8 | ✅ |
| 3.3 Probleem H2 refresh | Task 1 | ✅ |
| 3.4 ServicesNew refresh | Task 2 | ✅ |
| 3.5 VerticalsNew refresh | Task 3 | ✅ |
| 3.6 ProcessNew refresh | Task 4 | ✅ |
| 3.7 Onderzoeken NIEUW + verificatie | Task 9 | ✅ |
| 3.8 VoorWie refresh | Task 5 | ✅ |
| 3.9 ContactZone wrapper | Task 11 | ✅ |
| 3.10 QuickIntake NIEUW | Task 10 | ✅ |
| §4 file-mapping | Tasks 1-12 cover alle files | ✅ |
| §7 verificatie-checklist | Task 12 Step 4 | ✅ |

**Placeholder scan:** geen TBD/TODO/"add error handling"-placeholders. Onderzoeken-quotes hebben `<GEVERIFIEERDE QUOTE>` placeholders, maar dat is een **expliciete verificatie-stap met hard rule + grep-check** in Task 9 Step 4 — geen werk wat de implementer moet uitvinden.

**Type consistency:** `embedded?: boolean` prop op CTANew in Task 7 wordt consistent gebruikt door ContactZone in Task 11. `sourceHint` pattern uit ContactForm wordt afgespiegeld in QuickIntake (Task 10) via inline-message i.p.v. prop omdat QuickIntake een eigen form-schema heeft.

**Geen rondzwervende referenties:** ResultsNew expliciet behouden in codebase (sectie "Niet gewijzigd" in spec), alleen uit Home.tsx-imports geremoved in Task 12.
