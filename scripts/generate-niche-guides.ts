// Genereert per actieve niche een branchegids als pdf (build brief §9) uit dezelfde content als de pagina.
// HTML → pdf via de lokale Chrome (headless, print-to-pdf): selecteerbare tekst, Geist uit public/fonts,
// geen externe dienst. Uitvoer: public/gidsen/<slug>-v<contentVersion>.pdf (geen persoonsgegevens).
// Run: npm run niches:guides   (CHROME_PATH=… om een andere Chrome te gebruiken)
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { collaborationSteps, enabledNiches, guidePath, nichePath, type Niche } from "../src/content/niches";
import { contact, SITE_URL } from "../src/content/site";

const CHROME = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const root = process.cwd();
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const font = (f: string) => `file://${path.join(root, "public/fonts", f)}`;

function html(n: Niche): string {
  const hero = n.useCases.find((u) => u.id === n.heroUseCaseId)!;
  const ordered = [hero, ...n.useCases.filter((u) => u !== hero)];
  const url = `${SITE_URL}${nichePath(n.slug)}`;
  const [titleMain, titleSub] = n.guide.title.split(" — ");
  const fx = n.demo.fixtures;
  const normal = fx.find((f) => f.kind === "normal")!, missing = fx.find((f) => f.kind === "missing")!, exception = fx.find((f) => f.kind === "exception")!;
  const fieldRows = (f: typeof normal) => n.demo.fields.map((d) => `<tr><td>${esc(d.label)}</td><td>${f.fields[d.key] ? esc(f.fields[d.key]!) : '<span class="miss">Ontbreekt</span>'}</td></tr>`).join("");

  const ucBlock = (u: typeof hero, i: number) => `
    <section class="uc">
      <p class="num">${String(i + 1).padStart(2, "0")}${u.id === hero.id ? " · Hier beginnen veel ${esc(n.name.toLowerCase())}" : ""}</p>
      <h3>${esc(u.title)}</h3>
      <div class="grid2">
        <div><h4>Wat er nu gebeurt</h4><p>${esc(u.problem)}</p></div>
        <div><h4>Wat het systeem voorbereidt</h4><p>${esc(u.mechanism)}</p></div>
        <div><h4>Wat er klaarligt</h4><p>${esc(u.outcome)}</p></div>
        <div><h4>Wat je team beslist</h4><p>${esc(u.humanDecision)}</p></div>
        <div><h4>Benodigde bron</h4><p>${esc(u.requiredInputs.join("; "))}</p></div>
        <div><h4>Wat je kunt meten</h4><p>${esc(u.metrics.join(" · "))}</p></div>
      </div>
      <p class="limits"><b>Grenzen:</b> ${esc(u.guardrails.join(" · "))}</p>
    </section>`;

  return `<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><title>${esc(n.guide.title)}</title>
<style>
@font-face { font-family: Geist; src: url("${font("geist-variable.woff2")}") format("woff2"); font-weight: 100 900; }
@font-face { font-family: GeistMono; src: url("${font("geist-mono-variable.woff2")}") format("woff2"); font-weight: 100 900; }
@page { size: A4; margin: 18mm 17mm 20mm; }
* { box-sizing: border-box; }
body { font-family: Geist, Arial, sans-serif; color: #0e0e0e; font-size: 10.5pt; line-height: 1.5; margin: 0; }
h1, h2, h3 { font-weight: 500; letter-spacing: -0.03em; margin: 0; }
h2 { font-size: 22pt; line-height: 1.1; margin-bottom: 6mm; }
h3 { font-size: 14pt; margin: 1mm 0 3mm; }
h4 { font-size: 9pt; font-weight: 600; margin: 0 0 1mm; }
p { margin: 0 0 2.5mm; }
.label, .num { font-family: GeistMono, monospace; font-size: 7.5pt; text-transform: uppercase; letter-spacing: 0.07em; color: #5d5d5d; }
.num { color: #c23a0f; }
.page { page-break-after: always; }
.cover { background: #0b0b0d; color: #fff; margin: -18mm -17mm 0; padding: 26mm 20mm; height: 297mm; display: flex; flex-direction: column; }
.cover h1 { font-size: 34pt; line-height: 1.04; margin-top: 18mm; max-width: 150mm; }
.cover .sub { font-size: 15pt; color: #c9c9c9; margin-top: 5mm; max-width: 140mm; }
.cover .intro { color: #a3a3a3; font-size: 11pt; max-width: 130mm; margin-top: 14mm; }
.cover .foot { margin-top: auto; color: #a3a3a3; font-size: 9pt; }
.cover .sq { display: inline-block; width: 8px; height: 8px; background: #f04b18; border-radius: 2px; margin-right: 8px; }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 6mm; }
.box { background: #f4f4f4; border-radius: 4mm; padding: 5mm; }
.box.dark { background: #0e0e0e; color: #fff; }
ol.flow { margin: 2mm 0 0; padding-left: 5mm; } ol.flow li { margin-bottom: 1.5mm; }
.uc { border-top: 0.3mm solid #e2e2e2; padding-top: 4mm; margin-bottom: 5mm; page-break-inside: avoid; }
.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 2mm 6mm; }
.grid2 p { color: #3f3f3f; }
.limits { font-size: 9pt; color: #5d5d5d; }
table { width: 100%; border-collapse: collapse; font-size: 9.5pt; } td { padding: 1.4mm 2mm; border-bottom: 0.2mm solid #e2e2e2; vertical-align: top; } td:first-child { color: #5d5d5d; width: 35%; }
.miss { color: #c23a0f; font-weight: 600; }
.ws td { height: 10mm; } .ws th { text-align: left; font-size: 8.5pt; font-weight: 600; padding: 1.5mm 2mm; border-bottom: 0.3mm solid #0e0e0e; }
.note { font-size: 9pt; color: #5d5d5d; }
a { color: #0e0e0e; }
</style></head><body>

<div class="page cover">
  <p class="label" style="color:#a3a3a3"><span class="sq"></span>Lead Velocity · branchegids · versie ${n.contentVersion}</p>
  <h1>${esc(titleMain)}</h1>
  ${titleSub ? `<p class="sub">${esc(titleSub)}</p>` : ""}
  <p class="intro">${esc(n.guide.intro)}</p>
  <p class="intro">Wat je krijgt: zeven processen met bron, werking, uitkomst, wat je team beslist en de grenzen; één uitgewerkt voorbeeld met uitzondering; en een werkblad om zelf te prioriteren. Geen beloofde besparingen: je vult je eigen aantallen in.</p>
  <p class="foot">Alle voorbeelden in deze gids zijn fictief. Probeer het interactieve voorbeeld en doe de gratis check op ${esc(url.replace("https://", ""))}</p>
</div>

<div class="page">
  <p class="label">Het proces vandaag en straks</p>
  <h2>${esc(hero.title)}</h2>
  <div class="cols">
    <div class="box"><h4>Vandaag</h4><ol class="flow">${n.guide.today.map((s) => `<li>${esc(s)}</li>`).join("")}</ol></div>
    <div class="box dark"><h4>Met voorbereiding door het systeem</h4><ol class="flow">${n.guide.improved.map((s) => `<li>${esc(s)}</li>`).join("")}</ol></div>
  </div>
  <p style="margin-top:6mm">${esc(hero.mechanism)} ${esc(hero.outcome)}</p>
  <p><b>Wat altijd bij je team blijft:</b> ${esc(hero.humanDecision)}</p>
  <h3 style="margin-top:8mm">Herkenbaar?</h3>
  ${n.recognition.map((r) => `<p><b>${esc(r.title)}.</b> ${esc(r.body)}</p>`).join("")}
</div>

<div class="page">
  <p class="label">Zeven processen</p>
  <h2>Wat je kunt automatiseren, en wat niet</h2>
  ${ordered.map(ucBlock).join("")}
</div>

<div class="page">
  <p class="label">Uitgewerkt voorbeeld · fictief</p>
  <h2>Eén aanvraag, drie situaties</h2>
  <div class="cols">
    <div><h4>Normaal: ${esc(normal.source.subject)}</h4><p class="note">${esc(normal.source.body)}</p><table>${fieldRows(normal)}</table>
      <p style="margin-top:3mm"><b>Concept, nog niet verstuurd:</b> ${esc(n.demo.draftComplete)}</p>
      <p><b>Taken:</b> ${esc(n.demo.tasks.join(" · "))}</p></div>
    <div><h4>Ontbrekende informatie: ${esc(missing.source.subject)}</h4><p class="note">${esc(missing.source.body)}</p><table>${fieldRows(missing)}</table>
      <p style="margin-top:3mm"><b>Concept:</b> ${esc(n.demo.draftMissingIntro)} ${Object.keys(missing.fields).filter((k) => missing.fields[k] === null && n.demo.missingQuestions[k]).map((k) => esc(n.demo.missingQuestions[k])).join(" ")}</p></div>
  </div>
  <div class="box" style="margin-top:6mm"><h4>Uitzondering: ${esc(exception.source.subject)}</h4>
    <p>${exception.flags.map((fl) => esc(n.demo.flagLabels[fl])).join(" ")}</p>
    <p><b>Wat het systeem doet:</b> ${esc(n.demo.exceptionAction)}</p></div>
</div>

<div class="page">
  <p class="label">Prioriteren</p>
  <h2>Waar begin je?</h2>
  <p>Kies het proces dat het vaakst terugkomt, waarvoor de gegevens al digitaal binnenkomen en waarbij je team de beslissing makkelijk kan controleren. Vul het werkblad in met je eigen aantallen. Bruto tijd per week = aantal per week × minuten per keer ÷ 60. Dat is de tijd die het nu kost, geen beloofde besparing.</p>
  <table class="ws"><tr><th>Proces</th><th>Aantal per week</th><th>Minuten per keer</th><th>Bruto uren per week</th><th>Gegevens digitaal? (ja/nee)</th></tr>
  ${ordered.map((u) => `<tr><td>${esc(u.title)}</td><td></td><td></td><td></td><td></td></tr>`).join("")}</table>
  <p class="note" style="margin-top:4mm">Impact: hoe vaak en hoeveel werk. Uitvoerbaarheid: is er een bron (inbox, formulier, export)? Beschikbare data: staat de informatie al ergens digitaal? Een proces dat op alle drie goed scoort, is een goede eerste stap.</p>
</div>

<div>
  <p class="label">Hoe een eerste stap werkt</p>
  <h2>Van check naar een oplossing die je team gebruikt</h2>
  <ol class="flow">${collaborationSteps.map((s) => `<li><b>${esc(s.title)}.</b> ${esc(s.body)}</li>`).join("")}</ol>
  <p style="margin-top:5mm">De check, de gids en het gesprek van 20 minuten zijn gratis. Kosten, beheer, ondersteuning, scope en eventuele gebruikskosten krijg je vooraf in een voorstel; er verandert niets aan je systemen zonder akkoord.</p>
  <div class="box dark" style="margin-top:6mm">
    <p style="font-size:13pt;margin-bottom:2mm">Doe de gratis check voor je ${esc(n.audienceNoun)}</p>
    <p style="color:#c9c9c9">${esc(url)}#check</p>
    <p style="color:#c9c9c9">Liever direct een gesprek? ${esc(contact.email)} · ${esc(contact.phone)}</p>
  </div>
  <p class="note" style="margin-top:6mm">Lead Velocity · ${esc(contact.address.street)}, ${esc(contact.address.city)} · leadvelocity.nl · Gids versie ${n.contentVersion}. Alle voorbeeldgegevens zijn fictief.</p>
</div>
</body></html>`;
}

if (!existsSync(CHROME)) { console.error(`Chrome niet gevonden: ${CHROME} (zet CHROME_PATH)`); process.exit(1); }
const work = path.join(tmpdir(), `lv-guides-${process.pid}`);
mkdirSync(work, { recursive: true });
mkdirSync(path.join(root, "public/gidsen"), { recursive: true });
for (const n of enabledNiches) {
  const src = path.join(work, `${n.slug}.html`);
  writeFileSync(src, html(n));
  const out = path.join(root, "public", guidePath(n));
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--allow-file-access-from-files", `--print-to-pdf=${out}`, `file://${src}`], { stdio: "ignore" });
  console.log(`✓ ${path.relative(root, out)}`);
}
rmSync(work, { recursive: true, force: true });
