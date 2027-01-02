# Branchepagina's onder /voorbeelden

> Bijgewerkt 2027-01-02: sjabloon, datamodel en checks staan nu in [`docs/branches/README.md`](../../branches/README.md). De doelgroeppagina's verwijzen door naar de branchepagina's. De opzet hieronder is de oorspronkelijke van 2026-11-04.

**Doel (Bart, 2026-11-04):** een directeur die op zo'n pagina landt, snapt dat wij zijn branche begrijpen, wat de pijnpunten zijn, en vooral welke oplossingen er zijn en hoe we die bouwen. De werkwijze in het algemeen blijft op de homepage en `/aanpak`. Alles moet aansluiten op wat we echt leveren.

## Opzet (keuzes Claude, tenzij anders vermeld)

- Eén sjabloon: `src/pages/site/BranchPage.tsx`. Per branche één dossier in `src/content/branches.ts`.
- URL: `/voorbeelden/<branche>`. Ingang: blok "Per branche uitgewerkt" op `/voorbeelden`. Niet in het hoofdmenu.
- Volgorde op de pagina: wat er speelt, herkenbaar, oplossingen, uitgewerkt voorbeeld, zo bouwen we het, waar we op letten, eerste stap, vragen, bronnen.
- Elke oplossing noemt: het probleem nu, wat we bouwen, waar het uit put, wat het team beslist, wat we meten en bij welk pakket het doorgaans past.

## Aansluiting op de dienst

- Pakketten volgen `src/content/pricing.ts`. Het pakket per oplossing is een eerste indicatie; de scope ligt vast in het voorstel.
- Export of importbestand is het uitgangspunt. Een directe koppeling is meerwerk (`extraWork`) en staat apart in het voorstel.
- Grenzen uit `categories.ts` gelden ook hier: geen orders zonder controle in het ERP of TMS, geen prijsberekening.
- Systeemnamen zijn voorbeelden, geen referenties. Geen ervaringsclaims ("vaak", "meestal") en geen aangenomen besparingscijfers.
- Invoerkanalen: mail en uploadlink. WhatsApp alleen na toetsing (FAQ `whatsapp`).

## Branches

| # | Branche | Status | Basis |
|---|---|---|---|
| 1 | Technische groothandel | Uitgewerkt | `.planning/research/groothandel-ai-research.md`, pijnonderzoek §1 |
| 2 | Transport en logistiek | Uitgewerkt | `.planning/research/transport-ai-research.md`; heffing en STL nagelopen |
| 3 | Import en distributie | Uitgewerkt | Pijnonderzoek §2, `categories.ts` |
| 4 | Service en onderhoud | Uitgewerkt | Pijnonderzoek §3, `categories.ts` |
| 5 | Maatwerk en montage | Uitgewerkt | Pijnonderzoek §4, `categories.ts` |
| 6 | Productie en maakindustrie | Uitgewerkt | `.planning/research/maakindustrie-ai-research.md` |
| 7 | Werving en selectie | Uitgewerkt | Eigen bouwervaring met ATS; AI-verordening nagelopen, verder geen sectoronderzoek |
| 8 | Zakelijke dienstverlening | Uitgewerkt | Geen sectoronderzoek; daarom geen cijfers en geen bronnen op de pagina |

## Een branche toevoegen

1. Id toevoegen aan `BranchId` in `src/content/types.ts`.
2. Dossier toevoegen in `src/content/branches.ts`. Route, prerender en overzicht volgen vanzelf.
3. `npx tsx scripts/check-content.ts` bewaakt tone en volledigheid.

## Live zetten

Besluit Bart 2026-11-04: branches 1 t/m 6 zijn indexeerbaar. Werving en selectie en Zakelijke dienstverlening blijven `noindex`: daar is geen sectoronderzoek voor, en de passage over de AI-verordening is nog niet juridisch nagekeken. Later per branche `indexable: true`, de route in `indexableRoutes`, en `npx tsx scripts/generate-sitemap.ts`.

## Open

- De doelgroeppagina's (`/groothandels` e.d.) blijven voorlopig bestaan voor outreach. Later beslissen of ze doorverwijzen.
- De context op het formulier kent alleen de vier oude categorieën; transport geeft nu alleen `source` mee.
