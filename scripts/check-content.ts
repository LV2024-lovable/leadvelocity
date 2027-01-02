/**
 * Content-check — draait als test. Run: npx tsx scripts/check-content.ts
 * Bron: docs/superpowers/specs/2026-11-04-ai-implementatiepartner-design.md (§3, §5, §6, §8);
 * tone-regels uit CLAUDE.md §6.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import {
  packages, formatEuro, categories, demos, nicheDemos, campaigns, faqs,
  nicheDemoById, categoryById, DEMO_CLOSING, DEMO_LABEL, redirects, home,
  mainNav, ctaLabels, aanpakPage, checkPage,
  prijzenPage, indexableRoutes, archivedRoutes, over, contact,
} from "../src/content";
import * as content from "../src/content";

const fouten: string[] = [];
const check = (ok: boolean, m: string) => { if (!ok) fouten.push(m); };

// --- prijzen (§6) ---
const verwacht: Record<string, [number, number, number | undefined]> = {
  voorbereiden: [2950, 595, 0.5],
  werkstroom: [4950, 1250, 1],
  opschalen: [7950, 1950, 2],
  custom: [12500, 2500, undefined],
};
check(packages.map((p) => p.id).join(",") === "voorbereiden,werkstroom,opschalen,custom", "pakketvolgorde onjuist");
for (const p of packages) {
  const [s, m, u] = verwacht[p.id];
  check(p.setupFrom === s, `${p.id}: setupFrom ${p.setupFrom} ≠ ${s}`);
  check(p.monthlyFrom === m, `${p.id}: monthlyFrom ${p.monthlyFrom} ≠ ${m}`);
  check(p.changeHoursPerMonth === u, `${p.id}: changeHoursPerMonth ${p.changeHoursPerMonth} ≠ ${u}`);
}
check(packages.find((p) => p.id === "werkstroom")?.badge === "Aanbevolen start", "Compleet (id werkstroom) mist badge 'Aanbevolen start'");
// Pakketnamen (besluit Bart 2026-10-12); id's blijven ongewijzigd voor bestaande ?package=-links.
check(packages.map((p) => p.name).join(",") === "Start,Compleet,Opschalen,Maatwerk", `pakketnamen onjuist: ${packages.map((p) => p.name).join(",")}`);
check(packages.filter((p) => p.badge).length === 1, "precies één pakket mag een badge hebben");
check(formatEuro(12500) === "€12.500" && formatEuro(595) === "€595", "formatEuro onjuist");

// --- aantallen en verwijzingen ---
check(categories.length === 4 && nicheDemos.length === 4 && campaigns.length === 4, "verwacht 4×3 categorieën/doelgroepdemo's/campagnes");
for (const c of categories) {
  check(!!nicheDemoById(c.demoId), `categorie ${c.id}: demo ${c.demoId} bestaat niet`);
  check(c.tasks.length >= 4 && c.limits.length >= 1 && c.measures.length >= 2, `categorie ${c.id}: taken/grenzen/meet onvolledig`);
  check(c.seoTitle.endsWith("| Lead Velocity"), `categorie ${c.id}: seoTitle eindigt niet op '| Lead Velocity'`);
}
for (const c of campaigns) {
  check(c.noindex === true, `campagne ${c.id}: noindex moet true zijn`);
  check(!!nicheDemoById(c.demoId) && !!categoryById(c.categoryId), `campagne ${c.id}: demo/categorie bestaat niet`);
  check(c.tasks.length === 3, `campagne ${c.id}: precies 3 taken`);
}
for (const d of [...demos, ...nicheDemos]) {
  check(d.evidence === "illustrative", `demo ${d.id}: evidence moet 'illustrative' zijn`);
  check(d.input.fields.some((f) => f.value === null), `demo ${d.id}: moet een ontbrekend veld hebben`);
}
check(DEMO_CLOSING === "Dit voorbeeld laat de werkwijze zien. De inrichting en uitkomst hangen af van je proces en gegevens.", "DEMO_CLOSING wijkt af van §14");

// --- tone (§3, §6) over ALLE strings in src/content ---
const verboden = [
  /digitale transformatie/i, /\brevolutie/i, /toekomstbestendig/i, /growth engine/i, /eindeloze mogelijkheden/i,
  /meest gekozen/i, /gegarandeerd/i, /geld terug/i, /niet tevreden/i, /\d+\s?%/, /\bsaai\b/i, /oudbollig/i,
  /volledig autonoom/i, /AVG-proof/i,
];
const strings: { pad: string; s: string }[] = [];
const walk = (v: unknown, pad: string) => {
  if (typeof v === "string") strings.push({ pad, s: v });
  else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${pad}[${i}]`));
  else if (v && typeof v === "object") Object.entries(v).forEach(([k, x]) => walk(x, `${pad}.${k}`));
};
Object.entries(content).forEach(([k, v]) => { if (typeof v !== "function") walk(v, k); });
for (const { pad, s } of strings) for (const re of verboden) check(!re.test(s), `${pad}: verboden patroon ${re} in "${s.slice(0, 80)}"`);
// Bureau, geen persoonsnamen in de copy (besluit Bart 2026-12-17; vervangt 2026-11-04 en 2026-11-08).
check(!strings.some(({ s }) => /\b(Bart|Wilbrink|Jeff|Nigel)\b/.test(s)), "geen persoonsnamen in de copy");
check(!/Wilbrink|\bBart\b/.test(readFileSync("public/llms.txt", "utf8")), "geen persoonsnamen in llms.txt");
check(!/Wilbrink/.test(readFileSync("src/content/schema.ts", "utf8")), "geen persoon in de structured data");
check(contact.address.street === "Dynamostraat 44" && contact.address.city === "Amsterdam" && !("postalCode" in contact.address), "adres: Dynamostraat 44, Amsterdam, zonder verzonnen postcode");
check(!strings.some(({ s }) => /\bKvK[:\s]*\d/i.test(s)), "geen KvK-nummer in copy tot Bart het aanlevert");

// --- llms.txt noemt dezelfde prijzen als pricing.ts ---
const llms = readFileSync("public/llms.txt", "utf8");
for (const p of packages) for (const n of [p.setupFrom, p.monthlyFrom]) {
  const bedrag = `€${n.toLocaleString("nl-NL")}`;
  check(llms.includes(bedrag), `public/llms.txt mist ${bedrag} (${p.name})`);
}

// --- geen euro-literals buiten src/content ---
const scan = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? scan(p) : /\.tsx?$/.test(f) ? [p] : [];
  });
for (const dir of ["src/pages/site", "src/components/site"]) {
  let files: string[] = [];
  try { files = scan(dir); } catch { continue; }
  for (const f of files) check(!/€\s?\d/.test(readFileSync(f, "utf8")), `${f}: euro-literal gevonden — prijzen alleen uit src/content/pricing.ts`);
}

// --- geen dode of verouderde CTA's in src/ (/#contact, AI Ops Audit) ---
// Uitzondering: src/content/redirects.ts mag /ai-ops-audit als redirect-bron noemen.
const ctaVerboden: [RegExp, string][] = [
  [/href="\/#contact"/, 'href="/#contact"'],
  [/href:\s*['"]\/#contact['"]/, "href: '/#contact'"],
  [/\/ai-ops-audit/, "/ai-ops-audit"],
  [/AI Ops Audit/, "AI Ops Audit"],
  // Oude routes (spec 2026-11-04 §5): alleen nog als redirect-bron.
  [/["'`]\/adviesgesprek\b/, "/adviesgesprek"],
  [/["'`]\/samenwerken\b/, "/samenwerken"],
  [/["'`]\/voor-wie\b/, "/voor-wie"],
];
for (const f of scan("src")) {
  const tekst = readFileSync(f, "utf8");
  const pad = f.replace(/\\/g, "/");
  const isRedirects = pad === "src/content/redirects.ts";
  for (const [re, label] of ctaVerboden) {
    if (isRedirects && label.startsWith("/")) continue;
    check(!re.test(tekst), `${f}: verboden CTA-patroon ${label} — gebruik checkHref() uit src/lib/cta.ts`);
  }
}

// --- "werkstroomcheck" komt niet meer voor in copy (besluit Bart, 2026-10-11; nu "gratis strategiegesprek") ---
// Toegestaan: de Supabase-functienaam en de redirect-bron van de oude URL.
const toegestaanWsc = [/functions\.invoke\(["']werkstroomcheck["']/g, /supabase\/functions\/werkstroomcheck/g, /from: "\/werkstroomcheck"/g];
for (const f of scan("src")) {
  let tekst = readFileSync(f, "utf8");
  for (const re of toegestaanWsc) tekst = tekst.replace(re, "");
  check(!/werkstroomcheck/i.test(tekst), `${f}: bevat nog "werkstroomcheck" — gebruik ctaLabels`);
}

// --- messagingstrategie 2026-10-11: segment-H1's, situaties, taal ---
for (const c of categories) {
  check(c.h1.split(/\s+/).length <= 10, `categorie ${c.id}: h1 langer dan 10 woorden`);
  check(Array.isArray(c.situations) && c.situations.length === 3, `categorie ${c.id}: precies 3 situations`);
  // "geen AI in h1/sub" vervallen — besluit Bart 2026-10-12: AI-partner-positionering in de H1.
}
const vaag = [/uitzoekwerk/i, /\bwerkstroom\b/i, /conceptactie/i, /commerci[eë]le voorbereiding/i];
const heroTeksten: { pad: string; s: string }[] = [];
const walkHome = (v: unknown, pad: string) => {
  if (typeof v === "string") heroTeksten.push({ pad, s: v });
  else if (Array.isArray(v)) v.forEach((x, i) => walkHome(x, `${pad}[${i}]`));
  else if (v && typeof v === "object") Object.entries(v).forEach(([k, x]) => walkHome(x, `${pad}.${k}`));
};
walkHome(home, "home");
categories.forEach((c) => { walkHome(c.h1, `${c.id}.h1`); walkHome(c.sub, `${c.id}.sub`); walkHome(c.situations, `${c.id}.situations`); });
for (const { pad, s } of heroTeksten) for (const re of vaag) check(!re.test(s), `${pad}: vaag woord ${re} — gebruik concrete taal (strategie §8)`);
check(faqs.some((f) => f.id === "ai") && faqs.some((f) => f.id === "mensen"), "FAQ mist ai of mensen");

// --- "werkstroom" verdwijnt uit alle zichtbare copy (besluit Bart 2026-10-12) ---
// Overgeslagen: interne sleutels (id, faqIds, processKey, ctaProcess) en redirect-bronnen (from).
const nietZichtbaar = /\.(id|faqIds|processKey|ctaProcess|from|packageId|packageIds)(\[\d+\])?$/;
for (const { pad, s } of strings) {
  if (nietZichtbaar.test(pad)) continue;
  check(!/werkstro(om|men)/i.test(s), `${pad}: bevat "werkstroom" — gebruik "oplossing" of "proces" (besluit 2026-10-12)`);
}

for (const dir of ["src/pages/site", "src/components/site"]) {
  for (const f of scan(dir)) {
    const tekst = readFileSync(f, "utf8").replace(/package[=:]\s*["']?werkstroom\b/g, "");
    check(!/werkstro(om|men)(?!check)/i.test(tekst), `${f}: bevat "werkstroom" in copy (besluit 2026-10-12)`);
  }
}

// --- CLAUDE.md noemt dezelfde prijzen ---
const claude = readFileSync("CLAUDE.md", "utf8");
for (const p of packages) {
  check(claude.includes(`${p.name} — ${formatEuro(p.setupFrom)} + ${formatEuro(p.monthlyFrom)}`), `CLAUDE.md mist "${p.name} — ${formatEuro(p.setupFrom)} + ${formatEuro(p.monthlyFrom)}"`);
}

// --- redirects ---
check(redirects.every((r) => r.from !== r.to && r.to.startsWith("/")), "redirect met lege of identieke bestemming");

// --- Navigatie en knoppen (spec 2026-11-04 §5, §6) ---
// Menu en knoppen: redesign 2026-12-10 (akkoord Bart).
check(mainNav.map((l) => l.label).join("|") === "Home|Diensten|Oplossingen|Cases|Aanpak|Prijzen|Over ons|Contact", `mainNav moet Home|Diensten|Oplossingen|Cases|Aanpak|Prijzen|Over ons|Contact zijn, kreeg ${mainNav.map((l) => l.label).join("|")}`);
check(mainNav.map((l) => l.href).join("|") === "/|/diensten|/oplossingen|/cases|/aanpak|/prijzen|/over|/contact", `mainNav-routes onjuist: ${mainNav.map((l) => l.href).join("|")}`);
check(ctaLabels.primary === "Plan een gratis strategiegesprek", `ctaLabels.primary onjuist: "${ctaLabels.primary}"`);
check(ctaLabels.short === "Plan een gesprek", `ctaLabels.short onjuist: "${ctaLabels.short}"`);
check(ctaLabels.micro === "Gratis · 20 minuten · daarna een kort plan", `ctaLabels.micro onjuist: "${ctaLabels.micro}"`);

// --- Geen analyse van €750, verrekening of eerstejaarsregel (spec §3) ---
// Zichtbare content = alle strings uit src/content (de archiefpagina's hebben hun tekst in src/pages, niet hier).
// "data-analyse" (een vaardigheid op /over) is iets anders dan de betaalde analyse.
for (const { pad, s } of strings) {
  if (nietZichtbaar.test(pad)) continue;
  check(!/\b750\b/.test(s), `${pad}: bevat "750" — de analyse van €750 is van de site (spec §3)`);
  check(!/(?<!data-)analyse/i.test(s), `${pad}: bevat "analyse" — het plan is gratis, er is geen betaalde analyse meer (spec §3)`);
  check(!/verreken/i.test(s), `${pad}: bevat "verreken…" — geen verrekening meer (spec §3)`);
  check(!/eerste (jaar|12 maanden)/i.test(s), `${pad}: eerstejaarsregel (spec §3)`);
}
for (const k of ["analysis", "firstYearFrom", "firstYearLine", "sampleAnalysis"]) check(!(k in content), `src/content exporteert nog "${k}"`);
// De voorbeeldanalyse bestaat niet meer; niets in de UI mag ernaar verwijzen.
for (const dir of ["src/pages/site", "src/components/site"]) {
  for (const f of scan(dir)) {
    check(!/sample-analysis|SampleAnalysis/.test(readFileSync(f, "utf8")), `${f}: gebruikt nog de voorbeeldanalyse`);
  }
}
check(/gratis/i.test(prijzenPage.freeLine) && /strategiegesprek/i.test(prijzenPage.freeLine) && /plan/i.test(prijzenPage.freeLine), `prijzenPage.freeLine moet zeggen dat gesprek en plan gratis zijn: "${prijzenPage.freeLine}"`);

const koppen = strings.filter(({ pad }) => /(^|\.)(h1|h2|seoTitle)$/.test(pad));
// Uitzondering (besluit 2026-12-17): dienstpagina's (services) mogen "automatisering" in kop en SEO-titel, voor vindbaarheid.
// Zelfde uitzondering voor de kennisbank (artikelen beantwoorden zoekvragen als "welke processen automatiseren").
const koppenZonderDiensten = koppen.filter(({ pad }) => !/^(services(Page)?|articles|knowledgePage)(\[|\.)/.test(pad));
check(!koppenZonderDiensten.some(({ s }) => /automatiser/i.test(s)), `'automatiser' in kop/seoTitle: ${koppenZonderDiensten.filter(({ s }) => /automatiser/i.test(s)).map((k) => k.pad).join(", ")}`);
// Dienstpagina's tonen geen prijzen (besluit 2026-12-17): alleen een verwijzing naar /prijzen.
for (const { pad, s } of strings) if (/^services(\[|\.)|^servicesPage\./.test(pad)) check(!/€|\beuro\b|\bvanaf \d/i.test(s), `${pad}: prijs op een dienstpagina: "${s.slice(0, 80)}"`);
// Elke dienst heeft de vaste opbouw.
for (const sv of content.services) check(sv.what.length > 120 && sv.benefits.length >= 4 && sv.steps.length >= 3 && sv.faqs.length >= 3 && /\?$/.test(sv.whatTitle), `services ${sv.slug}: opbouw onvolledig`);

// /adviesgesprek: de edge function mailt alleen info@, niet de aanvrager — geen bevestiging beloven (review ronde 3)
check(checkPage.nextSteps.length === 4, "checkPage.nextSteps moet 4 stappen hebben");
check(!checkPage.nextSteps.some((s) => /bevestiging/i.test(s)), "checkPage.nextSteps belooft een bevestiging die niet wordt verstuurd");
check(!checkPage.nextSteps.some((s) => /werkdag|binnen \d/i.test(s)), "checkPage.nextSteps noemt een reactietermijn");

// --- Ronde 4: boodschap en marktfit ---
// FAQ: nieuwe ids bestaan en de vier bezwaar-FAQ's staan bij minstens één doelgroep.
const faqIdSet = new Set(faqs.map((f) => f.id));
const nieuweFaqs = ["fouten", "doorlooptijd", "inzet", "rommelig"] as const;
for (const id of [...nieuweFaqs, "aannemen", "chatgpt", "erp-module"]) check(faqIdSet.has(id as never), `FAQ ${id} ontbreekt`);
for (const id of nieuweFaqs) check(categories.some((c) => (c.faqIds as string[]).includes(id)), `FAQ ${id} staat bij geen enkele doelgroep`);
const alleFaqLijsten: [string, readonly string[]][] = [
  ["home", home.faqIds], ["prijzenPage", prijzenPage.faqIds], ["aanpakPage", aanpakPage.faqIds],
  ...categories.map((c) => [c.id, c.faqIds] as [string, string[]]), ...campaigns.map((c) => [`campagne ${c.id}`, c.faqIds] as [string, string[]]),
];
for (const [naam, ids] of alleFaqLijsten) for (const id of ids) check(faqIdSet.has(id as never), `${naam}: onbekende FAQ ${id}`);
// Geen jargon in de pakketten (M10).
for (const p of packages) for (const s of [p.promise, ...p.includes]) check(!/template|conceptactie/i.test(s), `${p.id}: jargon in "${s}"`);
check(!prijzenPage.terms.some((s) => /template/i.test(s)), "prijzenPage.terms bevat nog 'template'");
// Archief (M9): bereikbaar, maar noindex en niet in de sitemap.
check(archivedRoutes.length === 13, `verwacht 13 gearchiveerde routes, kreeg ${archivedRoutes.length}`);
// Ruling eindreview: de hub en het resterende artikel zijn noindex en staan niet in de footer.
for (const r of ["/inzichten", "/inzichten/ai-in-nederlandse-technische-groothandel-2026"]) {
  check(archivedRoutes.includes(r), `${r} hoort in archivedRoutes`);
  check(!content.footerNav.some((c) => c.links.some((l) => l.href === r)), `${r} staat nog in de footer`);
}
check(archivedRoutes.includes(content.hubArticleRoute), "hubArticleRoute hoort gearchiveerd te zijn");
for (const r of archivedRoutes) check(!indexableRoutes.includes(r), `${r} is gearchiveerd maar staat nog in indexableRoutes`);
// Fix-ronde: geen onbewezen of absolute claims, geen intern jargon, korte SEO-titels.
for (const { pad, s } of strings) {
  check(!/in plaats van te gokken/i.test(s), `${pad}: "in plaats van te gokken" is een onbewezen claim`);
  check(!/inputcheck/i.test(s), `${pad}: intern jargon "inputcheck"`);
  check(!/keurt alles goed/i.test(s), `${pad}: absolute claim "keurt alles goed"`);
}
for (const c of categories) check(c.seoTitle.length <= 65, `categorie ${c.id}: seoTitle ${c.seoTitle.length} tekens (max 65)`);
// --- Fix-ronde eindreview (2026-10-17) ---
// Doorlooptijd: "ingepland", niet "ingericht" — geen suggestie van een opleverhistorie.
for (const { pad, s } of strings) check(!(/4[–-]6 weken/.test(s) && /worden ingericht/i.test(s)), `${pad}: "4–6 weken" met "worden ingericht" suggereert een opleverhistorie — gebruik "ingepland"`);
check(strings.some(({ s }) => /binnen 4–6 weken worden ingepland/.test(s)), "doorlooptijd: 'binnen 4–6 weken worden ingepland' ontbreekt");
// Ruling eindreview: "Wanneer kunnen jullie beginnen?", zonder "eerste klanten"; /prijzen zegt hetzelfde.
{
  const zin = "Een passende standaardoplossing kan doorgaans binnen 4–6 weken worden ingepland. De exacte planning staat in het voorstel.";
  const d = faqs.find((f) => f.id === "doorlooptijd");
  check(d?.q === "Wanneer kunnen jullie beginnen?", `faq doorlooptijd: vraag onjuist: "${d?.q}"`);
  check(d?.a === zin, `faq doorlooptijd: antwoord onjuist: "${d?.a}"`);
  check(prijzenPage.terms.includes(zin), "prijzenPage.terms loopt niet gelijk met faq doorlooptijd");
  for (const { pad, s } of strings) check(!/eerste klanten/i.test(s), `${pad}: "eerste klanten" botst met "bewezen"`);
}
// Eindreview: de FAQ's over opbrengst en rommelige aanvragen gaan niet uit van de vervallen analyse.
for (const id of ["oplevert", "rommelig"]) {
  const a = faqs.find((f) => f.id === id)?.a ?? "";
  check(/plan geeft een eerste/.test(a), `faq ${id}: het plan is een eerste oordeel op basis van het gesprek`);
  check(/Tijdens het bouwen/.test(a) && /acceptatie/.test(a), `faq ${id}: meten en testen horen bij bouwen en acceptatie`);
  check(!/voordat er iets gebouwd/i.test(a), `faq ${id}: test vóór het bouwen veronderstelt de vervallen analyse`);
}
// Eindreview: /aanpak en /prijzen zeggen hetzelfde over uitbreiden; /bedankt vraagt niets dat bij bouwen hoort.
check(aanpakPage.expandBody === "Meer volume of kanalen: dat is het pakket Opschalen. Een nieuw proces krijgt een eigen scope en prijs.", `aanpakPage.expandBody onjuist: "${aanpakPage.expandBody}"`);
{
  const { bedanktPage, over } = content;
  check(bedanktPage.prepare === "Handig, niet verplicht: één voorbeeld van het werk dat steeds terugkomt.", `bedanktPage.prepare onjuist: "${bedanktPage.prepare}"`);
  check(!/mailbox|toegang|beslist/i.test(JSON.stringify(bedanktPage)), "bedanktPage vraagt nog om mailboxtoegang of een beslisser");
  check(!/automatisering/i.test(over.mission), `over.mission hoort bij het nieuwe verhaal: "${over.mission}"`);
}
// "vaste prijs" boven "vanaf"-prijzen: de vaste prijs komt uit het voorstel.
check(/vaste prijs in het voorstel/.test(home.pricing.h2), `home.pricing.h2: "${home.pricing.h2}"`);
// Slotblok per doelgroep: eigen vraag in de taal van de doelgroep.
for (const c of categories) check(/^Hoeveel \w+ waren gisteren niet compleet\?$/.test(c.closingH2 ?? ""), `categorie ${c.id}: closingH2 onjuist: "${c.closingH2}"`);
// /inzichten: breed MKB, geen opsomming van de vier oude doelgroepen, zonder hype.
{
  const { inzichtenPage } = content;
  for (const s of [inzichtenPage.seoDescription, inzichtenPage.intro]) {
    for (const w of ["groothandels", "importeurs", "servicebedrijven", "maatwerkbedrijven"]) check(!s.includes(w), `inzichtenPage noemt nog "${w}": "${s}"`);
    check(!/marge|redden|hype|diepgaand|maakindustrie|transport/i.test(s), `inzichtenPage: hype of oude doelgroep in "${s}"`);
  }
}

// --- 3D-objecten (Task 2, spec §4 en §8b): elk slot heeft een alt en een CSS/SVG-fallback ---
{
  const { objectSlots, objectSlotIds, objectFallbackKinds } = content;
  check(!!objectSlots && !!objectSlotIds && !!objectFallbackKinds, "src/content/objects.ts ontbreekt (objectSlots, objectSlotIds, objectFallbackKinds)");
  if (objectSlots && objectSlotIds && objectFallbackKinds) {
    const verwachtSlots = "hero,plan,inbox,clock,check,offerte,klantvraag,opvolging,rapportage,planning";
    check(objectSlotIds.join(",") === verwachtSlots, `objectSlotIds onjuist: ${objectSlotIds.join(",")}`);
    check(Object.keys(objectSlots).sort().join(",") === [...objectSlotIds].sort().join(","), "objectSlots heeft niet precies één entry per ObjectSlotId");
    for (const id of objectSlotIds) {
      const o = objectSlots[id];
      check(!!o && typeof o.alt === "string" && o.alt.trim().length >= 10, `object ${id}: beschrijvende alt ontbreekt`);
      check(!!o && (objectFallbackKinds as readonly string[]).includes(o.fallback), `object ${id}: fallback "${o?.fallback}" is geen bekend CSS/SVG-object`);
      check(!!o && o.width > 0 && o.height > 0, `object ${id}: vaste width/height ontbreken`);
      check(!!o && (o.image === null || /^\/objects\/[a-z0-9-]+\.(webp|png|avif|jpg)$/.test(o.image)), `object ${id}: image moet null zijn of een pad onder /objects/`);
    }
  }
}

// --- Homepage (Task 3, spec §5 en §6) ---
// Besluit Bart 2026-12-17: H1 "Meer gedaan krijgen met hetzelfde team."; de oude tagline staat bij controle (home.whyLV.h2).
check(home.hero.h1 === "Meer gedaan krijgen met hetzelfde team.", `home.hero.h1 onjuist: "${home.hero.h1}"`);
check(home.whyLV.h2 === "AI doet het voorwerk. Jullie team beslist.", `home.whyLV.h2 onjuist: "${home.whyLV.h2}"`);
check(home.recognize.items.length === 4, `home.recognize: verwacht 4 kaarten, kreeg ${home.recognize.items.length}`);
check(home.steps.items.map((s) => s.title).join("|") === "Gesprek|Plan|Bouwen|Beheer", `home.steps onjuist: ${home.steps.items.map((s) => s.title).join("|")}`);
check(home.steps.items.map((s) => s.free).join(",") === "true,true,false,false", "home.steps: alleen gesprek en plan zijn gratis");
check(home.build.tiles.map((t) => t.id).join(",") === "offerte,klantvraag,opvolging,rapportage,planning", `home.build.tiles onjuist: ${home.build.tiles.map((t) => t.id).join(",")}`);
check(home.build.systems.map((t) => t.id).join(",") === "sales,werving,aanvragen,platformen", `home.build.systems onjuist: ${home.build.systems.map((t) => t.id).join(",")}`);
check(home.why.points.length === 4, "home.why: verwacht 4 punten (spec §5.6)");
// Besluit Bart 2026-12-18: apart blok "waarom bedrijven voor ons kiezen", naar de opbouw van nexus-ai.nl.
check(home.why.h2 === "Waarom bedrijven voor Lead Velocity kiezen.", `home.why.h2 onjuist: "${home.why.h2}"`);
check(home.why.always.items.length === 4, "home.why.always: verwacht 4 punten");
// Geen "fictief"-taal (besluit Bart 2026-10-18): alleen het label "Voorbeeld".
for (const { pad, s } of strings) if (/^(home|samplePlan)\./.test(pad)) check(!/fictie/i.test(s), `${pad}: "fictief" — gebruik alleen het label "Voorbeeld"`);
check(home.pricing.freeLine === "Het strategiegesprek en het plan zijn gratis.", `home.pricing.freeLine onjuist: "${home.pricing.freeLine}"`);
check([...home.faqIds].join(",") === "kosten,maandelijks,software,ai,fouten,inzet,loont", `home.faqIds onjuist: ${home.faqIds.join(",")}`);
for (const s of [home.closing.h2, home.closing.body]) check(!/automatiser|loont/i.test(s), `home.closing hoort bij het nieuwe verhaal: "${s}"`);
// Voorbeeldplan: gelabeld, kwalitatief, zonder beloofde besparing.
{
  const { samplePlan } = content;
  check(samplePlan?.label === "Voorbeeld", `samplePlan.label moet "Voorbeeld" zijn: "${samplePlan?.label}"`);
  check(samplePlan?.items.length >= 2 && samplePlan.items.filter((i) => i.eerst).length === 1, "samplePlan: minstens 2 items, precies één 'eerst'");
  const planTekst: string[] = [];
  const walkPlan = (v: unknown) => {
    if (typeof v === "string") planTekst.push(v);
    else if (Array.isArray(v)) v.forEach(walkPlan);
    else if (v && typeof v === "object") Object.values(v).forEach(walkPlan);
  };
  walkPlan(samplePlan);
  for (const s of planTekst) {
    check(!/\d\s?%|procent/i.test(s), `samplePlan: percentage in "${s}"`);
    check(!/bespaart|besparing|\bROI\b|rendement/i.test(s), `samplePlan: beloofde opbrengst in "${s}"`);
  }
}

// --- Aanpak, voorbeelden, prijzen, strategiegesprek (Task 4) ---
// Vijf voorbeelden voor het brede MKB; de id's zijn ook de ankers op /voorbeelden en de bento-links op de homepage.
check(demos.map((d) => d.id).join(",") === "offerte,klantvraag,opvolging,rapportage,planning", `demos onjuist: ${demos.map((d) => d.id).join(",")}`);
check(demos.every((d) => !("categoryId" in d)), "demos hebben geen categoryId meer (breed MKB)");
check(DEMO_LABEL === "Voorbeeld", `DEMO_LABEL moet "Voorbeeld" zijn: "${DEMO_LABEL}"`);
{
  const demoTekst: { pad: string; s: string }[] = [];
  const walkDemo = (v: unknown, pad: string) => {
    if (typeof v === "string") demoTekst.push({ pad, s: v });
    else if (Array.isArray(v)) v.forEach((x, i) => walkDemo(x, `${pad}[${i}]`));
    else if (v && typeof v === "object") Object.entries(v).forEach(([k, x]) => walkDemo(x, `${pad}.${k}`));
  };
  walkDemo(demos, "demos"); walkDemo(nicheDemos, "nicheDemos"); walkDemo(content.demoLabels, "demoLabels"); walkDemo(DEMO_CLOSING, "DEMO_CLOSING");
  for (const { pad, s } of demoTekst) {
    check(!/%|procent/i.test(s), `${pad}: percentage in "${s}"`);
    check(!/bespaar|besparing|\bROI\b|rendement/i.test(s), `${pad}: beloofde opbrengst in "${s}"`);
    check(!/fictie/i.test(s), `${pad}: "fictief" — gebruik alleen het label "Voorbeeld"`);
  }
}
// Geen "fictief"-taal in de zichtbare copy van deze pagina's (besluit Bart 2026-10-18).
for (const { pad, s } of strings) {
  if (/^(voorbeeldenPage|aanpakPage|prijzenPage|checkPage|bedanktPage|home|samplePlan)\./.test(pad)) check(!/fictie/i.test(s), `${pad}: "fictief" — gebruik alleen het label "Voorbeeld"`);
}
// /aanpak: vier fasen met wat wij en jullie doen; geen analyse.
check(aanpakPage.phases.map((p) => p.title).join("|") === "Gesprek|Plan|Bouwen|Beheer", `aanpakPage.phases onjuist: ${aanpakPage.phases.map((p) => p.title).join("|")}`);
check(aanpakPage.phases.every((p) => p.we.length > 0 && p.you.length > 0), "aanpakPage: elke fase heeft 'Wat wij doen' en 'Wat jij doet'");
check(aanpakPage.phases.map((p) => !!p.free).join(",") === "true,true,false,false", "aanpakPage: alleen gesprek en plan zijn gratis");
check(aanpakPage.weLabel === "Wat wij doen" && aanpakPage.youLabel === "Wat jij doet", "aanpakPage: labels 'Wat wij doen'/'Wat jij doet'");
check(aanpakPage.planTitle === "Wat staat er in het plan", `aanpakPage.planTitle onjuist: "${aanpakPage.planTitle}"`);
// Geen eigendoms- of lock-in-claim (review Task 4): de oplossing is niet "van ons".
for (const { pad, s } of strings) if (/^aanpakPage\./.test(pad)) check(!/van ons\b/i.test(s), `${pad}: "van ons" klinkt als eigendom of lock-in: "${s}"`);
check(!/één pagina/i.test(aanpakPage.planIntro), "aanpakPage.planIntro legt het formaat vast ('één pagina')");
// "Wat wij doen" als handeling: begint met "We" of "In".
for (const p of aanpakPage.phases) check(/^(We|In) /.test(p.we), `aanpakPage ${p.title}: 'Wat wij doen' begint niet met een handeling: "${p.we}"`);
// Oude demo-id's van doelgroep- en campagnepagina's verwijzen naar een passend voorbeeld.
{
  const { nicheDemoToExample } = content;
  check(!!nicheDemoToExample && nicheDemos.every((d) => demos.some((x) => x.id === nicheDemoToExample[d.id])), "nicheDemoToExample mist een geldig voorbeeld per oude demo");
}
// /prijzen: gratis-kaart bovenaan.
check(prijzenPage.freeCard.title === "Gratis: strategiegesprek + kort plan", `prijzenPage.freeCard.title onjuist: "${prijzenPage.freeCard.title}"`);
// /strategiegesprek: vier stappen zoals in het plan, met link naar het voorbeeldplan.
check(/geen vervolgverplichting/i.test(checkPage.nextSteps[3]), `checkPage.nextSteps[3] noemt 'geen vervolgverplichting' niet: "${checkPage.nextSteps[3]}"`);
check(checkPage.samplePlanLink === "Bekijk een voorbeeldplan", `checkPage.samplePlanLink onjuist: "${checkPage.samplePlanLink}"`);
// Geen reactietermijn of bevestigingsmail op het formulier en de bedankpagina.
for (const { pad, s } of strings) {
  if (!/^(checkPage|bedanktPage)\./.test(pad)) continue;
  check(!/bevestiging/i.test(s), `${pad}: belooft een bevestiging`);
  check(!/werkdag|binnen \d|binnen (een|één) (dag|uur)|\d+\s?uur/i.test(s), `${pad}: noemt een reactietermijn`);
}

// --- Task 5: "adviesgesprek" staat nergens meer in zichtbare tekst (het heet nu het gratis strategiegesprek) ---
// Commentaarregels tellen niet mee; /adviesgesprek blijft als redirect-bron in redirects.ts.
for (const f of scan("src")) {
  const pad = f.replace(/\\/g, "/");
  if (pad === "src/content/redirects.ts") continue;
  readFileSync(f, "utf8").split("\n").forEach((regel, i) => {
    if (/^\s*(\/\/|\/?\*|\{\/\*)/.test(regel)) return;
    check(!/adviesgesprek/i.test(regel), `${pad}:${i + 1}: bevat nog "adviesgesprek" — gebruik ctaLabels (strategiegesprek)`);
  });
}
// --- Task 5: nichepagina's (doelgroepen + campagnes) zijn noindex en staan niet in de sitemap ---
check(content.nicheRoutes?.length === 4, `verwacht 4 nicheRoutes, kreeg ${content.nicheRoutes?.length}`);
for (const r of content.nicheRoutes ?? []) check(!indexableRoutes.includes(r), `${r} is een nichepagina maar staat in indexableRoutes`);
check(!/of automatiseren loont/i.test(JSON.stringify(content.campaignCopy)), "campaignCopy: 'of automatiseren loont' past niet bij het nieuwe verhaal");

// --- Linkpreview (eindreview): index.html vertelt hetzelfde verhaal als de homepage, met een vast beeld ---
{
  const html = readFileSync("index.html", "utf8");
  check(html.includes(`<title>${home.seoTitle}</title>`), "index.html: <title> wijkt af van home.seoTitle");
  for (const [naam, waarde] of [["name=\"description\"", home.seoDescription], ["property=\"og:title\"", home.seoTitle], ["property=\"og:description\"", home.seoDescription], ["name=\"twitter:title\"", home.seoTitle], ["name=\"twitter:description\"", home.seoDescription], ["property=\"og:url\"", `${content.SITE_URL}/`], ["property=\"og:image\"", content.OG_IMAGE_URL], ["name=\"twitter:image\"", content.OG_IMAGE_URL]] as const) {
    check(html.includes(`${naam} content="${waarde}"`), `index.html: ${naam} wijkt af of ontbreekt`);
  }
  check(!/Minder uitzoekwerk/.test(html), "index.html bevat nog de oude tagline als titel");
  const og = statSync("public/og-image.jpg");
  check(og.size <= 200 * 1024, `og-image.jpg is ${Math.round(og.size / 1024)} kB (max 200)`);
}

// --- Branchepagina's (spec 2026-11-04-branchepaginas): elk dossier is even diep, en niet-goedgekeurde pagina's blijven noindex ---
for (const b of content.branches) {
  check(b.seoTitle.endsWith("| Lead Velocity") && b.seoTitle.length <= 65, `branche ${b.id}: seoTitle onjuist`);
  check(b.pains.length >= 4 && b.solutions.length >= 4 && b.practices.length >= 4, `branche ${b.id}: minstens 4 pijnpunten, oplossingen en aandachtspunten`);
  check(b.example.steps.some((s) => s.actor === "team"), `branche ${b.id}: het voorbeeld moet laten zien wat het team beslist`);
  check(b.build.phases.length === 4 && b.build.systems.items.length >= 3, `branche ${b.id}: 4 fasen en minstens 3 systemen`);
  // Breedte (2027-01): een branchepagina draait nooit om één toepassing. Minstens zeven toepassingen in vier domeinen,
  // waaronder verkoop, en geen domein met meer dan de helft van de toepassingen.
  const domains = new Map<string, number>();
  for (const s of b.solutions) domains.set(s.domain, (domains.get(s.domain) ?? 0) + 1);
  check(b.solutions.length >= 7 && b.solutions.length <= 9, `branche ${b.id}: 7 tot 9 toepassingen (nu ${b.solutions.length})`);
  check(domains.size >= 4 && domains.has("verkoop"), `branche ${b.id}: minstens vier domeinen, waaronder verkoop (nu ${[...domains.keys()].join(", ")})`);
  check(Math.max(...domains.values()) <= Math.ceil(b.solutions.length / 2), `branche ${b.id}: één domein heeft meer dan de helft van de toepassingen`);
  for (const s of b.solutions) check(!s.service || content.services.some((x) => x.slug === s.service), `branche ${b.id}: oplossing ${s.id} verwijst naar onbekende dienst ${s.service}`);
  for (const c of b.caseSlugs ?? []) check(content.cases.some((x) => x.slug === c && x.published), `branche ${b.id}: case ${c} bestaat niet of is niet gepubliceerd`);
  check(b.h1.length <= 90 && b.seoDescription.length >= 70 && b.seoDescription.length <= 165, `branche ${b.id}: h1 te lang of description buiten 70-165 tekens`);
  check(b.notDoing.length >= 2 && b.faqs.length >= 3, `branche ${b.id}: grenzen en vragen onvolledig`);
  check(new Set(b.solutions.map((s) => s.id)).size === b.solutions.length, `branche ${b.id}: dubbele oplossing-id`);
  check(b.solutions.every((s) => s.decides && s.measures.length >= 1 && s.sources.length >= 1 && s.packageIds.length >= 1), `branche ${b.id}: oplossing mist beslisser, meting, bron of pakket`);
  check(b.indexable === indexableRoutes.includes(content.branchPath(b.id)), `branche ${b.id}: indexable en indexableRoutes lopen niet gelijk`);
}

// --- Cases: gepubliceerd alleen met cijfers en periode (besluit Bart 2026-11-04) ---
for (const c of content.cases) {
  if (!c.published) continue;
  check(c.metrics.length === 0 || (c.metrics.every((m) => m.value) && !!c.period), `case ${c.slug}: cijfers zonder waarde of periode`);
  check(indexableRoutes.includes(content.casePath(c.slug)), `case ${c.slug}: staat niet in indexableRoutes`);
}

if (fouten.length) { console.error(`✗ ${fouten.length} fout(en):\n- ${fouten.join("\n- ")}`); process.exit(1); }
console.log("✓ content klopt met de spec");
