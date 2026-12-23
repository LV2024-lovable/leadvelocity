/**
 * Datacontract van de niche-engine (build brief 2026-12-23 §4). Eén nichebestand is de bron voor de pagina, de demo,
 * de check, de gids en later de outreach en de n8n-configuratie. Geen copy in componenten.
 */

export type WorkflowFamily = "intake" | "follow_up" | "schedule" | "status" | "triage" | "report";

export type UseCase = {
  /** Stabiel, kebab-case; wordt gebruikt in URL's (?usecase=), events en opgeslagen aanvragen. */
  id: string;
  family: WorkflowFamily;
  title: string;
  /** Herkenbaar probleem, als mogelijkheid geformuleerd ("kan", "vaak"), niet als vastgesteld feit. */
  problem: string;
  /** Wat het systeem voorbereidt. */
  mechanism: string;
  /** Wat er daarna klaarligt voor het team. */
  outcome: string;
  /** Wat je kunt meten; geen beloofde cijfers. */
  metrics: string[];
  /** Interne researchsignalen (F2). Niet op de publieke pagina. */
  signals: { type: string; observation: string; exclusion: string }[];
  requiredInputs: string[];
  dependencies: string[];
  guardrails: string[];
  /** Wat een medewerker altijd zelf beslist. */
  humanDecision: string;
  standardPilotCandidate: boolean;
  /** Heeft gegevens uit bestaande software nodig (export of koppeling). Standaard: nee. */
  needsSystemAccess?: boolean;
  /** Raakt veiligheid of spoed: de check geeft dan altijd "eerst technische check". Standaard: nee. */
  safetyCritical?: boolean;
  /** Korte stappen voor het uitklapblok van de kaart (geen losse demo nodig). */
  steps: string[];
};

/** Eén veld in een fictieve aanvraag. `null` = ontbreekt. */
export type DemoFieldValue = string | null;

export type DemoScenarioKind = "normal" | "missing" | "exception";

export type DemoFixture = {
  id: string;
  kind: DemoScenarioKind;
  /** Knoplabel in de scenariokeuze. */
  label: string;
  /** Hoe de aanvraag binnenkomt, als leesbare bronkaart. */
  source: { channel: string; subject: string; body: string };
  /** Velden die de verwerking eruit haalt (deterministisch, voorbereid in de fixture). */
  fields: Record<string, DemoFieldValue>;
  /** Signalen in de aanvraag die menselijke beoordeling vereisen (bijv. allergie, veiligheid). */
  flags: string[];
};

export type DemoConfig = {
  id: string;
  /** Welke toepassing de demo laat zien (heroUseCaseId). */
  useCaseId: string;
  /** Velden in vaste volgorde, met label; `required` bepaalt "ontbreekt". */
  fields: { key: string; label: string; required: boolean }[];
  /** Vraag per ontbrekend veld, voor het conceptbericht. */
  missingQuestions: Record<string, string>;
  /** Taken die altijd voor het team klaarstaan bij een complete aanvraag. */
  tasks: string[];
  /** Conceptantwoord bij een complete aanvraag. */
  draftComplete: string;
  /** Opening van het concept bij ontbrekende informatie; daarna volgen de vragen. */
  draftMissingIntro: string;
  /** Wat het systeem doet bij een uitzondering (geen concept naar de klant). */
  exceptionAction: string;
  /** Uitleg per flag-code, in mensentaal. */
  flagLabels: Record<string, string>;
  fixtures: DemoFixture[];
};

export type IntakeOption = { value: string; label: string };

/**
 * De vijf procesvragen van de check (§8). De sleutels zijn vast, zodat de aanbevelingsengine en de backend
 * dezelfde vorm kennen; de opties en labels zijn per niche.
 */
export type IntakeQuestions = {
  channels: { title: string; help?: string; options: IntakeOption[] };
  pain: { title: string; help?: string };
  frequency: { title: string; help?: string; options: IntakeOption[] };
  system: { title: string; help?: string; options: IntakeOption[] };
  goals: { title: string; help?: string; options: IntakeOption[] };
};

export type Niche = {
  slug: string;
  /** Versie van de inhoud; ophogen bij een inhoudelijke wijziging (gids, aanbevelingen). */
  contentVersion: number;
  name: string;
  /** Korte naam voor in zinnen ("je restaurant"). */
  audienceNoun: string;
  microSegment: string;
  buyerRoles: string[];
  region: string;
  /** Alleen na akkoord van Bart op true. Preview is altijd noindex. */
  indexable: boolean;
  /** Pagina zichtbaar en gerouteerd. */
  enabled: boolean;
  /** Mag het pilotaanbod hier verschijnen (als de globale vlag aan staat)? */
  pilotEligible: boolean;
  seo: { title: string; description: string };
  hero: { eyebrow: string; title: string; subtitle: string; preview: string[] };
  /** Maximaal drie herkenbare situaties, als mogelijkheid geformuleerd. */
  recognition: { title: string; body: string }[];
  /** Pilotregel specifiek voor deze niche (alleen zichtbaar als het pilotaanbod aan staat). */
  pilotScope: string;
  fit: { include: string[]; exclude: string[] };
  heroUseCaseId: string;
  useCases: UseCase[];
  demo: DemoConfig;
  questions: IntakeQuestions;
  /** Voor de aanbevelingsengine: welke kanalen en doelen bij welke toepassing passen. */
  matching: {
    channels: Record<string, string[]>;
    goals: Record<string, string[]>;
  };
  guide: {
    slug: string;
    title: string;
    intro: string;
    /** Voor/na van het heroproces, voor pagina 2 van de gids. */
    today: string[];
    improved: string[];
  };
  faq: { q: string; a: string }[];
  closingTitle: string;
};
