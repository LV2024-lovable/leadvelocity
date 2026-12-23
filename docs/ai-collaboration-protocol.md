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
- Nieuwe opdracht = nieuwe Issue; PR linkt Issue. Statussen: triage / ready / in-progress / review / changes-required / owner-approval / done / blocked.
- Een review geldt voor de specifieke head commit; bij inhoudelijke wijziging is herreview nodig. Een reviewer schrijft geen eigen goedkeuring op onaf werk. GitHub-botreview of een afgehandelde taak staat niet gelijk aan toestemming voor release.
- Maximaal twee automatische correctierondes, per Issue/PR. Daarna escaleren naar eigenaar; geen door botcomments veroorzaakte oneindige triggers. Gebruik idempotency op repository, PR-nummer, head SHA en reviewtype; alleen nieuwe, opt-in commits. Stel limieten aan agentruns, runtime en kosten.
- Volg het beginsel van minimale rechten. Alleen vertrouwde gebruikers mogen een agent activeren. GitHub Actions en webhooks moeten expliciete filters hebben; onbetrouwbare publieke comments/PR's zijn geen autorisatie. Publiceer nooit privé-reviewinformatie in een openbare comment.

## Review checklist

1. **Strategie/haalbaarheid:** klopt de probleemdefinitie, doelgroep en scope? Is de oplossing herhaalbaar en kunnen afhankelijkheden worden geverifieerd? Geef alternatieven als de opdracht technisch/commercieel onhaalbaar is.
2. **Commercieel:** klopt de H1 met het concrete werk? Zijn aanbod en voorwaarden helder, CTA's bruikbaar, voorbeelden aantoonbaar of gelabeld, geen ongoedgekeurde cijfers? Beoordeel daadwerkelijk bewijs; vraag om preview als niet beschikbaar.
3. **Technisch:** correctness, regressies, data, veiligheid, accessibility, performance en tests zoals relevant; geen claims over ongeteste routes.
4. **Review-output:** head SHA, link naar Issue/PR, samenvatting, P0/P1-blockers met onderbouwing, P2-verbeteringen, checks/uitkomsten en onbekenden, PASS/CHANGES REQUIRED/BLOCKED. Geef terug wat opgelost of opnieuw getest moet worden.

## Automatisering — voorgenomen, te installeren en te testen

- Claude GitHub Actions: uitvoering vanaf expliciet geautoriseerde GitHub-opdrachten. Verifieer app, workflowfiles, actoren, secretsconfig en daadwerkelijke testrun; geen automatisering activeren die externe acties of kosten veroorzaakt zonder akkoord.
- Codex Automatic Review: onafhankelijke technische review van relevante pull requests. Gebruik Code Review Rules uit AGENTS.md; verifieer op een documentatie- of kleine test-PR.
- Commerciële review: opt-in trigger `review:commercial` op een ready-for-review PR. Lees de werkelijke Issue, diff, testbewijs en recente reviewhistorie. Rapporteer privé aan eigenaar zolang de repo openbaar is, geen persoonsgegevens of commerciële strategie in openbare comments. Review opnieuw alleen na nieuwe head SHA en expliciete reviewbehoefte. Geen automatische merge.
- Start met één gecontroleerde docs-PR. Test ieder onderdeel afzonderlijk. Voeg pas na bewijs een begrensde automatische correctieloop toe. Status van daadwerkelijke installatie en werking wordt in de Issue/PR vastgelegd; dit document pretendeert geen live koppeling.
