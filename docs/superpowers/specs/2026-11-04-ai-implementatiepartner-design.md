# Nieuwe site: AI-implementatiepartner voor het MKB — Design

**Datum:** 2026-11-04 · **Status:** ter review door Bart
**Vervangt:** de positionering "Jouw AI-partner voor [doelgroep]" (besluit 2026-10-12), de rode draad met `storyLabels` (2026-10-13) en de Orrin-look (2026-10-12). Na akkoord werken we `CLAUDE.md` en de handover bij.

---

## 1. Waarom

In gesprekken komen ondernemers niet binnen met "onze aanvragen zijn incompleet". Ze zeggen: "we doen veel herhalend werk dat ons veel tijd kost, we weten dat het slimmer kan, maar we hebben geen idee hoe je dat goed opzet." Wat ze willen, is een plan voor hoe ze AI kunnen implementeren.

De site vertelt dat verhaal. Lead Velocity:
1. zoekt samen met jullie uit waar AI tijd scheelt;
2. maakt daar een kort plan van;
3. bouwt en beheert het daarna.

De huidige site is te smal: één proces per doelgroep. Volgens Bart ziet ze er ook te veel uit als een door AI gegenereerde site.

**Succes:** een MKB-ondernemer denkt "zij snappen mijn probleem en weten hoe je dit aanpakt". Hij plant daarna een gratis strategiegesprek. De site moet ogen als een gelikte, op Framer gebouwde bureausite, niet als een redactionele "Claude-site".

## 2. Doelen, niet-doelen, anti-doelen

**Doelen**
- Het nieuwe verhaal: herhalend werk → gratis strategiegesprek + kort AI-plan → bouwen → beheren.
- Breed MKB als doelgroep.
- Een nieuwe visuele stijl naar het voorbeeld van OrbAI (zie §4).
- Eén conversie: het gratis strategiegesprek aanvragen.

**Niet-doelen**
- Nichepagina's per sector. Die komen later, bij outreach.
- Nieuwe blogcontent.
- Live 3D of WebGL.
- Overstappen naar Framer, Next.js of een andere hosting.

**Anti-doelen.** Deze dingen maken het project mislukt, ook als alles technisch werkt:
- **Een AI-template-look.** Serif-koppen met mono-labels, abstracte gradient-lijnen, paarse gloed en het patroon "Welcome to …"-pill + gecentreerde kop + twee knoppen zonder iets concreets.
- **Nepbewijs.** Verzonnen cijfers, logo's, reviews, "300+ bedrijven" of "80% automation". OrbAI doet dat wel; wij niet.
- **Beloftes die we niet waarmaken:** garanties, reactietermijnen of resultaten.
- **Een trage site.** Zware 3D-libraries en grote ongecomprimeerde beelden.

## 3. Aanbod (besluit Bart, 2026-11-04)

- **Gratis strategiegesprek + kort AI-plan.** Een gesprek, en daarna een kort plan:
  - welk herhalend werk we eerst aanpakken;
  - wat dat oplevert, kwalitatief, zonder beloofde percentages;
  - wat de volgende stap is.
  - Het plan is gratis. Betalen begint pas bij het bouwen.
- **De analyse van €750 verdwijnt** van de site en uit de funnel (`analysis` in `pricing.ts`, verrekening, eerstejaarsregels en voorbeeldanalyse).
- **Bouwen en beheren:** de vier pakketten blijven, met dezelfde prijzen en inhoud.
  - Start €2.950 + €595 per maand
  - Compleet €4.950 + €1.250 per maand
  - Opschalen €7.950 + €1.950 per maand
  - Maatwerk €12.500 + €2.500 per maand
  - Alle prijzen zijn "vanaf" en exclusief btw. De interne id's blijven gelijk.
- **Regels die blijven:**
  - De maandkosten starten na acceptatie.
  - Vaste scope en prijs vooraf.
  - Jullie team houdt de controle.
  - Geen garantie op de site.

## 4. Visuele stijl (besluit Bart: OrbAI-richting, lime blijft)

Referentie: OrbAI (orbai-template.framer.website). De screenshots `ref-orbai.png` en `orbai-2.png` staan in de brainstormsessie.

- **Kleur:**
  - Wit en zeer lichtgrijs als basis, bijna monochroom.
  - Zwart, of bijna-zwart `#111414`, voor koppen, knoppen en harde contrasten.
  - Lime `#C8FF00` als enige kleuraccent en klein houden: de stip in het logo, statusbolletjes en één highlight per scherm. Nooit als tekst op wit.
- **Tastbaarheid:**
  - Zachte, diepe schaduwen. Kaarten zweven net boven de pagina.
  - Knoppen hebben diepte; de zwarte primaire knop krijgt een zachte schaduw.
  - Glazige of kleiachtige 3D-objecten.
- **Typografie:**
  - Eén strakke, moderne schreefloze letter voor koppen en tekst, groot en met strakke spatiëring in de koppen.
  - Geen serif en geen mono-labels als stijlelement.
