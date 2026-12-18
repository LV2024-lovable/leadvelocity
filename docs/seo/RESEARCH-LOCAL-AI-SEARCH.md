# Onderzoek: lokale SEO en AI-zoeken (feiten met bron)

Opgehaald op 2026-12-17. Alleen wat op die dag op de genoemde pagina's stond. Waar iets niet te controleren was, staat dat erbij. Citaten zijn kort gehouden; lees voor exacte formuleringen de bron.

## Deel 2. Lokale SEO

### 2.1 Komt een B2B-bureau met kantooradres in aanmerking voor een Google-bedrijfsprofiel?

Bron: Richtlijnen voor het weergeven van je bedrijf op Google, https://support.google.com/business/answer/3038177?hl=en

Wat de richtlijnen zeggen:

- Een profiel mag als het bedrijf "has a physical location that customers can visit, or travels to customers where they are".
- Openingstijden: de locatie "should be staffed by your team and able to receive customers during its stated hours".
- Virtueel kantoor: wie alleen een postadres huurt en er niet werkt, komt niet in aanmerking ("that location isn't eligible for a Business Profile"). Postbussen zijn niet toegestaan.
- Co-working: alleen als het kantoor "maintains clear signage", klanten ontvangt tijdens openingstijden en "is staffed during business hours by your business staff".
- Servicegebiedbedrijf (je gaat naar de klant en ontvangt niemand op het adres): één profiel, en "you should hide your business address from customers". Een virtueel kantoor mag ook hier alleen als het tijdens openingstijden bemand is.
- Hybride (klanten ontvangen op het adres en ook naar klanten toe gaan): adres tonen en daarnaast een servicegebied instellen.
- Bedrijven die alleen online werken worden niet apart genoemd; de toelatingsregel sluit ze in de praktijk uit.

Oordeel voor Lead Velocity (Dynamostraat 44, Amsterdam):

| Situatie op het adres | Uitkomst |
|---|---|
| Eigen of gehuurd kantoor, eigen mensen aanwezig tijdens de opgegeven uren, klanten kunnen er terecht | In aanmerking; adres tonen. Eventueel servicegebied erbij (hybride). |
| Co-working of gedeeld pand | Alleen met eigen naambord, ontvangst van klanten en eigen mensen aanwezig tijdens de opgegeven uren. |
| Wel een werkplek, maar klanten komen er nooit; afspraken zijn bij de klant of online | Profiel als servicegebiedbedrijf met verborgen adres. Gevolg: het adres op de site en in de structured data komt dan niet overeen met een zichtbaar adres in Google. |
| Alleen een post- of vestigingsadres | Niet in aanmerking. Geen profiel aanmaken; schorsing is dan het risico. |

Open punt: welke van deze vier situaties geldt, is in dit onderzoek niet vast te stellen. Dat moet eerst duidelijk zijn. Geef alleen uren op waarop er echt iemand aanwezig is.

Naam: de echte bedrijfsnaam, zonder toevoegingen als slogan, plaatsnaam of dienst ("Including unnecessary information in your business name isn't permitted").

### 2.2 Welke categorieën passen?

Google publiceert geen volledige lijst; de keuze maak je in de categoriekiezer van het profiel. Richtlijn van Google: kies categorieën die de zin "This business IS a" afmaken, en "the fewest number of categories it takes to describe your overall core business". Bronnen: https://support.google.com/business/answer/3038177?hl=en en https://support.google.com/business/answer/7249669?hl=en

Gecontroleerd in een lijst van een derde partij (bijgewerkt 2026, ongeveer 4.100 categorieën): https://daltonluka.com/blog/google-my-business-categories

