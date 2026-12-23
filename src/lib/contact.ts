import type { contactMenu } from "@/content/site";
import { STRATEGY_PATH } from "@/lib/cta";

/** Contactmenu (spec 2026-12-23-contactmenu): de drie routes en wanneer de zwevende knop wegblijft. */
export type ContactChannel = "agenda" | "telefoon" | "whatsapp";
export type ContactOption = { channel: ContactChannel; label: string; href: string; newTab: boolean };

/** Scrollafstand waarna de zwevende knop verschijnt (in de hero staat de knop al). */
export const DOCK_SCROLL_THRESHOLD = 600;

/** wa.me-link: alleen cijfers van het nummer, begintekst gecodeerd. */
export function whatsappHref(phone: string, text: string): string {
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

/** Opties in vaste volgorde; zonder agenda-URL vervalt de agenda. */
export function contactOptions(
  c: { calendarUrl: string | null; phone: string; phoneHref: string },
  m: typeof contactMenu,
): ContactOption[] {
  const options: ContactOption[] = [];
  if (c.calendarUrl) options.push({ channel: "agenda", label: m.options.agenda, href: c.calendarUrl, newTab: true });
  options.push({ channel: "telefoon", label: m.options.telefoon, href: c.phoneHref, newTab: false });
  options.push({ channel: "whatsapp", label: m.options.whatsapp, href: whatsappHref(c.phone, m.whatsappText), newTab: true });
  return options;
}

/** Op het formulier en de bedankpagina zou de knop alleen in de weg zitten. */
export function isDockHiddenOn(pathname: string): boolean {
  return pathname === STRATEGY_PATH || pathname === "/bedankt";
}

/** Alleen een gewone linkerklik opent het menu; met een modifier of middenklik gaat de link gewoon open. */
export function shouldInterceptClick(e: { button: number; metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean }): boolean {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}

/** Waar de focus heen gaat als het menu sluit: de knop die het opende, anders de dockknop als die blijft staan, anders de hoofdinhoud. */
export function returnFocusTarget(s: { openerUsable: boolean; dockStaysVisible: boolean }): "opener" | "dock" | "main" {
  if (s.openerUsable) return "opener";
  return s.dockStaysVisible ? "dock" : "main";
}
