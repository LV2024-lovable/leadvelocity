import { recommend, type Answers, type RecommendationResult, type ReasonCode } from "../../../supabase/functions/niche-intake/recommend";
import { toManifest, type Niche, type UseCase } from "@/content/niches";

export type { Answers, RecommendationResult, ReasonCode };
export { fitFor } from "../../../supabase/functions/niche-intake/recommend";

export const emptyAnswers = (pain = "unknown"): Answers => ({ channels: [], pain, frequency: "onbekend", system: "unknown", access: "unknown", goals: [] });

/** Zelfde engine als de server (supabase/functions/niche-intake/recommend.ts). */
export function recommendFor(n: Niche, answers: Answers): RecommendationResult {
  return recommend(toManifest(n), answers);
}

const REASON_TEXT: Record<ReasonCode, (n: Niche, uc: UseCase) => string> = {
  pain: () => "je koos dit als het werk dat de meeste tijd kost",
  goal: () => "het past bij wat je wilt bereiken",
  channel: () => "het sluit aan op het kanaal waar je aanvragen binnenkomen",
  frequency: () => "het gebeurt vaak genoeg om tijd te schelen",
  default: (n) => `het komt bij veel ${n.name.toLowerCase()} terug`,
};

/** Eén zin "Waarom dit past", alleen uit de antwoorden. Geen verzonnen data. */
export function whyText(n: Niche, uc: UseCase, reasons: ReasonCode[]): string {
  const parts = reasons.slice(0, 2).map((r) => REASON_TEXT[r](n, uc));
  const s = parts.join(" en ");
  return s.charAt(0).toUpperCase() + s.slice(1) + ".";
}
