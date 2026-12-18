# Concurrentieanalyse organische zoekresultaten

**Datum meting:** 2026-12-17
**Voor:** leadvelocity.nl (AI-implementatiepartner voor het mkb, Amsterdam)
**Status:** alles hieronder is op de meetdatum waargenomen in zoekresultaten of in de HTML van de genoemde pagina's. Wat niet is gecontroleerd staat in §7.

---

## 1. Methode

### Zoekresultaten

- Zestien zoektermen, Google Nederland (land `nl`, taal `nl`), eerste pagina, alleen organische resultaten.
- Twee onafhankelijke SERP-bronnen via o11, omdat één bron bij een aantal termen duidelijk vervuilde resultaten gaf:
  - **S** = Serper (`gl=nl`, `hl=nl`, locatie Netherlands), alle 16 termen.
  - **D** = DataForSEO (locatiecode 2528 Nederland, taal nl), alle 16 termen.
- Acht aanvullende termen (alleen S) om bij vervuilde SERP's toch commerciële spelers te vinden: "ai automatisering bureau mkb", "whatsapp chatbot bedrijf laten bouwen", "n8n bureau", "ai voice agent nederlands bedrijf", "ai leadgeneratie b2b bureau", "ai agency amsterdam", "kosten ai automatisering mkb", "ai agency".
- Geen zoekopdracht bevatte persoonsnamen of gegevens van Lead Velocity.

### Belangrijke kanttekening bij de SERP's

De twee bronnen overlappen per zoekterm maar gedeeltelijk. Bij "ai telefonist", "procesautomatisering mkb", "ai bureau amsterdam" en "offertes automatiseren" komen ze grotendeels overeen. Bij "ai implementatie mkb", "ai consultancy mkb", "ai agent laten maken" en "wat kost een ai agent" tonen ze bijna volledig verschillende domeinen. Dat betekent:

1. Posities zijn een momentopname, geen stabiele ranglijst. Lees de tabellen als "wie komt hier voor", niet als "wie staat op plek 3".
2. De markt is zeer versnipperd: per term tientallen kleine bureaus met een pagina van enkele weken tot maanden oud (veel resultaten dateren van aug–dec 2026). Er is geen vaste top 3 die alle termen bezet.
3. Voor "ai bureau" gaven beide bronnen een onbruikbare SERP (geparkeerde domeinen, een Russische site, YouTube). Wat een echte Nederlandse zoeker daar ziet is niet vastgesteld.

**leadvelocity.nl kwam in geen van de 38 gelezen resultaatpagina's voor** (41 opgehaald; drie aanvullende zijn alleen als voorvertoning bekeken).

### Pagina-analyse

Per concurrent is de homepage plus één tot vier landingspagina's opgehaald (ruwe HTML, zonder JavaScript uit te voeren) en met een script samengevat: title, meta description, H1/H2, JSON-LD-typen, woordaantal in de server-HTML, interne links, prijsvermeldingen, schuifregelaars en formulieren, `sitemap.xml` (aantal URL's per sectie), `robots.txt` en `llms.txt`. Stack-aanduidingen (Next.js, Astro, Framer, WordPress en dergelijke) zijn afgeleid uit kenmerken in de HTML en dus een inschatting.

Cijfers en klantnamen van concurrenten zijn hun eigen claims op hun eigen site; ze zijn niet nagerekend.

Backlinks: **niet inzichtelijk** (geen backlinkbron geraadpleegd).

---

## 2. SERP per zoekterm

Volgorde zoals waargenomen. "(lijst)" = vergelijkings- of ranglijstpagina, "(tool)" = softwareleverancier, "(media)" = nieuws of vakmedium.

| # | Zoekterm | Bron S (Serper) | Bron D (DataForSEO) |
|---|---|---|---|
| 1 | ai bureau | Onbruikbaar: aiadviesbureau.com, einbureau.com en bureaustandard.net (geparkeerd), ai-bureau.ru, aisuperior.com (lijst), youtube.com, bnr.nl (media), aanmelder.nl | Zelfde beeld, plus bright.nl |
| 2 | ai agency nederland | askgalore.com (lijst), instagram.com (profiel The AI Agency), aisuperior.com (lijst), reverbico.com (lijst), serviceform.com (lijst), **nina-ai.nl** (2x), mobian.studio (lijst), winvent.nl (lijst), gend.co | choosetheaiagency.nl, **nina-ai.nl** (2x), askgalore.com, flypix.ai (lijst), instagram.com, aiagencies.eu (lijst), reverbico.com, serviceform.com |
| 3 | ai implementatie mkb | **potentify.nl**, **spaik.io**, generation-c.nl, prompted-ai.nl, partner.bnr.nl (media, Exact), refreshworks.ai, onrustmedia.nl, werkenmetai.nl, klubb.nl, regioinsight.nl | consultancy.llmnet.nl, builditcompany.nl, burokoorts.nl, deel.com, zkracht.nl, ondernemeneninternet.nl (media), kickso.nl, inin.nl |
| 4 | ai implementatiepartner | nrypartners.com, wadline.com (lijst, 2x), youtube.com, openklauw.nl, medium.com, i-partner.nl, onboardai.nl, linkedin.com | desaak.com, baseflow.com, **aibureau.nl**, samenwerkingnoord.nl, perpetuum.agency, aiberoepenzoeker.nl, depubliekepartner.nl, **spaik.io**, dutchitleaders.nl (media) |
| 5 | ai consultancy mkb | jouwcopiloot.nl, consultancy.nl (media), **ploko.nl**, youtube.com, surfagency.nl, codelogix.nl, **nexus-ai.nl**, **cruxdigits.nl**, bakertilly.nl, innoworks.ai | mkb-ai.nl (domein te koop), scoutra.co, linkedin.com, rivierenlandbusiness.nl (media), violexa.com, boostyai.nl, agentfabriek.com, youtube.com, syomarketing.nl |
| 6 | ai agent laten maken | bol.com, nieuws.marketing (media), **theaiagency.nl**, promptproof.nl, ayautomate.com, langegast.nl, tenthmatrix.com, **nexus-ai.nl**, aiworktalent.nl, clickup.com (tool) | webbeukers.com, cm.com (tool), smartersolution.nl, pilex.ai, northernlights.solutions, weareimpact.nl, rockwise.nl, webframer.nl, gouwers.nl |
| 7 | bedrijfsprocessen automatiseren met ai | prompts.ai (tool, 3x), capgemini.com, youtube.com, emerce.nl (media), kimi.ai (tool), bessy.nl, lcgconsulting.com | klikconsultancy.nl, goflowstate.nl, aisupportnederland.nu, khairos.ai, web-fusion.nl, lcgconsulting.com, oasecreative.nl, **aibureau.nl**, negende resultaat afgekapt (vermoedelijk theaiagency.nl, niet bevestigd) |
| 8 | procesautomatisering mkb | mkb-automatiseert.nl, linkmagazine.nl (media), ondernemersbelang.nl (media), vraagenaanbod.nl (media), digitalerobot.nl, mkpc.nl, tron-group.eu, aqlomate.com, cpb.nl | bol.com, ondernemersbelang.nl, mkb-automatiseert.nl, mkpc.nl, linkmagazine.nl, smartindustry.nl, vraagenaanbod.nl, aqlomate.com, digitalerobot.nl |
| 9 | n8n specialist nederland | Onbruikbaar: n8nagent.nl en zeven losse n8n-installaties op subdomeinen, z8tech.dev, n8n.expert | n8nsolutions.nl, etiennevandeboel.com, **nina-ai.nl**, flowopt.nl, rotz.ai, **forgexe.nl**, brixxs.com, automationmatch.nl (platform), freelancer.nl |
| 10 | ai telefonist | **itlive.nl**, botbuddies.nl, **justathought.agency**, youtube.com, lazygenius.nl, qallo.ai, talkingoffice.ai, voicelabs.nl, cowcierge.nl | **itlive.nl**, botbuddies.nl, cowcierge.nl, youtube.com, **justathought.agency**, voicelabs.nl, callsono.com, onlineessentials.com, lazygenius.nl |
| 11 | whatsapp chatbot laten maken | Engelstalige vergelijkingsblogs (aiagentmindset.com, jift.ai, organizen.ai, infi.bot), youtube.com, nl.fastbots.ai (tool), tweakers.net, slimbot.nl | nl.whatsplaid.com, heyloha.ai, nl.fiverr.com (2x), wassenger.com (tool), youtube.com, facebook.com, nl.fastbots.ai |
| 12 | ai bureau amsterdam | goudengids.nl, reshark.io, aisuperior.com (lijst, 2x), aiwo.nl, startupmap.iamsterdam.com (2x), themindoffice.nl, znwebpro.com (lijst), adswebservices.nl | goudengids.nl, reshark.io, adswebservices.nl, themanifest.com (lijst), startupmap.iamsterdam.com, aiwo.nl, aisuperior.com, themindoffice.nl |
| 13 | wat kost ai implementatie | Vooral Engelstalig: aisuperior.com, outgrow-ai.com, aiimplementationcost.com, airesstudio.ai, ambolt.studio, sdk.enterprises (calculator), revolutia360.com, aiapps.me, wabber.nl, aigon.nl | aisuperior.com, ziptone.nl (media), web-fusion.nl, pegamento.nl, appnificant.com, teamleader.eu (tool), ditkost.nl, richestsoft.com |
| 14 | wat kost een ai agent | Vooral Engelstalig: saizul.com, eclipxia.com, mintavocado.com, atlassoftwarepartners.com, siro.software, infomaniak.com, wizeb.com, axiro.nl, findstack.nl, nrlautomations.com | automationmatch.nl, aiworktalent.nl, trueben.nl, quickchat.ai (tool), innops.ai, strataigize.com, siro.software, truefoundry.com, whizi.io |
| 15 | offertes automatiseren | youtube.com (2x), pipedrive.com (tool), softwarewatcher.nl, systony.nl, oneflow.com (tool), offorte.com (tool), voortware.nl | automation.offertizer.com, pandaatwork.com (tool), marketing-mike.nl, clickup.com (tool), pipedrive.com, systony.nl, youtube.com, oneflow.com |
| 16 | b2b leadgeneratie ai | Vooral Engelstalig: bardeen.ai, cleverly.co, reply.io, warmly.ai, b2bleadscorp.com, wati.io (allemaal tool of lijst), bol.com, optimaalgroeien.nl | trengo.com (tool), **ploko.nl**, leadsgorilla.io, veldmerk.nl, sales-label.com, mapsscraper.ai, lakeb2b.com, leadinfo.com (tool) |

