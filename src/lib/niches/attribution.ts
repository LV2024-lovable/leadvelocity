import type { Niche } from "@/content/niches";

/**
 * Veilige query-parsing voor nichepagina's (brief §4): alleen een toepassing uit de allowlist van de niche.
 * Geen bedrijfsnaam, e-mail, prospect-ID of antwoorden in de URL. UTM loopt via src/lib/utm.ts (sessionStorage).
 */
export function parseUseCaseParam(n: Niche, search: string): string | undefined {
  const v = new URLSearchParams(search).get("usecase");
  return v && n.useCases.some((u) => u.id === v) ? v : undefined;
}

/** Bron voor de bestaande strategiegesprek-link: alleen [a-z0-9_-], zodat de bestaande aanvraagfunctie hem ongewijzigd opslaat. */
export function nicheSource(slug: string, usecaseId?: string, place?: string): string {
  return ["niche", slug, usecaseId, place].filter(Boolean).join("_").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 64);
}
