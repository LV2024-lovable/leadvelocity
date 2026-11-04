/**
 * 3D-objecten (spec 2026-11-04 §4 en §8b). Elk beeld heeft een vaste plek (slot) met vaste afmetingen.
 * - `image`: pad onder `/objects/` (bestand in `public/objects/`) of `null`. Zonder afbeelding, of als hij
 *   niet laadt, toont het slot het CSS/SVG-object `fallback`. Een beeld vervangen = één bestand, geen codewijziging.
 * - `width`/`height`: afmetingen van de afbeelding; bepalen ook de beeldverhouding van het slot.
 */

export const objectSlotIds = [
  "hero", "plan", "inbox", "clock", "check", "offerte", "klantvraag", "opvolging", "rapportage", "planning",
] as const;
export type ObjectSlotId = (typeof objectSlotIds)[number];

/** CSS/SVG-objecten in `src/components/site/objects/`. */
export const objectFallbackKinds = [
  "stack-to-list", "plan-document", "inbox", "clock", "check", "quote-document", "chat", "follow-up", "bar-chart", "calendar",
] as const;
export type ObjectFallbackKind = (typeof objectFallbackKinds)[number];

export type ObjectSlotConfig = {
  image: string | null;
  alt: string;
  fallback: ObjectFallbackKind;
  width: number;
  height: number;
};

const icon = (alt: string, fallback: ObjectFallbackKind, image: string | null = null): ObjectSlotConfig => ({ image, alt, fallback, width: 512, height: 512 });

export const objectSlots: Record<ObjectSlotId, ObjectSlotConfig> = {
  hero: {
    image: "/objects/hero.webp",
    alt: "Een stapel mails die door een poort schuift en aan de andere kant een overzichtelijke lijst met vinkjes wordt",
    fallback: "stack-to-list",
    width: 1200,
    height: 720,
  },
  plan: {
    image: "/objects/plan.webp",
    alt: "Een kort plan op papier met drie stappen, de eerste afgevinkt",
    fallback: "plan-document",
    width: 960,
    height: 800,
  },
  inbox: icon("Een inbakje met binnengekomen mails", "inbox"),
  clock: icon("Een klok die de tijd bijhoudt", "clock"),
  check: icon("Een vinkje: werk gecontroleerd en klaar", "check"),
  offerte: icon("Een offerte die klaarligt om te controleren", "quote-document", "/objects/offerte.webp"),
  klantvraag: icon("Een tekstballon met een vraag van een klant", "chat", "/objects/klantvraag.webp"),
  opvolging: icon("Een pijl in een rondje: acties die worden opgevolgd", "follow-up", "/objects/opvolging.webp"),
  rapportage: icon("Een staafdiagram met een overzicht uit meerdere bronnen", "bar-chart", "/objects/rapportage.webp"),
  planning: icon("Een kalender met een ingeplande afspraak", "calendar", "/objects/planning.webp"),
};
