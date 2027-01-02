import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react-swc";
import { build, type Plugin } from "vite";

/**
 * Schrijft na `vite build` per route een eigen index.html met tekst en head-tags, zodat crawlers
 * zonder JavaScript de pagina kunnen lezen. Faalt dit, dan faalt de build (build brief 2026-12-23 §13: niet stil
 * slagen). Routes uit `requiredRoutes` moeten een H1 bevatten.
 * Daarnaast, uit dezelfde routelijst (dus nooit verouderd):
 * - dist/sitemap.xml met alleen indexeerbare routes en een lastmod per pagina (zie LASTMOD_FILE);
 * - per route die pas in de browser laadt (archief, /brand, /bedankt) een lege pagina met noindex en een eigen canonical,
 *   zodat de host daar niet de homepage-HTML voor teruggeeft;
 * - dist/404.html (noindex) voor hosts die bij een onbekend pad een 404-pagina uitserveren;
 * - per oude URL uit content/redirects.ts een klein HTML-bestand dat direct doorverwijst (canonical + meta refresh),
 *   zodat zoekmachines de verhuizing ook zonder JavaScript zien (alleen op een host zonder 301-regels).
 *
 * Op Cloudflare Pages (de build daar zet CF_PAGES=1; lokaal: `npm run build:cf`) wijkt de uitvoer op twee punten af:
 * - een pagina staat als dist/<route>.html in plaats van dist/<route>/index.html. Pages serveert een index.html in een
 *   map alleen op het adres mét schuine streep en stuurt het adres zonder streep daarheen door; onze canonieke adressen
 *   hebben geen streep;
 * - de oude URL's gaan als echte 301 in dist/_redirects in plaats van als HTML-bestandje. Een onbekend adres krijgt
 *   dist/404.html met status 404.
 */
const FLAT = process.env.CF_PAGES === "1";

/** Schrijft de HTML van één route op de plek waar de host hem verwacht. */
function writePage(root: string, route: string, page: string) {
  if (FLAT && route !== "/") {
    const file = path.join(root, "dist", `${route}.html`);
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, page);
    return;
  }
  const dir = path.join(root, "dist", route);
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, "index.html"), page);
}

