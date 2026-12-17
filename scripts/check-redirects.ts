// Run: npx tsx scripts/check-redirects.ts
// Oude routes → nieuwe structuur (spec 2026-11-04 §5). Querystrings gaan mee via RedirectWithQuery.
import { readFileSync } from "node:fs";
import * as content from "../src/content";
import { allIndexableRoutes } from "../src/content/routes";
const { redirects, indexableRoutes, archivedRoutes } = content;
// De sitemap bevat ook routes die uit content volgen (kennisbank, tools): zie src/content/routes.ts.
const sitemapRoutes: string[] = allIndexableRoutes;
/** Nichepagina's (Task 5): oude doelgroep- en campagnepagina's, bereikbaar maar noindex. */
const nicheRoutes: string[] = (content as { nicheRoutes?: string[] }).nicheRoutes ?? [];

const app = readFileSync("src/App.tsx", "utf8");
const routePaths = new Set([...app.matchAll(/path="([^"]+)"/g)].map((m) => m[1]));
// Branchepagina's staan niet letterlijk in App.tsx: die rendert ze uit `branches`.
if (app.includes("branches.map")) for (const b of content.branches) routePaths.add(content.branchPath(b.id));
// Hetzelfde voor cases.
if (app.includes("cases.map")) for (const c of content.cases) routePaths.add(content.casePath(c.slug));
const fouten: string[] = [];

/** Matcht een redirect-bron (mag eindigen op "/*") met een pad. */
const matches = (from: string, path: string) =>
  from.endsWith("/*") ? path.startsWith(from.slice(0, -1)) : from === path;

// Verplichte bestemmingen (Task 1, spec §5).
const verplicht: Record<string, string> = {
  "/adviesgesprek": "/strategiegesprek",
  "/werkstroomcheck": "/strategiegesprek",
  "/ai-kansenscan": "/strategiegesprek",
  "/ai-kansenscan/resultaat": "/strategiegesprek",
  "/lp/assessment": "/strategiegesprek",
  "/samenwerken": "/aanpak",
  "/werkwijze": "/aanpak",
  "/onze-aanpak": "/aanpak",
  "/ai-ops-audit": "/aanpak",
  "/voor-wie": "/",
  "/oplossingen": "/",
  "/oplossingen/*": "/",
};
for (const [from, to] of Object.entries(verplicht)) {
  const r = redirects.find((x) => x.from === from);
  if (!r) fouten.push(`redirect ${from} ontbreekt`);
  else if (r.to !== to) fouten.push(`redirect ${from} → ${r.to}, verwacht ${to}`);
}
// Elke oude kansenscan-URL gaat naar het strategiegesprek.
for (const r of redirects) if (r.from.startsWith("/ai-kansenscan") && r.to !== "/strategiegesprek") fouten.push(`${r.from} moet naar /strategiegesprek`);

for (const r of redirects) {
  const target = r.to.split("#")[0];
  if (!routePaths.has(target)) fouten.push(`redirect ${r.from} → ${r.to}: doel ${target} is geen route`);
  // Geen ketens: het doel mag zelf geen redirect-bron zijn (ook niet via een wildcard).
  if (redirects.some((x) => matches(x.from, target))) fouten.push(`redirect-keten: ${r.from} → ${target} → …`);
  if (routePaths.has(r.from)) fouten.push(`redirect ${r.from} botst met een gewone route`);
  if (r.from === r.to) fouten.push(`redirect ${r.from} wijst naar zichzelf`);
}
if (new Set(redirects.map((r) => r.from)).size !== redirects.length) fouten.push("dubbele redirect-bron");
for (const p of indexableRoutes) if (!routePaths.has(p)) fouten.push(`indexeerbare route ${p} bestaat niet in App.tsx`);
for (const p of ["/strategiegesprek", "/aanpak"]) if (!routePaths.has(p)) fouten.push(`route ${p} ontbreekt in App.tsx`);
for (const p of ["/adviesgesprek", "/samenwerken", "/voor-wie", "/oplossingen", "/oplossingen/:id"]) if (routePaths.has(p)) fouten.push(`${p} is nog een gewone route; hoort een redirect te zijn`);
if (!app.includes("redirects.map")) fouten.push("App.tsx moet redirects uit src/content/redirects.ts renderen");

// Sitemap = indexableRoutes (genereer met scripts/generate-sitemap.ts).
const sitemap = readFileSync("public/sitemap.xml", "utf8");
const sitemapPaths = new Set([...sitemap.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || "/"));
for (const p of sitemapRoutes) if (!sitemapPaths.has(p)) fouten.push(`sitemap.xml mist ${p} (draai npx tsx scripts/generate-sitemap.ts)`);
for (const p of sitemapPaths) if (!sitemapRoutes.includes(p)) fouten.push(`sitemap.xml bevat ${p}, maar dat is geen indexeerbare route`);
for (const r of redirects) if (indexableRoutes.some((p) => matches(r.from, p))) fouten.push(`indexeerbare route valt onder redirect ${r.from}`);
// Gearchiveerde pagina's (noindex) blijven bereikbaar, maar staan niet in de sitemap.
for (const p of archivedRoutes) {
  if (!routePaths.has(p)) fouten.push(`gearchiveerde route ${p} bestaat niet in App.tsx`);
  if (sitemapPaths.has(p)) fouten.push(`sitemap.xml bevat gearchiveerde route ${p}`);
}

// Nichepagina's (Task 5): bereikbaar, noindex, niet in de sitemap.
if (nicheRoutes.length !== 8) fouten.push(`verwacht 8 nicheRoutes, kreeg ${nicheRoutes.length}`);
for (const p of nicheRoutes) {
  if (!routePaths.has(p)) fouten.push(`nichepagina ${p} bestaat niet in App.tsx`);
  if (sitemapPaths.has(p)) fouten.push(`sitemap.xml bevat nichepagina ${p}`);
  if (indexableRoutes.includes(p)) fouten.push(`nichepagina ${p} staat in indexableRoutes`);
}

if (fouten.length) { console.error(`✗ ${fouten.length}:\n- ${fouten.join("\n- ")}`); process.exit(1); }
console.log("✓ redirects en routes kloppen");
