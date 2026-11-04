import { renderToString } from "react-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { StaticRouter } from "react-router-dom/server";
import { AppShell } from "./App";
import { branchRoutes } from "./content/branches";
import { publishedCaseRoutes } from "./content/cases";
import { indexableRoutes, nicheRoutes } from "./content/site";

export const routes = [...new Set([...indexableRoutes, ...nicheRoutes, ...branchRoutes, ...publishedCaseRoutes])];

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
