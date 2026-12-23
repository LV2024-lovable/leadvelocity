import { pilotOfferEnabled, type Niche } from "@/content/niches";

/** Of het pilotaanbod op deze pagina mag verschijnen: globale vlag (alleen preview) én niche geschikt. */
export const showPilot = (n: Niche, enabled = pilotOfferEnabled) => enabled && n.pilotEligible;
