# SEO-strategie Lead Velocity

Datum: 2026-12-17. Volgt de positionering uit `CLAUDE.md`: AI-implementatiepartner voor het brede mkb. Prijzen, toon en claims blijven zoals daar vastgelegd.

## Uitgangspunt

- Zichtbaarheid nu: nul op de 38 bekeken commerciële zoekopdrachten.
- De markt zoekt niet op "AI-implementatiepartner" (geen meetbaar volume). Er wordt gezocht op diensten ("ai consultancy", "ai agent", "whatsapp bot"), op problemen ("offertes maken", "bedrijfsprocessen automatiseren") en op vragen ("wat is een ai agent").
- Concurrenten (20 bekeken, zie `COMPETITOR-ANALYSIS.md`) zijn jonge sites. De meeste tonen prijzen, een oprichter met naam en een scan of calculator.

Alle volumes hieronder komen uit `KEYWORD-RESEARCH.csv` (Google Ads, Nederland, per maand). Het zijn bandbreedtes waarin nauwe varianten samen tellen, geen exacte aantallen.

## Doel

Gekwalificeerde aanvragen voor het strategiegesprek uit organisch verkeer. Aantallen stellen we pas vast als Search Console en analytics drie maanden data hebben; nu is er geen nulmeting om een doel op te baseren.

## Vier sporen

### 1. Dienstpagina's vangen de koopintentie

Eén pagina per zoekterm, in het bestaande sjabloon. 22 dienstpagina's nu.

| Cluster | Hoofdterm (volume) | Pagina |
|---|---|---|
| Advies | ai consultancy / ai consultant (880) | `/diensten/ai-consultancy` |
| Implementatie | ai implementatie (140) | `/diensten/ai-implementatie` |
| Agents | ai agent (5.400, breed), ai agent maken (320) | `/diensten/ai-agents` |
| Processen | ai automatisering (480), bedrijfsprocessen automatiseren (140) | `/diensten/procesautomatisering` |
| Telefonie | ai telefoon assistent (210) | `/diensten/ai-telefonist`, `/diensten/leads-nabellen` |
| WhatsApp | whatsapp business api (590), whatsapp ai (480), whatsapp bot (170) | `/diensten/whatsapp-assistent` |
| Chatbot | chatbot website (320), ai klantenservice (110) | `/diensten/ai-chatbot` |
| Verkoop | leadgeneratie (880), b2b leadgeneratie (140), koude acquisitie (590) | `/diensten/leadgeneratie`, `/diensten/ai-outreach` |
| Offertes | offertes maken (880), offertes maken met ai (70) | `/diensten/offertes-maken-met-ai`, `/diensten/offertes-opvolgen` |
| Documenten | documentverwerking | `/diensten/documentverwerking` |
| Platformen | klantportaal (720), klantportaal laten maken (110), maatwerk software (210) | `/diensten/maatwerk-software` |
| Data | kpi dashboard (720), power bi dashboard (1.300) | `/diensten/dashboards-rapportages` |
| Koppelingen | api koppeling (480) | `/diensten/api-koppelingen` |
| Gereedschap | n8n (22.200, breed), claude/chatgpt voor bedrijven | `/diensten/n8n-automatisering`, `/diensten/claude-chatgpt-voor-bedrijven` |
| Lokaal | ai bureau (140), ai agency amsterdam (50) | `/ai-bureau-amsterdam` |

Brede termen (ai agent, n8n, chatbot) zijn grotendeels informatief. Daar verwachten we geen positie met een dienstpagina; het kennisbankartikel pakt de vraag, de dienstpagina de koper.

### 2. Kennisbank vangt de vraag en voedt de dienstpagina's

Hub `/kennisbank` met clusters. Elk artikel begint met het antwoord, heeft een datum, verwijst naar één dienst en naar de calculator of het gesprek. Vijf artikelen staan er; de volgorde van de rest staat in `CONTENT-ROADMAP.md`. Tempo: twee tot vier per maand, niet meer dan we kunnen onderhouden.

### 3. Bewijs dat concurrenten niet hebben

- Cases met echte bedrijven (Dome Auctions, Upply Jobs, De Fotomeiden). De concurrentie toont zelden B2B-outreach met een echte klant.
- Eigendom van code en data. Komt bij weinig concurrenten voor.
- De ROI-calculator met een eerlijke splitsing tussen vrijgekomen uren en echte besparing.

Cijfers in cases komen alleen van Bart. Dit document voegt geen cijfers toe.

### 4. Vindbaar voor AI-zoekmachines

Zelfde basis als gewone SEO: tekst in de HTML, heldere antwoorden, structured data, zoekcrawlers toegelaten. Geen aparte trucs en geen beloften over vermeldingen. Zie `AI-SEARCH-STRATEGY.md`.

## Wat we niet doen

- Geen stadspagina's zonder vestiging, geen pagina's per branche × dienst.
- Geen betaalde linknetwerken, geen gastblogs op bestelling.
- Geen prijzen op dienstpagina's (afspraak); `/prijzen` en het kostenartikel vangen kostenvragen.
- Geen termen najagen die niet bij het aanbod passen (ai cursus, ai tools, crm software), ook al is het volume hoog.

## Volgorde

**Eerste 30 dagen (na akkoord en livegang)**
1. Branch live zetten, Search Console en Bing Webmaster Tools koppelen, sitemap indienen.
2. Plausible aanzetten.
3. Hosting: echte 404 en 301's. Gedaan op 2027-01-02 met de overstap naar Cloudflare Pages.
4. Google-bedrijfsprofiel, als het adres in aanmerking komt.

**Dag 30–60**
5. Zes tot acht artikelen uit de roadmap (prioriteit 1).
6. Eerste vermeldingen: partnerpagina's (n8n, Supabase), Clutch, vermelding bij klanten. Alleen met akkoord van Bart per actie.
7. Titels en descriptions bijstellen op basis van de eerste Search Console-data.

**Dag 60–90**
8. Tweede hulpmiddel of uitbreiding van de calculator, als de eerste gebruikt wordt.
9. Bundel opsplitsen per route.
10. Eerste evaluatie: welke pagina's krijgen vertoningen, welke niet, wat schrappen of samenvoegen.

## Risico's

| Risico | Maatregel |
|---|---|
| Twee pagina's voor dezelfde zoekterm (bijv. offertes maken / offertes opvolgen, ai-telefonist / leads nabellen) | Elke pagina heeft een eigen hoofdterm in `KEYWORD-MAPPING.csv`; onderlinge links met onderscheidende ankertekst. Na drie maanden data samenvoegen wat elkaar in de weg zit. |
| Te veel pagina's voor een jong domein | Geen nieuwe dienstpagina's tot de bestaande 22 vertoningen krijgen. |
| Geen naam bij artikelen (afspraak: geen persoonsnamen) | Auteur is de organisatie. Concurrenten tonen wel een persoon; keuze ligt bij Bart. |
| Volumes zijn bandbreedtes | Prioriteit bijstellen op echte vertoningen uit Search Console. |
