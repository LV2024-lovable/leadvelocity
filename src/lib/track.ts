export type TrackEvent =
  | "cta_click" | "demo_open" | "demo_step" | "form_start"
  | "calculator_start" | "calculator_result"
  | "form_submit_success" | "form_submit_error" | "meeting_booked" | "contact_click"
  // Niche-engine (brief §12). calendar_click is een klik, geen boeking; guide_download is een download, niet "gelezen".
  | "niche_view" | "demo_complete" | "check_start" | "check_complete" | "guide_download"
  | "guide_request_success" | "session_request_success" | "calendar_click";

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
  channel?: "telefoon" | "mail" | "agenda" | "whatsapp";
  /** Niche-engine: alleen slugs, ids en versies uit de content. Nooit antwoorden, namen, e-mail of bedrijf. */
  niche_slug?: string;
  usecase_id?: string;
  offer_version?: string;
  variant?: string;
  scenario?: string;
  fit?: string;
};

type Plausible = ((event: string, options?: { props: Record<string, string | number> }) => void) & { q?: unknown[] };
declare global {
  interface Window { plausible?: Plausible }
}

/** Stuurt een gebeurtenis naar Plausible; doet niets zolang `analytics.plausibleScript` leeg is. */
export function track(event: TrackEvent, params: TrackParams = {}): void {
  if (import.meta.env.DEV) console.debug("[track]", event, params);
  const props = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined)) as Record<string, string | number>;
  window.plausible?.(event, { props });
}

type PlausibleInit = Plausible & { init?: (o?: unknown) => void; o?: unknown };

/** Laadt Plausible (zonder cookies) en telt klikken op telefoon en mail. Aanzetten: `analytics.plausibleScript` in content/site.ts. */
export function startAnalytics(src: string | null): void {
  if (!src || import.meta.env.DEV) return;
  // Wachtrij en init zoals in de snippet van Plausible: gebeurtenissen voor het laden gaan niet verloren.
  const queue: PlausibleInit = (...args) => { (queue.q ??= []).push(args); };
  queue.init = (o) => { queue.o = o ?? {}; };
  window.plausible = window.plausible ?? queue;
  (window.plausible as PlausibleInit).init?.();
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
  document.addEventListener("click", (e) => {
    const link = (e.target as Element).closest?.('a[href^="tel:"], a[href^="mailto:"]');
    // Links in het contactmenu tellen zichzelf (data-self-tracked), anders telt een klik dubbel.
    if (link && !link.closest("[data-self-tracked]")) track("contact_click", { channel: link.getAttribute("href")!.startsWith("tel:") ? "telefoon" : "mail" });
  });
}
