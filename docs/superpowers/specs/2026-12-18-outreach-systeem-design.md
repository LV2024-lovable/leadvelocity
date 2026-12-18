# Acquisitiesysteem: founder belt, onderzoek vooraf, dertig bedrijven eerst

**Datum:** 2026-12-18 (versie 2, na de herziening van Bart)
**Status:** ontwerp, wacht op akkoord van Bart
**Vervangt:** versie 1 van dit document (e-mail voorop, tien groepen tegelijk) en de werkwijze in `docs/outreach/README.md`

## 1. Waarom

Het doel is product-market fit vinden en betalende klanten binnenhalen. Versie 1 was een verzendsysteem voor e-mail. Dat meet antwoorden, maar leert weinig over welk probleem een ondernemer echt heeft en waarvoor hij betaalt.

Versie 2 draait het om: Bart belt zelf. Het systeem levert hem onderzochte verkoopkansen en legt vast wat elk gesprek leert. E-mail is een aanvulling, alleen waar het mag.

## 2. Doelen en grenzen

**Doelen**

- Dertig volledig onderzochte bedrijven voor de validatiefase: tien machinehandelaren, tien technische groothandels, tien maakbedrijven op klantorder.
- Per bedrijf een dossier waarmee Bart kan bellen: beslisser, zakelijk nummer, bronnen, hypothese, openingszin, vragen en een demonstratievoorstel.
- Vier proposities getoetst aan echte gesprekken.
- Een vaste manier om per gesprek vast te leggen wat bevestigd is, en daarmee de volgende selectie te verbeteren.
- Commerciële cijfers vanaf dag één: van gesprek tot omzet.

**Niet nu**

- Een verzenddomein, een verzendtool, opwarmen, reeksen van mails.
- Een database of dashboard. Eén werkblad is genoeg.
- De andere zeven focusgroepen uit versie 1 (blijven in §11 als voorraad voor later).
- Automatisch bellen of een belagent voor onze eigen acquisitie.

**Wat het een mislukking maakt**

- Een hypothese die in een gesprek of dossier als feit wordt gebracht.
- Een bewering over klanten of ervaring die niet klopt.
- Bellen naar een bedrijf dat we volgens de regels niet mogen bellen.
- Dertig gesprekken voeren zonder dat we daarna weten welke propositie we doorzetten.

## 3. Drie soorten informatie

Elk dossier en elk gespreksverslag houdt deze drie gescheiden:

| Soort | Wat het is | Hoe het eruitziet |
|---|---|---|
| **Feit** | Staat aantoonbaar op een openbare bron | Met URL en datum van het onderzoek |
| **Hypothese** | Onze commerciële inschatting | Geformuleerd als vermoeden: "vermoedelijk", "mogelijk" |
| **Bevestigd** | Wat de prospect zelf heeft gezegd | Met datum van het gesprek en zo letterlijk mogelijk |

In de openingszin en in de vragen staat een hypothese altijd als vraag, nooit als vaststelling. "Ik zag 140 machines op jullie site staan" is een feit. "Jullie verkopen te weinig naar het buitenland" is een hypothese en wordt: "Hoe komen jullie nu aan kopers buiten Nederland?"

## 4. Randvoorwaarden

### 4.1 Juridisch, per kanaal

Gecontroleerd op 2026-12-18 bij ACM en Ondernemersplein. Dit is geen juridisch advies.

| Kanaal | Wat we weten | Wat we doen |
|---|---|---|
| **Bellen** | Ongevraagd bellen voor verkoop mag naar ondernemers met rechtspersoonlijkheid (B.V., N.V.). Eenmanszaken, vof's en maatschappen gelden als natuurlijke personen en mogen alleen met toestemming gebeld worden. Bij elk gesprek hoort het recht van verzet, en de beller moet kunnen aantonen dat hij mocht bellen. | Alleen B.V. en N.V. bellen. Rechtsvorm met bron in het dossier. Wie niet meer gebeld wil worden, gaat direct op "niet benaderen". |
| **E-mail** | Voor ongevraagde commerciële e-mail geldt het spamverbod (Telecommunicatiewet art. 11.7); toestemming vooraf is de hoofdregel. Een uitzondering voor zakelijke adressen hebben we niet kunnen bevestigen. | Geen koude e-mail in de validatiefase. Mailen alleen nadat iemand er aan de telefoon om vraagt ("mail het me maar"), met een notitie van dat verzoek. |
| **LinkedIn** | Niet onderzocht. | Buiten dit ontwerp. |

