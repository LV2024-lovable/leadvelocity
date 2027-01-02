// Controleert de nicheregistry (build brief §4): unieke slugs en ids, zeven toepassingen, bestaande heroUseCaseId,
// drie demoscenario's, complete vragen, brand-safe copy, actueel manifest en (met --dist) de prerender en de gids-pdf's.
// Run: npm run check:niches   ·   na een build: npm run check:niches -- --dist
import { existsSync, readFileSync, statSync } from "node:fs";
import { enabledNiches, guidePath, indexableNicheRoutes, nicheLandings, niches, nicheEngineRoutes, nichePath, pilotOfferEnabled } from "../src/content/niches";
import { processFixture } from "../src/lib/niches/demo-engine";
import { MANIFEST_PATH, manifestJson } from "./niches-manifest";
import { services } from "../src/content/services";

const errors: string[] = [];
const check = (ok: unknown, msg: string) => { if (!ok) errors.push(msg); };
const dupes = (xs: string[]) => xs.filter((x, i) => xs.indexOf(x) !== i);

check(!dupes(niches.map((n) => n.slug)).length, `dubbele slugs: ${dupes(niches.map((n) => n.slug))}`);
check(!pilotOfferEnabled || process.env.VITE_PILOT_PREVIEW === "true", "pilotaanbod staat aan zonder previewvlag");

// Copy die nooit op een nichepagina mag staan (CLAUDE.md §6, brief §1).
const verboden = [/gegarandeerd/i, /\bgarantie (op|dat)/i, /\d+\s?%/, /\brevolutie/i, /digitale transformatie/i, /\bwerkstroom/i, /\b(Bart|Wilbrink)\b/, /bespaart? (je )?\d/i, /\bbinnen \d+ (dagen|uur)/i, /beperkt aantal/i, /nog maar \d/i];
const strings = (v: unknown, pad: string, out: { pad: string; s: string }[] = []) => {
  if (typeof v === "string") out.push({ pad, s: v });
  else if (Array.isArray(v)) v.forEach((x, i) => strings(x, `${pad}[${i}]`, out));
  else if (v && typeof v === "object") Object.entries(v).forEach(([k, x]) => strings(x, `${pad}.${k}`, out));
  return out;
};

