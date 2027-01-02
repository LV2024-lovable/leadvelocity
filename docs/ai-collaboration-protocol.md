# Agent reviewprotocol

Deze openbare documentatie bevat uitsluitend generieke samenwerkingsafspraken. Vertrouwelijke strategie, datasets en resultaten staan buiten de openbare repository. Zie [AGENTS.md](../AGENTS.md) en [CLAUDE.md](../CLAUDE.md).

## Werkstroom

| Stap | Verantwoordelijk | Output |
|---|---|---|
| 1. Opdracht | Growth & Strategy | Issue met context, doel, scope, out-of-scope en toetsbare acceptatiecriteria |
| 2. Haalbaarheid | Engineering & Execution | Review van aannames, afhankelijkheden, risico's, herbruikbaarheid en concrete wijzigingen |
| 3. Uitvoering | Engineering & Execution | Branch, commits, werkelijk uitgevoerde tests, reviewbare PR |
| 4. Review | Technisch reviewer + Growth bij commerciële/UI-taken | PASS / CHANGES REQUIRED / BLOCKED met evidence en locatie |
| 5. Correctie | Engineering & Execution | fixes plus verwijzing naar de feedback, opnieuw testen |
| 6. Release | Eigenaar | expliciet akkoord, zo nodig checklist voor rollback |
| 7. Learnings | Growth & Strategy | Geaggregeerde uitkomsten in de bevoegde private omgeving; nieuwe taken indien onderbouwd |

### Gates