### Aanvullende termen (alleen bron S)

| Zoekterm | Waargenomen domeinen |
|---|---|
| ai automatisering bureau mkb | mkbautomatiseren.nl, timmermansmedia.nl, vrijleven.nu, hartai.nl, thraive.nl, **potentify.nl**, mkb-aigent.nl, yourtechclub.nl, regioinsight.nl, onrustmedia.nl |
| whatsapp chatbot bedrijf laten bouwen | vision-digital.nl, trengo.com (tool), softwarevrienden.nl, quickchat.ai (tool), sleekflow.io (tool), linkaiagency.com, monochat.ai (tool), freshworks.com (tool), denkoservices.nl, cm.com (tool) |
| ai voice agent nederlands bedrijf | vocalis.pro, capisoft.nl, docsbot.ai (tool), dxsoft.io, empirium.io, voicedata.nl, serviceform.com (lijst), retellai.com (tool), auxy.ai, linkedin.com |
| ai leadgeneratie b2b bureau | sortlist.nl (lijst), converseon.nl, searchlab.nl, stickymarketing.nl, marketingxperts.nl (lijst), paddls.nl, salesforce.com (tool), gho.agency, adwise.nl, digitalimpact.nl |
| ai agency amsterdam | aigency.amsterdam (creatief), instagram.com, **nina-ai.nl**, sortlist.com (lijst), greencreatives.nl, tng.agency, haiagency.nl (creatief), wearebrain.com, theofficial.agency (creatief) |
| kosten ai automatisering mkb | **cruxdigits.nl**, stationzakelijkondernemen.nl, kenniscentrum.ai, twente.ai, khairos.ai, ivatrix.nl, web-fusion.nl, fullstackstudio.nl, computable.nl (media), ultimaitech.com |

### Frequentie: wie komt op meerdere termen terug

