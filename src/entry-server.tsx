import { renderToString } from "react-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { StaticRouter } from "react-router-dom/server";
import { AppShell } from "./App";
import { branchRoutes } from "./content/branches";
import { publishedCaseRoutes } from "./content/cases";
import { redirects } from "./content/redirects";
import { allIndexableRoutes, sitemapEntries } from "./content/routes";
import { archivedRoutes, nicheRoutes, SITE_URL } from "./content/site";
import { nicheEngineRoutes } from "./content/niches";

export const routes = [...new Set([...allIndexableRoutes, ...nicheRoutes, ...branchRoutes, ...publishedCaseRoutes, ...nicheEngineRoutes])];
/**
 * Routes die pas in de browser laden (archief, /brand) of van de browser afhangen (/bedankt). Zonder eigen bestand geeft de host hier de homepage-HTML
 * terug, met de titel en canonical van de homepage. Ze krijgen daarom een lege pagina met noindex en een eigen canonical.
 */
export const shellRoutes = [...archivedRoutes, "/brand", "/bedankt"].filter((r) => !routes.includes(r));
/** Routes die de prerender móét schrijven; ontbreekt er één, dan faalt de build (brief §13). */
export const requiredRoutes = nicheEngineRoutes;
/** Voor de sitemap, de doorverwijzingen en de canonieke host in scripts/prerender-plugin.ts. */
export { sitemapEntries };
export const redirectList = redirects;
export const siteUrl = SITE_URL;

/** Prerender (scripts/prerender-plugin.ts): HTML en head-tags van één route. */
export function render(url: string) {
  const context: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={url}>
        <AppShell />
      </StaticRouter>
    </HelmetProvider>,
  );
  const { title, meta, link, script } = context.helmet!;
  return { html, head: [title, meta, link, script].map((tag) => tag.toString()).join("") };
}
