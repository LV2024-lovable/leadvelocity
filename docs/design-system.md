# Ontwerpsysteem Lead Velocity (redesign 2026-12)

De site gebruikt een donkere, redactionele stijl met panelen, Geist en bewegingen die bij het scrollen meelopen. De referentie voor de stijl en de interacties staat in [`reference-design-audit.md`](./reference-design-audit.md). Dit systeem vervangt de lichte huisstijl van 2026-11-04 (Inter Tight, lime).

De tokens staan op drie plekken:

- CSS-variabelen in `:root` in [`src/index.css`](../src/index.css), met het voorvoegsel `--nx-*`.
- Tailwind-namen in [`tailwind.config.ts`](../tailwind.config.ts): `nx-*`-kleuren, de radii `panel`, `tile` en `icon`, de easings `ease-nx`, `ease-expo` en `ease-spring`, de duren `600`, `900` en `1100`, en `delay-120`.
- Componenten in [`src/components/nx/`](../src/components/nx/).

Copy en prijzen komen uit `src/content/*`, nooit uit de componenten.

## Kleur

| Token | Waarde | Gebruik |
|---|---|---|
| `--nx-ink` | `#0e0e0e` | Tekst op licht, inktknoppen |
| `--nx-night` | `#0b0b0d` | Donkere panelen (`.nx-dark`) |
| `--nx-grey` | `#f4f4f4` | Grijze panelen en tegels (`.nx-grey`) |
| `--nx-body` | `#5d5d5d` | Lopende tekst op licht |
| `--nx-on-dark` | `#a3a3a3` | Lopende tekst op donker |
| `--nx-blue` / `-hover` | `#3a7af2` / `#4f89f4` | Primaire knop (strategiegesprek), accenten in illustraties |
| `--nx-orange` | `#f04b18` | Klein accent: vierkantje in tags, onderstreping van links, nummering. Nooit als vlak achter tekst |
| `--nx-line` / `-dark` | ink 10% / wit 12% | Scheidingslijnen |

Contrastregel: lopende tekst is `--nx-body` op wit of `--nx-on-dark` op night. Oranje is te licht voor kleine tekst op wit en komt alleen voor bij labels van 12px of groter, mono en in hoofdletters.

## Typografie

Er zijn twee letters, allebei zelf gehost in `public/fonts` (OFL): **Geist** (variabel) voor alles, en **Geist Mono** voor labels. Koppen staan op gewicht 500. Gebruik nooit 800.

| Klasse | Grootte | Regelhoogte / spatiëring |
|---|---|---|
| `.nx-h1` | `clamp(40px, min(6.7vw, 10.6svh), 112px)` | 1.02 / −0.042em |
| `.nx-display` | `clamp(46px, 6.7vw, 96px)` | 1 / −0.045em |
| `.nx-h2` | `clamp(36px, 4.4vw, 64px)` | 1.04 / −0.04em |
| `.nx-h3` | `clamp(28px, 2.6vw, 40px)` | 1.08 / −0.04em |
| `.nx-h4` | `clamp(21px, 1.75vw, 26px)` | 1.2 / −0.035em |
| `.nx-lead` | `clamp(17px, 1.3vw, 19px)` | 1.55 |
| `.nx-label` | 12px mono, hoofdletters | 0.07em |

## Ruimte, raster en breekpunten

- **Zijmarge:** `--nx-gutter` = `clamp(20px, 3.4vw, 48px)`, klasse `.nx-gutter`. Er is geen maximale breedte; tekstblokken krijgen zelf een `max-w`.
- **Sectieruimte:** `--nx-section` = `clamp(80px, 9vw, 140px)`, klasse `.nx-section`.
- **Panelen:** `.nx-panel` staat 8px binnen de rand (`--nx-inset`) en heeft een radius van 24px. Het paneel is donker (`.nx-dark`), grijs (`.nx-grey`) of wit.
- **Breekpunten:** `md` 761px, `lg` 1024px, `xl` 1241px.

## Radii en diepte