| Domein | Aantal termen (S en D samen, incl. aanvullend) | Termen |
|---|---|---|
| nina-ai.nl | 3 | ai agency nederland, n8n specialist nederland, ai agency amsterdam |
| aisuperior.com (lijstpagina's) | 5 | ai bureau, ai agency nederland, ai bureau amsterdam, wat kost ai implementatie, ai agency |
| cruxdigits.nl | 2, plus vermelding in consultancy.nl en in lijstpagina's | ai consultancy mkb, kosten ai automatisering mkb |
| spaik.io | 2 | ai implementatie mkb, ai implementatiepartner |
| potentify.nl | 2 | ai implementatie mkb, ai automatisering bureau mkb |
| nexus-ai.nl | 2 | ai consultancy mkb, ai agent laten maken |
| theaiagency.nl | 2 (site en Instagram-profiel) | ai agent laten maken, ai agency nederland |
| aibureau.nl | 2 | ai implementatiepartner, bedrijfsprocessen automatiseren met ai |
| ploko.nl | 2 | ai consultancy mkb, b2b leadgeneratie ai |
| web-fusion.nl | 3 | bedrijfsprocessen automatiseren met ai, wat kost ai implementatie, kosten ai automatisering mkb |
| khairos.ai | 2 | bedrijfsprocessen automatiseren met ai, kosten ai automatisering mkb |
| itlive.nl, botbuddies.nl, justathought.agency, lazygenius.nl, cowcierge.nl, voicelabs.nl | 1, in beide bronnen | ai telefonist |
| forgexe.nl, n8nsolutions.nl | 1 | n8n specialist nederland |
| aiworktalent.nl, automationmatch.nl (platformen) | 2 elk | ai agent laten maken, wat kost een ai agent, n8n |
| siro.software | 1, in beide bronnen | wat kost een ai agent |

Geen enkel bureau is op meer dan drie van de zestien termen gezien. Dat is de kern van het concurrentiebeeld: breedte ontbreekt bij iedereen.

---

## 3. Profiel per concurrent

Twaalf uitgebreide profielen, daarna zes korte. Prijzen zijn overgenomen van de pagina's zelf, excl. btw voor zover vermeld.

### 3.1 NinA AI — nina-ai.nl (Amsterdam)

- **Positionering:** AI-partner voor organisaties van 10 tot 500 medewerkers die traint, adviseert en bouwt, rond een eigen "second brain"/CompanyOS-concept.
- **Gezien op:** ai agency nederland (S en D, twee URL's elk), n8n specialist nederland (D), ai agency amsterdam (S).
- **Belangrijke pagina's:** `/ai-implementatie`, `/kosten`, `/ai-besparing-berekenen`, `/n8n`, `/ai-agency-amsterdam`, `/ai-partnership`, `/ai-mkb`, `/ai-zelfscan`.
- **Contentstrategie:** grootste contentmachine van de onderzochte bureaus. Sitemap 491 URL's: 238 Engelstalig, 74 blog, 62 toolkit, 30 kennisbank, 11 sectoren, 10 cases, 8 benchmarks. Pillarpagina's zijn lang (`/ai-implementatie` 4.300 woorden, `/kosten` 3.600 woorden).
- **Zoekwoordclusters:** dienst (ai-implementatie, ai-consultancy, ai-strategie, ai-agents, ai-automatisering, ai-chatbot, n8n), afdeling (sales, marketing, HR, finance, operations, inkoop, klantenservice), sector (11 pagina's), kosten, stad (Amsterdam), begrippen, statistieken.
- **Architectuur:** platte root-URL's per dienst, mappen voor `/sectoren`, `/cases`, `/kennisbank`, `/blog`, `/toolkit`, `/benchmarks`. Volledige Engelse spiegel onder `/en` met hreflang.
- **Interne links:** homepage linkt naar 65 interne pagina's, waaronder alle dienst-, afdeling- en sectorpagina's. Elke pillar sluit af met "Verder lezen" en een kostenblok dat naar `/kosten` en het partnership verwijst.
- **Techniek:** Next.js, server-rendered. Schema: Organization, ProfessionalService, OfferCatalog met 12 Service/Offer, FAQPage op vrijwel elke pagina, BreadcrumbList, Service met UnitPriceSpecification op dienstpagina's, Article met auteur op kennispagina's. `llms.txt` aanwezig.
- **Bewijs:** tien cases met benoemde organisaties en uren-per-maand-cijfers; eigen claims "160+ organisaties" en "100+ workshops".
- **Autoriteit:** oprichter met eigen profielpagina, podium- en workshopachtergrond, team van "10+ specialisten", vestiging op een bekende Amsterdamse campus, vacaturepagina's.
- **Conversie:** kennismaking als hoofd-CTA; lezing of workshop als lichte instap; rekenhulp met vijf schuifregelaars (`/ai-besparing-berekenen`), zelfscan. Volledige prijstransparantie: Deep Dive € 6.000, partnership € 4.500 tot € 12.000 per maand (minimaal 12 maanden), uurtarief € 150, onderhoud vanaf € 245 per maand. Geen losse projecten te koop.

### 3.2 SPAIK — spaik.io

- **Positionering:** AI-implementatie en -adoptie voor organisaties vanaf 50 mensen, met de eigen medewerkers aan het stuur; eerste proces in vier weken.
- **Gezien op:** ai implementatie mkb (S), ai implementatiepartner (D, Engelstalige koopgids).
- **Belangrijke pagina's:** `/ai-implementatie-mkb`, `/diensten/kickstart`, `/ai-discovery`, `/cases/*`, `/feiten`, `/editorial`.
- **Contentstrategie:** klein en gericht. Sitemap 52 URL's: 15 blog, 6 diensten, 5 cases. Opvallend: een koopgids "beste AI-implementatiebureaus" met een sectie over wanneer ze níet de juiste keuze zijn.
- **Zoekwoordclusters:** ai implementatie mkb, kickstart, adoptie, hackathon, sectorblogs (woningcorporatie, orderverwerking).
- **Architectuur:** `/diensten/<dienst>`, `/cases/<klant>`, `/blog`. Engelse versie met hreflang.
- **Interne links:** landingspagina verwijst naar twee cases met cijfers en door naar het vaste instapproduct.
- **Techniek:** Next.js, server-rendered. Schema: Organization, Service met Offer, FAQPage, BreadcrumbList, SpeakableSpecification. `llms.txt` aanwezig. Eigen pagina's met feiten en redactionele uitgangspunten (E-E-A-T-signaal).
- **Bewijs:** vijf cases met grote namen (verzekeraar, woningcorporatie, industrie) en een CEO-citaat boven de vouw.
- **Autoriteit:** oprichter met naam en foto als aanspreekpunt, teamblok, whitepaper.
- **Conversie:** "plan een gesprek met de oprichter", AI Discovery van 15 minuten als zelfbediening, rekenhulp op de Kickstart-pagina. Vaste prijzen: Kickstart € 16.500 (4 weken), strategiesessie € 7.500, adoptie € 17.500 per maand.

### 3.3 Potentify — potentify.nl

- **Positionering:** AI-partner voor het mkb die bij het merk begint; coachen, bouwen en beheren.
- **Gezien op:** ai implementatie mkb (S, eerste resultaat), ai automatisering bureau mkb (S).
- **Belangrijke pagina's:** `/blog/ai-implementatie-mkb`, `/ai-automatisering-mkb`, `/ai-scan-mkb`, `/ai-strategie-mkb`, `/ai-implementatie-begeleiding`, `/demo`.
- **Contentstrategie:** 54 URL's, waarvan 24 blog en 7 cases. Elk artikel volgt hetzelfde stramien: definitie, kosten, stappen, valkuilen, FAQ, auteursblok.
- **Zoekwoordclusters:** steeds met "mkb" in de URL en title (ai scan mkb, ai strategie mkb, ai implementatie mkb, ai beleid mkb, offerte maken).
- **Architectuur:** root-landingspagina's per "…-mkb"-term, `/blog`, `/cases`.
- **Interne links:** elk artikel eindigt met een blok naar de AI-scan; de homepage toont vier artikelen.
- **Techniek:** Astro, statisch. Schema: ProfessionalService, Article met Person, FAQPage, BreadcrumbList, VideoObject. `llms.txt` aanwezig.
- **Bewijs:** zeven cases, hoofdcase met urenreductie (370 naar 230 uur).
- **Autoriteit:** auteur met naam bij elk artikel, datum "bijgewerkt".
- **Conversie:** betaalde AI-scan vanaf € 500 als instap, bouwen vanaf € 2.500, beheer vanaf € 500 per maand; interactieve demo; kennismaking.

### 3.4 Crux Digits — cruxdigits.nl (Utrecht)

- **Positionering:** boutique AI-consultancy en engineeringpartner met vaste prijzen per stap en nadruk op EU AI Act.
- **Gezien op:** ai consultancy mkb (S), kosten ai automatisering mkb (S); daarnaast genoemd in een artikel op consultancy.nl en in meerdere lijstpagina's.
- **Belangrijke pagina's:** `/nl/ai-implementatiepartner/`, `/nl/ai-consultant-mkb/`, `/nl/pricing/`, `/nl/procesautomatisering/`, `/nl/ai-voor-mkb/`, `/nl/ai-per-provincie/`, `/nl/subsidiecheck/`.
- **Contentstrategie:** programmatisch en breed. Sitemap 1.316 URL's: 600 onder `/nl`, 393 blog, 30 "wat-is", 22 sectoren, 13 cases. Veel pagina's zijn vertaalde Engelstalige varianten.
- **Zoekwoordclusters:** dienst, sector (22), provincie/stad, begrippen ("wat is"), kosten, AI Act, subsidie, vergelijkingen ("best AI consultants Netherlands").
- **Architectuur:** `/nl/<dienst>/`, `/nl/industries/<sector>/`, `/nl/services/<discipline>/`, `/nl/case-studies/`, `/nl/blog/`, `/nl/wat-is/`. Tweetalig met hreflang.
- **Interne links:** megamenu met zes oplossingen en alle sectoren; homepage linkt naar 88 interne pagina's; blok "verken op onderwerp".
- **Techniek:** Astro, statisch. Zeer uitgebreide schema: ProfessionalService, OfferCatalog met 11 diensten, 26 DefinedTerm, FAQPage, Article, BreadcrumbList, VideoObject, PriceSpecification. `llms.txt` aanwezig.
- **Bewijs:** dertien cases, deels uitgewerkt, deels "toepassing"; veel computer vision en voorspelmodellen, weinig mkb-kantoorwerk.
- **Autoriteit:** één vaste expert als gezicht, partnership met een consultancybureau, vermelding in vakmedia.
- **Conversie:** gratis consult; vier zelfbedieningstools (scan, subsidiecheck, AI Act-risicochecker, AI-geletterdheidscheck). Vaste prijzen: audit € 2.500, MVP € 20.000, productie vanaf € 50.000. De pagina over de implementatiepartner benoemt expliciet wie eigenaar is van code en model.

### 3.5 Nexus AI — nexus-ai.nl

- **Positionering:** procesautomatisering en AI voor bedrijven; werkend concept binnen een week, vaste prijs.
- **Gezien op:** ai consultancy mkb (S), ai agent laten maken (S, via een artikel).
- **Belangrijke pagina's:** `/diensten/ai-consultancy`, `/diensten/ai-telefonist`, `/diensten/ai-agents`, `/diensten/api-koppeling`, `/diensten/kpi-dashboard`, `/quickscan`, `/insights/ai-agent-bouwen`.
- **Contentstrategie:** 45 URL's: 17 diensten, 15 artikelen, 4 cases. Dienstpagina's rond de 1.000 tot 1.300 woorden.
- **Zoekwoordclusters:** vrijwel hetzelfde dienstenpalet als Lead Velocity: procesautomatisering, AI-agents, AI-telefonist, API-koppelingen, dashboards, app- en webontwikkeling, AI-training.
- **Architectuur:** `/diensten/<slug>`, `/case-studies/<slug>`, `/insights/<slug>`.
- **Interne links:** elke dienstpagina eindigt met hetzelfde quickscan-blok; cases staan op de dienstpagina's.
- **Techniek:** Framer (server-HTML bevat de tekst). Schema: Organization, LocalBusiness, Service, FAQPage en BreadcrumbList op dienstpagina's. `llms.txt` aanwezig.
- **Bewijs:** vier cases met cijfers (onder meer 20 procent hogere conversie, 38 uur), eigen claim "gemiddeld 45 procent tijdsbesparing".
- **Autoriteit:** twee personen in de structured data, KvK in de footer.
- **Conversie:** gratis quickscan (10 minuten, rapport binnen 24 uur), kennismaking, een "probeer het zelf"-onderdeel op de telefonistpagina (werking niet getest). Instapprijzen: dagdeel vanaf € 300, adviestraject vanaf € 750.

### 3.6 The AI Agency — theaiagency.nl (Utrecht)

- **Positionering:** AI agency die "AI-infrastructuur" in processen bouwt, met een eigen volwassenheidsmodel in vijf lagen.
- **Gezien op:** ai agent laten maken (S), ai agency nederland (Instagram-profiel in S en D).
- **Belangrijke pagina's:** `/ai-agent-laten-maken`, `/wat-kost-ai-implementatie`, `/wat-kost-een-ai-workflow`, `/roi`, `/scan`, `/ai-implementatie`, `/beste-ai-agency-voor-bedrijven`, `/ai-agency-utrecht`.
- **Contentstrategie:** 403 URL's: 208 root-landingspagina's, 169 blogs, 7 kennisbank, 6 diensten, 4 cases, plus een aparte Dubai-sectie. Sterk vraaggedreven: kosten, vergelijkingen (agent tegenover chatbot, agency tegenover freelancer), "waarom mislukken projecten".
- **Zoekwoordclusters:** "ai agency" in alle varianten, koopvragen, afdelingsautomatisering (sales, marketing, HR, finance, klantenservice), AI Act, stad.
- **Architectuur:** platte root voor zoektermpagina's, `/diensten/<afdeling>-automatisering`, `/blogs`, `/kennisbank`, `/tools`.
- **Interne links:** homepage bevat een lange uitlegsectie over wat een AI agency is, met links naar de koopvraagpagina's; 42 interne links.
- **Techniek:** Next.js. Schema: ProfessionalService, FAQPage, HowTo, Article, Service, BreadcrumbList. `llms.txt` aanwezig.
- **Bewijs:** een caseoverzicht met ruim tien vermeldingen, waarvan het merendeel trainingen, lezingen en strategiesessies bij bekende namen; enkele gebouwde systemen (WhatsApp-afsprakenplanner, aanvraag-tot-order).
- **Autoriteit:** teamblok, partnerpagina, bekende klantnamen uit bouw en verzekeringen.
- **Conversie:** kennismaking, gratis scan, ROI-calculator (`/roi`, 2.600 woorden met onderbouwing uit onderzoek). Prijsranges in tekst (workflow € 5.000 tot € 15.000, discovery € 2.500 tot € 5.000), geen pakketten.

### 3.7 AIbureau — aibureau.nl

- **Positionering:** slimmer werken met AI; kansenonderzoek, procesautomatisering, trainingen en websites.
- **Gezien op:** ai implementatiepartner (D), bedrijfsprocessen automatiseren met ai (D).
- **Belangrijke pagina's:** `/ai-implementatie-bureau/`, `/processen-automatiseren-met-ai/`, `/ai-kansenonderzoek/`, `/ai-consultancy/`, `/klantportaal-laten-maken/`.
- **Contentstrategie:** 95 URL's; kennisbank met veel tool-uitleg (ChatGPT- en Claude-functies) en "laten maken"-artikelen met kosten en stappenplan.
- **Zoekwoordclusters:** exact-match domeinnaam, implementatiebureau, kansenonderzoek, tool-howto's, klantportaal.
- **Architectuur:** platte root, kennisbank met categorieën, sprekerspagina's (16).
- **Techniek:** WordPress-achtige opbouw (generator-tag meldt Wix; niet eenduidig). Schema beperkt: Organization, WebPage, Article/BlogPosting; geen FAQPage in JSON-LD ondanks FAQ-secties. Geen `llms.txt`.
- **Bewijs:** nauwelijks cases op de homepage.
- **Autoriteit:** auteur met naam, sprekersprofiel.
- **Conversie:** afspraak, download (vijf succesfactoren) als leadmagnet. Prijzen in artikelen: kansenonderzoek € 2.495, implementatie € 10.000 tot € 35.000, agent vanaf € 2.999 plus € 99 per maand.

### 3.8 Ploko — ploko.nl (Alphen aan den Rijn)

- **Positionering:** marketing- en webbureau dat een volledig AI-bureaucluster heeft toegevoegd.
- **Gezien op:** ai consultancy mkb (S), b2b leadgeneratie ai (D).
- **Belangrijke pagina's:** `/ai-bureau/ai-consultancy/`, `/ai-bureau/ai-implementatie/`, `/ai-bureau/bedrijfsprocessen-automatiseren/`, `/ai-oplossingen/ai-agents/`, `/software-ontwikkeling/api-koppelingen/`.
- **Contentstrategie:** grootste volume: 2.987 URL's, waarvan circa 2.000 vertalingen (Engels en Italiaans), 326 kennisbank, tientallen pagina's per dienstcluster.
- **Zoekwoordclusters:** hub-en-spoke per dienst (ai-bureau met tien subpagina's: consultant, consultancy, specialist, strategie, implementatie, audit, kansenonderzoek, workshop, training, processen), frameworkpagina's (CrewAI en andere), webdesign, SEO, Ads.
- **Architectuur:** `/ai-bureau/<sub>/`, `/ai-oplossingen/<sub>/`, `/kennisbank/`, `/project/`. Elke subpagina legt uit hoe ze zich tot de zusterpagina's verhoudt (voorkomt kannibalisatie).
- **Techniek:** WordPress met Elementor. Zeer zware schema: 24 LocalBusiness, 23 Review met Rating, 25 Person, FAQPage, Service, Speakable op één dienstpagina.
- **Bewijs:** klantreviews op elke pagina, projectenportfolio (vooral websites en marketing).
- **Autoriteit:** reviews, certificering in structured data, partnerpagina.
- **Conversie:** gratis groeigesprek, offerte aanvragen, bellen. Pakketprijzen: implementatie € 997, € 2.997, € 4.997; beheer € 197 tot € 497 per maand.

### 3.9 IT Live — itlive.nl

- **Positionering:** websites, hosting en AI-assistenten voor vakmensen en mkb uit één hand, tegen lage vaste maandprijzen.
- **Gezien op:** ai telefonist (eerste resultaat in S en D).
- **Belangrijke pagina's:** `/spraakassistent`, `/chatbot`, `/whatsapp`, `/prijzen/`, `/aeo-scan/`, `/gratis-tools/`.
- **Contentstrategie:** programmatisch per branche en plaats: 970 URL's, waarvan 478 onder `/diensten` (dienst × branche), 100 brancheplannen, 88 blogs, 38 kennisbank, 21 gratis tools.
- **Zoekwoordclusters:** AI-telefoonassistent, chatbot, WhatsApp, website laten maken per stad, branchepagina's (installateur, loodgieter, garage en dergelijke).
- **Architectuur:** `/diensten/<branche>/`, losse productpagina's in de root, zes talen met hreflang.
- **Interne links:** homepage met 121 interne links; productpagina's kruisverwijzen ("combineer met", "gerelateerde diensten").
- **Techniek:** server-rendered, stack niet herkend. Schema op `/spraakassistent`: SoftwareApplication met Offer, FAQPage, VideoObject, BreadcrumbList, Service. `llms.txt` aanwezig. Pagina telt 4.350 woorden.
- **Bewijs:** projectvoorbeelden, audiofragmenten van de assistent.
- **Autoriteit:** vast telefoonnummer, eigenaar met naam als aanspreekpunt.
- **Conversie:** bellen, WhatsApp, terugbelverzoek, meeluisterdemo. Productprijzen: telefonie vanaf € 99 per maand inclusief 500 minuten, chatbot vanaf € 29 per maand.

### 3.10 Just a Thought — justathought.agency (Rotterdam)

- **Positionering:** eenmanszaak voor websites, AI-oplossingen en marketing voor lokale ondernemers.
- **Gezien op:** ai telefonist (S en D).
- **Belangrijke pagina's:** `/oplossingen/ai-telefoon-receptionist`, `/oplossingen/ai-chat-whatsapp-assistent`, `/oplossingen/automatische-offertes-administratie`, `/oplossingen/live-dashboard`, `/oplossingen/crm-salesproces`.
- **Contentstrategie:** slechts 31 URL's (13 oplossingen, 8 blogs, 3 cases) en toch zichtbaar op een commerciële term. Elke oplossingspagina heeft dezelfde opbouw: herkenning, vier stappen, praktijkvoorbeeld, rekenhulp, verwante oplossingen.
- **Techniek:** server-rendered, licht (38 kB HTML). Schema: Service met plaatsen, FAQPage, BreadcrumbList, ProfessionalService.
- **Conversie:** rekenhulp met zes schuifregelaars op de oplossingspagina, formulier met budgetindicatie, terugbelverzoek, WhatsApp.
- **Les:** een kleine site met een strak sjabloon per oplossing en een rekenhulp kan op een commerciële AI-term meedoen. Dit is het meest vergelijkbare formaat met de tien dienstpagina's van Lead Velocity.

### 3.11 Forgexe — forgexe.nl

- **Positionering:** "AI-medewerkers" voor het Nederlandse mkb: leads, processen en rapportages.
- **Gezien op:** n8n specialist nederland (D).
- **Belangrijke pagina's:** `/n8n-specialist`, `/leadgeneratie-automatiseren`, `/ai-agent-laten-bouwen`, `/wat-kost-ai-automatisering`, `/factuurverwerking-automatiseren`, `/email-automatiseren`, `/pricing`, `/branche-technische-groothandel`, `/branche-maakindustrie`.
- **Contentstrategie:** 66 URL's, alles in de root. Mix van dienst-, proces-, branche-, stad- en kostenpagina's.
- **Zoekwoordclusters:** overlapt sterk met Lead Velocity: leadgeneratie automatiseren, technische groothandel, maakindustrie, zakelijke dienstverlening, n8n, rapportage.
- **Techniek:** Webflow-kenmerken. Schema: Organization, ProfessionalService, Service met Offer en UnitPriceSpecification, FAQPage, BreadcrumbList. `llms.txt` aanwezig.
- **Bewijs:** zes cases met klantnaam in de URL, testimonialblok.
- **Conversie:** gratis bedrijfsscan als meerstapsformulier (medewerkers, branche, uitdaging, tools, snelheid), scan op locatie voor de maakindustrie. Abonnementen € 500 en € 1.200 per maand zonder setup, of eenmalig project vanaf € 9.500 waarbij de klant eigenaar wordt.

### 3.12 Webfusion — web-fusion.nl (Heerlen)

- **Positionering:** automatiseert terugkerend werk met AI op de eigen gegevens van de klant; "niets de deur uit zonder akkoord".
- **Gezien op:** bedrijfsprocessen automatiseren met ai (D), wat kost ai implementatie (D), kosten ai automatisering mkb (S).
- **Belangrijke pagina's:** `/kennisbank/wat-kost-ai-inzetten-mkb/`, `/kennisbank/wat-kost-een-ai-chatbot/`, `/ai-procesautomatisering/`, `/ai-chatbot-installeren/`.
- **Contentstrategie:** 85 URL's waarvan 72 kennisbank. Rankt met kennisartikelen, niet met dienstpagina's. Kostenartikel: vier kostenposten, drie scenario's, verborgen kosten, FAQ; opvallend genoeg zonder eurobedragen in de tekst.
- **Techniek:** server-rendered, licht. Schema: LocalBusiness, Service, Article, FAQPage, BreadcrumbList. `llms.txt` aanwezig.
- **Bewijs:** beperkt (probleem, oplossing, resultaat in één blok).
- **Conversie:** gratis adviesgesprek met de eigenaar.
- **Les:** de boodschap is inhoudelijk bijna gelijk aan "AI doet het voorwerk, je team beslist". Die positionering is dus niet uniek op zichzelf; het bewijs erachter moet het verschil maken.

### 3.13 Korte profielen

| Domein | Gezien op | Wat opvalt |
|---|---|---|
| khairos.ai | bedrijfsprocessen automatiseren met ai (D), kosten ai automatisering mkb (S) | Engelstalige site voor Nederlands mkb; 167 blogs; elf cases met omzetcijfers; AI Act-boetecalculator als tool. |
| n8nsolutions.nl | n8n specialist nederland (D, eerste resultaat) | Nichesite van 55 URL's volledig rond één technologie: diensten, 12 integratiepagina's, vergelijkingen (n8n tegenover Zapier, Make, Power Automate), kostenpagina. Laat zien dat een technologiecluster met vergelijkingspagina's werkt. |
| lazygenius.nl | ai telefonist (S en D) | Productsite: vanaf € 149 per maand, 14 dagen gratis; rekentool voor gemiste telefoontjes; negen branchepagina's onder `/voor/`; synoniemenpagina's (telefoniste uitbesteden, virtuele receptionist, antwoordservice kosten). |
| botbuddies.nl | ai telefonist (S en D) | Rankt met een kennisbankartikel; 40 kennisbankpagina's; AI-scan en "AI-ready test". |
| greencreatives.nl | ai agency amsterdam (S) | Web- en AI-bureau met stadspagina (adres in de title), 82 blogs, 37 projecten, prijsranges in de FAQ (chatbot vanaf € 3.000, agent vanaf € 5.000, procesautomatisering vanaf € 15.000). |
| aiwo.nl | ai bureau amsterdam (S en D, met de over-ons-pagina) | Amsterdams bureau voor bedrijven van 5 tot 50 mensen. De homepage is een client-rendered SPA: de server-HTML bevat tien woorden. Rankt desondanks op de stadsterm, wat aangeeft hoe zwak de concurrentie daar is. |
| softwarevrienden.nl | whatsapp chatbot bedrijf laten bouwen (S) | Softwarebureau met een "laten maken"-pagina van 2.900 woorden, 11 FAQ's, prijsindicaties (agent met kennisbank rond € 7.500, uitgebreid € 15.000 tot € 40.000) en een kostencalculator voor softwareprojecten; 313 technologiepagina's. |
| perpetuum.agency | ai implementatiepartner (D) | Amsterdams AI-bureau, kleine site (30 URL's), cases bij een grootbank; vooral training en "Company OS". |

Platformen die als concurrent in de SERP staan maar geen bureau zijn: **aiworktalent.nl** en **automationmatch.nl** (marktplaatsen voor AI-specialisten, respectievelijk 195 blogs en gidsen op koopvragen zoals "wat kost een AI-agent" en "n8n-expert inhuren").

---

## 4. Wie domineert de informatieve resultaten

De verwachte grote kennissites (KVK, Frankwatching, MKB Servicedesk) zijn **in geen van de opgehaalde resultaatpagina's gezien**. Wat wel domineert:

| Type | Domeinen | Op welke termen |
|---|---|---|
| Lijst- en vergelijkingspagina's | aisuperior.com, sortlist.nl/.com, wadline.com, askgalore.com, reverbico.com, serviceform.com, flypix.ai, themanifest.com, aiagencies.eu, mobian.studio, winvent.nl, marketingxperts.nl, goudengids.nl | ai agency nederland, ai bureau amsterdam, ai implementatiepartner, ai leadgeneratie b2b bureau |
| Softwareleveranciers | trengo.com, cm.com, pipedrive.com, oneflow.com, offorte.com, clickup.com, salesforce.com, teamleader.eu, sleekflow.io, quickchat.ai, freshworks.com, retellai.com, leadinfo.com, prompts.ai | whatsapp chatbot, offertes automatiseren, b2b leadgeneratie ai, bedrijfsprocessen automatiseren |
| Media en vakpers | bnr.nl, consultancy.nl, emerce.nl, computable.nl, ondernemersbelang.nl, linkmagazine.nl, vraagenaanbod.nl, dutchitleaders.nl, ziptone.nl, nieuws.marketing | procesautomatisering mkb, ai implementatie mkb, ai consultancy mkb |
| Video en marktplaatsen | youtube.com (op ten minste 7 van de 16 termen), bol.com, nl.fiverr.com, freelancer.nl | breed |
| Engelstalige blogs | saizul.com, eclipxia.com, wizeb.com, bardeen.ai, reply.io, warmly.ai en vergelijkbare | wat kost een ai agent, wat kost ai implementatie, b2b leadgeneratie ai, whatsapp chatbot laten maken |
| Advies- en accountantskantoren | bakertilly.nl, capgemini.com, lcgconsulting.com | ai consultancy mkb, bedrijfsprocessen automatiseren |

Twee waarnemingen die ertoe doen:

1. Op "procesautomatisering mkb" staat in beide bronnen vooral verouderde vakpers (2023–2025) en geen enkel bureau met een actuele, sterke pagina.
2. Op de kostenvragen en op "b2b leadgeneratie ai" vult Google de Nederlandse SERP aan met Engelstalige pagina's. Dat wijst op een tekort aan goede Nederlandstalige pagina's voor die intentie.

---

## 5. Interactieve tools bij concurrenten

| Concurrent | Tool | Vorm |
|---|---|---|
| nina-ai.nl | AI-besparing berekenen | Vijf schuifregelaars, drie scenario's, koppelt uitkomst aan pakket |
| nina-ai.nl | Kostenoverzicht met rekenvoorbeeld; AI-zelfscan; benchmarks | Schuifregelaars; vragenlijst; dataset |
| theaiagency.nl | ROI-calculator; AI-volwassenheidsscan | Rekenmodel per laag met bronvermelding; vragenlijst |
| cruxdigits.nl | Scan, subsidiecheck, AI Act-risicochecker, AI-geletterdheidscheck | Vier losse checks |
| spaik.io | AI Discovery (15 minuten); rekenhulp bij de Kickstart | Intake zonder gesprek; keuzeknoppen voor uurloon en uren |
| nexus-ai.nl | Gratis quickscan; "probeer het zelf" bij de telefonist | Formulier met rapport binnen 24 uur; demo (niet getest) |
| forgexe.nl | Gratis bedrijfsscan | Meerstapsformulier met rapport per mail |
| justathought.agency | Rekenhulp per oplossing | Zes schuifregelaars |
| lazygenius.nl | Rekentool gemiste telefoontjes | Calculator |
| itlive.nl | AEO-scan; map met gratis tools; meeluisterfragmenten | Scan; diverse; audio |
| khairos.ai | AI Act-boetecalculator | Calculator |
| botbuddies.nl | AI-scan; AI-ready test | Vragenlijsten |
| softwarevrienden.nl | Kosten berekenen softwareproject | Calculator |
| potentify.nl | Demo; betaalde AI-scan | Interactieve demo; dienst vanaf € 500 |
| sdk.enterprises | AI-kostencalculator | Rankt zelf op "wat kost ai implementatie" (S) |

Dertien van de twintig geprofileerde bureaus hebben een rekenhulp of scan. Het is de standaard, geen onderscheid meer. Een rekenhulp die zelf rankt (zoals bij sdk.enterprises en nina-ai.nl) heeft een eigen URL, een eigen title met "berekenen" of "calculator" en uitleg van de formule eronder.

---

## 6. Conclusies

### 6.1 Waar concurrenten sterker zijn

1. **Prijstransparantie.** Bijna elke zichtbare concurrent noemt bedragen op de pagina en vaak in de title of meta description (SPAIK € 16.500, Crux Digits € 2.500/€ 20.000/€ 50.000, NinA € 4.500 per maand, IT Live € 99 per maand, Forgexe € 500 per maand, Ploko € 997). Lead Velocity toont alleen twee vanaf-ankers op `/prijzen` en bewust geen prijzen op dienstpagina's. Op kostenvragen is ranken zonder bedragen op de pagina onwaarschijnlijk; vrijwel alle Nederlandse kostenpagina's in de resultaten noemen bedragen in de snippet of op de pagina (uitzondering: Webfusion).
2. **Contentvolume en clusterbreedte.** NinA (491 URL's), The AI Agency (403), Crux Digits (1.316), Ploko (2.987) en IT Live (970) hebben per dienst een pillar plus afdelings-, sector-, stad-, kosten- en begrippenpagina's. Lead Velocity heeft tien dienstpagina's, vier oplossingspagina's en één artikel dat op noindex staat.
3. **Structured data.** FAQPage staat bij vrijwel elke concurrent op elke landingspagina; daarnaast Service met Offer en prijs, BreadcrumbList, Article met auteur, HowTo. Of Lead Velocity hier gelijk op staat is in deze analyse niet gemeten.
4. **Zichtbare mensen.** De meeste concurrenten zetten een oprichter met naam, foto en profielpagina neer en gebruiken Person-schema en auteursblokken. Lead Velocity kiest bewust voor geen namen. Dat is een strategische keuze met een prijs in vertrouwenssignalen; het moet worden gecompenseerd met wat wel kan: cases met klantnaam, adres, werkwijze, redactionele verantwoording.
5. **Zelfbedieningstools.** Zie §5.
6. **Meertaligheid.** NinA, SPAIK, Crux Digits, The AI Agency, Ploko en IT Live hebben een Engelse versie met hreflang en vangen daarmee Engelstalige zoekopdrachten in Nederland af ("ai agency netherlands", "ai agency amsterdam").
7. **`llms.txt` en vindbaarheid in AI-antwoorden.** Twaalf van de twintig geprofileerde bureaus hebben een `llms.txt` (detectie bij benadering); SPAIK heeft aparte feiten- en redactiepagina's. Lead Velocity heeft `llms.txt` al.

### 6.2 Onderwerpen die concurrenten slecht afdekken

1. **B2B-leadgeneratie en AI-outreach als dienst.** De SERP voor "b2b leadgeneratie ai" bestaat uit Engelstalige toolblogs en softwareleveranciers. De Nederlandse bureaus die verschijnen zijn marketingbureaus (Ads, LinkedIn). Geen enkel resultaat beschrijft een gebouwd outreachsysteem met cijfers over campagnes en landen.
2. **Offertes automatiseren als maatwerk.** De SERP is van offertesoftware (Pipedrive, Oneflow, Offorte) en YouTube. Slechts twee kleine bureaupagina's (Voortware, Marketing Mike), beide gericht op installateurs.
3. **Procesautomatisering mkb.** Verouderde vakpers en één RPA-aanbieder. Geen actuele dienstpagina van een AI-bureau in beide bronnen.
4. **WhatsApp-assistent laten maken.** De exacte term levert via beide bronnen vooral Engelstalige en toolpagina's op; Nederlandse bureaupagina's verschijnen pas op een langere variant. Geen van de gevonden pagina's behandelt werving of kandidaatcontact via WhatsApp.
5. **Kosten in het middensegment.** Kostenpagina's gaan over tokens en abonnementen (laag) of over trajecten vanaf € 16.500 tot € 60.000 per jaar (hoog). Het segment "één proces, vaste prijs onder de € 10.000 plus beheer" wordt alleen door kleine eenpitters bediend.
6. **Eigendom van code en data.** Slechts drie concurrenten benoemen het expliciet (Crux Digits, Forgexe bij het eenmalige project, n8n Solutions). Niemand heeft er een eigen pagina over. NinA verkoopt bewust géén losse build; SPAIK en NinA werken met maandverplichtingen.
7. **Maatwerkplatformen (CRM, ATS, klantportaal) in combinatie met AI.** Alleen softwarebureaus (Softwarevrienden) en één kennisartikel (AIbureau, klantportaal laten maken). AI-bureaus bieden het niet aan.
8. **Recruitmentsoftware en sales op een ATS.** Niet gezien in enige SERP of op enige concurrentsite, behalve een sectorpagina "uitzend en detachering" bij NinA en "recruitment" bij Crux Digits.
9. **Voice agents voor meer dan de receptie.** De SERP "ai telefonist" is van abonnementsproducten van € 99 tot € 149 per maand. Maatwerk-voice (uitgaand bellen, kwalificatie, koppeling met CRM of ATS) komt nauwelijks voor.

### 6.3 Onderbediende zoekintenties

| Intentie | Wat er nu staat | Wat ontbreekt |
|---|---|---|
| "Wat kost het om één proces te laten automatiseren?" | Engelstalige gidsen, tokenuitleg, abonnementsprijzen | Nederlandstalige pagina met een vaste prijs per type project en wat daar wel en niet in zit |
| "AI-bureau of zelf doen of freelancer?" | Eén pagina bij The AI Agency, marktplaatsgidsen | Eerlijke keuzehulp met een "wanneer wij niet passen"-sectie (SPAIK doet dit, voor 50+ organisaties) |
| "AI-telefonist: abonnement of maatwerk?" | Productpagina's | Vergelijking product tegenover gebouwde voice agent, met wanneer welke past |
| "B2B-leads met AI: tool of laten bouwen?" | Toollijsten | Nederlandstalige uitleg van een outreachsysteem met echte aantallen |
| "Wie is eigenaar van mijn AI-systeem?" | Losse zinnen | Een pagina over eigendom, overdracht, exit en hosting |
| "AI-bureau Amsterdam" voor mkb-automatisering | Lijstpagina's, creatieve AI-bureaus, één SPA | Een stadspagina met adres, cases en diensten van een bureau dat processen bouwt |
| "Offerteproces automatiseren in groothandel of maatwerk" | Offertesoftware | Proces- en branchepagina met voorbeeld |

### 6.4 Waar Lead Velocity geloofwaardig verschilt

1. **Dome Auctions: meer dan 200 outreachcampagnes in 40 landen.** Geen enkele gevonden concurrent heeft een leadgeneratiecase van die schaal. Dit is het sterkste bewijs voor het zwakst bezette cluster (§6.2 punt 1).
2. **Upply Jobs: saleslaag op Bullhorn.** Recruitment met AI komt bij concurrenten alleen als sectorpagina zonder case voor.
3. **Eigen platformen (Oozy, Hey Nilo, TourDex).** Concurrenten met eigen producten zijn abonnementsaanbieders (telefonie, chatbot) of marketingbureaus met een plug-in. "Wij draaien zelf op wat we bouwen" is alleen bij BotBuddies als claim gezien.
4. **Voice agents als maatwerk.** De telefonist-SERP is een prijsvechtersmarkt; maatwerk met koppelingen is daar afwezig.
5. **Klant is eigenaar van code en data, zonder abonnementsverplichting.** Staat haaks op het model van de twee meest zichtbare Amsterdamse en landelijke spelers (maandcontracten van minimaal zes tot twaalf maanden).
6. **Vaste prijs in het middensegment** (vanaf-ankers uit `pricing.ts`) met gratis gesprek en gratis plan. Concurrenten vragen € 500 tot € 7.500 voor de eerste scan of sessie, of bieden een gratis scan als leadmagnet zonder plan.
7. **Breedte in één bureau:** agents, voice, WhatsApp, outreach, dashboards, koppelingen en maatwerkplatformen. Alleen Nexus AI en Forgexe hebben een vergelijkbaar palet, beide met minder zwaar bewijs.

Wat **niet** onderscheidend is: de belofte "AI doet het voorwerk, het team beslist". Minstens vier concurrenten zeggen inhoudelijk hetzelfde (Webfusion, Potentify, Smarter Solution in de SERP-snippet, NinA met "mens in de lus"). De tagline werkt als merk, niet als zoekargument.

### 6.5 Realistische kansen: pagina's en content

Gerangschikt op verhouding tussen zwakte van de SERP en sterkte van het eigen bewijs.

| # | Kans | Vorm | Waarom haalbaar |
|---|---|---|---|
| 1 | B2B-leadgeneratie met AI / AI-outreach laten bouwen | Bestaande dienstpagina uitbouwen tot pillar, met de Dome-case als ruggengraat, plus een artikel "tool of laten bouwen" | SERP bestaat uit Engelstalige toolblogs; niemand heeft vergelijkbaar bewijs |
| 2 | Kostenpagina's: "wat kost een AI-agent", "wat kost AI-implementatie", "wat kost procesautomatisering" | Artikelen onder `/inzichten` (nu noindex) met de vanaf-ankers uit `pricing.ts`, kostenopbouw en rekenvoorbeeld | Google vult aan met Engelstalig; Nederlandstalig middensegment ontbreekt. **Vereist een besluit:** de huidige regel "geen prijzen op dienstpagina's" kan blijven als de bedragen op kennispagina's en `/prijzen` staan |
| 3 | Offertes automatiseren | Dienst- of procespagina plus branchevariant (groothandel, maatwerk en montage sluiten aan op de bestaande doelgroeppagina's) | SERP is van softwareleveranciers; sluit aan op procesfamilie "aanvragen en dossiers" |
| 4 | Procesautomatisering mkb | Dienstpagina aanscherpen op exact deze term | Beide bronnen tonen verouderde vakpers, geen bureau |
| 5 | AI-telefonist: maatwerk tegenover abonnement | Vergelijkingsartikel plus de bestaande dienstpagina, met een beluisterbaar voorbeeld | Productaanbieders domineren; maatwerkhoek is leeg. Niet proberen de € 99-aanbieders op prijs te verslaan |
| 6 | WhatsApp-assistent laten maken (incl. werving) | Dienstpagina met de wervingsinvalshoek en Hey Nilo als eigen product | Exacte term is zwak bezet; wervingsinvalshoek is bij niemand gezien |
| 7 | AI-bureau Amsterdam | Eén lokale pagina met adres (Dynamostraat 44), diensten en cases; LocalBusiness-schema | De stadsterm wordt bezet door lijsten, creatieve bureaus en een SPA zonder server-HTML |
| 8 | Eigendom van code en data | Eén pagina (of uitbreiding van `/veiligheid`) over eigendom, overdracht en hosting | Niemand heeft dit als pagina; sterk voor AI-antwoorden en als intern linkdoel |
| 9 | Keuzehulp "AI-bureau kiezen" met een eerlijke "wanneer wij niet passen" | Artikel | Bewezen formaat bij SPAIK en NinA; past bij de toon van Lead Velocity |
| 10 | Rekenhulp met eigen URL | Eén calculator ("wat kost dit werk nu per jaar"), met formule en aannames in tekst | Is de standaard geworden; zonder blijft de site achter. Alleen invoer van de bezoeker, geen beloofde besparing |
| 11 | n8n-specialist / technologiecluster | Alleen als n8n werkelijk in het aanbod zit: één pagina plus twee vergelijkingen | SERP D toont dat nichesites van 55 pagina's hier winnen; laag prioriteit naast 1–8 |
| 12 | Recruitmentsoftware / saleslaag op een ATS | Case-gedreven pagina rond Upply Jobs | Geen concurrentie gezien; zoekvolume niet gemeten |

Doorlopend voor alle pagina's:

- FAQPage, Service en BreadcrumbList in de structured data per dienstpagina (alle sterke concurrenten hebben dit).
- `/inzichten` uit noindex halen zodra er meer dan één onderbouwd artikel staat; zonder kennispagina's is ranken op informatieve en kostenvragen niet haalbaar.
- Vermelding in lijstpagina's nastreven (aisuperior.com, sortlist, wadline, serviceform, reverbico). Zij bezetten de "ai agency"- en "ai bureau"-termen die voor een bureau zelf nauwelijks te winnen zijn.
- Een Engelse versie is pas zinvol na de Nederlandse basis.

---

## 7. Niet geverifieerd of onzeker

- **Werkelijke Google-posities.** Twee scraperbronnen wijken sterk van elkaar af; er is geen handmatige controle in een browser vanuit Nederland gedaan. Voor "ai bureau" is geen bruikbare SERP verkregen.
- **Zoekvolumes en moeilijkheid** per term zijn in deze analyse niet opgehaald (zie `KEYWORD-RESEARCH.csv` voor zover daar aanwezig).
- **Backlinks, domeinautoriteit en verkeer:** niet inzichtelijk.
- **AI Overviews, advertenties, lokale pakketten en "mensen vragen ook":** niet vastgelegd; alleen organische resultaten.
- **Claims van concurrenten** (aantallen klanten, besparingen, omzetcijfers) zijn overgenomen als claim, niet gecontroleerd.
- **Stackherkenning** is heuristisch; bij aibureau.nl spreken de signalen elkaar tegen.
- **Werking van tools.** Calculators en scans zijn herkend aan schuifregelaars, formulieren en paginatitels in de HTML; ze zijn niet doorlopen.
- **Negende resultaat** voor "bedrijfsprocessen automatiseren met ai" (bron D) was afgekapt; toeschrijving aan theaiagency.nl is een vermoeden.
- **Structured data en techniek van leadvelocity.nl zelf** zijn hier niet gemeten; de vergelijking in §6.1 punt 3 is daarom eenzijdig.
- **WebSearch** is niet als derde bron gebruikt (alleen Amerikaanse resultaten beschikbaar).

---

## 8. Kosten van de meting

o11: 25 SERP-aanroepen via Serper (USD 0,025) en 16 via DataForSEO (USD 0,0224). Totaal circa **USD 0,05**, ruim binnen het budget van USD 2,00. Pagina's van concurrenten zijn rechtstreeks opgehaald, zonder kosten.
