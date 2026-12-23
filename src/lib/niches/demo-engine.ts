import type { DemoConfig, DemoFixture } from "@/content/niches/types";

/**
 * Demo-engine (brief §7, F1): een zuivere functie over vaste fictieve fixtures. Geen AI-aanroep, geen netwerk,
 * geen timer die verwerking naspeelt. De uitkomst volgt alleen uit de fixture en de nicheconfig.
 */

export type DemoStage = "source" | "processed" | "review" | "done";
export const DEMO_STAGES: DemoStage[] = ["source", "processed", "review", "done"];

export type DemoStatus = "ready_for_review" | "needs_info" | "escalate";

export type DemoOutcome = {
  status: DemoStatus;
  fields: { key: string; label: string; value: string | null; missing: boolean }[];
  missing: string[];
  warnings: string[];
  tasks: string[];
  /** Concept naar de klant; null bij een uitzondering (dan gaat er niets naar de klant). */
  draft: string | null;
  /** Normale goedkeuring is alleen mogelijk als er een concept is. */
  canApprove: boolean;
};

export function processFixture(config: DemoConfig, fixture: DemoFixture): DemoOutcome {
  const fields = config.fields.map((f) => {
    const value = fixture.fields[f.key] ?? null;
    return { key: f.key, label: f.label, value, missing: f.required && (value === null || value.trim() === "") };
  });
  const missing = fields.filter((f) => f.missing).map((f) => f.key);
  const warnings = fixture.flags.map((flag) => config.flagLabels[flag] ?? flag);

  if (fixture.flags.length) {
    return { status: "escalate", fields, missing, warnings, tasks: [config.exceptionAction], draft: null, canApprove: false };
  }
  if (missing.length) {
    const questions = missing.map((k) => config.missingQuestions[k]).filter(Boolean);
    return {
      status: "needs_info", fields, missing, warnings,
      tasks: ["Vraag om aanvulling controleren en versturen"],
      draft: [config.draftMissingIntro, ...questions.map((q) => `– ${q}`)].join("\n"),
      canApprove: true,
    };
  }
  return { status: "ready_for_review", fields, missing, warnings, tasks: config.tasks, draft: config.draftComplete, canApprove: true };
}

export type DemoState = { fixtureId: string; stage: DemoStage; decision: "approved" | "escalated" | null };

export type DemoAction =
  | { type: "select"; fixtureId: string }
  | { type: "next" }
  | { type: "back" }
  | { type: "approve" }
  | { type: "escalate" }
  | { type: "reset" };

export const initialDemoState = (config: DemoConfig, fixtureId?: string): DemoState => ({
  fixtureId: config.fixtures.some((f) => f.id === fixtureId) ? fixtureId! : config.fixtures[0].id,
  stage: "source",
  decision: null,
});

export function fixtureOf(config: DemoConfig, state: DemoState): DemoFixture {
  return config.fixtures.find((f) => f.id === state.fixtureId) ?? config.fixtures[0];
}

/** Volgende stap alleen als de status het toelaat; goedkeuren kan niet bij een uitzondering. */
export function demoReducer(config: DemoConfig, state: DemoState, action: DemoAction): DemoState {
  const outcome = processFixture(config, fixtureOf(config, state));
  const i = DEMO_STAGES.indexOf(state.stage);
  switch (action.type) {
    case "select":
      return config.fixtures.some((f) => f.id === action.fixtureId) ? { fixtureId: action.fixtureId, stage: "source", decision: null } : state;
    case "next":
      // Van review naar done alleen via een beslissing.
      return state.stage === "source" || state.stage === "processed" ? { ...state, stage: DEMO_STAGES[i + 1] } : state;
    case "back":
      return i > 0 ? { ...state, stage: DEMO_STAGES[i - 1], decision: null } : state;
    case "approve":
      return state.stage === "review" && outcome.canApprove ? { ...state, stage: "done", decision: "approved" } : state;
    case "escalate":
      return state.stage === "review" && !outcome.canApprove ? { ...state, stage: "done", decision: "escalated" } : state;
    case "reset":
      return { ...state, stage: "source", decision: null };
  }
}