for (const n of niches) {
  const p = n.slug;
  check(/^[a-z0-9-]+$/.test(n.slug), `${p}: slug niet kebab-case`);
  check(n.useCases.length === 7, `${p}: ${n.useCases.length} toepassingen (moet 7)`);
  const ids = n.useCases.map((u) => u.id);
  check(!dupes(ids).length, `${p}: dubbele toepassing-ids ${dupes(ids)}`);
  check(ids.every((id) => /^[a-z0-9-]+$/.test(id)), `${p}: toepassing-id niet kebab-case`);
  check(ids.includes(n.heroUseCaseId), `${p}: heroUseCaseId ${n.heroUseCaseId} bestaat niet`);
  check(ids.includes(n.demo.useCaseId), `${p}: demo.useCaseId bestaat niet`);
  check(new Set(n.useCases.map((u) => u.title)).size === 7 && new Set(n.useCases.map((u) => u.problem)).size === 7, `${p}: toepassingen niet inhoudelijk verschillend`);
  for (const u of n.useCases) check(u.steps.length >= 3 && u.metrics.length && u.guardrails.length && u.requiredInputs.length && u.humanDecision, `${p}/${u.id}: kaart onvolledig`);
  check(n.beyond.length === 3 && n.beyond.every((b) => services.some((x) => x.slug === b.service)), `${p}: beyond moet drie bestaande diensten noemen`);
  check(n.recognition.length >= 1 && n.recognition.length <= 3, `${p}: 1 tot 3 herkenbare situaties`);
  check(n.faq.length >= 4, `${p}: minimaal vier nichevragen`);
  check(n.seo.title.length <= 65 && n.seo.description.length >= 70 && n.seo.description.length <= 165, `${p}: seo-titel of description buiten de lengte`);
  // Demo: precies de drie soorten, en de engine geeft de bijbehorende status.
  const kinds = n.demo.fixtures.map((f) => f.kind).sort().join(",");
  check(kinds === "exception,missing,normal", `${p}: demo moet normaal, ontbrekend en uitzondering hebben (nu ${kinds})`);
  for (const f of n.demo.fixtures) {
    const o = processFixture(n.demo, f);
    check(o.status === { normal: "ready_for_review", missing: "needs_info", exception: "escalate" }[f.kind], `${p}/${f.id}: verkeerde demostatus ${o.status}`);
    check(f.flags.every((fl) => n.demo.flagLabels[fl]), `${p}/${f.id}: flag zonder uitleg`);
    check(Object.keys(f.fields).every((k) => n.demo.fields.some((d) => d.key === k)), `${p}/${f.id}: onbekend veld`);
    check(/fictie[fv]|voorbeeld|example\.invalid|06-00000000/i.test(JSON.stringify(f.source)) , `${p}/${f.id}: bron niet herkenbaar fictief`);
  }
  for (const k of Object.keys(n.demo.missingQuestions)) check(n.demo.fields.some((f) => f.key === k && f.required), `${p}: vraag voor onbekend of optioneel veld ${k}`);
  // Vragen en matching wijzen alleen naar bestaande opties en toepassingen.
  const q = n.questions;
  check(q.channels.options.length >= 2 && q.system.options.length >= 2 && q.goals.options.length >= 3, `${p}: te weinig opties in de check`);
  check(q.system.options.some((o) => o.value === "unknown"), `${p}: software zonder "Weet ik niet"`);
  for (const [k, list] of Object.entries(n.matching.channels)) { check(q.channels.options.some((o) => o.value === k), `${p}: matching-kanaal ${k} bestaat niet`); list.forEach((id) => check(ids.includes(id), `${p}: matching ${k} → ${id} bestaat niet`)); }
  for (const [k, list] of Object.entries(n.matching.goals)) { check(q.goals.options.some((o) => o.value === k), `${p}: matching-doel ${k} bestaat niet`); list.forEach((id) => check(ids.includes(id), `${p}: matching ${k} → ${id} bestaat niet`)); }
  for (const o of q.goals.options) check(n.matching.goals[o.value]?.length, `${p}: doel ${o.value} wijst nergens naar`);
  // Brand-safe copy (de interne researchsignalen tellen mee: ook die gaan naar outreach).
  for (const { pad, s } of strings(n, p)) for (const re of verboden) check(!re.test(s), `${pad}: verboden patroon ${re}: "${s.slice(0, 70)}"`);
  // "je" naar de lezer, nooit "jullie" (CLAUDE.md §6). Uitzondering: fictieve berichten van klanten in de demo.
  for (const { pad, s } of strings(n, p)) if (!/\.source\./.test(pad)) check(!/\bjullie\b/i.test(s), `${pad}: "jullie" naar de lezer: "${s.slice(0, 70)}"`);
  check(!/€|\beuro\b/i.test(JSON.stringify(n)), `${p}: geen bedragen in nichecontent (prijzen alleen in pricing.ts/pilotaanbod)`);
  check(n.guide.title.startsWith("7 processen"), `${p}: gidstitel volgt het vaste patroon`);
}