Per 1 juli 2026 zijn de belregels aangescherpt voor bestaande en oud-klanten; dat raakt deze pilot niet, maar de exacte tekst is niet nagelezen. Vóór opschalen laat Bart de regels per kanaal toetsen.

De kwalificatie krijgt daarom vier vaste velden: rechtsvorm (met bron), toegestane contactmethode, bron van het contact, en bezwaar (ja/nee met datum).

### 4.2 Overig

- **Geen verzonnen bewijs** (CLAUDE.md §6 en §9). Op de site staat in deze markt één klantcase: Dome Auctions. In een gesprek noemen we alleen ervaring die we hebben.
- **Veilinghuizen** zijn uitgesloten tot Bart anders beslist; het zijn concurrenten van Dome.
- **Publieke repo:** dossiers en lijsten staan in `.planning/outreach/` of `data/prospects/`, buiten git.
- **Kosten:** geen betaalde data zonder toestemming van Bart. Het onderzoek voor de eerste dertig is gedaan met openbare websites en gratis zoeken.
- **Geen nieuwe infrastructuur.** We gebruiken wat er is: de site, de dienstpagina's, de bestaande Apollo-export, `scripts/enrich-prospects.ts` voor later.

## 5. Aanpakken die zijn overwogen

| Aanpak | Wat het is | Afweging |
|---|---|---|
| A. E-mail voorop (versie 1) | Verzenddomein, tool, onderzochte mails, voorbeelden na een "ja" | Schaalbaar, maar weken opwarmen, juridisch het zwakst en weinig te leren per contact |
| **B. Founder belt, onderzoek vooraf** (gekozen) | Dertig dossiers, Bart belt, elk gesprek wordt vastgelegd | Snel, juridisch helder voor B.V.'s, meeste inzicht per contact; de tijd van Bart is de grens |
| C. Eerst alleen onderzoek, later contact | Proposities uitwerken op papier en pas daarna bellen | Geen risico, maar ook geen bewijs; stelt het leren uit |

Bart koos B op 2026-12-18.

## 6. De vier proposities

Dit zijn hypotheses over wat verkoopt. De bedragen komen uit `src/content/pricing.ts` (vanaf, excl. btw) en zijn een eerste inschatting van welk pakket past, geen vaste prijs.

### A. Kopers vinden voor bestaande voorraad

| | |
|---|---|
| **Voor wie** | Machinehandelaren |
| **Dienstpagina** | `/diensten/kopers-voor-voorraad` · case Dome Auctions |
| **Potentiële waarde** | Eén extra verkochte machine is vaak duizenden tot tienduizenden euro's; voorraad die stilstaat kost geld. De waarde is voor de prospect direct uit te rekenen. |
| **Benodigde data** | Hun voorraad (staat meestal openbaar online). Voor latere stappen: wie eerder kocht. |
| **Technische afhankelijkheden** | Voorraad uitlezen van de site of een feed; bedrijven zoeken en beoordelen; berichten in meerdere talen. Geen koppeling met hun systemen nodig om te starten. |
| **Mogelijke prijs** | Start (€2.950 + €595 p.m.) voor één productgroep; Compleet (€4.950 + €1.250 p.m.) met berichten en opvolging. Hypothese: een prijs per aangeleverde koper past hier misschien beter dan een maandbedrag; toetsen in de gesprekken. |
| **Herbruikbaarheid** | Hoog. Het bestaat al voor Dome; per klant verandert de voorraadbron en de zoekregels. |
| **Bezwaren** | "We staan al op Mascus en Machineryline." "Onze kopers kennen ons al." "Buitenlandse kopers betalen slecht of komen niet opdagen." |

### B. Commerciële kansen uit bestaande klantdata

