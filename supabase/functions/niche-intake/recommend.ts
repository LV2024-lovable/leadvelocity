// Aanbevelingsengine van de nichecheck (build brief §8). Deterministisch en zonder imports, zodat de browser
// (src/lib/niches/recommendations.ts) en de Edge Function (index.ts) exact dezelfde code draaien.
// Zelfde invoer = zelfde uitvoer. Geen voorspelde winst, tijd of percentages.

export type FitStatus = "likely" | "check_integration" | "review" | "custom";
export type ReasonCode = "pain" | "goal" | "channel" | "frequency" | "default";

export type ManifestUseCase = {
  id: string;
  family: string;
  standardPilotCandidate: boolean;
  /** Heeft gegevens uit bestaande software nodig (export of koppeling). */
  needsSystemAccess: boolean;
  /** Raakt veiligheid of spoed: nooit automatisch "passend", eerst technische check. */
  safetyCritical: boolean;
};

export type ManifestNiche = {
  slug: string;
  contentVersion: number;
  heroUseCaseId: string;
  useCases: ManifestUseCase[];
  options: { channels: string[]; frequency: string[]; system: string[]; access: string[]; goals: string[] };
  matching: { channels: Record<string, string[]>; goals: Record<string, string[]> };
};

export type Answers = {
  channels: string[];
  /** Gekozen toepassing-id's; leeg of ["unknown"] = weet ik niet. Een losse string (oude versie) mag ook. */
  pain: string[] | string;
  frequency: string;
  system: string;
  access: string;
  goals: string[];
};

export type Recommendation = { useCaseId: string; score: number; fit: FitStatus; reasons: ReasonCode[] };
export type RecommendationResult = { tentative: boolean; items: Recommendation[] };

const HIGH_FREQUENCY = new Set(["6-20", "21-50", "51+"]);
const REPETITIVE = new Set(["intake", "follow_up", "triage", "status"]);

export function fitFor(uc: ManifestUseCase, a: Pick<Answers, "system" | "access">): FitStatus {
  if (uc.safetyCritical) return "review";
  if (uc.needsSystemAccess) {
    // Expliciet geen export of koppeling en geen spreadsheet om op terug te vallen: maatwerk.
    if (a.access === "no" && a.system !== "spreadsheet") return "custom";
    if (a.access !== "yes" || a.system === "unknown" || a.system === "none") return "check_integration";
  }
  if (!uc.standardPilotCandidate) return "custom";
  return "likely";
}

/** Top drie toepassingen. Alleen bekende antwoorden tellen; onbekende waarden worden genegeerd. */
export function recommend(n: ManifestNiche, raw: Answers, limit = 3): RecommendationResult {
  const known = <T extends string>(v: T, list: string[]) => list.includes(v);
  const a: Answers = {
    channels: [...new Set(raw.channels)].filter((c) => known(c, n.options.channels) && c !== "other"),
    pain: [...new Set(Array.isArray(raw.pain) ? raw.pain : [raw.pain])].filter((p) => n.useCases.some((u) => u.id === p)),
    frequency: known(raw.frequency, n.options.frequency) ? raw.frequency : "onbekend",
    system: known(raw.system, n.options.system) ? raw.system : "unknown",
    access: known(raw.access, n.options.access) ? raw.access : "unknown",
    goals: [...new Set(raw.goals)].filter((g) => known(g, n.options.goals)).slice(0, 2),
  };

  const scored = n.useCases.map((uc, order) => {
    const reasons: ReasonCode[] = [];
    let score = 0;
    if ((a.pain as string[]).includes(uc.id)) { score += 5; reasons.push("pain"); }
    if (a.goals.some((g) => (n.matching.goals[g] ?? []).includes(uc.id))) { score += 3; reasons.push("goal"); }
    if (a.channels.some((c) => (n.matching.channels[c] ?? []).includes(uc.id))) { score += 2; reasons.push("channel"); }
    if (HIGH_FREQUENCY.has(a.frequency) && REPETITIVE.has(uc.family) && score > 0) { score += 1; reasons.push("frequency"); }
    if (!reasons.length) reasons.push("default");
    return { useCaseId: uc.id, score, fit: fitFor(uc, a), reasons, order, hero: uc.id === n.heroUseCaseId };
  });

  scored.sort((x, y) => y.score - x.score || Number(y.hero) - Number(x.hero) || x.order - y.order);

  const signals = (a.pain.length ? 1 : 0) + (a.goals.length ? 1 : 0) + (a.channels.length ? 1 : 0);
  return {
    tentative: signals < 2,
    items: scored.slice(0, limit).map(({ useCaseId, score, fit, reasons }) => ({ useCaseId, score, fit, reasons })),
  };
}