| Categorie (Engelse naam) | In de lijst | Past bij |
|---|---|---|
| Software company | ja | Beste hoofdcategorie: wij bouwen en beheren software en AI-systemen |
| Business management consultant | ja | Bijcategorie: strategiegesprek en plan |
| Computer consultant | ja | Bijcategorie: implementatie en koppelingen |
| Marketing agency | ja | Alleen als leadgeneratie en outreach een kerndienst blijft; anders weglaten |
| Internet marketing service | ja | Zelfde voorbehoud |
| Website designer | ja | Niet kiezen; geen kerndienst |
| Automation company | ja | Bestaat, maar de naam wijst waarschijnlijk op industriële automatisering. Niet gecontroleerd; eerst bekijken welke bedrijven deze categorie voeren |
| Iets met "Artificial intelligence" of "AI" | nee | Geen AI-categorie gevonden in deze lijst |
| Technology company | nee | Bestaat niet |

Voorbehoud: dit is een lijst van een derde, in het Engels. De Nederlandse namen in de kiezer kunnen afwijken en Google wijzigt categorieën regelmatig. Controleer de namen in de kiezer zelf. Advies: één hoofdcategorie (Software company) en hooguit twee of drie bijcategorieën.

### 2.3 Nederlandse bronnen voor consistente bedrijfsgegevens (naam, adres, telefoon)

Lijst van Whitespark voor Nederland, https://whitespark.ca/top-local-citation-sources-by-country/netherlands/ (in de daar gegeven volgorde): Google Business Profile, Apple Maps, Infobel, DeTelefoongids (detelefoongids.nl, ook Gouden Gids), Telefoonboek (telefoonboek.nl), Factual, Facebook, Foursquare, Yelp (yelp.nl), FBG, Nederland in Bedrijf, B9.nl, Opendi, MisterWhat, Cylex, Europages, Hotfrog, Qlik.nl, MKB-Bedrijvengids. De datum van die lijst is niet vastgesteld; enkele bronnen (zoals Factual) kunnen verouderd zijn.

Aanvulling:

