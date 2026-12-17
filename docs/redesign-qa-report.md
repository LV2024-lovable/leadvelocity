# QA-rapport redesign (branch `redesign-nexux`), 2026-12-17

**Getest met:** lokale dev-server (`npm run dev`, poort 5180), Chromium 1255 via Playwright. De referentie is https://nexuxlab.com/, live opgehaald op dezelfde dag. De opzet van de referentie staat in [`reference-design-audit.md`](./reference-design-audit.md), de tokens in [`design-system.md`](./design-system.md).

Niets is gedeployed. Er staat alleen iets als "Pass" in dit rapport als het met een screenshot of een geautomatiseerde test is gecontroleerd.

## 1. Testresultaten

**Pagina's:** `/`, `/oplossingen`, `/oplossingen/sales-gtm-intelligence`, `/cases`, `/cases/dome-auctions`, `/aanpak`, `/prijzen`, `/over`, `/contact`, `/strategiegesprek`, `/veiligheid`, `/privacy`.

| Test | Breedtes | Resultaat |
|---|---|---|
| Geen horizontale scroll (scrollWidth ≤ viewport) | 390, 768, 1920 × 12 pagina's | 36/36 Pass |
| Geen console- of paginafouten | 390, 768, 1920 × 12 pagina's | 36/36 Pass |
| Mobiel menu: openen, focus in het venster, sluiten met Esc, link navigeert en sluit | 390 | Pass (focus was Fail, opgelost) |
| Megamenu Oplossingen: openen met een klik, sluiten met Esc | 1440 | Pass (klik was Fail, opgelost) |
| Header wordt een pil na scroll, met scrollpercentage | 1440 | Pass |
| Tabs bij Prijzen wisselen (`aria-selected`) | 1440 | Pass |
| Vragen klappen open en dicht (`aria-expanded`) | 1440 | Pass |
| Knoplabel rolt bij hover (transform verandert) | 1440 | Pass |
| "Minder beweging": geen `nx-js`, niets verborgen | 1440 | Pass |
| Formulier: leeg verzenden wordt geblokkeerd, geen verzoek naar de backend | 1440 | Pass (4 velden ongeldig, 0 verzoeken) |
| `npm run build` + prerender | – | Pass (37 routes, alleen de bekende melding over chunkgrootte) |
| `npx tsx scripts/check-content.ts` | – | Pass |

## 2. Visuele QA tegen de referentie

| Onderdeel | Status | Toelichting / nodige correctie |
|---|---|---|
| Typografie | Pass | Geist en Geist Mono. Kopschaal, spatiëring en mono-labels van 12px zijn overgenomen uit de gemeten waarden van de referentie. |
| Layout | Pass | Panelen 8px binnen de rand met radius 24px, zijmarge `clamp(20px,3.4vw,48px)`, sectieruimte `clamp(80px,9vw,140px)`. Eén verschil blijft: onze H2's lopen breder door dan die van de referentie (zie §3, nr. 19). |
| Navigatie | Pass | Pil na 40px, kleurt mee met de sectie eronder, scrollpercentage, megamenu, mobiel menu met focus trap. |
| Hover | Pass, met kanttekening | Knoplabel rolt (gemeten). Hover op kaarten en de cursor-pil "Bekijk case" zijn alleen op het oog gecontroleerd, niet geautomatiseerd. |
| Scroll | Pass | Reveals per woord, oplossingenlijst actief op 55%, vastgepinde horizontale werkrij, teller met rollende cijfers, vastgepind slotblok. Gecontroleerd met screenshots op vaste scrollposities naast de referentie. |
| Responsive | Pass | 390, 768, 1440 en 1920 bekeken. Bij 768 was de hero een leeg schermvullend vlak; nu volgt de hoogte de inhoud onder `lg`. |
| Interacties | Pass | Zie §1. |

## 3. De 20 opvallendste verschillen met de referentie, op impact

