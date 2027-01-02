# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primair: eigenaar of directeur van een MKB-bedrijf (eerste selectiehypothese circa 10–75 medewerkers), of een binnendienst-, aftersales-, service- of operationeel manager die voor budget bij de directie aanklopt. Het bedrijf heeft minstens twee mensen in een kantoorproces met digitaal binnenkomende informatie en genoeg herhaling.

Situatie: het team verliest tijd aan terugkerend werk rond aanvragen, klantcommunicatie en opvolging, verdeeld over mail, Excel, losse systemen en WhatsApp. De lezer is pragmatisch, vaak 45+, en sceptisch over AI-hype, en wil weten welk werk er verandert, wat bij het team blijft, wat het kost en wat de volgende stap is.

Geen segmentvoorkeur op de site (besluit 2026-11-08): het brede MKB. De vier categorieën (technische groothandels, importeurs en distributeurs, service en onderhoud, maatwerk en montage) en de branchepagina's onder `/voorbeelden/<branche>` zijn voorbeelden en outreach-ingangen, geen hoofdingang.

## Product Purpose

Lead Velocity is een AI-implementatiepartner voor het MKB: we zoeken samen uit waar AI het herhalend werk van een team scheelt, maken er een kort plan van, bouwen het en beheren het. De site bestaat om een gratis strategiegesprek (20 minuten) aan te vragen via `/strategiegesprek`; dat is de enige ingang.

Succes: een gekwalificeerde aanvraag voor een strategiegesprek, daarna een kort plan, een vaste scope en prijs, een gebouwde en geaccepteerde oplossing en een doorlopende maandelijkse beheerrelatie die uitbreidt.

## Positioning

Merkbelofte en homepage-H1: **AI doet het voorwerk. Jullie team beslist.**

Wat een buurman niet zomaar kan claimen:
- We bouwen het en beheren het ook; geen advies-only en geen losse tool.
- Code en data zijn eigendom van de klant.
- Afgebakende start met een tastbaar voorbeeld, aansluiting op bestaand werk, bronvermelding waar nodig, meetbaar resultaat, gecontroleerde oplevering en actief beheer.
- Het team blijft in controle: AI bereidt voor, mensen beslissen.

Lead Velocity presenteert zich als bureau met een team, niet als freelancer of tweemanszaak. Het merk is publiek faceless.

## Operating Context

Funnel: gratis strategiegesprek → gratis kort plan (welk werk eerst, wat het kwalitatief oplevert, volgende stap) → vaste scope en prijs → inrichting → acceptatie → maandkosten → uitbreiding. Betalen begint pas bij het bouwen.

Aanbod nu (stand op branch `volgend-niveau`): vier pakketten, Start · Compleet · Opschalen · Maatwerk, elk met eenmalige inrichting plus maandbedrag, vanaf-prijzen excl. btw. Compleet is de aanbevolen start. Bedragen staan alleen in `src/content/pricing.ts`; neem ze nergens anders over.

Wat we bouwen, in vier soorten systemen: sales en outreach, werving en WhatsApp-assistenten, aanvragen en dossiers, dashboards en eigen platformen. Vier procesfamilies: aanvragen en dossiers · communicatie en opvolging · data en inzicht · commerciële voorbereiding.

Aanvragen landen via een Supabase Edge Function in `info@leadvelocity.nl`.

## Capabilities and Constraints

- Stack: Vite 5, React 18, TypeScript, React Router v6, Tailwind, shadcn/ui, Supabase en Resend; hosting op Cloudflare Pages (een merge op `main` gaat vanzelf live). Prerender per route via `scripts/prerender-plugin.ts`.
- Alle copy en prijzen staan in `src/content/*`; sjablonen bevatten geen losse copy of euro-bedragen. `npx tsx scripts/check-content.ts` bewaakt de regels.
- Taal van de site: Nederlands, zakelijk en direct, in "wij/ons" naar "jullie".
- Deze repo is publiek: geen interne kosten, bedrijfscijfers of vertrouwelijke casegegevens in code of docs.
- Open beslissing: **Partnerschap** als hoofdaanbod (vast bedrag per maand, positionering "het AI-team voor het MKB") is uitgewerkt op een aparte branch maar nog niet leidend. Tot het besluit valt gelden de vier pakketten.
- Open: contracttermen (acceptatie, garantie, opzegging, looptijd), reactietermijn na een aanvraag en agenda-URL. Tot die er zijn, staat er niets over op de site.

## Brand Commitments

- Naam: Lead Velocity. Tagline zoals hierboven.
- Tone of voice: zie CLAUDE.md §6. Geen hype-taal, geen Amerikaanse superlatieven, geen "digitale transformatie", geen "werkstroom" en geen "automatisering" in koppen of SEO-titels. Doelgroeplabel "MKB", nooit "50-250 FTE". "Oplossing" is wat we bouwen.
- Persoonlijke namen alleen op `/over` (oprichtersverhaal en een teamblok met alleen voornamen) en bij het gesprek op `/strategiegesprek`. Geen foto's, achternamen of persoonlijke links.
- Huisstijl is vastgelegd in de code (besluit 2026-11-04); DESIGN.md beschrijft hem zodra hij gedocumenteerd is.

## Evidence on Hand

- Cases: zes door de oprichter goedgekeurde bedrijven, live in `src/content/cases.ts`; cijfers alleen zoals daar aangeleverd. Eigen producten krijgen het label eigen product, geen klantcase.
- Demo's in `src/content/demos.ts`, altijd gelabeld "Illustratieve demo".
- Sectoronderzoek met bronnen staat lokaal in `.planning/research/` (niet in git).
- Adres: Dynamostraat 44, Amsterdam. Postcode en KvK ontbreken nog.

Niet verzinnen: logo's, sterren, testimonials, klantaantallen, resultaatpercentages, garanties of termijnen. Benchmarks alleen met bron en alleen waar een claim ze nodig heeft.

## Product Principles

1. Het team beslist: elke oplossing laat zien wat AI voorbereidt en wat bij mensen blijft.
2. Concreet boven belofte: welk werk, voor wie, wat verandert, en de volgende stap op elke pagina.
3. Alleen echt bewijs: wat niet gestaafd is, staat er niet of is als voorbeeld of scenario gelabeld.
4. Klein en afgebakend beginnen, daarna beheren en uitbreiden.
5. Eigendom bij de klant: code en data blijven van hen.

## Accessibility & Inclusion

Beweging is beperkt en heeft altijd een stille versie bij `prefers-reduced-motion`. Lime (`#C8FF00`) wordt nooit als tekstkleur op wit gebruikt.