| | |
|---|---|
| **Voor wie** | Technische groothandels; later ook maakbedrijven |
| **Dienstpagina** | Geen eigen pagina. Dichtstbij: `/diensten/leadgeneratie`, `/diensten/dashboards-rapportages` en het blok "Zicht op nee-verkoop en marge" op `/voorbeelden/technische-groothandel`. |
| **Potentiële waarde** | Klanten die minder zijn gaan bestellen, vaste herhaalaankopen die uitblijven, artikelen die een klant elders koopt. Kan groot zijn, maar is van buiten niet te zien. |
| **Benodigde data** | Een export uit hun ERP: orders per klant per artikel over twee tot drie jaar. |
| **Technische afhankelijkheden** | Toegang tot die export, de kwaliteit van de artikel- en klantdata, en iemand bij de klant die de lijst opvolgt. |
| **Mogelijke prijs** | Compleet (€4.950 + €1.250 p.m.). Hypothese: een eenmalige analyse als instap verkoopt makkelijker dan een doorlopend systeem. |
| **Herbruikbaarheid** | Middel. De analyse is herbruikbaar, elke ERP-export is anders. |
| **Bezwaren** | "Dat zit al in ons ERP of BI." "Onze buitendienst kent de klanten." "Ik geef geen klantdata uit handen." |

### C. Offerteaanvragen voorbereiden en structureren

| | |
|---|---|
| **Voor wie** | Maakbedrijven op klantorder en technische groothandels |
| **Dienstpagina** | `/diensten/offertes-maken-met-ai`, `/diensten/documentverwerking` · uitgewerkt voorbeeld op `/voorbeelden/technische-groothandel` en `/voorbeelden/productie-maakindustrie` |
| **Potentiële waarde** | Minder uren van calculator of binnendienst per aanvraag, en sneller reageren dan de concurrent. Bij maakbedrijven is de calculator vaak het knelpunt. |
| **Benodigde data** | Een stapel oude aanvragen (mail, PDF, tekening, Excel) en de offertes die eruit kwamen. |
| **Technische afhankelijkheden** | De mailbox waar aanvragen binnenkomen; artikel- of bewerkingsdata; prijzen uit ERP of calculatiepakket, nooit uit het model. Tekeningen lezen is moeilijker dan artikelregels lezen. |
| **Mogelijke prijs** | Compleet (€4.950 + €1.250 p.m.); bij een ERP-koppeling Opschalen (€7.950 + €1.950 p.m.). |
| **Herbruikbaarheid** | Middel tot hoog bij groothandels (regels en artikelen), lager bij maakbedrijven (tekeningen en calculatie verschillen sterk). |
| **Bezwaren** | "Elke aanvraag is anders." "Ons ERP of calculatiepakket doet dit al." "Een fout in een offerte kost ons een klant." |

### D. Openstaande offertes commercieel opvolgen

| | |
|---|---|
| **Voor wie** | Technische groothandels en maakbedrijven |
| **Dienstpagina** | `/diensten/offertes-opvolgen` |
| **Potentiële waarde** | Offertes die niemand nabelt. Elke procent meer gewonnen offertes is direct omzet; de prospect kent zijn eigen offertewaarde. |
| **Benodigde data** | De lijst open offertes met klant, bedrag en datum. |
| **Technische afhankelijkheden** | Een export of koppeling met ERP of CRM; de mailbox van de verkoper voor conceptberichten. Technisch de eenvoudigste van de vier. |
| **Mogelijke prijs** | Start (€2.950 + €595 p.m.). Goede eerste stap naar C of B. |
| **Herbruikbaarheid** | Hoog. De opbouw is bij elke klant gelijk. |
| **Bezwaren** | "Dat doet de verkoper zelf." "We willen klanten niet lastigvallen." "We hebben geen overzicht van open offertes" (dat is zelf een bevestigd probleem). |

### Eén hoofdpropositie per groep

Vier proposities over dertig bedrijven is dun. Per groep is er daarom één waarmee we het gesprek openen; de andere komen alleen ter sprake als het gesprek erheen gaat.

| Groep | Opent met | Tweede |
|---|---|---|
| Machinehandelaren | A | D |
| Technische groothandels | C | D, daarna B |
| Maakbedrijven op klantorder | C | D |

Het onderzoek naar 57 bedrijven (2026-12-18) stuurde deze keuze bij. Bij groothandels is van buiten te zien hoe een aanvraag binnenkomt (vrij tekstveld, mail, WhatsApp), dus C is te onderbouwen; open offertes en klantdata zijn nergens openbaar, dus D en B blijven vermoedens tot het gesprek. Bij machinehandelaren past A alleen bij handelaren met eigen voorraad; dealers met service en verhuur passen beter bij B of D. Bij maakbedrijven hebben de sterkere bedrijven het snij- en kantwerk al in een eigen portaal; onze ruimte zit bij samengesteld werk en bij opvolging.