- **Ruimte:** veel lucht en een rustig ritme, maar niet elke sectie hetzelfde. Vlakken in de volle breedte wisselen af met smallere secties.
- **Beweging:**
  - Subtiel en "Framer-achtig": zachte fades en een kleine verschuiving bij het scrollen.
  - Kaarten die bij hover iets optillen.
  - Een hero-object dat rustig beweegt.
  - Alles uit bij `prefers-reduced-motion`.
- **3D-objecten:**
  - Vooraf gerenderde beelden in zachte kleistijl, wit en grijs, met lime als accent.
  - Ze laten ons werk concreet zien. Bijvoorbeeld:
    - een rommelige stapel taken of mails die een geordende lijst wordt (hero);
    - een inbox;
    - een klok of urenteller;
    - een plan met drie stappen;
    - een vinkje.
  - Voorbeeldoplossingen krijgen elk een klein 3D-icoon.
- **Favicon en logo:** de lime stip blijft. Het woordmerk komt in de nieuwe letter.

## 5. Structuur

**Menu:** Aanpak · Voorbeelden · Prijzen · Over, plus de knop "Plan je gratis strategiegesprek". De exacte tekst kiest de bouwer, binnen de tone-of-voice.

| Pagina | Route | Inhoud |
|---|---|---|
| Home | `/` | Het hele verhaal in één scroll (zie hieronder) |
| Aanpak | `/aanpak` | Gesprek → plan → bouwen → beheer, met per stap wat wij doen en wat jullie doen; daarna Wat er in het plan staat, Wat beheer inhoudt en FAQ |
| Voorbeelden | `/voorbeelden` | Voorbeeldoplossingen voor het MKB: offertes en aanvragen, klantvragen, opvolging, rapportages en overzicht, planning. De bestaande demo's (DemoStepper) mogen terugkomen in de nieuwe stijl, gelabeld als voorbeeld |
| Prijzen | `/prijzen` | De vier pakketten, met bovenaan "het strategiegesprek en het plan zijn gratis", plus voorwaarden en FAQ |
| Over | `/over` | Wie we zijn. Bart Wilbrink mag hier genoemd worden, net als nu |
| Strategiegesprek | `/strategiegesprek` | Formulier → `/bedankt` |
| Privacy, bedankt | bestaand | In de nieuwe stijl |
| Inzichten | `/inzichten` + artikelen | Blijft, buiten het menu, in de footer, in de nieuwe stijl |

**Homepage, van boven naar beneden:**
1. **Hero:** een grote kop over herhalend werk dat slimmer kan, de primaire knop en het 3D-hero-object.
2. **Herken je dit?:** 3–4 zwevende kaartjes met herkenbaar handwerk, zoals overtypen, nabellen, Excel bijhouden en steeds dezelfde vragen beantwoorden.
3. **Zo werkt het:** vier stappen als tastbare kaarten. "Gratis" staat duidelijk bij gesprek en plan.
4. **Het plan:** een gelabeld voorbeeld ("Voorbeeld") van het korte AI-plan, als een document- of kaartvormig object.
5. **Wat we bouwen:** een bento-raster met voorbeeldoplossingen, elk met een klein 3D-icoon.
6. **Waarom wij:**
   - jullie team houdt de controle;
   - het past in wat jullie al gebruiken (mailbox, Excel, ERP; koppelen waar dat kan, zonder integratiebelofte);
   - vaste prijs vooraf;
   - wij beheren het daarna.
7. **Prijzen:** de vier pakketten, compact.
8. **Vragen + afsluiter:** de FAQ, gevolgd door een groot afsluitend blok met de knop.

**Oude routes:**
- `/adviesgesprek`, `/werkstroomcheck` en `/ai-kansenscan` → `/strategiegesprek`.
- `/samenwerken` en `/werkwijze` → `/aanpak`.
- `/voor-wie`, `/oplossingen` en `/oplossingen/*` → `/` of de best passende nieuwe pagina.
- Querystrings blijven behouden, zodat outreach-links met `?category=`/`?package=` het formulier nog vooraf invullen.

**De vier doelgroeppagina's** (`/groothandels` enz.) en de campagnepagina's blijven bereikbaar, maar staan niet in het menu. Ze gaan noindex totdat ze als nichepagina worden herschreven. Ze krijgen de nieuwe stijl via de gedeelde componenten; inhoudelijk herschrijven valt buiten dit project.

## 6. Copy

- Nederlands, wij/jullie, zakelijk en direct. De tone-of-voice-regels uit `CLAUDE.md` §6 blijven: geen hype-woorden en geen verzonnen cijfers.
- **De H1-formule "Jouw AI-partner voor [doelgroep]." vervalt.** De nieuwe hero-kop gaat over herhalend werk en het plan. Bijvoorbeeld "Jullie team doet te veel werk dat slimmer kan." De definitieve kop stelt de bouwer voor; Bart beslist bij de review.
- De knoptekst is overal hetzelfde, uit `ctaLabels`, bijvoorbeeld "Plan je gratis strategiegesprek".
- Voorbeelden en het voorbeeldplan zijn gelabeld als "Voorbeeld".
- Geen persoonsnamen buiten `/over`.