- KVK Handelsregister (https://www.kvk.nl/zoeken/): de officiële bron waar andere gidsen op terugvallen. Houd handelsnaam en adres daar exact gelijk aan de site.
- Bing Places for Business: Microsoft raadt lokale bedrijven aan zich te registreren zodat adres en contactgegevens kloppen in AI-antwoorden op locatie. Bron: https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview
- Apple Business Connect: https://businessconnect.apple.com/ (alleen het bestaan van het adres is bevestigd; de pagina zelf is niet gelezen).
- LinkedIn-bedrijfspagina en de bureauprofielen uit het linkbuilding-overzicht (Clutch, Sortlist, DesignRush) tonen ook adresgegevens.

Praktisch: één vaste schrijfwijze kiezen (Lead Velocity, Dynamostraat 44, Amsterdam, één telefoonnummer) en die overal gelijk gebruiken. Postcode en KvK-nummer pas toevoegen als ze zijn aangeleverd; het telefoonnummer verandert nog (06 naar vast), dus begin met een kleine set bronnen die je later zelf kunt bijwerken. Meer dan de eerste tien tot twaalf bronnen levert weinig op. Google zelf zegt in de AI-gids dat een bedrijfsprofiel kan helpen om zichtbaar te zijn in AI-antwoorden (zie 3b).

## Deel 3. AI-zoeken: technische feiten uit officiële documentatie

### 3a. Crawlers en user-agents

| Aanbieder | Token | Doel | Zoeken of training | robots.txt | Bron |
|---|---|---|---|---|---|
| OpenAI | OAI-SearchBot | Pagina's vinden en tonen in ChatGPT-zoekresultaten | Zoeken | Ja | https://developers.openai.com/api/docs/bots |
| OpenAI | GPTBot | Inhoud die gebruikt kan worden om modellen te trainen | Training | Ja; blokkeren betekent niet gebruiken voor training | idem |
| OpenAI | ChatGPT-User | Ophalen op verzoek van een gebruiker (ChatGPT en Custom GPTs); bepaalt niet of je in Search verschijnt | Ophalen op verzoek | "robots.txt rules may not apply" | idem |
| OpenAI | OAI-AdsBot | Veiligheidscontrole van advertentiepagina's; niet voor training | Geen van beide | Niet vermeld | idem |
| Anthropic | ClaudeBot | Inhoud verzamelen voor modeltraining | Training | Ja, ook Crawl-delay | https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler |
| Anthropic | Claude-SearchBot | Indexeren om zoekresultaten voor gebruikers te verbeteren | Zoeken | Ja | idem |
| Anthropic | Claude-User | Pagina's ophalen als een gebruiker een vraag stelt | Ophalen op verzoek | Ja (algemene regel voor alle bots van Anthropic) | idem |
| Perplexity | PerplexityBot | Sites tonen en linken in zoekresultaten van Perplexity; niet voor training van basismodellen | Zoeken | Ja | https://docs.perplexity.ai/guides/bots |
| Perplexity | Perplexity-User | Acties van gebruikers; niet voor crawlen of training | Ophalen op verzoek | "generally ignores robots.txt rules" | idem |
| Google | Googlebot | Google Zoeken, inclusief AI Overviews en AI Mode | Zoeken | Ja | https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers |
| Google | Google-Extended | Geen eigen crawler; een token in robots.txt dat bepaalt of inhoud gebruikt mag worden voor training en grounding van andere AI-producten van Google | Stuurtoken voor training en grounding buiten Search | Ja; "not used as a ranking signal in Search" | https://developers.google.com/search/docs/fundamentals/gen-ai-controls |
| Google | GoogleOther | Algemene crawler voor ander gebruik dan Search | Geen van beide | Ja | zie Googlebot |
| Google | Google-CloudVertexBot | Crawls op verzoek van site-eigenaren voor Vertex AI; geen effect op Search | Geen van beide | Ja | zie Googlebot |
| Microsoft | bingbot | Bing-index; daarop draaien ook Copilot en de AI-samenvattingen in Bing | Zoeken en grounding | Ja | https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/ |
| Apple | Applebot | Spotlight, Siri en Safari; data "may also be used to help train Apple foundation models" | Zoeken, mogelijk ook training | Ja; zonder eigen regels volgt het de regels voor Googlebot | https://support.apple.com/en-us/119829 |
| Apple | Applebot-Extended | Crawlt niet; token om gebruik voor training te weigeren. Pagina's blijven in zoekresultaten | Stuurtoken training | Ja | idem |
| Meta | meta-externalagent | Crawlen om AI-modellen te trainen of producten te verbeteren door inhoud te indexeren | Training (en indexering) | Te blokkeren met robots.txt | https://developers.facebook.com/docs/sharing/webmasters/web-crawlers/ |
| Meta | Meta-WebIndexer | Kwaliteit van AI-zoekresultaten van Meta verbeteren; toestaan helpt bij citeren en linken | Zoeken | Ja | idem |
| Meta | meta-externalfetcher | Losse links ophalen op verzoek van een gebruiker | Ophalen op verzoek | "may bypass robots.txt rules" | idem |
| Meta | facebookexternalhit | Voorvertoning van gedeelde links | Geen van beide | Kan robots.txt omzeilen bij veiligheidscontroles | idem |
| Common Crawl | CCBot | Open webarchief voor onderzoek; wordt door anderen ook als trainingsdata gebruikt (dat laatste staat niet in deze bron) | Open dataset | Ja, ook Crawl-delay | https://commoncrawl.org/faq |
| Mistral | MistralAI-User | Pagina ophalen als een gebruiker een vraag stelt; niet voor training | Ophalen op verzoek | Niet uitdrukkelijk vermeld | https://docs.mistral.ai/robots |
| Mistral | MistralAI-Index | Indexeren voor de zoekfunctie van Mistral; niet voor training | Zoeken | Niet uitdrukkelijk vermeld | idem |
| Mistral | MistralAI-Training | Datasets voor modeltraining | Training | Ja | idem |
| DuckDuckGo | DuckAssistBot | Pagina's live ophalen voor AI-antwoorden met bronvermelding; "not used in any way to train AI models" | Zoeken en ophalen | Ja; wijziging werkt na 72 uur | https://duckduckgo.com/duckduckgo-help-pages/results/duckassistbot |

Hoe opname in AI Overviews en AI Mode wordt gestuurd (Google). Bron: https://developers.google.com/search/docs/fundamentals/gen-ai-controls en https://support.google.com/webmasters/answer/16908024

- Googlebot toelaten is de voorwaarde. Google-Extended heeft geen invloed op Search of op AI Overviews.
- `nosnippet`, `max-snippet` en `data-nosnippet` beperken wat als directe invoer voor AI Overviews en AI Mode gebruikt wordt. `noindex` haalt de pagina uit Search en dus ook uit de AI-functies.
- Search Console heeft een instelling voor generatieve AI in Search. Standaard staat die op opnemen ("Include my site's links and content in Search generative AI features"). Uitzetten haalt de site uit AI Overviews, AI Mode en de AI-functies in Discover, werkt meestal binnen een paar dagen, is geen rankingsignaal en heeft geen invloed op training.
- Google wil begin 2027 het gedeelde signaal voor trainingsvoorkeur in robots.txt ondersteunen.

Microsoft: opt-out voor training en grounding. Bron: https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/ (documentatie: https://www.bing.com/webmasters/help/new-ai-preferences-2t1cc16d, die pagina kon niet gelezen worden).

- Training weigeren in robots.txt: `User-Agent: __usage__ai-training` met `Disallow: /`. Per pagina: `<meta name="Bingbot" content="ai-training:disallow">` of de header `X-Robots-Tag: Bingbot: ai-training:disallow`.
- Grounding (gebruik in AI-antwoorden) alleen per pagina: `ai-grounding:disallow` of `ai-grounding:disallowextended` (wel eigen Microsoft-producten, niet de diensten voor derden). Toestaan is de standaard.
- Geen invloed op de gewone Bing-resultaten. Grounding weigeren verlaagt de zichtbaarheid in AI-antwoorden sterk.
- Data: vanaf 1 februari 2027 gelden de nieuwe voorkeuren; na 1 maart 2027 tellen `NOARCHIVE` en `NOCACHE` niet meer als AI-voorkeur.
- Niet opgehelderd: de schrijfwijze van het token. De Bing-bron geeft `__usage__ai-training`, de Google-bron `__usage_ai-training`. Controleer de officiële tekst voordat je het token gebruikt.
- De officiële lijst met Bing-crawlers (https://www.bing.com/webmasters/help/which-crawlers-does-bing-use-8c184ec0) was niet leesbaar. Een aparte Copilot-crawler is in dit onderzoek niet bevestigd en niet uitgesloten.

Gevolg voor deze site: wie in AI-antwoorden wil verschijnen laat de zoekbots toe (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, bingbot, Applebot, Meta-WebIndexer, MistralAI-Index, DuckAssistBot) en de bots die op verzoek van gebruikers ophalen. Trainingsbots (GPTBot, ClaudeBot, meta-externalagent, MistralAI-Training, CCBot, Google-Extended, Applebot-Extended) zijn een aparte keuze die de zoekzichtbaarheid volgens de documentatie niet raakt.

### 3b. Wat Google zegt dat nodig is voor AI Overviews en AI Mode

Bron: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide (gids gepubliceerd 15 mei 2026; de oude pagina "AI features and your website" verwijst sinds 2 december 2026 hiernaar door). Wijzigingen: https://developers.google.com/search/updates

- Voorwaarde: de pagina is geïndexeerd en mag met een snippet in Google Zoeken getoond worden, en de site is in Search Console opgenomen in de generatieve AI-functies (standaard aan).
- Geen speciale opmaak: "You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search."
- Structured data: "Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add." Het blijft nuttig voor rich results.
- Tekst opknippen is niet nodig: "There's no requirement to break your content into tiny pieces".
- Vermeldingen verzamelen: "Seeking inauthentic 'mentions' across the web isn't as helpful as it might seem."
- Wat wel helpt volgens Google: eigen inhoud met deskundigheid ("unique, expert-led content"), crawlbaarheid, een goede pagina-ervaring, beeld en video bij de tekst, en een Google-bedrijfsprofiel.
- Google noemt optimaliseren voor AI-zoeken gewoon SEO en raadt aan kritisch te kijken naar aanbieders van "AEO" en "GEO".
- JavaScript: "Google is able to process content within JavaScript as long as it isn't blocked."
- Meten: Search Console heeft een prestatierapport voor generatieve AI en een Insights-rapport; sinds december 2026 met klikken en CTR. https://support.google.com/webmasters/answer/16984139

### 3c. Status van llms.txt

- Het is een voorstel, geen standaard: "A proposal to standardise on using an /llms.txt file", gepubliceerd op 3 september 2024. Bron: https://llmstxt.org/
- Google Search gebruikt het niet. De AI-gids zegt dat Google Search zulke bestanden niet gebruikt en dat het "completely fine" is om ze voor andere diensten te maken. De toelichting van 15 juni 2026 in de wijzigingslijst zegt dat ze de ranking niet beïnvloeden. Bronnen: de AI-gids hierboven en https://developers.google.com/search/updates
- OpenAI, Anthropic en Perplexity: in hun crawlerdocumentatie (zie 3a) staat alleen robots.txt als stuurmiddel; llms.txt wordt niet genoemd. Een officiële uitspraak dat hun crawlers llms.txt lezen is niet gevonden. De AI-labs publiceren wel zelf een llms.txt voor hun ontwikkelaarsdocumentatie (volgens llmstxt.org); dat is publiceren, geen bewijs dat ze het bij andere sites uitlezen.
- Alleen uit vakmedia, niet uit officiële documentatie: Chrome Lighthouse zou een experimentele controle op llms.txt hebben voor browser-agents.
- Voor deze site: het bestaande `public/llms.txt` kan blijven staan. Het kost niets en schaadt niet, maar verwacht er geen zichtbaarheid van in Google.

### 3d. Bing: IndexNow en AI-rapportage

- IndexNow: meldt direct dat een URL is toegevoegd, gewijzigd of verwijderd. Deelnemers volgens de FAQ: Amazon, Bing, Naver, Seznam.cz, Yandex en Yep. Google staat er niet bij. Geen garantie op indexering ("Submitting a URL does not guarantee immediate indexing"). Bron: https://www.indexnow.org/faq
- Microsoft raadt IndexNow aan om inhoud actueel te houden voor AI-antwoorden. Bron: https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview
- AI Performance in Bing Webmaster Tools (openbare preview sinds februari 2026): laat zien hoe vaak de site als bron wordt genoemd in Microsoft Copilot, de AI-samenvattingen in Bing en enkele partnerintegraties. Cijfers: totaal aantal citaties, gemiddeld aantal geciteerde pagina's per dag, grounding-zoekopdrachten (steekproef), citaties per URL en het verloop in de tijd. Geen klikcijfers. Zelfde bron.
- Uitbreiding juni 2026 (preview): Intents, Topics, Citation Share en Compare. Bron: https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare (alleen titel en samenvatting uit zoekresultaten; de pagina zelf is niet gelezen).
- Advies van Microsoft in dezelfde blog: duidelijke koppen, tabellen en vraag-en-antwoordblokken, beweringen onderbouwen, en registreren bij Bing Places.

### 3e. Structured data en JavaScript bij Google

FAQ en HowTo:

- FAQ-rich results bestaan niet meer. Wijzigingslijst van Google: op 8 mei 2026 een melding dat de functie vanaf 7 mei 2026 niet meer in Google Zoeken verschijnt; op 15 juni 2026 is de documentatie verwijderd. De eerdere beperking tot overheid en zorg (augustus 2023) is daarmee achterhaald. Bron: https://developers.google.com/search/updates (de oude documentatiepagina verwijst daarnaar door).
- HowTo-rich results zijn sinds september 2023 afgeschaft. Bron: https://developers.google.com/search/blog/2023/08/howto-faq-changes
- FAQPage-markup blijft geldige schema.org en mag blijven staan, maar levert in Google geen rich result meer op. Vraag-en-antwoordblokken op de pagina blijven nuttig voor lezers; Microsoft noemt ze bij de adviezen voor AI-antwoorden.

Typen die Google op 2026-12-17 documenteert (https://developers.google.com/search/docs/appearance/structured-data/search-gallery): Article, Breadcrumb, Carousel, Course list, Dataset, Discussion forum, Education Q&A, Employer aggregate rating, Event, Image metadata, Job posting, Local business, Math solver, Movie, Organization, Product, Profile page, Q&A, Recipe, Review snippet, Software app, Speakable, Subscription and paywalled content, Vacation rental, Video.

Relevant voor een dienstverlener:

| Type | Gebruik |
|---|---|
| Organization | Naam, logo, adres, contact en profielen elders; op de homepage |
| Local business | Alleen als het adres echt een bezoekadres is (zie 2.1) |
| Breadcrumb | Op diensten-, oplossingen- en casepagina's |
| Article | Op artikelen onder `/inzichten` |
| Video | Zodra er video op een pagina staat |
| Software app | Alleen voor de eigen producten, niet voor diensten |
| Review snippet | Niet voor reviews over het eigen bedrijf op de eigen site; nagaan in de documentatie van dit type (in dit onderzoek niet gelezen) |
| Profile page, Q&A | Niet van toepassing (bedoeld voor makersprofielen en forums) |
| Service | Geen rich result bij Google; wel geldige schema.org |

JavaScript en een vooraf gerenderde React-site. Bron: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics

- Renderen gaat via een wachtrij: de pagina "may stay on this queue for a few seconds, but it can take longer than that". Vooraf gerenderde HTML voorkomt dat wachten.
- "server-side or pre-rendering is still a great idea because it makes your website faster for users and crawlers". Niet alle bots voeren JavaScript uit. Of de AI-crawlers uit 3a dat doen staat niet in hun documentatie; ga ervan uit dat alleen wat in de HTML staat zeker gezien wordt.
- `noindex` in de eerste HTML: Google "may skip rendering and JavaScript execution". Een `noindex` die JavaScript later weghaalt, blijft dus gelden. Controleer dat vooraf gerenderde pagina's de juiste robots-tag hebben.
- Canonical: "The best way to set the canonical URL is to use HTML". Zet hem in de vooraf gerenderde HTML en laat JavaScript hem niet wijzigen.
- Routes: echte paden met de History API, geen fragmenten (#) voor andere inhoud.
- Soft 404: onbekende routes in een SPA geven vaak status 200. Geef een echte 404 terug of zet `noindex` op de foutpagina. Dit geldt voor de archiefroutes die als SPA blijven draaien.
- Structured data mag via JavaScript worden toegevoegd, maar test of het in de gerenderde uitvoer staat. In de vooraf gerenderde HTML is veiliger.

## Niet te controleren op 2026-12-17

- De helppagina's van Bing Webmaster Tools (lijst met crawlers, richtlijnen, nieuwe AI-voorkeuren) gaven geen leesbare inhoud.
- De schrijfwijze van het gedeelde trainingstoken verschilt tussen de Google- en de Bing-bron.
- Of MistralAI-User en MistralAI-Index robots.txt volgen, staat niet uitdrukkelijk in de documentatie.
- De Nederlandse namen van de Google-categorieën en de betekenis van "Automation company".
- De datum van de Whitespark-lijst met Nederlandse bronnen.
- De aard van het adres Dynamostraat 44 (eigen kantoor, gedeeld of alleen vestigingsadres); daarvan hangt het oordeel in 2.1 af.