## 7. Het onderzoek per bedrijf

Per bedrijf lezen we de openbare bronnen: home, diensten of assortiment, voorraad, over ons, contact en offerte, vacatures, nieuws, en waar nodig platforms waar hun aanbod staat.

**Onderzoekspunten:** producten en diensten · verdienmodel · klantgroepen · voorraad en assortiment · actuele vacatures · bedrijfsnieuws · bestaande software en processen voor zover aantoonbaar · internationale activiteiten · commerciële en operationele kansen · redenen waarom wij geen waarde toevoegen.

Het laatste punt is verplicht. Een dossier zonder tegenargument is niet af.

**Het dossier** (één per bedrijf, vaste koppen):

1. Website, plaats, omvang
2. Rechtsvorm en contact: rechtsvorm met bron, bellen toegestaan, zakelijk telefoonnummer met bron, beslisser met bron
3. Feiten, elk met URL
4. Hypothese, als vermoeden
5. Propositie en waarom
6. Waarom wij mogelijk geen waarde toevoegen
7. Openingszin voor de telefoon
8. Vier of vijf vragen die de hypothese toetsen
9. Demonstratievoorstel
10. Scoreopbouw
11. Bevestigd door prospect (leeg tot het gesprek)

De volledige instructie staat in `.planning/outreach/validatie/INSTRUCTIE.md`.

## 8. Kwalificatie: 100 punten en een poort

**De poort (ja of nee, geen punten).** Een bedrijf komt alleen op de bellijst als:

- de rechtsvorm B.V. of N.V. is, met bron;
- er een zakelijk telefoonnummer is;
- er geen bezwaar is geregistreerd;
- het geen klant, case of concurrent van een klant is.

**De score.**

| Onderdeel | Max | Vraag |
|---|---|---|
| Commerciële waarde | 20 | Hoeveel geld staat er voor hen op het spel bij deze propositie? |
| Urgentie | 15 | Is er een aanleiding nu: vacature, groei, veel voorraad, nieuws? |
| Bewijs | 15 | Hoe hard en controleerbaar zijn de feiten achter de hypothese? |
| Doelgroepfit | 15 | Grootte, zelfstandig, type bedrijf, B2B |
| Demonstratie | 15 | Kunnen we met hun openbare informatie vooraf iets concreets laten zien? |
| Toegang tot de beslisser | 10 | Naam bekend, bereikbaar, klein genoeg om door te komen |
| Uitbreiding | 10 | Is er na het eerste project logisch vervolgwerk? |

Elk onderdeel krijgt een getal en één zin waarom. De score is een hulpmiddel om te rangschikken. Na de eerste tien gesprekken vergelijken we de score met wat het gesprek opleverde en passen we de gewichten aan.

## 9. Het voorbeeld als onderdeel van het aanbod

Elk dossier bevat een demonstratievoorstel: wat we deze prospect kunnen laten zien met alleen zijn openbare informatie.

| Propositie | Wat de prospect ontvangt | Tijd voor ons | Waarom relevant |
|---|---|---|---|
| A | Voor één of twee machines uit hun actuele voorraad een lijst van vijf tot acht bedrijven voor wie die machine kan passen, elk met de reden en de bron, plus een conceptbericht in de taal van de koper | 1 tot 2 uur | Het gaat om hun eigen machine en is morgen te gebruiken |
| C (groothandel) | Een voorbeeldaanvraag met drie artikelen uit hun assortiment, uitgelezen naar regels, met wat ontbreekt gemarkeerd en een conceptvraag aan de klant | 1 tot 2 uur | Laat zien wat de binnendienst zou krijgen in plaats van de ruwe mail |
| C (maakbedrijf) | Een voorbeeldaanvraag in hun vakgebied, uitgelezen naar materiaal, aantallen, toleranties en ontbrekende gegevens, als checklist voor de calculator | 2 tot 3 uur | De calculator ziet wat hij niet meer zelf hoeft uit te zoeken |
| D | Een opzet van hoe hun open offertes verdeeld en opgevolgd worden, met twee conceptberichten in hun toon | 1 uur | Vraagt geen data van hen en maakt het gesprek over hun offertelijst concreet |
| B | Geen voorbeeld vooraf mogelijk zonder hun data. Wel: een lijst van drie vragen die hun eigen export beantwoordt, en het aanbod om één export te analyseren | 0,5 uur | Eerlijk over wat we nodig hebben |