/** Datum van de laatste wijziging aan de site-inhoud (git), als lastmod voor pagina's zonder eigen datum. */
function contentDate(root: string): string {
  try {
    const d = execSync("git log -1 --format=%cs -- src/content src/pages src/components", { cwd: root, stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
  } catch { /* geen git in de build-omgeving */ }
  return new Date().toISOString().slice(0, 10);
}

/**
 * Wijzigingsdatum per pagina voor de sitemap. Per route staat hier een vingerafdruk van de zichtbare tekst, de titel
 * en de description, met de datum waarop die voor het laatst veranderde. Zo krijgt alleen een pagina die echt is
 * gewijzigd een nieuwe lastmod; zoekmachines negeren lastmod als elke pagina bij elke build een nieuwe datum krijgt.
 * Bijwerken na een inhoudelijke wijziging: `npm run seo:lastmod`. Is de lijst niet bijgewerkt, dan krijgt een
 * gewijzigde pagina de datum van de laatste contentwijziging (de build faalt daar niet op).
 */
const LASTMOD_FILE = "src/content/lastmod.json";
type LastmodList = Record<string, { hash: string; date: string }>;

function fingerprint(html: string, head: string): string {
  const pick = (re: RegExp) => head.match(re)?.[1] ?? "";
  const text = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return createHash("sha256").update([pick(/<title[^>]*>([^<]*)</), pick(/name="description" content="([^"]*)"/), text].join("\n")).digest("hex").slice(0, 16);
}

const escapeHtml = (v: string) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function redirectStub(siteUrl: string, to: string): string {
  const [pathPart, hash = ""] = to.split("#");
  const target = escapeHtml(to);
  const js = `location.replace(${JSON.stringify(pathPart)}+location.search+(location.hash||${JSON.stringify(hash ? `#${hash}` : "")}))`;
  return `<!DOCTYPE html>
<html lang="nl">
  <head>
    <meta charset="UTF-8" />
    <title>Deze pagina is verhuisd | Lead Velocity</title>
    <link rel="canonical" href="${escapeHtml(siteUrl + (pathPart === "/" ? "/" : pathPart))}" />
    <script>${js}</script>
    <meta http-equiv="refresh" content="0; url=${target}" />
  </head>
  <body><p>Deze pagina is verhuisd. <a href="${target}">Ga verder</a>.</p></body>
</html>
`;
}
export function prerender(): Plugin {
  let root = "";
  let define: Record<string, unknown> | undefined;
  return {
    name: "lv-prerender",
    apply: "build",
    configResolved(config) {
      root = config.root;
      define = config.define; // o.a. __LV_PILOT_PREVIEW__, zodat de prerender dezelfde vlag ziet als de bundel
    },
    async closeBundle() {
      const outDir = path.join(root, "node_modules/.lv-prerender");
      try {
        await build({
          root,
          configFile: false,
          logLevel: "error",
          define,
          plugins: [react()],
          publicDir: false,
          resolve: { alias: { "@": path.join(root, "src") } },
          ssr: { noExternal: ["react-helmet-async"] },
          build: { ssr: "src/entry-server.tsx", outDir, emptyOutDir: true },
        });
        const { render, routes, requiredRoutes, shellRoutes, sitemapEntries, redirectList, siteUrl } = await import(pathToFileURL(path.join(outDir, "entry-server.js")).href);
        const template = readFileSync(path.join(root, "dist/index.html"), "utf8")
          .replace(/<title>.*?<\/title>\s*/s, "")
          .replace(/<meta data-rh="true"[^>]*>\s*/g, "");
        const hashes = new Map<string, string>();
        for (const route of routes as string[]) {
          const { html, head } = render(route);
          hashes.set(route, fingerprint(html, head));
          const page = template
            .replace("</head>", `${head}\n  </head>`)
            .replace('<div id="root"></div>', `<div id="root" data-route="${route}">${html}</div>`);
          writePage(root, route, page);
          if ((requiredRoutes as string[]).includes(route) && !/<h1[\s>]/.test(html)) throw new Error(`prerender: ${route} heeft geen H1`);
        }
        for (const r of requiredRoutes as string[]) if (!(routes as string[]).includes(r)) throw new Error(`prerender: vereiste route ${r} ontbreekt`);
        // 404-pagina (noindex), voor hosts die 404.html met status 404 uitserveren.
        {
          const { html, head } = render("/404");
          writeFileSync(path.join(root, "dist/404.html"), template.replace("</head>", `${head}\n  </head>`).replace('<div id="root"></div>', `<div id="root">${html}</div>`));
        }
        // Routes die pas in de browser laden: lege pagina met noindex en een eigen canonical (geen data-route, dus een schone render).
        for (const route of shellRoutes as string[]) {
          const head = `<title data-rh="true">Lead Velocity</title><meta data-rh="true" name="robots" content="noindex, follow" /><link data-rh="true" rel="canonical" href="${escapeHtml(siteUrl + route)}" />`;
          writePage(root, route, template.replace("</head>", `${head}\n  </head>`));
        }
        // Sitemap uit dezelfde lijst als de prerender. Lastmod: eigen datum van een artikel, anders de datum uit LASTMOD_FILE.
        const fallbackDate = contentDate(root);
        const entries = sitemapEntries as { path: string; lastmod?: string }[];
        const lastmodPath = path.join(root, LASTMOD_FILE);
        const known: LastmodList = existsSync(lastmodPath) ? JSON.parse(readFileSync(lastmodPath, "utf8")) : {};
        const next: LastmodList = {};
        const update = process.env.LV_UPDATE_LASTMOD === "1";
        // Bij het bijwerken is de wijziging van nu (vaak nog niet gecommit): de datum van vandaag. Een eerste lijst en
        // een build met een verouderde lijst vallen terug op de datum van de laatste contentcommit.
        const changedDate = update && Object.keys(known).length ? new Date().toISOString().slice(0, 10) : fallbackDate;
        let stale = 0;
        for (const e of entries) {
          const hash = hashes.get(e.path) ?? "";
          const prev = known[e.path];
          if (prev?.hash === hash) next[e.path] = prev;
          else { next[e.path] = { hash, date: changedDate }; stale++; }
        }
        if (update) {
          writeFileSync(lastmodPath, `${JSON.stringify(next, null, 2)}\n`);
          console.log(`✓ ${LASTMOD_FILE}: ${stale} pagina('s) bijgewerkt naar ${changedDate}`);
        } else if (stale) {
          console.warn(`⚠ lastmod: ${stale} pagina('s) gewijzigd sinds ${LASTMOD_FILE}; draai \`npm run seo:lastmod\` en commit het bestand`);
        }
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries
          .map((e) => `  <url><loc>${siteUrl}${e.path === "/" ? "/" : e.path}</loc><lastmod>${e.lastmod ?? next[e.path].date}</lastmod></url>`)
          .join("\n")}\n</urlset>\n`;
        writeFileSync(path.join(root, "dist/sitemap.xml"), xml);
        // Oude URL's. Jokerpaden ("/*") en paden die al een echte pagina zijn, slaan we over: een regel in _redirects
        // gaat altijd vóór een bestaand bestand, dus "/oplossingen/*" zou ook de echte oplossingspagina's doorsturen.
        // Een onbekend pad onder zo'n joker krijgt op Cloudflare de 404-pagina; de app stuurt de bezoeker daarna zelf door.
        const written = new Set([...(routes as string[]), ...(shellRoutes as string[])]);
        const moved = (redirectList as { from: string; to: string }[]).filter((r) => !r.from.includes("*") && !written.has(r.from));
        if (FLAT) {
          // Cloudflare neemt de querystring van het verzoek mee naar het doel (gecontroleerd met `wrangler pages dev`).
          const lines = moved.flatMap((r) => [`${r.from} ${r.to} 301`, `${r.from}/ ${r.to} 301`]);
          writeFileSync(path.join(root, "dist/_redirects"), `# Gegenereerd uit src/content/redirects.ts door scripts/prerender-plugin.ts. Niet met de hand wijzigen.\n${lines.join("\n")}\n`);
        } else {
          for (const r of moved) writePage(root, r.from, redirectStub(siteUrl, r.to));
        }
        console.log(`✓ prerender${FLAT ? " (Cloudflare Pages)" : ""}: ${routes.length} routes, ${shellRoutes.length} lege noindex-pagina's, sitemap met ${entries.length} URL's, ${moved.length} doorverwijzingen${FLAT ? " in _redirects" : ""}, 404.html`);
      } catch (error) {
        console.error("✗ prerender mislukt:", error);
        throw error;
      } finally {
        rmSync(outDir, { recursive: true, force: true });
      }
    },
  };
}