| Naam | Waarde | Gebruik |
|---|---|---|
| `rounded-panel` | 24px | Secties |
| `rounded-menu` | 26px | Mobiel menu, megamenu |
| `rounded-tile` | 20px | Kaarten, tegels, formulierkaart |
| `rounded-icon` | 14px | Icoonvlakken |
| `rounded-full` | – | Knoppen, tags, de menu-pil |

Schaduwen zijn zacht en vallen ver naar beneden. Op licht: `0 40px 80px -50px rgba(14,14,14,.35)`. Een knop krijgt een gekleurde gloed via `--btn-shadow`.

## Beweging

| Token | Waarde |
|---|---|
| `--nx-ease` / `ease-nx` | `cubic-bezier(.22,.9,.26,1)`: knoppen, links, menu |
| `--nx-expo` / `ease-expo` | `cubic-bezier(.16,1,.3,1)`: reveals, teller, streepjes |
| Reveal | 1.1s; woorden met 0.035s ertussen (`SplitHeading`) |
| Knoplabel rolt | 0.55s |
| Marquee | 40s per ronde |

Hoe de beweging werkt:

- Het inline script in `index.html` zet `html.nx-js` **alleen** als "minder beweging" uit staat. Alle starttoestanden (onzichtbaar of verschoven) hangen aan `.nx-js`.
- Zonder JavaScript, bij "minder beweging", of als de app na 4 seconden nog niet geladen is, staat alle inhoud direct zichtbaar.
- `useInView` zet `data-inview`. `useScrollProgress` schrijft de CSS-variabele `--p`, zodat React niet opnieuw rendert.
- `useRichMotion(minWidth)` zet vastgepinde en horizontale secties alleen aan op brede schermen zonder "minder beweging". De waarde wordt pas in een effect gezet, zodat de vooraf gerenderde HTML (prerender) overeenkomt met de client.
- Lenis (vloeiend scrollen) staat uit bij "minder beweging".

## Componenten (`src/components/nx`)

| Component | Wat |
|---|---|
| `Layout` | Header, main en footer, terug naar boven bij een routewissel, provider voor de cursor-pil |
| `Header` | Wordt na 40px scroll een pil. Kleurt mee met de sectie eronder via `data-tone="dark"`/`"light"`. Toont het scrollpercentage, het megamenu Oplossingen en een mobiel dialoogvenster met focus trap en sluiten met Esc |
| `Footer` | Uitgebreide footer met navigatie, contact en adres |
| `Button` / `TextLink` | Varianten `ink`, `blue`, `light`, `outline` en `outline-dark`; het label rolt bij hover; `ctaId` voor meting |
| `Reveal`, `SplitHeading`, `Tag` | Scroll-reveal, koppen per woord, mono-tag met een oranje vierkantje |
| `SectionHead` | Eyebrow, kop en intro of actie. Stapelt standaard vanaf `lg` naast elkaar; geef `className="lg:flex-col"` mee in smalle kolommen |
| `HomeHero` / `PageHero` | Hero's op donkere panelen |
| `TrustStrip`, `IntroGallery` | Marquee en een galerij die vanzelf verschuift |
| `SolutionsList` | Een rij wordt actief op 55% van de viewport, met een vastgepinde preview |
| `WorkRow` / `WorkCard` | Vastgepinde horizontale rij met cases en de cursor-pil "Bekijk case" |
| `Steps` / `WhyList` | Teller met cijfers die rollen, en redactionele rijen |
| `Pricing` | Tabs Pakketten / Maatwerk; prijzen uit `pricing.ts` |
| `ChatFaq` | Vragen in chatvorm met de `grid-template-rows`-overgang, plus FAQ-JSON-LD |
| `ClosingBurst` | Vastgepind slotblok |
| `Scene` (`Visuals.tsx`), `PlanDoc` | Getekende illustraties, altijd met het label "Illustratie" of "Voorbeeld" |

## Regels

- Een donkere sectie krijgt `data-tone="dark"`, anders kan de header er niet tegen aflezen.
- Geen nepbewijs: illustraties zijn gelabeld, cijfers in cases komen alleen van Bart, eigen producten krijgen het label eigen product.
- Iedere beweging heeft een stille versie. Test dit met "minder beweging" aan.
