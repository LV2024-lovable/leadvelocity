import type { ManifestNiche } from "../../../supabase/functions/niche-intake/recommend";
import { NICHE_BASE_PATH, accessOptions, frequencyScale } from "./shared";
import type { Niche } from "./types";
import { restaurants } from "./restaurants";
import { keukenzaken } from "./keukenzaken";
import { garages } from "./garages";
import { verhuisbedrijven } from "./verhuisbedrijven";
import { vveBeheer } from "./vve-beheer";
import { restaurantsGastenlijst } from "./restaurants-gastenlijst";

export * from "./types";
export * from "./shared";

/**
 * Registry van de nichepagina's. Een nieuwe niche = één bestand plus één regel hier (brief §4).
 * Volgorde = volgorde op het overzicht.
 */
export const niches: Niche[] = [restaurants, keukenzaken, garages, verhuisbedrijven, vveBeheer];

export const enabledNiches = niches.filter((n) => n.enabled);

/** Korte campagnelandingen onder dezelfde basis-URL (geen demo of check; terugbelformulier). Niet op het overzicht. */
export const nicheLandings = [restaurantsGastenlijst].filter((l) => l.enabled);

export const landingBySlug = (slug: string) => nicheLandings.find((l) => l.slug === slug);

export const nicheBySlug = (slug: string): Niche | undefined => enabledNiches.find((n) => n.slug === slug);

export const nichePath = (slug: string) => `${NICHE_BASE_PATH}/${slug}`;

/** Publieke pdf van de gids. Versie uit de content, zodat een nieuwe versie een nieuwe URL krijgt. */
export const guidePath = (n: Niche) => `/gidsen/${n.guide.slug}-v${n.contentVersion}.pdf`;

/** Alle routes van de engine: het overzicht plus elke actieve niche. Allemaal noindex tot akkoord. */
export const nicheEngineRoutes = [NICHE_BASE_PATH, ...enabledNiches.map((n) => nichePath(n.slug)), ...nicheLandings.map((l) => nichePath(l.slug))];

/** Indexeerbaar pas na akkoord per niche (`indexable: true`); het overzicht pas als er minstens één is. */
export const indexableNicheRoutes = enabledNiches.filter((n) => n.indexable).map((n) => nichePath(n.slug));

/** Frequentie-opties per niche (labels kunnen per niche anders; waarden zijn vast). */
export const frequencyOptionsFor = (n: Niche) => (n.questions.frequency.options.length ? n.questions.frequency.options : frequencyScale);

/** Compact manifest voor de aanbevelingsengine en de server-side validatie. */
export function toManifest(n: Niche): ManifestNiche {
  return {
    slug: n.slug,
    contentVersion: n.contentVersion,
    heroUseCaseId: n.heroUseCaseId,
    useCases: n.useCases.map((u) => ({
      id: u.id, family: u.family, standardPilotCandidate: u.standardPilotCandidate,
      needsSystemAccess: !!u.needsSystemAccess, safetyCritical: !!u.safetyCritical,
    })),
    options: {
      channels: n.questions.channels.options.map((o) => o.value),
      frequency: frequencyOptionsFor(n).map((o) => o.value),
      system: n.questions.system.options.map((o) => o.value),
      access: accessOptions.map((o) => o.value),
      goals: n.questions.goals.options.map((o) => o.value),
    },
    matching: n.matching,
  };
}

export const nicheManifest = (): ManifestNiche[] => enabledNiches.map(toManifest);
