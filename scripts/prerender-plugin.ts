import { execSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react-swc";
import { build, type Plugin } from "vite";

/**
 * Schrijft na `vite build` per route een eigen index.html met tekst en head-tags, zodat crawlers
 * zonder JavaScript de pagina kunnen lezen. Faalt dit, dan faalt de build (build brief 2026-12-23 §13: niet stil
 * slagen). Routes uit `requiredRoutes` moeten een H1 bevatten.
 * Daarnaast, uit dezelfde routelijst (dus nooit verouderd):
 * - dist/sitemap.xml met alleen indexeerbare routes en een lastmod per pagina;
 * - dist/404.html (noindex) voor hosts die bij een onbekend pad een 404-pagina uitserveren;
 * - per oude URL uit content/redirects.ts een klein HTML-bestand dat direct doorverwijst (canonical + meta refresh),
 *   zodat zoekmachines de verhuizing ook zonder JavaScript zien. De host kent geen 301-regels.
 */

/** Datum van de laatste wijziging aan de site-inhoud (git), als lastmod voor pagina's zonder eigen datum. */
function contentDate(root: string): string {
  try {
    const d = execSync("git log -1 --format=%cs -- src/content src/pages src/components", { cwd: root, stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
  } catch { /* geen git in de build-omgeving */ }
  return new Date().toISOString().slice(0, 10);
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
        const { render, routes, requiredRoutes, sitemapEntries, redirectList, siteUrl } = await import(pathToFileURL(path.join(outDir, "entry-server.js")).href);
        const template = readFileSync(path.join(root, "dist/index.html"), "utf8")
          .replace(/<title>.*?<\/title>\s*/s, "")
          .replace(/<meta data-rh="true"[^>]*>\s*/g, "");
        for (const route of routes as string[]) {
          const { html, head } = render(route);
          const page = template
            .replace("</head>", `${head}\n  </head>`)
            .replace('<div id="root"></div>', `<div id="root" data-route="${route}">${html}</div>`);
          const dir = path.join(root, "dist", route);
          mkdirSync(dir, { recursive: true });
          writeFileSync(path.join(dir, "index.html"), page);
          if ((requiredRoutes as string[]).includes(route) && !/<h1[\s>]/.test(html)) throw new Error(`prerender: ${route} heeft geen H1`);
        }
        for (const r of requiredRoutes as string[]) if (!(routes as string[]).includes(r)) throw new Error(`prerender: vereiste route ${r} ontbreekt`);
        // 404-pagina (noindex), voor hosts die 404.html met status 404 uitserveren.
        {
          const { html, head } = render("/404");
          writeFileSync(path.join(root, "dist/404.html"), template.replace("</head>", `${head}\n  </head>`).replace('<div id="root"></div>', `<div id="root">${html}</div>`));
        }
        // Sitemap uit dezelfde lijst als de prerender.
        const fallbackDate = contentDate(root);
        const entries = sitemapEntries as { path: string; lastmod?: string }[];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries
          .map((e) => `  <url><loc>${siteUrl}${e.path === "/" ? "/" : e.path}</loc><lastmod>${e.lastmod ?? fallbackDate}</lastmod></url>`)
          .join("\n")}\n</urlset>\n`;
        writeFileSync(path.join(root, "dist/sitemap.xml"), xml);
        // Oude URL's: statische doorverwijzing. Jokerpaden ("/*") en paden die al een echte pagina zijn, slaan we over.
        const known = new Set(routes as string[]);
        let stubs = 0;
        for (const r of redirectList as { from: string; to: string }[]) {
          if (r.from.includes("*") || known.has(r.from)) continue;
          const dir = path.join(root, "dist", r.from);
          mkdirSync(dir, { recursive: true });
          writeFileSync(path.join(dir, "index.html"), redirectStub(siteUrl, r.to));
          stubs++;
        }
        console.log(`✓ prerender: ${routes.length} routes, sitemap met ${entries.length} URL's, ${stubs} doorverwijzingen, 404.html`);
      } catch (error) {
        console.error("✗ prerender mislukt:", error);
        throw error;
      } finally {
        rmSync(outDir, { recursive: true, force: true });
      }
    },
  };
}