// Campagnelandingen (restaurantlanding 2027-01-01): zelfde copyregels; bedragen alleen in het rekenvoorbeeld.
check(!dupes([...niches.map((n) => n.slug), ...nicheLandings.map((l) => l.slug)]).length, "landing-slug botst met een niche");
for (const l of nicheLandings) {
  const p = `landing/${l.slug}`;
  check(/^[a-z0-9-]+$/.test(l.slug), `${p}: slug niet kebab-case`);
  check(enabledNiches.some((n) => n.slug === l.nicheSlug), `${p}: nicheSlug ${l.nicheSlug} is geen actieve niche (niche-intake weigert hem)`);
  check(l.seo.title.length <= 65 && l.seo.description.length >= 70 && l.seo.description.length <= 165, `${p}: seo-titel of description buiten de lengte`);
  check(l.steps.items.length === 3 && l.faq.items.length >= 4 && l.calculator.fields.length === 4, `${p}: drie stappen, vier vragen en vier rekenvelden`);
  for (const { pad, s } of strings(l, p)) {
    for (const re of verboden) check(!re.test(s), `${pad}: verboden patroon ${re}: "${s.slice(0, 70)}"`);
    check(!/\bjullie\b/i.test(s), `${pad}: "jullie" naar de lezer: "${s.slice(0, 70)}"`);
    if (!pad.startsWith(`${p}.calculator.`)) check(!/€|\beuro\b/i.test(s), `${pad}: bedrag buiten het rekenvoorbeeld: "${s.slice(0, 70)}"`);
  }
}

check(indexableNicheRoutes.length === 0 || process.env.ALLOW_INDEXABLE_NICHES === "true", "een nichepagina staat op indexable zonder akkoord (ALLOW_INDEXABLE_NICHES)");

// Manifest voor de Edge Function moet actueel zijn.
check(existsSync(MANIFEST_PATH) && readFileSync(MANIFEST_PATH, "utf8") === manifestJson(), `${MANIFEST_PATH} is verouderd: run npm run niches:manifest`);

// Gids-pdf's: bestaan en zijn niet leeg (in public/, dus ook in de build).
for (const n of enabledNiches) {
  const f = `public${guidePath(n)}`;
  check(existsSync(f) && statSync(f).size > 20_000 && readFileSync(f).subarray(0, 5).toString() === "%PDF-", `${f}: ontbreekt of is geen geldige pdf (run npm run niches:guides)`);
}

if (process.argv.includes("--dist")) {
  // Cloudflare Pages-build (`npm run build:cf`): dist/<route>.html; anders dist/<route>/index.html.
  const pageFile = (route: string) => (existsSync(`dist${route}.html`) ? `dist${route}.html` : `dist${route}/index.html`);
  for (const route of nicheEngineRoutes) {
    const f = pageFile(route);
    if (!existsSync(f)) { errors.push(`${f}: geen prerender`); continue; }
    const html = readFileSync(f, "utf8");
    check((html.match(/<h1[\s>]/g) ?? []).length === 1, `${f}: niet precies één H1`);
    check(/name="robots" content="noindex/.test(html) === !indexableNicheRoutes.includes(route) || route === "/automatisering", `${f}: robots klopt niet met indexable`);
    check(html.includes(`rel="canonical" href="https://leadvelocity.nl${route}"`), `${f}: canonical zonder query ontbreekt`);
  }
  for (const n of enabledNiches) {
    const html = readFileSync(pageFile(nichePath(n.slug)), "utf8");
    check(html.includes(n.useCases[6].title.replace(/&/g, "&amp;")), `${n.slug}: zevende toepassing niet in de HTML zonder JavaScript`);
    check(!html.includes("data-pilot-offer"), `${n.slug}: pilotaanbod in een productiebuild`);
  }
  const sitemap = readFileSync("dist/sitemap.xml", "utf8");
  for (const r of nicheEngineRoutes) check(sitemap.includes(`${r}<`) === indexableNicheRoutes.includes(r), `sitemap: ${r} klopt niet met indexable`);
  check(!existsSync("dist/automatisering/bestaat-niet/index.html") && !existsSync("dist/automatisering/bestaat-niet.html"), "onbekende slug heeft een prerender");
}

if (errors.length) { for (const e of errors) console.log("✗", e); console.log(`✗ ${errors.length} fout(en)`); process.exit(1); }
console.log(`✓ niches kloppen (${niches.length} in de registry, ${enabledNiches.length} actief${process.argv.includes("--dist") ? ", prerender gecontroleerd" : ""})`);
