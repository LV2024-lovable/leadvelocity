import type { Answers } from "./recommendations";
import type { Intent } from "../../../supabase/functions/niche-intake/schema";
import { NICHE_PRIVACY_VERSION, OFFER_VERSION } from "@/content/niches";
import { readUtm } from "@/lib/utm";

export type { Intent };

export type SubmitInput = {
  requestId: string;
  nicheSlug: string;
  usecaseId?: string;
  intent: Intent;
  /** Ontbreekt bij een terugbelverzoek (intent "callback"). */
  answers?: Answers & { system_name?: string };
  contact: { email?: string; name?: string; company?: string; phone?: string };
  /** Vrije tekst bij een terugbelverzoek, max. 300 tekens. */
  note?: string;
  contactPreference: "email" | "bel";
  marketingOptIn: boolean;
  honeypot?: string;
};

/**
 * Uitkomst zoals de UI hem toont. `received` alleen als de server de aanvraag echt heeft opgeslagen (brief §8):
 * mailstatus is daar los van.
 */
export type SubmitResult =
  | { state: "received"; duplicate: boolean; mail: "queued" | "sent" | "testmode" | "failed" }
  | { state: "invalid" }
  | { state: "rate_limited" }
  | { state: "unavailable" };

export function buildBody(i: SubmitInput) {
  const utm = readUtm();
  return {
    request_id: i.requestId,
    schema_version: 1 as const,
    niche_slug: i.nicheSlug,
    usecase_id: i.usecaseId,
    intent: i.intent,
    answers: i.answers,
    contact: i.contact,
    contact_preference: i.contactPreference,
    ...(i.note ? { note: i.note.slice(0, 300) } : {}),
    marketing_opt_in: i.marketingOptIn,
    privacy_version: NICHE_PRIVACY_VERSION,
    offer_version: OFFER_VERSION,
    context: {
      utm_source: utm.source, utm_medium: utm.medium, utm_campaign: utm.campaign, utm_content: utm.content,
      page: typeof window !== "undefined" ? window.location.pathname : undefined,
    },
    honeypot: i.honeypot ?? "",
  };
}

export async function submitNicheRequest(i: SubmitInput): Promise<SubmitResult> {
  try {
    const { supabase } = await import("@/integrations/supabase/client");
    const { data, error } = await supabase.functions.invoke("niche-intake", { body: buildBody(i) });
    if (error) {
      const status = (error as { context?: { status?: number } }).context?.status;
      if (status === 400) return { state: "invalid" };
      if (status === 429) return { state: "rate_limited" };
      return { state: "unavailable" };
    }
    if (data?.ok && data.status === "request_received") return { state: "received", duplicate: !!data.duplicate, mail: data.mail ?? "queued" };
    return { state: "unavailable" };
  } catch {
    return { state: "unavailable" };
  }
}
