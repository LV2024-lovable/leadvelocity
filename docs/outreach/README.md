# Lead Velocity outreach

Zo vinden we onze eerste klanten: per bedrijf vooraf onderzoek, daarna belt de founder zelf. E-mail is een aanvulling, alleen als iemand erom vraagt.

**Leidend:** [`docs/superpowers/specs/2026-12-18-outreach-systeem-design.md`](../superpowers/specs/2026-12-18-outreach-systeem-design.md). Voor aanbod, prijzen en toon: `src/content/*` en `CLAUDE.md` §6.

## Het aanbod in één alinea

Wij bouwen en beheren AI-systemen die terugkerend werk rond aanvragen, offertes en verkoop voorbereiden; het team blijft beslissen. De route: een voorbeeld gemaakt met het openbare materiaal van de prospect → gratis strategiegesprek van 20 minuten → gratis kort plan → vaste scope en prijs → bouwen → beheer. Betalen begint pas bij het bouwen. Aan de telefoon noemen we geen prijzen en geen garantie; bedragen staan in `src/content/pricing.ts`.

## De validatiefase

Dertig bedrijven, gekozen uit 57 onderzochte, in drie groepen:

| Groep | We openen met | Tweede ingang |
|---|---|---|
| Machinehandelaren met eigen voorraad | Kopers vinden voor bestaande voorraad | Open offertes opvolgen |
| Technische groothandels | Offerteaanvragen voorbereiden en structureren | Open offertes opvolgen, daarna kansen uit klantdata |
| Maakbedrijven op klantorder | Offerteaanvragen voorbereiden en structureren | Open offertes opvolgen |

Doel: weten welke propositie verkoopt. Een propositie doorzetten vraagt minstens twee verkoopkansen in één groep.

## Kernprincipes

1. **Feit, hypothese en bevestigd blijven gescheiden.** Een feit heeft een bron. Een hypothese is ons vermoeden en wordt in een gesprek een vraag. Bevestigd is alleen wat de prospect zelf heeft gezegd.
2. **Alleen B.V. en N.V. bellen.** Eenmanszaken, vof's en maatschappen niet zonder toestemming. De rechtsvorm staat met bron in het dossier.
3. **Geen koude e-mail.** Mailen alleen nadat iemand er aan de telefoon om vraagt; dat verzoek wordt genoteerd.
4. **Bezwaar is definitief.** Wie niet meer gebeld wil worden, gaat direct op "niet benaderen".
5. **Geen verzonnen bewijs.** Alleen ervaring noemen die we hebben. Geen cijfers, klantnamen of tijdsclaims die we niet kunnen staven.
6. **Elk dossier noemt ook waarom wij mogelijk geen waarde toevoegen.**
7. **Het voorbeeld maken we na een bevestigd probleem**, niet vóór het eerste telefoontje.
8. **Maximaal vier belpogingen** per bedrijf.

## Werkwijze

```
dossier → bellen → gespreksverslag → voorbeeld (bij interesse) → gesprek → kort plan → voorstel
```

1. Per dag vijf tot acht dossiers, hoogste score eerst.
2. Bellen volgens [`belscript.md`](./belscript.md).
3. Direct na het gesprek het verslag in het werkblad.
4. Na elke tien gesprekken terugkijken: welke hypotheses klopten, welke opening werkte, welke bezwaren kwamen terug. Daarna score, selectie en belscript bijstellen.

## Documenten

| Document | Inhoud | Status |
|---|---|---|
| [`belscript.md`](./belscript.md) | Opbouw van het gesprek, vragen en bezwaren per groep | actueel, nog niet getoetst aan gesprekken |
| [Ontwerp](../superpowers/specs/2026-12-18-outreach-systeem-design.md) | Proposities, onderzoek, score van 100 punten, meting, nu en later | actueel |
| [`playbook.md`](./playbook.md) | Signaal zoeken per account voor een mail | oude werkwijze, archief |
| [`sequence-groothandel.md`](./sequence-groothandel.md) | Vijf mails voor technische groothandels | oude werkwijze, archief |
| [`intent-signals.md`](./intent-signals.md) | Oudere lijst met websitesignalen | archief |
| [`sequence-maakindustrie.md`](./sequence-maakindustrie.md), [`sequence-transport.md`](./sequence-transport.md) | Oude reeksen | archief |

De archiefdocumenten noemen nog het oude aanbod (analyse van €750, adviesgesprek). Dat aanbod bestaat niet meer.

## Wat niet in git staat

Deze repo is publiek. Dossiers, namen, telefoonnummers en gespreksverslagen staan lokaal, buiten git:

| Pad | Inhoud |
|---|---|
| `.planning/outreach/validatie/selectie-30.md` | De dertig dossiers |
| `.planning/outreach/validatie/werkblad-validatie.xlsx` | Bellijst, gesprekken, kansen en meting |
| `.planning/outreach/validatie/INSTRUCTIE.md` | Onderzoeksinstructie en dossieropbouw |
| `data/prospects/` | Exports en oudere lijsten |

## Meten

Belpogingen · gesprekken met beslissers · bevestigde problemen · voorbeelden en demonstraties · verkoopkansen · offertes · gewonnen klanten · implementatieomzet · MRR · kosten en onderzoekstijd per verkoopkans.

Een verkoopkans telt pas als de prospect het probleem zelf heeft bevestigd, we met de beslisser spreken en er een vervolgstap met datum staat. Bij dertig bedrijven zijn dit aantallen om van te leren, geen percentages om op te sturen.

## Later

Pas als een propositie bewezen is: lijsten per groep via o11, het onderzoek geautomatiseerd met `scripts/enrich-prospects.ts`, e-mail als kanaal na een juridische toets, en de andere zeven focusgroepen uit het ontwerp.

---

*Laatst bijgewerkt: 2026-12-18.*