| # | Verschil | Status |
|---|---|---|
| 1 | Header onleesbaar op `/strategiegesprek` (licht menu over een donker paneel) | **Opgelost**: één donker paneel met een witte formulierkaart |
| 2 | Knoppen in de homepage-hero braken af op twee regels (referentie: naast elkaar) | **Opgelost** |
| 3 | Mono-labels linksonder in de hero bleven onzichtbaar (reveal in de onderste 8%) | **Opgelost**: `Reveal` heeft nu een `margin`-prop |
| 4 | Megamenu: hover opende het menu, de klik erna sloot het meteen weer | **Opgelost** |
| 5 | Mobiel menu: focus bleef op de openknop (toegankelijkheid) | **Opgelost**: zichtbaarheid zonder overgang bij openen |
| 6 | `/aanpak`: kop "Wat staat er in het plan" brak af na elk woord | **Opgelost** |
| 7 | Tablet (768): hero met een leeg vlak van ongeveer 300px | **Opgelost** |
| 8 | Casepagina: het vijfde feitenblok stond alleen op een rij | **Opgelost**: auto-fit-raster |
| 9 | Hero-beeld: de referentie heeft één groot, fotografisch 3D-object; wij hebben drie glazen UI-lagen | Open: vraagt om eigen beeldmateriaal (AI-beelden wachten op akkoord van Bart) |
| 10 | Werkkaarten: de referentie toont video en screenshots, wij getekende scènes met het label "Illustratie" | Open: echte screenshots alleen met akkoord van de klant |
| 11 | Reviews-sectie ontbreekt | Bewust: er zijn geen echte reviews, dus verzinnen we ze niet |
| 12 | Journal- of blogsectie ontbreekt | Bewust: `/inzichten` is noindex en heeft eerst een claim-audit nodig |
| 13 | Sectie Industries ontbreekt | Bewust: de volgorde uit de brief heeft deze sectie niet |
| 14 | Foto in de FAQ-chat (referentie: een persoon) | Bewust: logo, het merk is publiek faceless |
| 15 | Bewijskaart in de footer ("10.6k appreciations") | Bewust: geen nepbewijs |
| 16 | Rij met sociale iconen in het slotblok | Bewust: we hebben alleen LinkedIn; in de plaats staat een mono-regel |
| 17 | Cookiebanner | Bewust: Plausible zet geen cookies, dus een banner is niet nodig |
| 18 | Onder de prijzen heeft de referentie een rij vinkjes; wij hebben een alinea | Open, klein: eventueel als vinkjesrij ("Gesprek en plan gratis · Code en data van jullie · Vaste prijs") |
| 19 | H2's van de referentie zijn smaller (circa 45%) | Open, klein: `max-w` van de titel in `SectionHead` terug naar circa 640px |
| 20 | Kop van drie regels in de referentie, van twee bij ons | Bewust: de brief schrijft twee regels voor |

## 4. Niet geverifieerd

- **Andere browsers:** alleen Chromium getest; Safari (desktop en iOS) en Firefox niet. Het risico zit vooral bij `overflow: clip`, `svh` en `backdrop-filter` in Safari.
- **Echte apparaten:** touch is alleen geëmuleerd. Hoe Lenis aanvoelt op een trackpad en het swipen door de werkrij op een telefoon zijn niet getest.
- **Formulier verzenden:** de Edge Function `werkstroomcheck` is nog niet gedeployed. Alleen de controle van de velden is getest; het verzoek is in de test afgevangen.
- **Schermlezer:** alleen de ARIA-attributen zijn gecontroleerd, niet met VoiceOver of NVDA.
- **Volledige tabvolgorde per pagina** en de zichtbaarheid van de focus op elk element.
- **Prestaties:** geen Lighthouse of Core Web Vitals gemeten. De JS-bundel geeft de bekende melding over chunkgrootte.
- **"Minder beweging"** alleen op de homepage gecontroleerd.
- **Breedtes boven 1920** (bijv. 2560).
- **Hover op kaarten en de cursor-pil "Bekijk case"** alleen op het oog.

## 5. Niet herontworpen

Deze pagina's hebben de nieuwe header en footer, maar de inhoud staat nog in de oude stijl:

- `/voorbeelden` en `/voorbeelden/<branche>`
- de doelgroeppagina's (noindex)
- `/campagnes/*` (eigen header)
- `/inzichten` en het archief (noindex)

## 6. Volgende stap

Na akkoord: mergen naar `main`, en daarmee automatische deploy via Lovable. Niet doen zonder akkoord van Bart.