- De eigenaar keurt scope of een change in scope goed; ontbrekende cruciale informatie blokkeert uitvoering.
- Nieuwe opdracht = nieuwe Issue; PR linkt Issue. Statussen (voorgenomen; nog geen GitHub-labels, tot dan in de PR-tekst bijhouden): triage / ready / in-progress / review / changes-required / owner-approval / done / blocked.
- Een review geldt voor de specifieke head commit; bij inhoudelijke wijziging is herreview nodig. Controleer vlak vóór het plaatsen van een review of de head SHA nog dezelfde is als de bekeken commit; zo niet, vermeld dat de review over een oudere commit gaat of review opnieuw. Een reviewer keurt geen werk goed dat nog niet af is, en ook niet zijn eigen werk. GitHub-botreview of een afgehandelde taak staat niet gelijk aan toestemming voor release. Enige uitzondering: de merge-delegatie in AGENTS.md. Daar is een PASS van de Claude-review (zelfde model als de schrijvende agent, aparte run) een merge-voorwaarde voor de vaste lijst documentatiepaden in AGENTS.md; nooit voor regels, workflows of livegang.
- Maximaal twee automatische correctierondes, per Issue/PR. Daarna escaleren naar eigenaar; geen door botcomments veroorzaakte oneindige triggers. Idempotency per PR en head SHA voor de Claude-review: ingebouwd in `claude-code-review.yml` (zie #27); bestaat er al een review van `claude[bot]` met de marker voor deze SHA, dan draait Claude niet opnieuw. Voor `@claude` en andere reviewtypes nog niet ingebouwd. Stel limieten aan agentruns, runtime en kosten.
- Merge en livegang zijn twee aparte besluiten. Merge ligt bij de eigenaar, behalve binnen de merge-delegatie in AGENTS.md; livegang ligt altijd bij de eigenaar. Sinds 2027-01-02 draait de site op Cloudflare Pages en zet een merge op `main` de site vanzelf live; er is geen losse publicatiestap meer. Een merge vraagt daarom vooraf het akkoord van de eigenaar voor die deployment, daarna wordt live gecontroleerd. Of de merge-delegatie in AGENTS.md onder deze omstandigheid blijft gelden, beslist de eigenaar (open).
- Volg het beginsel van minimale rechten. Alleen vertrouwde gebruikers mogen een agent activeren. GitHub Actions en webhooks moeten expliciete filters hebben; onbetrouwbare publieke comments/PR's zijn geen autorisatie. Publiceer nooit privé-reviewinformatie in een openbare comment.

## Review checklist

1. **Strategie/haalbaarheid:** klopt de probleemdefinitie, doelgroep en scope? Is de oplossing herhaalbaar en kunnen afhankelijkheden worden geverifieerd? Geef alternatieven als de opdracht technisch/commercieel onhaalbaar is.
2. **Commercieel:** klopt de H1 met het concrete werk? Zijn aanbod en voorwaarden helder, CTA's bruikbaar, voorbeelden aantoonbaar of gelabeld, geen ongoedgekeurde cijfers? Beoordeel daadwerkelijk bewijs; vraag om preview als niet beschikbaar.
3. **Technisch:** correctness, regressies, data, veiligheid, accessibility, performance en tests zoals relevant; geen claims over ongeteste routes.
4. **Review-output:** head SHA, link naar Issue/PR, samenvatting, P0/P1-blockers met onderbouwing, P2-verbeteringen, checks/uitkomsten en onbekenden, PASS/CHANGES REQUIRED/BLOCKED. Geef terug wat opgelost of opnieuw getest moet worden.

## Toetsbaarheid van de gates

Elke regel hieronder geldt pas als bewezen na een test met resultaat, commit en link in de Issue/PR. Status per 2026-12-23:

| Regel | Test | Verwacht resultaat | Status |
|---|---|---|---|
| Zelfde head SHA | Trigger een review twee keer zonder nieuwe commit | Tweede trigger levert geen nieuwe review op (of een verwijzing naar de bestaande) | ✅ Test-PR #29, commit `4eb5f95`: label → geen Claude-run, verwijzing door `github-actions[bot]`, label weggehaald (run 51308227877) |
| Nieuwe head SHA | Push een commit en trigger opnieuw | Nieuwe review die de nieuwe SHA noemt | ✅ Test-PR #29, commit `1e14c95`: nieuwe review met nieuwe SHA (run 51308356042, $0,11) |
| Automatische review bij openen | Open een niet-draft PR | Review door `claude[bot]` zonder label | ✅ Test-PR #29, commit `4eb5f95`: PASS (run 51308013863, $0,11) |
| Max. twee correctierondes | Tel rondes in de PR (template: `Correctieronde: n/2`) | Na ronde 2 geen automatische ronde meer; escalatie naar de eigenaar in een comment | ✅ Handmatig (besluit eigenaar 2026-12-23, #27): rondes tellen in de PR-tekst; na ronde 2 beslist de eigenaar. Toegepast op PR #20 en #30. Er komt geen automatische correctieloop |
| Alleen de eigenaar start Claude | `@claude`-comment door de eigenaar | Run start en `claude[bot]` reageert | ✅ PR #20, commit `2793afe`, run 51303408473 |
| Geen botlussen | Laat een botcomment op de PR achter | Geen nieuwe agentrun door die comment | ✅ Codex-comment op PR #23: run 51303073400 overgeslagen |
| Merge = livegang (sinds 2027-01-02, Cloudflare Pages) | Na merge: controleer dat productie de wijziging toont | Productie wijzigt automatisch na een merge op `main` | Tot 2027-01-02 gold merge ≠ livegang: ✅ waargenomen bij PR #17 (live pas na publiceren in Lovable) |

## Automatisering — voorgenomen, te installeren en te testen

- Claude GitHub Actions: uitvoering vanaf expliciet geautoriseerde GitHub-opdrachten. Status: geïnstalleerd en getest (PR #22, #23 en #26 op `main`). Workflowbestanden op `main`:
  - `.github/workflows/claude.yml` — reageert op `@claude` in issue- en PR-comments, reviews en nieuwe issues. Alleen `LV2024-lovable` kan starten; max. 30 beurten, timeout 30 min, één run tegelijk per issue/PR. Workflowrechten: repository-inhoud, PR's en issues alleen lezen (geen pushes); reageren gaat via de Claude-app.
  - `.github/workflows/claude-code-review.yml` — codereview: draait automatisch bij het openen van een niet-draft PR en bij "ready for review", en handmatig met het label `review:claude` (bijv. na nieuwe commits); alleen PR's uit deze repo (geen forks), door de eigenaar. Eén review per commit: bestaat die al, dan volgt alleen een verwijzing. Een vaste padcontrole in de workflow (dezelfde lijst als de merge-delegatie in AGENTS.md) bepaalt of de PR binnen de delegatie valt; de review neemt die uitkomst letterlijk over als regel `Merge-delegatie: JA/NEE`. Het label wordt na afloop automatisch weggehaald, dus opnieuw reviewen = label opnieuw zetten. Eigen prompt (geen plugin): plaatst altijd precies één comment met SHA-marker en PASS / CHANGES REQUIRED / BLOCKED. Workflowrechten: repository-inhoud alleen lezen; PR-comments schrijven; issues lezen en het label weghalen. Een PR die van vóór een wijziging aan deze workflow is, eerst bijwerken met `main`; anders weigert de Claude-app ("Workflow validation failed") en eindigt de run groen zonder review. Getest op PR #20, commit `503c32f`, run 51306052850.
  - Authenticatie via het repository-secret `CLAUDE_CODE_OAUTH_TOKEN` en de Claude GitHub-app.
  - Historie: de `@claude`-comment op PR #20 van 09:40 kreeg geen reactie, omdat de workflow toen nog niet bestond; de test op `2793afe` na installatie wel.
  - Geen automatisering activeren die externe acties of kosten veroorzaakt zonder akkoord.
- Codex Automatic Review: onafhankelijke technische review van relevante pull requests. Gebruik Code Review Rules uit AGENTS.md. Status: werkt; draait automatisch bij draft → ready en bij nieuwe PR's (bijv. PR #20 op `708e7ac`, PR #23). Ingesteld in de Codex-instellingen, niet in deze repository.
- Commerciële review: handmatig (besluit eigenaar 2026-12-23, #27). Er komt geen workflow of betaalde koppeling; de eigenaar plaatst de review zelf via zijn account wanneer een PR daarom vraagt. Het label `review:commercial` markeert alleen dat die review gewenst is. Lees de werkelijke Issue, diff, testbewijs en recente reviewhistorie. Rapporteer privé aan eigenaar zolang de repo openbaar is, geen persoonsgegevens of commerciële strategie in openbare comments. Review opnieuw alleen na nieuwe head SHA en expliciete reviewbehoefte. Geen automatische merge.
- Start met één gecontroleerde docs-PR. Test ieder onderdeel afzonderlijk. Voeg pas na bewijs een begrensde automatische correctieloop toe. Status van daadwerkelijke installatie en werking wordt in de Issue/PR vastgelegd; dit document pretendeert geen live koppeling.
