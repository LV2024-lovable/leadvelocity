import { articles, knowledgePath, knowledgeRoutes } from "./kennisbank";
import { indexableRoutes } from "./site";
import { toolRoutes } from "./tools";
import { indexableNicheRoutes } from "./niches";

/**
 * Alle indexeerbare routes op één plek: de vaste lijst uit site.ts plus alles wat uit content volgt
 * (kennisbank, tools). De prerender en de sitemap lezen deze lijst, dus een nieuw artikel staat er vanzelf in.
 */
export const allIndexableRoutes = [...new Set([...indexableRoutes, ...knowledgeRoutes, ...toolRoutes, ...indexableNicheRoutes])];

const articleDates = new Map(articles.map((a) => [knowledgePath(a.slug), a.updated]));
const newestArticle = articles.map((a) => a.updated).sort().at(-1);

/** Voor de sitemap: artikelen hebben hun eigen wijzigingsdatum; de rest krijgt de datum van de laatste contentwijziging. */
export const sitemapEntries: { path: string; lastmod?: string }[] = allIndexableRoutes.map((path) => ({
  path,
  lastmod: articleDates.get(path) ?? (path === "/kennisbank" ? newestArticle : undefined),
}));
