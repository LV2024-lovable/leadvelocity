import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react-swc";
import { build, type Plugin } from "vite";

/**
 * Schrijft na `vite build` per route een eigen index.html met tekst en head-tags, zodat crawlers
 * zonder JavaScript de pagina kunnen lezen. Faalt dit, dan blijft de gewone SPA-build staan.
 */
export function prerender(): Plugin {
  let root = "";
  return {
    name: "lv-prerender",
    apply: "build",
    configResolved(config) {
      root = config.root;
    },
    async closeBundle() {
      const outDir = path.join(root, "node_modules/.lv-prerender");
      try {
        await build({
          root,
          configFile: false,
          logLevel: "error",
          plugins: [react()],
          publicDir: false,
          resolve: { alias: { "@": path.join(root, "src") } },
          ssr: { noExternal: ["react-helmet-async"] },
          build: { ssr: "src/entry-server.tsx", outDir, emptyOutDir: true },
        });
        const { render, routes } = await import(pathToFileURL(path.join(outDir, "entry-server.js")).href);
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
        }
        console.log(`✓ prerender: ${routes.length} routes`);
      } catch (error) {
        console.warn("⚠ prerender overgeslagen, de build blijft een SPA:", error);
      } finally {
        rmSync(outDir, { recursive: true, force: true });
      }
    },
  };
}