**Wanneer we het maken.** Het voorstel staat vooraf in het dossier. Het voorbeeld zelf maken we pas als de prospect in het gesprek een probleem bevestigt en het wil zien. Zo kost een voorbeeld alleen tijd bij een bedrijf dat interesse heeft. Elk voorbeeld is gelabeld als voorbeeld; bij kopers schrijven we waarom een bedrijf kan passen, niet dat het "nu zoekt" als we dat niet hebben gezien.

Het aanbod aan de telefoon is daarmee: "Ik maak het voor één van jullie machines en stuur het je deze week. Vind je het wat, dan bellen we twintig minuten." Daarna volgt de route van de site: gesprek, gratis kort plan, vaste prijs.

## 10. De dagelijkse werkwijze

```
dossier → bellen → gespreksverslag → voorbeeld (bij interesse) → gesprek → kort plan → voorstel
```

1. **Bellijst.** Bart krijgt per dag vijf tot acht dossiers, hoogste score eerst, verdeeld over de drie groepen.
2. **Bellen.** Bart belt het zakelijke nummer en vraagt naar de beslisser. Maximaal vier pogingen per bedrijf, op verschillende dagen en tijden. Geen voicemail met verkooppraat; wel een korte terugbelvraag.
3. **Opening.** De openingszin uit het dossier: wat we zagen, wie we zijn, één open vraag.
4. **Gesprek.** De vragen uit het dossier. Doel: de hypothese toetsen, niet verkopen.
5. **Afspraak.** Bij een bevestigd probleem: het voorbeeld aanbieden en een vervolgmoment afspreken. Wil iemand het per mail: het adres vragen en noteren dat erom gevraagd is.
6. **Verslag.** Direct na het gesprek, in vijf minuten (§11).

Geen interesse of "bel me niet meer": bedanken, vastleggen, niet opnieuw benaderen.

## 11. De feedbackloop

**Per gesprek leggen we vast:**

- datum, wie, functie, duur
- welke aannames uit het dossier zijn bevestigd en welke weerlegd
- welke problemen de prospect zelf noemde, zo letterlijk mogelijk
- welke systemen ze gebruiken (ERP, CRM, webshop, calculatie)
- hoe groot het probleem is, in hun eigen getallen (aantal offertes, uren, machines, bedrag)
- welke bezwaren er kwamen
- welke vervolgstap is afgesproken, met datum

**Na elke tien gesprekken** kijken we terug:

- Welke hypotheses klopten, per groep en per propositie?
- Welke score-onderdelen voorspelden een goed gesprek, en welke niet?
- Welke openingszin leidde tot een gesprek, en welke tot "geen tijd"?
- Welke bezwaren komen terug, en wat is ons antwoord?

De uitkomst verandert drie dingen: de gewichten in de score, de selectie-eisen voor de volgende lijst, en de openingszin en vragen per groep. Terugkerende problemen die niet bij een van de vier proposities passen, noteren we als kandidaat voor een vijfde.

**Waar:** één werkblad met een tab voor bedrijven en een tab voor gesprekken, plus de dossiers als bestanden in `.planning/outreach/validatie/`. Geen database.

## 12. Wat we meten

| Stap | Maat |
|---|---|
| Inspanning | Belpogingen · onderzoekstijd per dossier · kosten voor data |
| Bereik | Gesprekken met beslissers |
| Inzicht | Bevestigde problemen, per propositie |
| Interesse | Voorbeelden gemaakt en verstuurd · demonstraties gegeven |
| Verkoop | Verkoopkansen (bevestigd probleem, beslisser en vervolgafspraak) · offertes |
| Resultaat | Gewonnen klanten · implementatieomzet · MRR |
| Rendement | Kosten en onderzoekstijd per verkoopkans |

