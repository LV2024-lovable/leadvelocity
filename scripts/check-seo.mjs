// Run na `npm run build`: node scripts/check-seo.mjs
// Controleert de prerender in dist/: titel, description, canonical, robots, H1, JSON-LD, interne links, sitemap en weespagina's.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const DIST = "dist";
const HOST = "https://leadvelocity.nl";
// Twee indelingen: <route>/index.html (standaard) en <route>.html (Cloudflare Pages, `npm run build:cf`).
const FLAT = existsSync(join(DIST, "_redirects"));
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : f === "index.html" || (FLAT && f.endsWith(".html") && p !== join(DIST, "404.html")) ? [p] : []; });
const pages = walk(DIST).map((file) => {
  const html = readFileSync(file, "utf8");
  const path = "/" + relative(DIST, file).replace(/(^|\/)index\.html$/, "").replace(/\.html$/, "").replace(/\/$/, "");
  const pick = (re) => (html.match(re) || [])[1];
  const decode = (s) => s?.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'");
  return {
    path: path === "/" ? "/" : path, html,
    stub: /http-equiv="refresh"/.test(html),
    title: decode(pick(/<title[^>]*>([^<]*)<\/title>/)),
    description: decode(pick(/<meta[^>]*name="description"[^>]*content="([^"]*)"/)),
    canonical: pick(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/),
    noindex: /name="robots"[^>]*noindex/.test(html),
    // Lege pagina voor een route die pas in de browser laadt (archief, /brand): alleen head-tags, geen tekst.
    shell: /<div id="root"><\/div>/.test(html),
    h1: (html.match(/<h1[\s>]/g) || []).length,
    ld: [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]),
    links: [...new Set([...html.matchAll(/<a[^>]*href="(\/[^"#?]*)[^"]*"/g)].map((m) => m[1].replace(/\/$/, "") || "/"))],
  };
});
const real = pages.filter((p) => !p.stub);
const byPath = new Map(pages.map((p) => [p.path, p]));
const errors = [], warnings = [];
// Cloudflare Pages: de doorverwijzingen staan als 301 in _redirects. Elk doel moet een pagina zijn, elke bron juist niet
// (een regel gaat vóór een bestand), en een map met index.html zou op Pages een adres met schuine streep opleveren.
let redirectCount = pages.length - real.length;
if (FLAT) {
  const rules = readFileSync(join(DIST, "_redirects"), "utf8").split("\n").filter((l) => l && !l.startsWith("#")).map((l) => l.split(/\s+/));
  redirectCount = 0;
  for (const [from, to, code] of rules) {
    if (code !== "301") errors.push(`_redirects: ${from} heeft code ${code}, verwacht 301`);
    if (from.includes("*") || from.includes(":")) errors.push(`_redirects: ${from} is een jokerregel; die stuurt ook bestaande pagina's door`);
    if (!byPath.has(to.split("#")[0])) errors.push(`_redirects: doel ${to} van ${from} is geen pagina`);
    if (from.endsWith("/")) continue;
    redirectCount++;
    if (byPath.has(from)) errors.push(`_redirects: ${from} is ook een pagina`);
    byPath.set(from, { path: from, stub: true });
  }
  for (const p of real) if (p.path !== "/" && existsSync(join(DIST, p.path, "index.html"))) errors.push(`${p.path}: index.html in een map; Cloudflare Pages verwacht ${p.path}.html`);
  if (!existsSync(join(DIST, "404.html"))) errors.push("404.html ontbreekt; zonder dat bestand geeft Cloudflare Pages de homepage terug bij een onbekend adres");
  if (!existsSync(join(DIST, "_headers"))) errors.push("_headers ontbreekt");
}
const sitemap = existsSync(join(DIST, "sitemap.xml")) ? [...readFileSync(join(DIST, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]) : [];
if (!sitemap.length) errors.push("sitemap.xml ontbreekt of is leeg");
const sitemapPaths = new Set(sitemap.map((u) => u.replace(HOST, "").replace(/\/$/, "") || "/"));
for (const u of sitemap) if (!u.startsWith(HOST + "/")) errors.push(`sitemap: verkeerde host ${u}`);

const seen = { title: new Map(), description: new Map() };
const inbound = new Map(real.map((p) => [p.path, 0]));
for (const p of real) {
  const want = HOST + (p.path === "/" ? "" : p.path);
  if (!p.title) errors.push(`${p.path}: geen title`);
  if (p.canonical !== want) errors.push(`${p.path}: canonical ${p.canonical} ≠ ${want}`);
  if (p.shell) { if (!p.noindex) errors.push(`${p.path}: lege pagina zonder noindex`); }
  else if (p.h1 !== 1) errors.push(`${p.path}: ${p.h1} H1's`);
  for (const raw of p.ld) { try { JSON.parse(raw); } catch { errors.push(`${p.path}: ongeldige JSON-LD`); } }
  if (/www\.leadvelocity\.nl/.test(p.html)) errors.push(`${p.path}: bevat nog www.leadvelocity.nl`);
  if (!p.noindex) {
    if (!p.description) errors.push(`${p.path}: geen description`);
    if (!sitemapPaths.has(p.path)) errors.push(`${p.path}: indexeerbaar maar niet in sitemap`);
    if (p.title && p.title.length > 65) warnings.push(`${p.path}: title ${p.title.length} tekens`);
    if (p.description && (p.description.length > 165 || p.description.length < 70)) warnings.push(`${p.path}: description ${p.description.length} tekens`);
    for (const k of ["title", "description"]) { if (p[k]) { if (seen[k].has(p[k])) errors.push(`${p.path}: zelfde ${k} als ${seen[k].get(p[k])}`); else seen[k].set(p[k], p.path); } }
    if (!p.ld.length) warnings.push(`${p.path}: geen structured data`);
  } else if (sitemapPaths.has(p.path)) errors.push(`${p.path}: noindex maar wel in sitemap`);
  for (const l of p.links) {
    if (/\.[a-z0-9]+$/i.test(l)) { if (!existsSync(join(DIST, l))) errors.push(`${p.path}: dood bestand ${l}`); continue; }
    const t = byPath.get(l);
    if (!t) { warnings.push(`${p.path}: link naar ${l} zonder prerender (SPA-route of dood)`); continue; }
    if (t.stub) warnings.push(`${p.path}: link naar doorverwijzing ${l}`);
    if (l !== p.path && inbound.has(l)) inbound.set(l, inbound.get(l) + 1);
  }
}
// De host geeft bij een onbekend pad dist/index.html terug. Elke route uit de app hoort dus een eigen bestand te hebben;
// een link naar een pad zonder bestand valt hierboven al op als waarschuwing.
const lastmods = existsSync(join(DIST, "sitemap.xml")) ? [...readFileSync(join(DIST, "sitemap.xml"), "utf8").matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]) : [];
const today = new Date().toISOString().slice(0, 10);
for (const d of lastmods) if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || d > today) errors.push(`sitemap: ongeldige of toekomstige lastmod ${d}`);
if (lastmods.length !== sitemap.length) errors.push("sitemap: niet elke URL heeft een lastmod");
for (const s of sitemapPaths) if (!byPath.has(s)) errors.push(`sitemap: ${s} heeft geen pagina`);
for (const [path, n] of inbound) { const pg = byPath.get(path); if (!pg.noindex && n === 0) errors.push(`${path}: weespagina (geen interne links)`); else if (!pg.noindex && n < 3) warnings.push(`${path}: maar ${n} pagina('s) linken hierheen`); }

console.log(`${real.length} pagina's (${real.filter((p) => !p.noindex).length} indexeerbaar, ${real.filter((p) => p.shell).length} leeg met noindex), ${redirectCount} doorverwijzingen, ${sitemap.length} URL's in de sitemap`);
if (process.argv.includes("--table")) for (const p of real.filter((p) => !p.noindex)) console.log(`${p.path}\t${p.title?.length}\t${p.description?.length}\t${inbound.get(p.path)}\t${p.title}`);
for (const w of warnings) console.log("⚠", w);
for (const e of errors) console.log("✗", e);
console.log(errors.length ? `✗ ${errors.length} fout(en), ${warnings.length} waarschuwing(en)` : `✓ geen fouten, ${warnings.length} waarschuwing(en)`);
process.exit(errors.length ? 1 : 0);
