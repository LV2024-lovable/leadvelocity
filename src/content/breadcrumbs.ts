import { mainNav } from "./site";

/**
 * Kruimelpad: één bron voor de BreadcrumbList in de structured data (via Seo) en het zichtbare pad (PageHero).
 * Namen van vaste pagina's komen uit het menu plus de pagina's hieronder; detailpagina's geven hun eigen naam mee.
 */
export const breadcrumbLabels = { home: "Home", nav: "Kruimelpad" };

const sectionNames: Record<string, string> = {
  ...Object.fromEntries(mainNav.map((l) => [l.href, l.label])),
  "/": breadcrumbLabels.home,
  "/voorbeelden": "Voorbeelden",
  "/kennisbank": "Kennisbank",
  "/veiligheid": "Veiligheid",
  "/privacy": "Privacy",
  "/strategiegesprek": "Strategiegesprek",
  "/ai-roi-calculator": "AI ROI-calculator",
  "/ai-bureau-amsterdam": "AI-bureau Amsterdam",
};

export type Crumb = { name: string; path: string };

/** Pad van Home naar deze pagina, of null op de homepage en voor paden waarvan een tussenstap geen naam heeft. */
export function crumbsFor(path: string, name?: string): Crumb[] | null {
  const clean = path.replace(/[?#].*$/, "").replace(/\/+$/, "") || "/";
  if (clean === "/") return null;
  const segments = clean.split("/").filter(Boolean);
  const trail: Crumb[] = [{ name: breadcrumbLabels.home, path: "/" }];
  for (let i = 0; i < segments.length; i++) {
    const p = `/${segments.slice(0, i + 1).join("/")}`;
    const n = i === segments.length - 1 ? name ?? sectionNames[p] : sectionNames[p];
    if (!n) return null;
    trail.push({ name: n, path: p });
  }
  return trail;
}
