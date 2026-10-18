/**
 * Content-check — draait als test. Run: npx tsx scripts/check-content.ts
 * Bron: docs/strategy/2026-10-09-website-gtm-handover.md (§6, §11, §14, §16, §18)
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import {
  packages, analysis, formatEuro, categories, processes, demos, campaigns, faqs,
  demoById, processById, categoryById, DEMO_CLOSING, redirects, home,
  storyLabels, STORY_ORDER, mainNav, partnership, samenwerken, checkPage,
  prijzenPage, firstYearFrom, firstYearLine, indexableRoutes, archivedRoutes,
  sampleAnalysis, SAMPLE_ANALYSIS_LABEL,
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
check(analysis.price === 750 && analysis.creditDays === 60, "analyse moet €750 / 60 dagen zijn");
check(formatEuro(12500) === "€12.500" && formatEuro(595) === "€595", "formatEuro onjuist");

// --- aantallen en verwijzingen ---
check(categories.length === 4 && processes.length === 4 && demos.length === 4 && campaigns.length === 4, "verwacht 4×4 categorieën/processen/demo's/campagnes");
for (const c of categories) {
  check(!!demoById(c.demoId), `categorie ${c.id}: demo ${c.demoId} bestaat niet`);
  check(c.tasks.length >= 4 && c.limits.length >= 1 && c.measures.length >= 2, `categorie ${c.id}: taken/grenzen/meet onvolledig`);
  check(c.seoTitle.endsWith("| Lead Velocity"), `categorie ${c.id}: seoTitle eindigt niet op '| Lead Velocity'`);
}
for (const p of processes) {
  check(p.categoryIds.length >= 1 && p.categoryIds.length <= 2, `proces ${p.id}: verwacht 1–2 categorievoorbeelden`);
  p.categoryIds.forEach((id) => check(!!categoryById(id), `proces ${p.id}: onbekende categorie ${id}`));
}
for (const c of campaigns) {
  check(c.noindex === true, `campagne ${c.id}: noindex moet true zijn`);
  check(!!demoById(c.demoId) && !!categoryById(c.categoryId), `campagne ${c.id}: demo/categorie bestaat niet`);
  check(c.tasks.length === 3, `campagne ${c.id}: precies 3 taken`);
}
for (const d of demos) {
  check(d.evidence === "illustrative", `demo ${d.id}: evidence moet 'illustrative' zijn`);
  check(d.input.fields.some((f) => f.value === null), `demo ${d.id}: moet een ontbrekend veld hebben`);
}
check(DEMO_CLOSING === "Dit voorbeeld laat de werkwijze zien. De inrichting en uitkomst hangen af van jullie proces en gegevens.", "DEMO_CLOSING wijkt af van §14");
check(faqs.length === 18, `verwacht 18 FAQ-items, kreeg ${faqs.length}`);
check(processById("commerciele-voorbereiding")?.ctaProcess === "sales", "commerciële voorbereiding moet ctaProcess 'sales' hebben");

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
check(!strings.some(({ pad, s }) => /Bart/.test(s) && !/^(over|home\.about)/.test(pad)), "naam 'Bart' alleen in over.* en home.about.*");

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
];
for (const f of scan("src")) {
  const tekst = readFileSync(f, "utf8");
  const isRedirects = f.replace(/\\/g, "/") === "src/content/redirects.ts";
  for (const [re, label] of ctaVerboden) {
    if (isRedirects && label === "/ai-ops-audit") continue;
    check(!re.test(tekst), `${f}: verboden CTA-patroon ${label} — gebruik checkHref() uit src/lib/cta.ts`);
  }
}

// --- "werkstroomcheck" is vervangen door "gratis adviesgesprek" (besluit Bart, 2026-10-11) ---
// Toegestaan: de Supabase-functienaam en de redirect-bron van de oude URL.
const toegestaanWsc = [/functions\.invoke\(["']werkstroomcheck["']/g, /supabase\/functions\/werkstroomcheck/g, /from: "\/werkstroomcheck"/g];
for (const f of scan("src")) {
  let tekst = readFileSync(f, "utf8");
  for (const re of toegestaanWsc) tekst = tekst.replace(re, "");
  check(!/werkstroomcheck/i.test(tekst), `${f}: bevat nog "werkstroomcheck" — gebruik "gratis adviesgesprek" / ctaLabels`);
}

// --- heroNoun = label van de keuzeknop op de homepage ---
for (const c of categories) check(/^[a-z]+$/.test(c.heroNoun ?? ""), `categorie ${c.id}: heroNoun ontbreekt of is niet één woord in kleine letters`);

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
// "geen AI in home.hero h1/sub" vervallen — besluit Bart 2026-10-12: H1 wordt "Jouw AI-partner voor [doelgroep]".
check(faqs.some((f) => f.id === "ai") && faqs.some((f) => f.id === "mensen"), "FAQ mist ai of mensen");

// --- AI-partner per doelgroep (besluit Bart 2026-10-12) ---
check(home.hero.h1Prefix === "Jouw AI-partner voor" && home.hero.audienceGeneric === "het MKB", "home.hero: h1Prefix/audienceGeneric onjuist");
const procesIds = new Set(processes.map((p) => p.id));
for (const c of categories) {
  check(typeof c.audience === "string" && c.audience.trim().length > 0, `categorie ${c.id}: audience ontbreekt`);
  check(Array.isArray(c.solutions) && c.solutions.length >= 3 && c.solutions.length <= 4, `categorie ${c.id}: verwacht 3–4 solutions`);
  for (const s of c.solutions ?? []) {
    check(!!s.title && !!s.line && !!s.decides, `categorie ${c.id}: oplossing "${s.title}" onvolledig`);
    check(procesIds.has(s.processId), `categorie ${c.id}: oplossing "${s.title}" verwijst naar onbekend proces ${s.processId}`);
  }
}

// --- "werkstroom" verdwijnt uit alle zichtbare copy (besluit Bart 2026-10-12) ---
// Overgeslagen: interne sleutels (id, faqIds, processKey, ctaProcess) en redirect-bronnen (from).
const nietZichtbaar = /\.(id|faqIds|processKey|ctaProcess|from)(\[\d+\])?$/;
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
check(!redirects.some((r) => r.to === "/"), "geen blinde redirect naar /");

// Rode draad (spec 2026-10-13)
check(STORY_ORDER.join(",") === "herkenbaar,bouwen,voorbeelden,samenwerken,prijzen,vragen", "STORY_ORDER onjuist");
check(STORY_ORDER.map((k) => storyLabels[k]).join("|") === "Herkenbaar|Wat we bouwen|Voorbeelden|Samenwerken|Prijzen|Vragen", "storyLabels onjuist");
check(mainNav.map((l) => l.label).join("|") === "Voor wie|Samenwerken|Voorbeelden|Prijzen", "mainNav moet Voor wie|Samenwerken|Voorbeelden|Prijzen zijn");
check(!mainNav.some((l) => /oplossing|werkwijze/i.test(l.label)), "mainNav bevat nog Oplossingen/Werkwijze");
check(partnership.phases.map((p) => p.title).join("|") === "Adviesgesprek|Analyse en inrichting|Beheer|Uitbreiden", "partnership-fasen onjuist");
check(partnership.phases[1].we.includes(formatEuro(analysis.price)), "analysebedrag in partnership komt niet uit pricing.ts");
check(samenwerken.phaseSteps.flat().sort((a, b) => a - b).join(",") === "0,1,2,3,4,5", "phaseSteps moet alle 6 stappen precies één keer verdelen");
const koppen = strings.filter(({ pad }) => /(^|\.)(h1|h2|seoTitle)$/.test(pad));
check(!koppen.some(({ s }) => /automatiser/i.test(s)), `'automatiser' in kop/seoTitle: ${koppen.filter(({ s }) => /automatiser/i.test(s)).map((k) => k.pad).join(", ")}`);

// /adviesgesprek: de edge function mailt alleen info@, niet de aanvrager — geen bevestiging beloven (review ronde 3)
check(checkPage.nextSteps.length === 4, "checkPage.nextSteps moet 4 stappen hebben");
check(!checkPage.nextSteps.some((s) => /bevestiging/i.test(s)), "checkPage.nextSteps belooft een bevestiging die niet wordt verstuurd");
check(!checkPage.nextSteps.some((s) => /werkdag|binnen \d/i.test(s)), "checkPage.nextSteps noemt een reactietermijn");

// --- Ronde 4: boodschap en marktfit ---
// FAQ: nieuwe ids bestaan; de vier bezwaar-FAQ's staan op home en bij minstens één doelgroep; home max 8.
const faqIdSet = new Set(faqs.map((f) => f.id));
const nieuweFaqs = ["fouten", "doorlooptijd", "inzet", "rommelig"] as const;
for (const id of [...nieuweFaqs, "aannemen", "chatgpt", "erp-module"]) check(faqIdSet.has(id as never), `FAQ ${id} ontbreekt`);
check(home.faqIds.length <= 8, `home.faqIds heeft ${home.faqIds.length} items (max 8)`);
for (const id of nieuweFaqs) {
  check((home.faqIds as readonly string[]).includes(id), `home.faqIds mist ${id}`);
  check(categories.some((c) => (c.faqIds as string[]).includes(id)), `FAQ ${id} staat bij geen enkele doelgroep`);
}
const alleFaqLijsten: [string, readonly string[]][] = [
  ["home", home.faqIds], ["prijzenPage", prijzenPage.faqIds], ["samenwerken", samenwerken.faqIds],
  ...categories.map((c) => [c.id, c.faqIds] as [string, string[]]), ...campaigns.map((c) => [`campagne ${c.id}`, c.faqIds] as [string, string[]]),
];
for (const [naam, ids] of alleFaqLijsten) for (const id of ids) check(faqIdSet.has(id as never), `${naam}: onbekende FAQ ${id}`);
// "Waarom niet gewoon…" leunt op dezelfde FAQ-teksten (één bron).
check(home.alternatives.items.map((i) => i.faqId).join(",") === "aannemen,chatgpt,erp-module", "home.alternatives moet aannemen, chatgpt en erp-module tonen");
// UWV is de enige nieuwe bronclaim: precies één keer in alle content, met link.
const uwv = strings.filter(({ s }) => /uwv/i.test(s));
check(uwv.filter(({ s }) => /^https:\/\/www\.uwv\.nl\//.test(s)).length === 1, `UWV-link moet precies één keer in content staan (${uwv.map((u) => u.pad).join(", ")})`);
check(/^https:\/\/www\.uwv\.nl\//.test(home.whyNow.sourceUrl), "home.whyNow.sourceUrl moet naar uwv.nl wijzen");
// Eerste jaar = inrichting + 12 × beheer, berekend uit pricing.ts (geen letterlijk bedrag).
for (const p of packages) {
  const som = p.setupFrom + 12 * p.monthlyFrom;
  check(firstYearFrom(p) === som, `${p.id}: firstYearFrom ${firstYearFrom(p)} ≠ ${som}`);
  const regel = firstYearLine(p);
  check(regel.includes(formatEuro(som)) && /^Inrichting \+ eerste 12 maanden beheer vanaf €/.test(regel), `${p.id}: eerstejaarsregel onjuist: "${regel}"`);
}
check(firstYearFrom(packages.find((p) => p.id === "werkstroom")!) === 19950, "Compleet: eerste jaar moet €19.950 zijn (4.950 + 12 × 1.250)");
// Geen jargon in de pakketten (M10).
for (const p of packages) for (const s of [p.promise, ...p.includes]) check(!/template|conceptactie/i.test(s), `${p.id}: jargon in "${s}"`);
check(!prijzenPage.terms.some((s) => /template/i.test(s)), "prijzenPage.terms bevat nog 'template'");
// Archief (M9): bereikbaar, maar noindex en niet in de sitemap.
check(archivedRoutes.length === 11, `verwacht 11 gearchiveerde routes, kreeg ${archivedRoutes.length}`);
for (const r of archivedRoutes) check(!indexableRoutes.includes(r), `${r} is gearchiveerd maar staat nog in indexableRoutes`);
// Fix-ronde: geen onbewezen of absolute claims, geen intern jargon, korte SEO-titels.
for (const { pad, s } of strings) {
  check(!/in plaats van te gokken/i.test(s), `${pad}: "in plaats van te gokken" is een onbewezen claim`);
  check(!/inputcheck/i.test(s), `${pad}: intern jargon "inputcheck"`);
  check(!/keurt alles goed/i.test(s), `${pad}: absolute claim "keurt alles goed"`);
}
for (const c of categories) check(c.seoTitle.length <= 65, `categorie ${c.id}: seoTitle ${c.seoTitle.length} tekens (max 65)`);
check(!processById("commerciele-voorbereiding")!.categoryIds.includes("maatwerk-montage" as never), "commerciële voorbereiding mag maatwerk-montage niet als voorbeeld noemen");
// Maatwerk (M12): geen commerciële voorbereiding meer als oplossing.
const maatwerk = categoryById("maatwerk-montage")!;
check(maatwerk.solutions.length === 4 && maatwerk.solutions[3].title === "Offerte na inmeting opvolgen", "maatwerk: 4e oplossing moet 'Offerte na inmeting opvolgen' zijn");
check(!maatwerk.solutions.some((s) => s.processId === "commerciele-voorbereiding"), "maatwerk: geen oplossing uit commerciële voorbereiding");

// --- Ronde 5: voorbeeldanalyse als tastbaar bewijs (C8, M7) ---
check(SAMPLE_ANALYSIS_LABEL === "Voorbeeld van een analyse · fictieve gegevens", `label voorbeeldanalyse onjuist: "${SAMPLE_ANALYSIS_LABEL}"`);
check(sampleAnalysis.label === SAMPLE_ANALYSIS_LABEL, "sampleAnalysis.label moet SAMPLE_ANALYSIS_LABEL zijn");
check(/fictieve gegevens/.test(sampleAnalysis.teaser.link), "teaserlink noemt geen fictieve gegevens");
check(/Voorbeeldbedrijf A/.test(sampleAnalysis.company) && /fictief/i.test(sampleAnalysis.company), "voorbeeld moet het fictieve Voorbeeldbedrijf A uit de demo's gebruiken en als fictief markeren");
check(sampleAnalysis.process.steps.length === 5 && sampleAnalysis.process.steps.every((s) => s.step && s.who), "proceskaart: precies 5 stappen met wie wat doet");
check(sampleAnalysis.baseline.columns.join("|") === "Wat we meten|Voorbeeldwaarde (fictief)", "nulmeting: kolommen moeten 'Wat we meten' en 'Voorbeeldwaarde (fictief)' zijn");
check(sampleAnalysis.baseline.rows.length >= 3, "nulmeting: minstens 3 metingen");
check(sampleAnalysis.automate.yes.items.length >= 2 && sampleAnalysis.automate.no.items.length >= 2, "wel/niet automatiseren onvolledig");
check(sampleAnalysis.acceptance.items.length >= 2, "acceptatiecriteria onvolledig");
check(/vaste prijs/i.test(sampleAnalysis.priceLine) && /voorstel/i.test(sampleAnalysis.priceLine), "regel 'vaste prijs volgt in het voorstel' ontbreekt");
check(/eigen/i.test(sampleAnalysis.businesscase.body), "businesscase moet zeggen dat hij op eigen cijfers wordt berekend");
// Elk onderdeel van analysis.includes komt als sectie terug (één bron voor wat de analyse oplevert).
const sampleTitels = [sampleAnalysis.process.title, sampleAnalysis.baseline.title, sampleAnalysis.inputCheck.title, sampleAnalysis.businesscase.title, sampleAnalysis.acceptance.title];
check(sampleTitels.join("|") === analysis.includes.join("|"), `secties voorbeeldanalyse wijken af van analysis.includes: ${sampleTitels.join("|")}`);
// Geen uitkomstclaims en geen bedragen in het voorbeeld: alleen meetkolommen.
const sampleStrings = strings.filter(({ pad }) => pad.startsWith("sampleAnalysis") || pad === "SAMPLE_ANALYSIS_LABEL");
check(sampleStrings.length > 20, `voorbeeldanalyse niet gevonden in content-walk (${sampleStrings.length} strings)`);
for (const { pad, s } of sampleStrings) {
  check(!/bespa(ar|art|ren|ring)|rendement|\bROI\b|terugverdien|opbrengst|winst/i.test(s), `${pad}: uitkomstwoord in voorbeeldanalyse: "${s}"`);
  check(!/€|euro/i.test(s), `${pad}: bedrag in voorbeeldanalyse: "${s}"`);
}
check(prijzenPage.analysisBody === `In de analyse brengen we één proces in kaart en meten we op een steekproef van jullie eigen aanvragen. Je krijgt een proceskaart, een nulmeting, een input- en toegangscheck, een businesscase op jullie eigen cijfers en acceptatiecriteria, met daarna een vaste prijs en scope in het voorstel. Start de inrichting binnen ${analysis.creditDays} dagen, dan verrekenen we de analyse daarmee. Blijkt automatiseren niet te lonen, dan zeggen we dat. De analyse blijft van jullie, ook als je niet verder gaat.`, "prijzenPage.analysisBody wijkt af van M7 (fix-ronde)");
// Volgorde volgt analysis.includes; geen garantie- of terugbetaaltaal (CLAUDE.md §9).
{
  const b = prijzenPage.analysisBody.toLowerCase();
  const pos = analysis.includes.map((x) => b.indexOf(x.toLowerCase()));
  check(pos.every((p) => p >= 0) && pos.every((p, i) => i === 0 || p > pos[i - 1]), `analysisBody volgt analysis.includes niet: ${pos.join(",")}`);
  check(!/geld terug|terugbetal|gratis/i.test(prijzenPage.analysisBody), "analysisBody bevat garantie- of terugbetaaltaal");
  check(b.includes(`binnen ${analysis.creditDays} dagen`), "analysisBody noemt de verrekentermijn niet uit pricing.ts");
  check(prijzenPage.analysisBody.endsWith("Blijkt automatiseren niet te lonen, dan zeggen we dat. De analyse blijft van jullie, ook als je niet verder gaat."), "analysisBody eindigt niet met de afgesproken slotzin");
}
// Fictieve getallen intern consistent: steekproef = aanvragen per week = noemer van "niet compleet".
{
  const rij = (k: string) => sampleAnalysis.baseline.rows.find(([m]) => m === k)?.[1] ?? "";
  const perWeek = rij("Offerteaanvragen per week");
  check(rij("Omvang van de steekproef").startsWith(`${perWeek} aanvragen`) && rij("Aanvragen die niet compleet binnenkomen").endsWith(`van de ${perWeek}`), "nulmeting: fictieve getallen niet consistent");
}

// --- Fix-ronde eindreview (2026-10-17) ---
// Doorlooptijd: "ingepland", niet "ingericht" — geen suggestie van een opleverhistorie.
for (const { pad, s } of strings) check(!(/4[–-]6 weken/.test(s) && /worden ingericht/i.test(s)), `${pad}: "4–6 weken" met "worden ingericht" suggereert een opleverhistorie — gebruik "ingepland"`);
check(strings.some(({ s }) => /binnen 4–6 weken worden ingepland/.test(s)), "doorlooptijd: 'binnen 4–6 weken worden ingepland' ontbreekt");
// UWV (M3): precies de afgesproken, voorzichtige formulering.
check(home.whyNow.text === "Extra mensen vinden is lastig: volgens UWV is de vraag naar personeel in de groothandel nog altijd groter dan het aanbod, ook voor commercieel medewerkers binnendienst en klantenservice.", "home.whyNow.text wijkt af van de afgesproken UWV-formulering");
// Slotblok per doelgroep: eigen vraag in de taal van de doelgroep.
for (const c of categories) check(/^Hoeveel \w+ waren gisteren niet compleet\?$/.test(c.closingH2 ?? ""), `categorie ${c.id}: closingH2 onjuist: "${c.closingH2}"`);
// /inzichten: de vier doelgroepen, zonder hype.
{
  const { inzichtenPage } = content;
  for (const s of [inzichtenPage.seoDescription, inzichtenPage.intro]) {
    for (const w of ["groothandels", "importeurs", "servicebedrijven", "maatwerkbedrijven"]) check(s.includes(w), `inzichtenPage noemt "${w}" niet: "${s}"`);
    check(!/marge|redden|hype|diepgaand|maakindustrie|transport/i.test(s), `inzichtenPage: hype of oude doelgroep in "${s}"`);
  }
}

if (fouten.length) { console.error(`✗ ${fouten.length} fout(en):\n- ${fouten.join("\n- ")}`); process.exit(1); }
console.log("✓ content klopt met de handover");
