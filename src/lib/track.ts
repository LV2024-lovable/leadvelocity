export type TrackEvent =
  | "cta_click" | "demo_open" | "demo_step" | "form_start"
  | "calculator_start" | "calculator_result"
  | "form_submit_success" | "form_submit_error" | "meeting_booked" | "contact_click";

/** Alleen niet-persoonlijke parameters (handover §18). */
export type TrackParams = {
  page_type?: string;
  category?: string;
  process?: string;
  campaign_id?: string;
  package_id?: string;
  cta_id?: string;
  demo_id?: string;
  step?: number;
  channel?: "telefoon" | "mail";
};

type Plausible = ((event: string, options?: { props: Record<string, string | number> }) => void) & { q?: unknown[] };
declare global {
  interface Window { plausible?: Plausible }
}

/** Stuurt een gebeurtenis naar Plausible; doet niets zolang `analytics.plausibleDomain` leeg is. */
export function track(event: TrackEvent, params: TrackParams = {}): void {
  if (import.meta.env.DEV) console.debug("[track]", event, params);
  const props = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined)) as Record<string, string | number>;
  window.plausible?.(event, { props });
}

/** Laadt Plausible (zonder cookies) en telt klikken op telefoon en mail. Aanzetten: `analytics.plausibleDomain` in content/site.ts. */
export function startAnalytics(domain: string | null): void {
  if (!domain || import.meta.env.DEV) return;
  const queue: Plausible = (...args) => { (queue.q ??= []).push(args); };
  window.plausible = queue;
  const script = document.createElement("script");
  script.defer = true;
  script.dataset.domain = domain;
  script.src = "https://plausible.io/js/script.js";
  document.head.appendChild(script);
  document.addEventListener("click", (e) => {
    const link = (e.target as Element).closest?.('a[href^="tel:"], a[href^="mailto:"]');
    if (link) track("contact_click", { channel: link.getAttribute("href")!.startsWith("tel:") ? "telefoon" : "mail" });
  });
}