## 7. Formulier

- Hetzelfde formulier en dezelfde Edge Function (`werkstroomcheck`, schema ongewijzigd).
- Op de nieuwe route met de nieuwe teksten: "gratis strategiegesprek + kort plan", en geen €750.
- Behouden: prefill uit de query, honeypot, request-ID, verborgen velden, telefoon alleen bij "Bel mij", en een bedankpagina zonder reactietermijn.

## 8. Techniek en randvoorwaarden

- Bestaande repo en stack: Vite 5, React 18, TypeScript, Tailwind v3 en Lovable-hosting via GitHub → Publish.
- Copy en prijzen blijven in `src/content/*`, getypeerd.
- De check-scripts en `scripts/e2e/funnel.mjs` worden herschreven naar de nieuwe structuur en blijven het vangnet. Ze bewaken in elk geval:
  - prijzen uit `pricing.ts`;
  - geen "werkstroom" en geen hype-woorden;
  - geen €750 of analyse;
  - redirects;
  - het formulier met prefill;
  - geen horizontale scroll op 360 px;
  - één H1 per pagina;
  - koppen zonder overgeslagen niveaus;
  - contrast;
  - noindex op archief, doelgroep- en campagnepagina's.
- **Prestaties:** de hoofdbundel mag niet groter worden dan nu (circa 145 kB gzip). 3D-beelden als geoptimaliseerde WebP/AVIF met vaste afmetingen, en lazy waar ze onder de vouw staan.
- **Toegankelijkheid:** WCAG AA-contrast, zichtbare focus en het formulier volledig met het toetsenbord te bedienen.
- **Niet committen:** `.env`, `bun.lockb` en `.superpowers/`.

## 8b. 3D-beelden (besluit Bart: combinatie)

- Elk beeld krijgt een vaste plek (slot) met vaste afmetingen; de site werkt en oogt af met een gestileerd CSS/SVG-object als basis.
- De belangrijkste beelden (hero, voorbeeldplan, de iconen van "Wat we bouwen") worden daarnaast gemaakt met een AI-beeldgenerator in zachte kleistijl (wit/grijs, lime accent). Bart keurt ze goed vóór ze op de site komen; niet goedgekeurd = CSS/SVG-basis blijft.
- Bart kan elk beeld later vervangen door eigen werk (Spline, ontwerper): één bestand per slot, zonder codewijziging.

## 9. Calls van Claude (na builder-check, door Bart te controleren)

- **Werkwijze:** bouwen op een aparte branch, één keer mergen; live zetten pas na akkoord (push + Publish in Lovable), zoals bij eerdere rondes. Geen feature-flag.
- **Oude pagina's** (doelgroep-, campagne-, archiefpagina's): alleen restylen via gedeelde componenten plus minimale copy-aanpassingen: CTA's naar `/strategiegesprek`, overal de €750-analyse en eerstejaarsregels eruit, oude H1-formule en `storyLabels` mogen weg. Gedeelde componenten mogen vrij herschreven worden.
- **`/voorbeelden`:** nieuwe voorbeeldinhoud voor het brede MKB (offertes/aanvragen, klantvragen, opvolging, rapportages/overzicht, planning), elk gelabeld als voorbeeld, zonder resultaatcijfers. De bestaande demo's mogen hergebruikt worden, in de nieuwe stijl. De voorbeeldanalyse wordt het voorbeeld-AI-plan.
- **Lime:** als vlak achter zwarte tekst en als accent op zwart mag; nooit als tekst op wit of lichtgrijs. Alle combinaties halen WCAG AA.
- **Letter:** een goede gratis grotesk (bijv. Inter Tight, Geist of vergelijkbaar), via Google Fonts zoals nu of zelf gehost; niet de exacte OrbAI-letter.
- **Formulier en Edge Function:** schema en functie ongewijzigd (geen deploy nodig). Categorie-veld wordt optioneel en algemeen ("Soort bedrijf"); `source` komt uit de query zoals nu. De mailtekst aan info@ blijft voorlopig "adviesgesprek"; aanpassen kan later met deploy-akkoord van Bart.
- **Over en Privacy:** bestaande teksten hergebruiken, alleen restylen.
- **Volgorde:** checks en funnel worden als eerste herschreven naar de nieuwe structuur en zijn de acceptatietest per ronde.

## 10. Wat bij de bouwer ligt

- De keuze van de schreefloze letter. Moet goed en gratis beschikbaar zijn, bijvoorbeeld via Google Fonts of zelf gehost.
- De exacte koppen en teksten binnen §6, en de exacte FAQ-vragen.
- Het animatiemechanisme. Liefst CSS en de bestaande `Reveal`/`useReveal`; geen extra zware library zonder reden.
- Of de oude componenten (ExposureArt, NumberedTabs enz.) worden opgeruimd.