Een verkoopkans telt pas als drie dingen waar zijn: de prospect heeft het probleem zelf bevestigd, we spreken met wie beslist, en er staat een vervolgstap met datum.

Bij dertig bedrijven zijn dit aantallen om van te leren, geen percentages om op te sturen.

**Beslismoment na dertig bedrijven.** Per propositie: doorzetten, aanpassen of laten vallen. Doorzetten vraagt ten minste twee verkoopkansen bij één propositie in één groep. Is dat er nergens, dan passen we doelgroep of propositie aan voordat we meer bedrijven onderzoeken.

## 13. Nu en later

| Nu: eerste klanten vinden | Later: een bewezen model opschalen |
|---|---|
| Dertig dossiers, met de hand geselecteerd | Lijsten per groep uit Apollo via o11, automatisch gefilterd |
| Onderzoek met openbare bronnen | `scripts/enrich-prospects.ts` herschreven naar de dossieropbouw, met betaalde data voor beslisser en direct nummer |
| Bart belt zelf | Een tweede beller of een voorbereidend kanaal |
| Eén werkblad | Lead OS in Supabase, als de aantallen erom vragen |
| Mail alleen op verzoek | E-mail als kanaal, na juridische toets, met eigen domein |
| Voorbeeld met de hand, per geïnteresseerde prospect | Voorbeeld half-automatisch per propositie |
| Drie groepen | De andere zeven focusgroepen uit versie 1 |

De andere zeven groepen blijven liggen tot de validatiefase een richting geeft. Aantallen uit Apollo via o11 op 2026-12-18 (trefwoorden, Nederland, 11–100 medewerkers; met ruis):

| Groep | Bedrijven |
|---|---|
| Installatie- en elektrogroothandel | 45 |
| Partijhandel, opkopers, industriële veilingen | 59 |
| Importeurs en distributeurs met dealernetwerk | 287 |
| Klimaat- en installatiebedrijven | 1.130 |
| Zonnepanelen, laadpalen, thuisbatterijen | 1.246 |
| Isolatie, kozijnen en dak | 1.158 |
| Technische service en onderhoud | 842 |

Ter vergelijking, de drie groepen van nu: technische groothandel 232, machine- en heftruckdealers 191, maakbedrijven op klantorder 977.

## 14. Wat er in de repo verandert

Voor de validatiefase alleen het hoogst nodige:

- `.gitignore`: `data/prospects/*.csv` wordt `data/prospects/*` met een uitzondering voor `.gitkeep`. Nu staat `data/prospects/outreach-batch1-clicksend.md` met namen en adressen buiten die regel.
- `docs/outreach/README.md`: korte herschrijving naar deze werkwijze, met het oude aanbod (analyse van €750, adviesgesprek) eruit.
- `docs/outreach/belscript.md`: nieuw. Opening, vragen en bezwaren per groep, bijgewerkt na elke tien gesprekken.

Geen wijzigingen aan scripts, site of Supabase in deze fase.

**Signaal voor de site.** Propositie B heeft geen eigen dienstpagina. Dat lossen we pas op als de gesprekken laten zien dat B verkoopt.

## 15. Keuzes die ik heb gemaakt (ter controle voor Bart)

- De juridische eisen zijn een poort, geen punten in de score. Een bedrijf dat we niet mogen bellen, komt met 95 punten ook niet op de lijst.
- Geen koude e-mail in de validatiefase.
- Eén hoofdpropositie per groep om het gesprek mee te openen.
- Het voorbeeld wordt gemaakt na een bevestigd probleem, niet vóór het eerste telefoontje.
- Maximaal vier belpogingen per bedrijf.
- Een verkoopkans heeft een vaste definitie (§12).
- Een werkblad in plaats van Lead OS.
- Veilinghuizen blijven uitgesloten.

## 16. Open vragen voor Bart

1. **Ervaring.** Voor welke soorten bedrijven hebben we aantoonbaar gewerkt, naast Dome Auctions? Alleen dat mag in een gesprek als ervaring genoemd worden.
2. **Veilinghuizen.** Blijven ze uitgesloten, ook na de validatiefase?
3. **Betaalde data.** Voor beslissers en directe nummers die we op openbare bronnen niet vinden: mag daar een klein bedrag via o11 aan besteed worden, en hoeveel?
4. **Werkblad.** Google Sheets, of liever een bestand in de map?
