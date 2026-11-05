// Funnelcheck — nieuwe site (spec 2026-11-04 §8). Run:
// PLAYWRIGHT_MODULE=$SCRATCH/node_modules/playwright/index.mjs CHROME_PATH="…" OUT_DIR=$SCRATCH/shots node scripts/e2e/funnel.mjs
import { mkdirSync } from "node:fs";
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ?? "playwright");
const BASE = process.env.BASE_URL ?? "http://localhost:5179";
const OUT = process.env.OUT_DIR ?? "./e2e-shots";
mkdirSync(OUT, { recursive: true });

const results = [];
const pass = (n) => results.push(["PASS", n]);
const fail = (n, e) => results.push(["FAIL", `${n} — ${e}`]);
const t = async (name, fn) => { try { await fn(); pass(name); } catch (e) { fail(name, e.message.split("\n")[0]); } };
const expect = (c, m) => { if (!c) throw new Error(m); };
const norm = (s) => s.replace(/[  ]/g, " ");

const CTA = "Plan je gratis strategiegesprek";
const CTA_SHORT = "Gratis gesprek";
const MICRO = "Gratis · 20 minuten · daarna een kort plan";
const FORM = "/strategiegesprek";

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });

const ROUTES = ["/", "/aanpak", "/voorbeelden", "/prijzen", "/over", FORM, "/bedankt", "/privacy", "/inzichten"];
/** Hoofdpagina's: alles behalve formulier-vervolg en juridisch. */
const MAIN = ["/", "/aanpak", "/voorbeelden", "/prijzen", "/over", FORM];
/** Oude doelgroep- en campagnepagina's: bereikbaar, buiten het menu (inhoud volgt in Task 5). */
const NICHE = ["/groothandels", "/importeurs-distributeurs", "/service-onderhoud", "/maatwerk-montage",
  "/campagnes/offerte-intake", "/campagnes/aftersales", "/campagnes/service-intake", "/campagnes/project-intake"];

for (const width of [360, 390, 1440]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  for (const r of ROUTES) {
    await t(`${width}px ${r}: laadt, één h1, geen horizontale scroll`, async () => {
      await page.goto(BASE + r, { waitUntil: "networkidle" });
      expect(await page.locator("h1").count() === 1, `h1-count ${await page.locator("h1").count()}`);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow <= 1, `horizontale overflow ${overflow}px`);
      if (width !== 1440 || ["/", "/prijzen", FORM].includes(r)) {
        await page.screenshot({ path: `${OUT}/${width}${r.replaceAll("/", "_") || "_home"}.png`, fullPage: true });
      }
    });
  }
  await page.close();
}

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

await t("360px: oude doelgroep- en campagnepagina's laden in de nieuwe stijl, één h1, geen horizontale scroll", async () => {
  await page.setViewportSize({ width: 360, height: 900 });
  for (const r of NICHE) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    expect(await page.locator("h1").count() === 1, `${r}: h1-count ${await page.locator("h1").count()}`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow <= 1, `${r}: horizontale overflow ${overflow}px`);
  }
  await page.setViewportSize({ width: 1440, height: 900 });
});

await t("alle interne links wijzen naar bestaande pagina's", async () => {
  const seen = new Set();
  for (const r of [...ROUTES, ...NICHE]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    for (const href of await page.$$eval("a[href^='/']", (as) => as.map((a) => a.getAttribute("href")))) seen.add(href.split("#")[0]);
  }
  for (const href of seen) {
    await page.goto(BASE + href, { waitUntil: "networkidle" });
    expect(!(await page.locator("text=Deze pagina bestaat niet (meer).").count()), `404 voor ${href}`);
  }
});

await t("geen links naar oude routes (adviesgesprek, samenwerken, voor-wie, oplossingen)", async () => {
  for (const r of [...ROUTES, ...NICHE]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    const bad = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")).filter((h) => /^\/(adviesgesprek|samenwerken|voor-wie|oplossingen)(\/|\?|#|$)/.test(h)));
    expect(bad.length === 0, `${r}: ${bad.join(", ")}`);
  }
});

await t("/inzichten linkt het gearchiveerde prijsartikel niet", async () => {
  await page.goto(BASE + "/inzichten", { waitUntil: "networkidle" });
  expect(await page.locator("a[href*='ai-pricing-voor-groothandel']").count() === 0, "/inzichten linkt het gearchiveerde prijsartikel");
});

const ARCHIVED = ["/inzichten/ai-voor-nederlandse-maakindustrie-oee", "/inzichten/predictive-maintenance-machinebouw", "/inzichten/vrachtwagenheffing-2026-ai-compensatie",
  "/inzichten/csrd-scope-3-automatisering-transport", "/inzichten/ai-pricing-voor-groothandel", "/whitepapers/ai-in-technische-groothandel-2026",
  "/whitepapers/ai-voor-nederlandse-maakindustrie-2026", "/whitepapers/ai-voor-nederlandse-transport-2026", "/bronnen/prompts/groothandel-2026",
  "/bronnen/prompts/maakindustrie-2026", "/bronnen/prompts/transport-2026"];

await t("groothandelsartikel linkt geen gearchiveerde route (ook niet als gerelateerd)", async () => {
  await page.goto(BASE + "/inzichten/ai-in-nederlandse-technische-groothandel-2026", { waitUntil: "networkidle" });
  const hrefs = await page.locator("a[href]").evaluateAll((els) => els.map((e) => new URL(e.href).pathname.replace(/\/+$/, "")));
  for (const r of ARCHIVED) expect(!hrefs.includes(r), `link naar gearchiveerde route ${r}`);
});

await t("noindex op nichepagina's, /bedankt en archief; niet op de hoofdpagina's", async () => {
  for (const [r, want] of [["/campagnes/aftersales", true], ["/bedankt", true], ["/groothandels", true],
    ["/", false], ["/aanpak", false], ["/prijzen", false], [FORM, false],
    ["/inzichten/vrachtwagenheffing-2026-ai-compensatie", true], ["/whitepapers/ai-voor-nederlandse-transport-2026", true],
    ["/bronnen/prompts/maakindustrie-2026", true], ["/inzichten/ai-pricing-voor-groothandel", true], ["/inzichten/ai-in-nederlandse-technische-groothandel-2026", true], ["/inzichten", true],
    ["/voorbeelden", false], ["/over", false], ["/privacy", false]]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    const has = await page.locator('meta[name="robots"][content*="noindex"]').count();
    expect(!!has === want, `${r}: noindex=${!!has}`);
  }
});

// ── Nichepagina's: oude doelgroep- en campagnepagina's (Review Focus 2, Task 5) ──

/** Context die elke knop op de nichepagina meegeeft aan het formulier. */
const nicheContext = (r) => r.startsWith("/campagnes/") ? ["campaign", r.split("/").pop()] : ["category", r.slice(1)];

for (const r of NICHE) {
  await t(`${r}: noindex, geen 750, geen adviesgesprek-links, knoppen naar ${FORM} met context`, async () => {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    expect(await page.locator('meta[name="robots"][content*="noindex"]').count() === 1, "geen noindex");
    const txt = norm(await page.evaluate(() => document.body.innerText));
    expect(!/\b750\b/.test(txt), "toont nog 750");
    expect(await page.locator("a[href*='adviesgesprek']").count() === 0, "link naar adviesgesprek");
    expect(!/adviesgesprek/i.test(txt), "toont nog 'adviesgesprek'");
    const [k, v] = nicheContext(r);
    const hrefs = await page.$$eval(`main a[href^='${FORM}']`, (as) => as.filter((a) => !a.closest("[data-demo-stepper]")).map((a) => a.getAttribute("href")));
    expect(hrefs.length >= 2, `verwacht minstens twee knoppen naar ${FORM} in de inhoud, kreeg ${hrefs.length}`);
    const zonder = hrefs.filter((h) => new URL(h, BASE).searchParams.get(k) !== v);
    expect(zonder.length === 0, `knoppen zonder ${k}=${v}: ${zonder.join(", ")}`);
    if (k === "campaign") {
      const kop = await page.locator(`header a[href^='${FORM}']`).first().getAttribute("href");
      expect(new URL(kop, BASE).searchParams.get(k) === v, `headerknop zonder ${k}=${v}: ${kop}`);
    }
  });
}

await t("nichepagina's: geen storyLabels-pillen, geen 'AI-partner voor', geen PartnerTrack; wel voorbeeldplan en slotblok", async () => {
  for (const r of NICHE) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    expect(await page.locator("[data-story]").count() === 0, `${r}: secties met data-story (storyLabels)`);
    expect(await page.locator("[data-partner-track]").count() === 0, `${r}: PartnerTrack staat er nog`);
    const txt = norm(await page.locator("main").innerText());
    expect(!/AI-partner voor/i.test(txt), `${r}: label 'AI-partner voor …'`);
    for (const label of ["Herkenbaar", "Wat we bouwen", "Samenwerken"]) {
      expect(await page.locator("main span.rounded-full", { hasText: new RegExp(`^${label}$`) }).count() === 0, `${r}: pil '${label}'`);
    }
    expect(await page.locator("main [data-sample-plan]").count() === 1, `${r}: voorbeeldplan ontbreekt`);
    expect(await page.locator("[data-closing-cta]").count() === 1, `${r}: slotblok ontbreekt`);
    expect(await page.locator("main [data-exposure-art]").count() === 0, `${r}: oud beeldvlak (ExposureArt)`);
    const y = await page.evaluate(() => ({ plan: document.querySelector("main [data-sample-plan]").getBoundingClientRect().top, closing: document.querySelector("[data-closing-cta]").getBoundingClientRect().top }));
    expect(y.plan < y.closing, `${r}: voorbeeldplan staat niet boven het slotblok`);
  }
});

// ── "adviesgesprek" komt nergens meer in zichtbare tekst voor (de redirect blijft) ──

await t("geen 'adviesgesprek' zichtbaar op indexeerbare pagina's, inzichten, whitepapers en promptpacks", async () => {
  const INDEXABLE = ["/", "/aanpak", "/voorbeelden", "/prijzen", "/over", FORM, "/privacy", "/inzichten", "/inzichten/ai-in-nederlandse-technische-groothandel-2026"];
  for (const r of [...INDEXABLE, ...ARCHIVED, "/bedankt"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    const txt = norm(await page.evaluate(() => document.body.innerText));
    const m = txt.match(/.{0,30}adviesgesprek.{0,20}/i);
    expect(!m, `${r}: "${m?.[0]}"`);
    expect(await page.locator("a[href*='adviesgesprek']").count() === 0, `${r}: link naar adviesgesprek`);
  }
});

// ── /inzichten en artikelen in de nieuwe stijl ──

await t("/inzichten laadt in nieuwe stijl, geen archieflinks", async () => {
  for (const r of ["/inzichten", "/inzichten/ai-in-nederlandse-technische-groothandel-2026", "/inzichten/ai-pricing-voor-groothandel"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    expect(await page.locator("main#main").count() === 1, `${r}: geen SiteLayout (main#main)`);
    const old = await page.locator("[class*='lv-lime-ink'], [class*='lv-paper'], .grain, .dot-pattern, [class*='font-700']").count();
    expect(old === 0, `${r}: ${old} elementen met oude stijlklassen (lime-ink, paper, grain, dot-pattern, font-700)`);
    const w = await page.locator("h1").evaluate((e) => Number(getComputedStyle(e).fontWeight));
    expect(w <= 600, `${r}: h1 font-weight ${w}`);
    const bg = await page.evaluate(() => getComputedStyle(document.querySelector("main").parentElement).backgroundColor);
    expect(bg === "rgb(255, 255, 255)", `${r}: achtergrond ${bg}`);
  }
  await page.goto(BASE + "/inzichten", { waitUntil: "networkidle" });
  const cards = page.locator("main [data-post-card]");
  expect(await cards.count() >= 1, "geen artikelkaarten [data-post-card]");
  expect(await cards.first().evaluate((e) => getComputedStyle(e).boxShadow !== "none"), "artikelkaart zweeft niet (geen schaduw)");
  const hrefs = await page.$$eval("main a[href]", (as) => as.map((a) => new URL(a.href).pathname.replace(/\/+$/, "")));
  for (const a of ARCHIVED) expect(!hrefs.includes(a), `archieflink ${a}`);
});

// ── Redirects (Review Focus 1) ──────────────────────────────────────────

for (const [from, to] of [["/groothandel", "/groothandels"], ["/maakindustrie", "/maatwerk-montage"], ["/transport", "/service-onderhoud"],
  ["/adviesgesprek", FORM], ["/werkstroomcheck", FORM], ["/ai-kansenscan", FORM], ["/ai-kansenscan/resultaat", FORM], ["/lp/assessment", FORM],
  ["/samenwerken", "/aanpak"], ["/werkwijze", "/aanpak"], ["/onze-aanpak", "/aanpak"], ["/ai-ops-audit", "/aanpak"],
  ["/voor-wie", "/"], ["/oplossingen", "/"], ["/oplossingen/aanvragen-dossiers", "/"], ["/oplossingen/chatbots", "/"], ["/faq", "/prijzen"]]) {
  await t(`redirect ${from} → ${to}`, async () => {
    await page.goto(BASE + from, { waitUntil: "networkidle" });
    expect(new URL(page.url()).pathname === to, `kwam op ${page.url()}`);
  });
}

await t(`redirect /adviesgesprek?category=groothandels&package=werkstroom → ${FORM}: query blijft, formulier vooraf ingevuld`, async () => {
  await page.goto(BASE + "/adviesgesprek?category=groothandels&package=werkstroom&utm_campaign=x", { waitUntil: "networkidle" });
  const u = new URL(page.url());
  expect(u.pathname === FORM, `kwam op ${u.pathname}`);
  expect(u.searchParams.get("category") === "groothandels" && u.searchParams.get("package") === "werkstroom" && u.searchParams.get("utm_campaign") === "x", `query kwijt: ${u.search}`);
  expect(await page.locator("#category").inputValue() === "groothandels", "categorie niet voorgevuld na redirect");
  const chosen = page.locator("[data-chosen-package]");
  expect(await chosen.isVisible() && (await chosen.innerText()).includes("Compleet"), "gekozen pakket (Compleet) niet zichtbaar in het formulier");
});

await t(`redirect /werkstroomcheck?source=x behoudt querystring en vult voor`, async () => {
  await page.goto(BASE + "/werkstroomcheck?category=groothandels&source=mail-a&utm_campaign=x", { waitUntil: "networkidle" });
  const u = new URL(page.url());
  expect(u.pathname === FORM, `kwam op ${u.pathname}`);
  expect(u.searchParams.get("category") === "groothandels" && u.searchParams.get("source") === "mail-a" && u.searchParams.get("utm_campaign") === "x", `query kwijt: ${u.search}`);
  expect(await page.locator("#category").inputValue() === "groothandels", "categorie niet voorgevuld na redirect");
});

await t("redirect /samenwerken → /aanpak behoudt querystring", async () => {
  await page.goto(BASE + "/samenwerken?source=oud", { waitUntil: "networkidle" });
  const u = new URL(page.url());
  expect(u.pathname === "/aanpak" && u.searchParams.get("source") === "oud", `kwam uit op ${page.url()}`);
  expect(await page.locator("h1").count() === 1, "/aanpak heeft geen h1");
});

// ── Inhoud: aanbod, toon, geen nepbewijs ────────────────────────────────

await t("geen 750 of 'analyse' op hoofdpagina's (en oude doelgroep- en campagnepagina's)", async () => {
  for (const r of [...MAIN, "/bedankt", ...NICHE]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    const txt = norm(await page.evaluate(() => document.body.innerText));
    expect(!/\b750\b/.test(txt), `${r}: toont nog 750`);
    const m = txt.match(/.{0,30}(?<!data-)analyse.{0,30}/i);
    expect(!m, `${r}: toont nog 'analyse': "${m?.[0]}"`);
    for (const bad of [/verrekenbaar/i, /eerste 12 maanden/i, /voorbeeld van een analyse/i]) expect(!bad.test(txt), `${r}: toont nog ${bad}`);
  }
});

await t("/prijzen: bovenaan 'Het strategiegesprek en het plan zijn gratis', vóór de pakketten", async () => {
  await page.goto(BASE + "/prijzen", { waitUntil: "networkidle" });
  const line = page.locator("[data-free-line]");
  expect(await line.count() === 1 && (await line.innerText()).includes("Het strategiegesprek en het plan zijn gratis"), "regel ontbreekt");
  const y = await page.evaluate(() => ({ line: document.querySelector("[data-free-line]").getBoundingClientRect().top, cards: document.querySelector("[data-package]").getBoundingClientRect().top }));
  expect(y.line < y.cards, "regel staat niet boven de pakketten");
});

await t("/prijzen: vier pakketten met de juiste prijzen, vanaf en excl. btw", async () => {
  await page.goto(BASE + "/prijzen", { waitUntil: "networkidle" });
  const txt = norm(await page.locator("main").innerText());
  for (const [id, n, s, m] of [["voorbereiden", "Start", "€2.950", "€595"], ["werkstroom", "Compleet", "€4.950", "€1.250"], ["opschalen", "Opschalen", "€7.950", "€1.950"], ["custom", "Maatwerk", "€12.500", "€2.500"]]) {
    const c = norm(await page.locator(`[data-package='${id}']`).innerText());
    expect(c.includes(n) && c.includes(s) && c.includes(m), `${n}: naam, ${s} of ${m} niet gevonden`);
  }
  expect(/exclusief btw/i.test(txt) && /vanaf/i.test(txt), "vanaf/exclusief btw ontbreekt");
});

await t("/prijzen: lijsten in de tabel, badge op één regel, costMicrocopy één keer", async () => {
  await page.goto(BASE + "/prijzen", { waitUntil: "networkidle" });
  const table = page.locator("table");
  expect(await table.isVisible(), "tabel niet zichtbaar op desktop");
  expect(await table.locator("td ul li").count() >= 16, "'Wat erin zit' en 'Niet inbegrepen' zijn geen lijsten");
  const ws = await table.locator("th span.rounded-full").first().evaluate((e) => getComputedStyle(e).whiteSpace);
  expect(ws === "nowrap", `badge white-space ${ws}`);
  const n = await page.locator("text=dat leggen we vooraf vast, net als het verbruik").count();
  expect(n === 1, `costMicrocopy staat ${n}× op /prijzen`);
});

await t("doorlooptijd: 'ingepland' op /prijzen, nergens 'ingericht' bij 4–6 weken", async () => {
  await page.goto(BASE + "/prijzen", { waitUntil: "networkidle" });
  expect((await page.evaluate(() => document.body.innerText)).includes("binnen 4–6 weken worden ingepland"), "/prijzen: 'binnen 4–6 weken worden ingepland' ontbreekt");
  for (const r of MAIN) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    expect(!/4–6 weken worden ingericht/.test(await page.content()), `${r}: '4–6 weken worden ingericht' staat er nog`);
  }
});

await t("doorlooptijd-FAQ op /aanpak: 'Wanneer kunnen jullie beginnen?', geen 'eerste klanten'; uitbreiden gelijk aan /prijzen", async () => {
  await page.goto(BASE + "/aanpak", { waitUntil: "networkidle" });
  const faq = page.locator("[data-section=vragen] button[aria-controls]", { hasText: "Wanneer kunnen jullie beginnen?" });
  expect(await faq.count() === 1, "vraag 'Wanneer kunnen jullie beginnen?' ontbreekt");
  await faq.click();
  const txt = norm(await page.locator("main").innerText());
  expect(txt.includes("De exacte planning staat in het voorstel."), "antwoord ontbreekt");
  expect(!/eerste klanten/i.test(txt), "'eerste klanten' staat er nog");
  expect(txt.includes("Meer volume of kanalen: dat is het pakket Opschalen. Een nieuw proces krijgt een eigen scope en prijs."), "uitbreiden-tekst op /aanpak onjuist");
});

await t("/over: missie zonder 'Praktische automatisering'", async () => {
  await page.goto(BASE + "/over", { waitUntil: "networkidle" });
  const txt = norm(await page.locator("main").innerText());
  expect(txt.includes("AI bruikbaar maken voor het MKB"), "nieuwe missieregel ontbreekt");
  expect(!txt.includes("Praktische automatisering"), "oude missieregel staat er nog");
});

await t("geen 'werkstroom' of 'werkstroomcheck' zichtbaar", async () => {
  for (const r of [...MAIN, ...NICHE.slice(0, 2), "/campagnes/aftersales"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    const txt = await page.evaluate(() => document.body.innerText.toLowerCase());
    expect(!txt.includes("werkstroom"), `${r} toont nog 'werkstroom'`);
  }
});

await t("geen nepbewijs op de hoofdpagina's", async () => {
  for (const r of MAIN) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    const txt = (await page.evaluate(() => document.body.innerText)).toLowerCase();
    for (const bad of ["trusted by", "★", "case study", "klanten geholpen", "300+"]) expect(!txt.includes(bad), `${r}: nepbewijs gevonden: ${bad}`);
  }
});

// ── Header, footer, slotblok ────────────────────────────────────────────

await t("header: Home|Aanpak|Cases|Industrieën|Prijzen|Over ons|Contact + knop", async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const nav = page.locator("nav[aria-label='Hoofdnavigatie']");
  const top = await nav.locator(":scope > ul > li > a").allInnerTexts();
  expect(top.map((s) => s.trim()).join("|") === "Home|Aanpak|Cases|Industrieën|Prijzen|Over ons|Contact", `menu: ${top.join("|")}`);
  const hrefs = await nav.locator(":scope > ul > li > a").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
  expect(hrefs.join("|") === "/|/aanpak|/cases|/voorbeelden#branches|/prijzen|/over|/contact", `menu-links: ${hrefs.join("|")}`);
  const btn = page.locator(`header a[href^='${FORM}']:visible`);
  expect(await btn.count() === 1, `verwacht één zichtbare headerknop, kreeg ${await btn.count()}`);
  expect((await btn.innerText()).trim() === CTA_SHORT, `headerknop: "${await btn.innerText()}"`);
  expect((await btn.getAttribute("href")).includes("source=header"), "headerknop zonder source=header");
  const logo = page.locator("header a[aria-label^='Lead Velocity']");
  expect((await logo.innerText()).trim() === "Lead Velocity", "woordmerk ontbreekt");
  const font = await logo.evaluate((e) => [getComputedStyle(e).fontFamily, getComputedStyle(e).fontWeight]);
  expect(font[0].includes("Inter Tight") && font[1] === "600", `logo-letter ${font.join(" ")}`);
  expect(await logo.locator("span[aria-hidden]").evaluate((e) => getComputedStyle(e).backgroundColor) === "rgb(200, 255, 0)", "lime stip ontbreekt in het logo");
  // actieve staat
  await page.goto(BASE + "/aanpak", { waitUntil: "networkidle" });
  expect(await nav.locator("a[href='/aanpak']").getAttribute("aria-current") === "page", "Aanpak niet actief op /aanpak");
});

await t(`header: geen knop naar de pagina zelf op ${FORM} (1440), wel elders`, async () => {
  await page.goto(BASE + FORM, { waitUntil: "networkidle" });
  expect(await page.locator(`header a[href^='${FORM}']`).count() === 0, `header-CTA aanwezig op ${FORM}`);
  await page.goto(BASE + "/prijzen", { waitUntil: "networkidle" });
  expect(await page.locator(`header a[href^='${FORM}']:visible`).count() >= 1, "header-CTA ontbreekt op /prijzen");
});

await t("header: zweeft boven de hero en reageert op scrollen, op 1440", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const header = page.locator("header").first();
  expect(await header.getAttribute("data-scrolled") === "false", "header meldt scroll terwijl bovenaan");
  await page.evaluate(() => window.scrollTo(0, 400));
  await page.waitForFunction(() => document.querySelector("header")?.getAttribute("data-scrolled") === "true");
  await page.evaluate(() => window.scrollTo(0, 0));
  const heroTop = await page.locator("[data-section='hero']").evaluate((el) => el.getBoundingClientRect().top);
  expect(heroTop === 0, `hero begint niet onder de zwevende header: ${heroTop}`);
  const h1Top = await page.locator("h1").evaluate((el) => el.getBoundingClientRect().top);
  const navBottom = await page.locator("nav[aria-label='Hoofdnavigatie']").evaluate((el) => el.getBoundingClientRect().bottom);
  expect(h1Top >= navBottom, `kop zit onder het menu: ${h1Top} < ${navBottom}`);
});

await t("menu: vlakje op de huidige pagina, schuift mee met de muis en keert terug", async () => {
  await page.goto(BASE + "/aanpak", { waitUntil: "networkidle" });
  const chipX = () => page.locator(".lv-nav-chip").evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41);
  const linkX = (h) => page.locator(`nav[aria-label='Hoofdnavigatie'] a[href='${h}']`).evaluate((el) => el.offsetLeft);
  expect(Math.abs(await chipX() - await linkX("/aanpak")) < 1, "vlakje staat niet op de huidige pagina");
  await page.locator("nav[aria-label='Hoofdnavigatie'] a[href='/prijzen']").hover();
  await page.waitForTimeout(500);
  expect(Math.abs(await chipX() - await linkX("/prijzen")) < 1, "vlakje volgt de muis niet");
  await page.mouse.move(700, 500);
  await page.waitForTimeout(500);
  expect(Math.abs(await chipX() - await linkX("/aanpak")) < 1, "vlakje keert niet terug");
});

await t("minder beweging: geen animaties, stappen meteen af, inhoud zichtbaar", async () => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(BASE + "/", { waitUntil: "networkidle" });
  const running = await p.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length);
  expect(running === 0, `${running} animaties lopen terwijl minder beweging aan staat`);
  const lime = await p.locator("[data-step-badge]").evaluateAll((els) => els.every((e) => getComputedStyle(e).backgroundColor === "rgb(200, 255, 0)"));
  expect(lime, "stappen niet meteen in eindstand");
  await ctx.close();
});

await t("stappen: cijfers kleuren mee met het scrollen", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const reached = () => page.locator("[data-step-badge]").evaluateAll((els) => els.filter((e) => e.className.includes("bg-lv-lime")).length);
  expect(await reached() === 0, "stappen al gekleurd bovenaan de pagina");
  await page.locator("[data-section='vragen']").scrollIntoViewIfNeeded();
  await page.waitForFunction(() => [...document.querySelectorAll("[data-step-badge]")].every((e) => e.className.includes("bg-lv-lime")));
});

await t("lettertype: Inter Tight voor koppen en tekst, geen serif, geen weight 800", async () => {
  for (const r of MAIN) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    const bad = await page.evaluate(() => [...document.querySelectorAll("h1, h2, h3, p, a, button, li")]
      .filter((e) => e.offsetParent && e.textContent.trim())
      .map((e) => [e.tagName, getComputedStyle(e).fontFamily, getComputedStyle(e).fontWeight])
      .filter(([, f, w]) => !f.startsWith('"Inter Tight"') || Number(w) >= 800));
    expect(bad.length === 0, `${r}: ${bad.slice(0, 3).map((b) => b.join(" ")).join("; ")}`);
  }
});

await t("mobiel menu: Home, Aanpak, Cases, Industrieën, Prijzen, Over ons, Contact en de knop; geen horizontale scroll", async () => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.locator("button[aria-controls='mobile-nav']").click();
  const m = page.locator("#mobile-nav");
  for (const h of ["/", "/aanpak", "/cases", "/voorbeelden#branches", "/prijzen", "/over", "/contact"]) expect(await m.locator(`a[href='${h}']`).count() === 1, `mobiel menu mist ${h}`);
  expect(await m.locator(`a[href^='${FORM}']`, { hasText: CTA }).count() === 1, "knop ontbreekt in mobiel menu");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), "horizontale scroll");
  await page.keyboard.press("Escape");
  expect(await m.count() === 0, "Escape sluit het menu niet");
  await page.locator("button[aria-controls='mobile-nav']").click();
  await page.mouse.click(180, 600);
  expect(await m.count() === 0, "klikken buiten het menu sluit het niet");
  for (const w of [320, 390]) {
    await page.setViewportSize({ width: w, height: 800 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `horizontale scroll op ${w}`);
  }
  await page.setViewportSize({ width: 1440, height: 900 });
});

await t("footer: links naar de hoofdpagina's, geen Inzichten, onderste rij met ©-jaar, Privacy en LinkedIn", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  for (const h of ["/aanpak", "/voorbeelden", "/prijzen", "/over"]) expect(await page.locator(`footer a[href='${h}']`).count() >= 1, `footer mist ${h}`);
  expect(await page.locator("footer a[href^='/inzichten']").count() === 0, "footer linkt nog naar /inzichten");
  const row = page.locator("footer [data-footer-legal]");
  expect(await row.count() === 1, "onderste rij ontbreekt");
  const txt = await row.innerText();
  expect(txt.includes(`© ${new Date().getFullYear()} Lead Velocity`), `©-regel onjuist: ${txt}`);
  expect(await row.locator("a[href='/privacy']").count() === 1, "Privacy-link ontbreekt in onderste rij");
  expect(await row.locator("a[href*='linkedin.com']").count() === 1, "LinkedIn-link ontbreekt in onderste rij");
});

await t("slotblok (ClosingCta) op hoofd- en nichepagina's, niet op formulier, bedankt en privacy", async () => {
  for (const r of ["/", "/aanpak", "/voorbeelden", "/prijzen", "/over", "/groothandels", "/campagnes/aftersales"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    const block = page.locator("[data-closing-cta]");
    expect(await block.count() === 1, `${r}: verwacht één slotblok, kreeg ${await block.count()}`);
    expect(await block.locator(`a[href^='${FORM}']`).count() >= 1, `${r}: slotblok zonder knop naar ${FORM}`);
    expect((await block.innerText()).includes(MICRO), `${r}: microregel ontbreekt in slotblok`);
  }
  for (const r of [FORM, "/bedankt", "/privacy"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    expect(await page.locator("[data-closing-cta]").count() === 0, `${r}: slotblok hoort hier niet`);
  }
  await page.goto(BASE + "/groothandels", { waitUntil: "networkidle" });
  expect(await page.locator("[data-closing-cta] a[href*='category=groothandels']").count() >= 1, "slotblok op doelgroeppagina zonder categoriecontext");
});

// ── Contrast (Review Focus 4) ───────────────────────────────────────────

const LIME = [200, 255, 0];
/** Per pagina: tekst op lime-vlakken (≥ 4.5:1 tegen #C8FF00) en lime als tekstkleur op een lichte achtergrond. */
const limeAudit = (pg) => pg.evaluate((LIME) => {
  const parse = (c) => (c.match(/[\d.]+/g) || []).map(Number);
  const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const isLime = (c) => { const m = parse(c); return m.length >= 3 && m[0] === LIME[0] && m[1] === LIME[1] && m[2] === LIME[2] && (m[3] ?? 1) === 1; };
  const ownText = (e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  const blend = (fg, bg) => { const a = fg[3] ?? 1; return [0, 1, 2].map((i) => fg[i] * a + bg[i] * (1 - a)); };
  const opaqueBg = (e) => {
    for (let n = e; n; n = n.parentElement) { const m = parse(getComputedStyle(n).backgroundColor); if (m.length >= 3 && (m[3] ?? 1) > 0.5) return m.slice(0, 3); }
    return [255, 255, 255];
  };
  const visible = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden"; };
  const onLime = []; const bad = [];
  for (const el of document.querySelectorAll("body *")) {
    if (!visible(el)) continue;
    const s = getComputedStyle(el);
    if (isLime(s.backgroundColor)) {
      for (const n of [el, ...el.querySelectorAll("*")]) {
        if (!ownText(n) || !visible(n)) continue;
        const nb = parse(getComputedStyle(n).backgroundColor);
        if (n !== el && nb.length >= 3 && (nb[3] ?? 1) > 0 && !isLime(getComputedStyle(n).backgroundColor)) continue;
        const c = ratio(blend(parse(getComputedStyle(n).color), LIME), LIME);
        onLime.push(c);
        if (c < 4.5) bad.push(`"${n.textContent.trim().slice(0, 30)}" ${c.toFixed(2)}:1 op lime`);
      }
    }
    if (ownText(el) && isLime(s.color)) {
      const bg = opaqueBg(el);
      if (lum(bg) > 0.2) bad.push(`lime tekst "${el.textContent.trim().slice(0, 30)}" op lichte achtergrond`);
    }
  }
  return { onLime: onLime.length, bad };
}, LIME);

await t("lime-vlakken: tekstcontrast ≥ 4.5 (1440 en 390), geen lime tekst op wit", async () => {
  let total = 0;
  const mob = await browser.newPage({ viewport: { width: 390, height: 844 } });
  for (const pg of [page, mob]) {
    for (const r of [...ROUTES, ...NICHE]) {
      await pg.goto(BASE + r, { waitUntil: "networkidle" });
      await pg.evaluate(() => window.scrollTo(0, 1600));
      await pg.waitForTimeout(100);
      const { onLime, bad } = await limeAudit(pg);
      total += onLime;
      expect(bad.length === 0, `${r} (${pg.viewportSize().width}px): ${bad.join("; ")}`);
    }
  }
  await mob.close();
  expect(total > 0, "geen enkele tekst op een lime-vlak gevonden; de test meet niets");
});

await t("toetsenbord: eerste Tab geeft zichtbare focus", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  const outline = await page.evaluate(() => { const el = document.activeElement; const s = getComputedStyle(el); return s.boxShadow !== "none" || s.outlineStyle !== "none"; });
  expect(outline, "geen zichtbare focus");
  await page.keyboard.press("Tab");
  const second = await page.evaluate(() => { const el = document.activeElement; const s = getComputedStyle(el); return el.tagName !== "BODY" && (s.boxShadow !== "none" || s.outlineStyle !== "none"); });
  expect(second, "tweede Tab zonder zichtbare focus");
});

await t("koppen: geen niveau overgeslagen op de hoofdpagina's", async () => {
  for (const r of [...MAIN, "/bedankt", "/privacy", "/groothandels", "/campagnes/aftersales", "/inzichten", "/inzichten/ai-in-nederlandse-technische-groothandel-2026"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    const levels = await page.$$eval("h1, h2, h3, h4, h5, h6", (hs) => hs.map((h) => [Number(h.tagName[1]), h.textContent.trim().slice(0, 40)]));
    expect(levels[0]?.[0] === 1, `${r}: eerste kop is geen h1 (${levels[0]})`);
    for (let i = 1; i < levels.length; i++) {
      expect(levels[i][0] <= levels[i - 1][0] + 1, `${r}: h${levels[i - 1][0]} → h${levels[i][0]} bij "${levels[i][1]}"`);
    }
  }
});

await t("demo: stappen doorlopen en knop met context", async () => {
  await page.goto(BASE + "/voorbeelden?demo=klantvraag", { waitUntil: "networkidle" });
  const stepper = page.locator("[data-demo-stepper=klantvraag]");
  await stepper.locator("[role=tab]").nth(2).click();
  const href = await stepper.locator("a[href^='/strategiegesprek']").first().getAttribute("href");
  expect(href.includes("demo=klantvraag") && href.includes("source=voorbeelden"), `href ${href}`);
  await page.goto(BASE + "/campagnes/aftersales", { waitUntil: "networkidle" });
  const niche = page.locator("[data-demo-stepper=aftersales]");
  await niche.locator("[role=tab]").nth(2).click();
  const nicheHref = await niche.locator("a[href^='/strategiegesprek']").first().getAttribute("href");
  expect(nicheHref.includes("demo=aftersales") && nicheHref.includes("process=aftersales"), `campagne-href ${nicheHref}`);
});

await t("/inzichten: geen gearchiveerde artikelen of whitepaper in de lijst, beschrijving zonder hype", async () => {
  await page.goto(BASE + "/inzichten", { waitUntil: "networkidle" });
  const hrefs = await page.$$eval("main a[href]", (as) => as.map((a) => a.getAttribute("href")));
  for (const bad of ["/inzichten/ai-voor-nederlandse-maakindustrie-oee", "/inzichten/predictive-maintenance-machinebouw", "/inzichten/vrachtwagenheffing-2026-ai-compensatie", "/inzichten/csrd-scope-3-automatisering-transport", "/whitepapers/"]) {
    expect(!hrefs.some((h) => h.startsWith(bad)), `gearchiveerde link in /inzichten: ${bad}`);
  }
  expect(hrefs.some((h) => h === "/inzichten/ai-in-nederlandse-technische-groothandel-2026"), "groothandelsartikel ontbreekt in de lijst");
  const desc = await page.locator('meta[name="description"]').getAttribute("content");
  const intro = await page.locator("main").innerText();
  for (const w of ["importeurs", "servicebedrijven", "maatwerkbedrijven"]) {
    expect(!desc.includes(w), `beschrijving noemt nog ${w}`);
    expect(!intro.includes(w), `intro noemt nog ${w}`);
  }
  expect(!(await page.locator("main").innerText()).toLowerCase().match(/maakindustrie|transport/), "/inzichten toont nog maakindustrie- of transportartikelen");
});

// ── Formulier op /strategiegesprek ──────────────────────────────────────

await t("prefill vanuit categorie, proces en pakket; onbekende waarden genegeerd", async () => {
  await page.goto(BASE + FORM + "?category=groothandels&process=offerte-intake&package=werkstroom", { waitUntil: "networkidle" });
  expect(await page.locator("#category").inputValue() === "groothandels", "categorie niet voorgevuld");
  expect(await page.locator("#process").inputValue() === "offerte-intake", "proces niet voorgevuld");
  expect((await page.locator("[data-chosen-package]").innerText()).includes("Compleet"), "pakket niet getoond");
  await page.goto(BASE + FORM + "?category=hacker&process=gratis&package=gratis", { waitUntil: "networkidle" });
  expect(await page.locator("#category").inputValue() === "", "onbekende categorie toch voorgevuld");
  expect(await page.locator("[data-chosen-package]").count() === 0, "onbekend pakket toch getoond");
});

await t("formulier: 'Soort bedrijf' is optioneel, met algemene MKB-opties", async () => {
  await page.goto(BASE + FORM, { waitUntil: "networkidle" });
  const label = norm(await page.locator("label[for=category]").innerText());
  expect(label.includes("Soort bedrijf") && label.includes("(optioneel)"), `label: ${label}`);
  const opts = await page.locator("select#category option").allInnerTexts();
  expect(opts.slice(1).join("|") === "Groothandel|Importeur of distributeur|Productie of maakbedrijf|Service en onderhoud|Maatwerk en montage|Transport en logistiek|Zakelijke dienstverlening|Anders", `opties: ${opts.join("|")}`);
});

await t("formulier: copy 'gratis strategiegesprek + kort plan', geen termijn of bevestiging", async () => {
  await page.goto(BASE + FORM, { waitUntil: "networkidle" });
  expect((await page.locator("h1").innerText()).toLowerCase().includes("strategiegesprek"), "H1 noemt het strategiegesprek niet");
  const txt = norm(await page.locator("main").innerText());
  expect(/gratis/i.test(txt) && /kort plan/i.test(txt), "copy noemt 'gratis' en 'kort plan' niet");
  const steps = page.locator("[data-next-steps] li");
  expect(await steps.count() === 4, `verwacht 4 stappen, kreeg ${await steps.count()}`);
  expect(await page.locator("main h2", { hasText: "Zo gaat het verder" }).count() === 1, "kop 'Zo gaat het verder' ontbreekt");
  expect(txt.includes("Je spreekt Bart Wilbrink, de oprichter van Lead Velocity."), "oprichterregel ontbreekt");
  expect(await page.locator("main a[href='tel:+31625471528']").count() >= 1, "telefoonnummer ontbreekt");
  for (const bad of ["werkdag", "binnen 24", "bevestiging"]) expect(!txt.includes(bad), `'${bad}' hoort niet op ${FORM}`);
  const after = await page.locator("button[type=submit] ~ p").first().innerText();
  expect(after.includes("Geen vervolgverplichting."), "geruststelling onder verzendknop ontbreekt");
  expect(await page.locator("[data-next-steps]").evaluate((e) => getComputedStyle(e.closest("[data-aside]")).position) === "sticky", "linkerkolom niet sticky op desktop");
});

const visibleFields = async () => {
  const all = page.locator("form [data-field]");
  let n = 0;
  for (let i = 0; i < await all.count(); i++) if (await all.nth(i).isVisible()) n++;
  return n;
};

await t("formulier: 5 velden met context, telefoon pas na 'Bel mij', extra context ingeklapt", async () => {
  await page.goto(BASE + FORM + "?category=groothandels&process=offerte-intake", { waitUntil: "networkidle" });
  expect(await visibleFields() === 5, `verwacht 5 zichtbare velden, kreeg ${await visibleFields()}`);
  expect(await page.locator("#phone").count() === 0, "telefoonveld zichtbaar zonder 'Bel mij'");
  const details = page.locator("form details");
  expect(await details.count() === 1 && !(await details.evaluate((d) => d.open)), "'Meer context geven' ontbreekt of staat open");
  expect(!(await page.locator("#frequency").isVisible()) && !(await page.locator("#software").isVisible()), "frequentie/software zichtbaar buiten <details>");
  await page.check("input[value=bel]");
  expect(await page.locator("#phone").isVisible(), "telefoonveld verschijnt niet na 'Bel mij'");
  expect(await visibleFields() === 6, `verwacht 6 velden na 'Bel mij', kreeg ${await visibleFields()}`);
  await details.locator("summary").click();
  expect(await page.locator("#frequency").isVisible() && await page.locator("#software").isVisible(), "<details> opent niet");
  expect((await page.locator("#work").getAttribute("aria-describedby") ?? "").includes("work-help"), "hulptekst niet gekoppeld");
  await page.goto(BASE + FORM, { waitUntil: "networkidle" });
  expect(await visibleFields() === 6, `zonder context verwacht 6 velden, kreeg ${await visibleFields()}`);
  expect(await page.locator("#process").count() === 0, "'Proces' staat op het formulier zonder prefill");
  expect(!/\bProces\b/.test(await page.locator("form").innerText()), "label 'Proces' zichtbaar zonder prefill");
  expect(await page.locator("select#category").evaluate((e) => getComputedStyle(e).appearance) === "none", "select heeft nog de native chevron");
});

await t("formulier: contactvoorkeur als segmentpillen, echte radio's met zichtbare focus", async () => {
  await page.goto(BASE + FORM + "?category=groothandels&process=offerte-intake", { waitUntil: "networkidle" });
  const radios = page.locator("input[type=radio][name=contact_preference]");
  expect(await radios.count() === 2, "verwacht 2 radio-inputs");
  await page.locator("#work").focus();
  await page.keyboard.press("Tab");
  expect(await page.evaluate(() => document.activeElement?.getAttribute("type")) === "radio", "Tab na werkveld landt niet op de radio");
  const ring = await page.evaluate(() => getComputedStyle(document.activeElement.nextElementSibling).boxShadow);
  expect(ring && ring !== "none", "geen zichtbare focusring op de pil");
  await page.keyboard.press("ArrowRight");
  expect(await page.locator("input[value=bel]").isChecked(), "pijltjestoets wisselt de keuze niet");
  expect(await page.locator("#phone").isVisible(), "telefoonveld verschijnt niet na keuze met toetsenbord");
});

await t("validatie: lege velden en Bel mij zonder telefoon", async () => {
  await page.goto(BASE + FORM, { waitUntil: "networkidle" });
  await page.click("button[type=submit]");
  for (const id of ["name-err", "company-err", "email-err", "work-err"]) expect(await page.locator(`#${id}`).count() === 1, `${id} ontbreekt`);
  await page.check("input[value=bel]");
  await page.fill("#name", "Test Persoon"); await page.fill("#company", "Testbedrijf"); await page.fill("#email", "t@testbedrijf.nl"); await page.fill("#work", "Offertes overtypen");
  await page.click("button[type=submit]");
  expect(await page.locator("#phone-err").count() === 1, "geen telefoonfout bij Bel mij");
});

const fill = async (q = "?source=e2e&category=groothandels") => {
  await page.goto(BASE + FORM + q, { waitUntil: "networkidle" });
  await page.fill("#name", "Test Persoon"); await page.fill("#company", "Testbedrijf"); await page.fill("#email", "t@testbedrijf.nl"); await page.fill("#work", "Offertes overtypen");
};

await t("formulier: context, honeypot en request-ID worden meegestuurd (gestubde body)", async () => {
  let body = null;
  await page.route("**/functions/v1/werkstroomcheck", async (r) => { body = r.request().postDataJSON(); await r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }); });
  await fill("?source=e2e&category=groothandels&process=offerte-intake&package=werkstroom");
  expect(!(await page.locator("#category").isVisible()) && !(await page.locator("#process").isVisible()), "categorie/proces zichtbaar terwijl de link ze invult");
  await page.click("button[type=submit]");
  await page.waitForURL("**/bedankt");
  expect(body?.category === "groothandels" && body?.process === "offerte-intake", `body mist categorie/proces: ${JSON.stringify(body && { category: body.category, process: body.process })}`);
  expect(body?.context?.package === "werkstroom" && body?.context?.source === "e2e" && body?.context?.page === FORM, `context onjuist: ${JSON.stringify(body?.context)}`);
  expect(body?.website === "" || body?.website === undefined, "honeypot niet leeg");
  expect(/^[0-9a-f-]{36}$/.test(body?.request_id ?? ""), "request_id ontbreekt");
  await page.unroute("**/functions/v1/werkstroomcheck");
});

await t("formulier: fout in ingeklapte extra context opent <details> en is zichtbaar", async () => {
  await fill("?category=groothandels&process=offerte-intake");
  await page.locator("form summary").click();
  await page.fill("#software", "x".repeat(301));
  await page.locator("form summary").click();
  await page.click("button[type=submit]");
  await page.waitForSelector("#software-err", { state: "visible", timeout: 3000 });
  expect(await page.locator("form details").evaluate((d) => d.open), "details opent niet bij een fout");
  expect(new URL(page.url()).pathname === FORM, "navigeerde toch weg");
});

await t("formulier: proces uit de link gaat mee, nieuwe optie 'Soort bedrijf' ook; zonder link geen proces (gestubde body)", async () => {
  const bodies = [];
  await page.route("**/functions/v1/werkstroomcheck", async (r) => { bodies.push(r.request().postDataJSON()); await r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }); });
  try {
    await fill("?process=aftersales");
    expect(await page.locator("#process").getAttribute("type") === "hidden", "proces uit de link is niet verborgen");
    expect(await page.locator("select#category").isVisible(), "'Soort bedrijf' verdwijnt als alleen het proces uit de link komt");
    await page.click("button[type=submit]");
    await page.waitForURL("**/bedankt");
    expect(bodies[0]?.process === "aftersales", `process ${bodies[0]?.process}`);
    await fill("?source=e2e");
    await page.selectOption("select#category", "zakelijke-dienstverlening");
    await page.click("button[type=submit]");
    await page.waitForURL("**/bedankt");
    expect(bodies[1]?.category === "zakelijke-dienstverlening", `category ${bodies[1]?.category}`);
    expect(!bodies[1]?.process, `process ${bodies[1]?.process}`);
  } finally { await page.unroute("**/functions/v1/werkstroomcheck"); }
});

await t("formulier: telefoon wordt gewist als de voorkeur terug naar e-mail gaat", async () => {
  let body = null;
  await page.route("**/functions/v1/werkstroomcheck", async (r) => { body = r.request().postDataJSON(); await r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }); });
  await fill("?category=groothandels&process=offerte-intake");
  await page.check("input[value=bel]");
  await page.fill("#phone", "9".repeat(60));
  await page.check("input[value=email]");
  await page.click("button[type=submit]");
  await page.waitForURL("**/bedankt", { timeout: 5000 });
  expect(!body?.phone, `oude telefoonwaarde toch verstuurd: ${body?.phone}`);
  await page.unroute("**/functions/v1/werkstroomcheck");
});

await t("serverfout (gestubd 500): invoer blijft, foutmelding, geen navigatie", async () => {
  await page.route("**/functions/v1/werkstroomcheck", (r) => r.fulfill({ status: 500, contentType: "application/json", body: '{"ok":false}' }));
  await fill();
  await page.click("button[type=submit]");
  await page.waitForSelector("#form-error");
  expect(new URL(page.url()).pathname === FORM, "navigeerde toch weg");
  expect(await page.locator("#name").inputValue() === "Test Persoon", "invoer niet behouden");
  await page.unroute("**/functions/v1/werkstroomcheck");
});

await t("succes (gestubd 200) en double-submit: één request, daarna /bedankt", async () => {
  let calls = 0;
  await page.route("**/functions/v1/werkstroomcheck", async (r) => { calls++; await new Promise((s) => setTimeout(s, 400)); await r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }); });
  await fill();
  await page.click("button[type=submit]");
  await page.click("button[type=submit]", { force: true }).catch(() => {});
  await page.waitForURL("**/bedankt");
  expect(calls === 1, `${calls} requests verstuurd`);
  await page.unroute("**/functions/v1/werkstroomcheck");
});

await t("/bedankt: voorbereidingsblok en telefoon, geen termijn of agenda", async () => {
  await page.goto(BASE + "/bedankt", { waitUntil: "networkidle" });
  const block = page.locator("[data-prepare]");
  expect(await block.count() === 1, "voorbereidingsblok ontbreekt");
  expect(norm(await block.innerText()).trim() === "Handig, niet verplicht: één voorbeeld van het werk dat steeds terugkomt.", `voorbereidingsblok: ${await block.innerText()}`);
  expect(!/mailbox|toegang|beslist/i.test(await page.locator("main").innerText()), "/bedankt vraagt om mailboxtoegang of een beslisser");
  expect(await page.locator("main a[href='tel:+31625471528']").count() === 1, "telefoonnummer ontbreekt");
  const txt = await page.locator("main").innerText();
  for (const bad of ["werkdag", "agenda", "binnen 24"]) expect(!txt.toLowerCase().includes(bad), `'${bad}' hoort niet op /bedankt`);
});

// ── Homepage (Task 3, spec §5) ─────────────────────────────────────────

const HOME_SECTIONS = ["hero", "bouwen", "werk", "herken", "werkwijze", "plan", "waarom", "prijzen", "vragen"];

await t(`homepage: secties in volgorde ${HOME_SECTIONS.join(",")}, daarna het slotblok`, async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const order = await page.$$eval("main [data-section], main [data-closing-cta]", (els) => els.map((e) => e.getAttribute("data-section") ?? "slot"));
  expect(order.join(",") === [...HOME_SECTIONS, "slot"].join(","), `volgorde ${order.join(",")}`);
});

await t("homepage: H1 exact", async () => {
  const h1 = norm((await page.locator("h1").innerText()).trim());
  expect(h1 === "AI doet het voorwerk. Jullie team beslist.", `h1 "${h1}"`);
  expect(await page.locator("[data-section=hero] h1").count() === 1, "h1 staat niet in de hero");
});

await t("homepage: hero met primaire knop, microregel en hero-object", async () => {
  const hero = page.locator("[data-section=hero]");
  const cta = hero.locator("a[href^='/strategiegesprek?source=home-hero']");
  expect(await cta.count() === 1 && (await cta.innerText()).includes(CTA), "primaire knop ontbreekt in de hero");
  expect(norm(await hero.innerText()).includes(MICRO), "microregel ontbreekt in de hero");
  expect(await hero.locator("[data-object-slot=hero]").count() === 1, "hero-object ontbreekt");
});

await t("homepage: 'Gratis' staat bij stap 1 en 2, niet bij 3 en 4", async () => {
  const steps = page.locator("[data-section=werkwijze] [data-step]");
  expect(await steps.count() === 4, `verwacht 4 stappen, kreeg ${await steps.count()}`);
  for (const [n, want] of [[1, true], [2, true], [3, false], [4, false]]) {
    const free = page.locator(`[data-section=werkwijze] [data-step='${n}'] [data-free]`);
    const has = (await free.count()) === 1 && /gratis/i.test(await free.innerText());
    expect(has === want, `stap ${n}: gratis ${has ? "wel" : "niet"} getoond`);
  }
  expect(await page.locator("#werkwijze[data-section=werkwijze]").count() === 1, "anker #werkwijze ontbreekt");
});

await t("homepage: voorbeeldplan gelabeld 'Voorbeeld'", async () => {
  const plan = page.locator("[data-section=plan] [data-sample-plan]");
  expect(await plan.count() === 1, "voorbeeldplan ontbreekt in de plansectie");
  expect((await plan.locator("[data-sample-plan-label]").innerText()).trim() === "Voorbeeld", "label 'Voorbeeld' ontbreekt");
  expect(await plan.locator("li").count() >= 2, "voorbeeldplan heeft te weinig items");
  const txt = await plan.innerText();
  for (const bad of [/\d\s?%/, /bespaart|besparing|rendement|\bROI\b/i]) expect(!bad.test(txt), `voorbeeldplan bevat ${bad}`);
});

await t("homepage: 4 bento-tegels met ObjectSlot en link", async () => {
  const tiles = page.locator("[data-section=bouwen] [data-bento-tile]");
  expect(await tiles.count() === 4, `verwacht 4 tegels, kreeg ${await tiles.count()}`);
  const ids = await tiles.evaluateAll((els) => els.map((e) => e.getAttribute("data-bento-tile")));
  expect(ids.join(",") === "sales,werving,aanvragen,platformen", `tegels ${ids.join(",")}`);
  const verwacht = { sales: ["opvolging", "/cases/upply-jobs"], werving: ["klantvraag", "/cases/oozy"], aanvragen: ["offerte", "/voorbeelden#offerte"], platformen: ["rapportage", "/voorbeelden#rapportage"] };
  for (const id of ids) {
    const tile = page.locator(`[data-bento-tile='${id}']`);
    expect(await tile.locator(`[data-object-slot='${verwacht[id][0]}']`).count() === 1, `${id}: ObjectSlot ontbreekt`);
    expect(await tile.locator(`a[href='${verwacht[id][1]}']`).count() === 1, `${id}: link ontbreekt`);
  }
  // Asymmetrisch: niet alle tegels even breed.
  const widths = await tiles.evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().width)));
  expect(new Set(widths).size > 1, `bento is symmetrisch: ${widths.join(",")}`);
});

await t("homepage: prijzen met 'Het strategiegesprek en het plan zijn gratis.' boven de pakketten; FAQ met 7 vragen", async () => {
  const sec = page.locator("[data-section=prijzen]");
  const free = sec.locator("[data-free-line]");
  expect((await free.innerText()).trim() === "Het strategiegesprek en het plan zijn gratis.", "gratis-regel ontbreekt");
  const [y1, y2] = [await free.evaluate((e) => e.getBoundingClientRect().top), await sec.locator("[data-package]").first().evaluate((e) => e.getBoundingClientRect().top)];
  expect(y1 < y2, "gratis-regel staat niet boven de pakketten");
  expect(await sec.locator("[data-package]").count() === 4, "verwacht 4 pakketten");
  const faqCount = await page.locator("[data-section=vragen] button[aria-controls]").count();
  expect(faqCount === 7, `verwacht 7 FAQ-items, kreeg ${faqCount}`);
});

// De CSS-animatie hoort bij de fallback; met de afbeelding actief draait ze niet. Daarom: heroafbeelding 404'en.
await t("hero-object (fallback): zonder Reveal, direct zichtbaar; animeert één keer en blijft geordend", async () => {
  await page.route("**/objects/hero.webp", (route) => route.fulfill({ status: 404, body: "" }));
  try { await page.goto(BASE + "/", { waitUntil: "networkidle" }); } finally { await page.unroute("**/objects/hero.webp"); }
  const slot = page.locator("[data-section=hero] [data-object-slot=hero]");
  await slot.locator("[data-object-fallback]").waitFor({ state: "visible", timeout: 3000 });
  expect(await slot.evaluate((el) => !el.closest(".reveal")), "hero-slot staat in een Reveal (opacity-gate)");
  expect(await slot.evaluate((el) => getComputedStyle(el.parentElement).opacity) === "1", "hero-slot niet direct zichtbaar");
  const anim = await slot.evaluate((el) => [...el.querySelectorAll(".obj-sort, .obj-done")].map((c) => {
    const cs = getComputedStyle(c);
    return { iter: cs.animationIterationCount, dir: cs.animationDirection, will: cs.willChange };
  }));
  expect(anim.length === 10, `verwacht 10 geanimeerde delen, kreeg ${anim.length}`);
  expect(anim.every((a) => a.iter === "1" && a.dir === "normal" && a.will === "auto"), `animatie niet eenmalig of met will-change: ${JSON.stringify(anim[0])}`);
  // Na afloop: kaartjes recht, vinkjes zichtbaar.
  await page.waitForTimeout(2600);
  const end = await slot.evaluate((el) => ({
    sort: [...el.querySelectorAll(".obj-sort")].map((c) => getComputedStyle(c).transform),
    done: [...el.querySelectorAll(".obj-done")].map((c) => getComputedStyle(c).opacity),
  }));
  expect(end.sort.every((tf) => tf === "none" || tf === "matrix(1, 0, 0, 1, 0, 0)"), `kaartjes niet geordend: ${end.sort.join(" | ")}`);
  expect(end.done.every((o) => o === "1"), `vinkjes niet zichtbaar: ${end.done.join(",")}`);
});

await t("hero-object (fallback): bij reduced motion direct de geordende lijst", async () => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const p = await ctx.newPage();
  try {
    await p.route("**/objects/hero.webp", (route) => route.fulfill({ status: 404, body: "" }));
    await p.goto(BASE + "/", { waitUntil: "networkidle" });
    await p.locator("[data-object-slot=hero] [data-object-fallback]").waitFor({ state: "visible", timeout: 3000 });
    const st = await p.locator("[data-object-slot=hero]").evaluate((el) => ({
      sort: [...el.querySelectorAll(".obj-sort")].map((c) => getComputedStyle(c).transform),
      done: [...el.querySelectorAll(".obj-done")].map((c) => getComputedStyle(c).opacity),
    }));
    expect(st.sort.every((tf) => tf === "none"), `kaartjes scheef bij reduced motion: ${st.sort.join(" | ")}`);
    expect(st.done.every((o) => o === "1"), "vinkjes verborgen bij reduced motion");
  } finally { await ctx.close(); }
});

await t("header: logo begint op dezelfde lijn als de sectie-inhoud (1440)", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const logo = await page.locator("header a[aria-label$='home']").evaluate((e) => e.getBoundingClientRect().left);
  const h1 = await page.locator("[data-section=hero] h1").evaluate((e) => e.getBoundingClientRect().left);
  expect(Math.abs(logo - h1) <= 1, `logo ${logo}px, h1 ${h1}px`);
});

for (const [w, h] of [[390, 844], [360, 740]]) {
  await t(`${w}px: primaire knop in eerste viewport, bento en kaarten zonder overflow`, async () => {
    const p = await browser.newPage({ viewport: { width: w, height: h } });
    try {
      await p.goto(BASE + "/", { waitUntil: "networkidle" });
      const btn = await p.locator("[data-section=hero] a[href^='/strategiegesprek?source=home-hero']").evaluate((e) => e.getBoundingClientRect().bottom);
      expect(btn <= h, `knop eindigt op ${Math.round(btn)}px (viewport ${h})`);
      const wide = await p.$$eval("[data-bento-tile], [data-sample-plan], [data-step], [data-section=herken] li", (els) =>
        els.filter((e) => e.getBoundingClientRect().right > window.innerWidth + 0.5).length);
      expect(wide === 0, `${wide} kaarten steken buiten beeld`);
    } finally { await p.close(); }
  });
}

// ── Mobiel ──────────────────────────────────────────────────────────────

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });

await t(`390px ${FORM}: geen link naar de pagina zelf in header of mobiel menu`, async () => {
  await mobile.goto(BASE + FORM, { waitUntil: "networkidle" });
  expect(await mobile.locator(`header a[href^='${FORM}']`).count() === 0, "headerknop linkt naar de pagina zelf");
  await mobile.locator("button[aria-controls='mobile-nav']").click();
  expect(await mobile.locator("#mobile-nav").isVisible(), "mobiel menu niet geopend");
  expect(await mobile.locator(`#mobile-nav a[href^='${FORM}']`).count() === 0, `CTA naar ${FORM} in mobiel menu op ${FORM}`);
});

await t(`390px: compacte headerknop '${CTA_SHORT}'`, async () => {
  await mobile.goto(BASE + "/", { waitUntil: "networkidle" });
  const btn = mobile.locator("header a:visible", { hasText: CTA_SHORT });
  expect(await btn.count() === 1, "compacte headerknop niet zichtbaar");
});

await t("390px: vaste onderbalk verschijnt na scrollen op / en verdwijnt bij footer", async () => {
  await mobile.goto(BASE + "/", { waitUntil: "networkidle" });
  const bar = mobile.locator("[data-sticky-cta]");
  expect(await bar.count() === 1, "onderbalk ontbreekt op /");
  expect(!(await bar.isVisible()), "onderbalk zichtbaar vóór scrollen");
  await mobile.evaluate(() => window.scrollTo(0, 1600));
  await mobile.waitForFunction(() => document.querySelector("[data-sticky-cta]")?.getAttribute("data-visible") === "true");
  const link = bar.locator("a");
  expect((await link.innerText()).includes(CTA), "knoptekst onderbalk onjuist");
  expect((await link.getAttribute("href")).startsWith(`${FORM}?source=sticky-mobile`), "onderbalk zonder source=sticky-mobile");
  expect((await bar.innerText()).includes(MICRO), "microregel ontbreekt in onderbalk");
  await mobile.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await mobile.waitForFunction(() => document.querySelector("[data-sticky-cta]")?.getAttribute("data-visible") === "false");
});

await t(`390px: geen onderbalk op ${FORM}, /bedankt en campagnes; niet op 1440`, async () => {
  for (const r of [FORM, "/bedankt", "/campagnes/aftersales"]) {
    await mobile.goto(BASE + r, { waitUntil: "networkidle" });
    await mobile.evaluate(() => window.scrollTo(0, 1600));
    await mobile.waitForTimeout(150);
    expect(await mobile.locator("[data-sticky-cta]").count() === 0, `${r}: onderbalk aanwezig`);
  }
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.evaluate(() => window.scrollTo(0, 1600));
  await page.waitForTimeout(150);
  expect(!(await page.locator("[data-sticky-cta]").isVisible()), "onderbalk zichtbaar op desktop");
});

await t("390px: onderbalk neemt de doelgroep mee en zet scroll-padding-bottom zolang hij zichtbaar is", async () => {
  await mobile.goto(BASE + "/groothandels", { waitUntil: "networkidle" });
  expect(await mobile.evaluate(() => document.documentElement.style.scrollPaddingBottom) === "", "scroll-padding gezet terwijl de balk verborgen is");
  await mobile.evaluate(() => window.scrollTo(0, 1600));
  await mobile.waitForFunction(() => document.querySelector("[data-sticky-cta]")?.getAttribute("data-visible") === "true");
  const href = await mobile.locator("[data-sticky-cta] a").getAttribute("href");
  expect(href.includes("category=groothandels") && href.includes("process=offerte-intake"), `onderbalk zonder doelgroep: ${href}`);
  const pad = await mobile.evaluate(() => ({ pad: parseFloat(document.documentElement.style.scrollPaddingBottom), bar: document.querySelector("[data-sticky-cta]").offsetHeight }));
  expect(pad.pad > 0 && Math.abs(pad.pad - pad.bar) <= 1, `scroll-padding-bottom ${pad.pad} ≠ balkhoogte ${pad.bar}`);
  await mobile.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await mobile.waitForFunction(() => document.querySelector("[data-sticky-cta]")?.getAttribute("data-visible") === "false");
  expect(await mobile.evaluate(() => document.documentElement.style.scrollPaddingBottom) === "", "scroll-padding blijft staan nadat de balk verdwijnt");
});

await t("390px: /prijzen toont kaarten in plaats van de tabel", async () => {
  await mobile.goto(BASE + "/prijzen", { waitUntil: "networkidle" });
  expect(!(await mobile.locator("table").isVisible()), "tabel zichtbaar op mobiel");
  expect(await mobile.locator("[data-scope-card]").count() === 4, "verwacht 4 vergelijkingskaarten");
});

await t(`390px ${FORM}: formulier binnen 2 schermen, springlink werkt, stappen boven het formulier`, async () => {
  await mobile.goto(BASE + FORM, { waitUntil: "networkidle" });
  const m = await mobile.evaluate(() => ({
    input: document.querySelector("form input:not([type=hidden])").getBoundingClientRect().top + window.scrollY,
    steps: document.querySelector("[data-next-steps]").getBoundingClientRect().top + window.scrollY,
    form: document.querySelector("form").getBoundingClientRect().top + window.scrollY,
  }));
  expect(m.input < 2 * 844, `eerste invoerveld op ${Math.round(m.input)}px (≥ 2 × 844)`);
  expect(m.steps < m.form, "op mobiel staan de stappen niet boven het formulier");
  const jump = mobile.locator("[data-to-form]");
  expect(await jump.isVisible() && (await jump.innerText()).includes("Naar het formulier"), "springlink 'Naar het formulier' ontbreekt");
  await jump.click();
  await mobile.waitForFunction(() => { const r = document.querySelector("#aanvraag").getBoundingClientRect(); return r.top >= 0 && r.top < 200; }, null, { timeout: 3000 });
  await page.goto(BASE + FORM, { waitUntil: "networkidle" });
  expect(!(await page.locator("[data-to-form]").isVisible()), "springlink zichtbaar op desktop");
});

// ── Aanpak, voorbeelden, prijzen, strategiegesprek (Task 4) ─────────────

const DEMO_IDS = ["offerte", "klantvraag", "opvolging", "rapportage", "planning"];

await t("/aanpak: 4 fasen met 'Wat wij doen' en 'Wat jullie doen', voorbeeldplan, beheer en FAQ", async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/aanpak", { waitUntil: "networkidle" });
  const phases = page.locator("[data-phase]");
  expect(await phases.count() === 4, `verwacht 4 fasen, kreeg ${await phases.count()}`);
  const titles = await phases.locator("h3").allInnerTexts();
  expect(titles.map((x) => x.trim()).join("|") === "Gesprek|Plan|Bouwen|Beheer", `fasen: ${titles.join("|")}`);
  for (let i = 0; i < 4; i++) {
    const txt = await phases.nth(i).innerText();
    expect(txt.includes("Wat wij doen") && txt.includes("Wat jullie doen"), `fase ${i + 1} mist 'Wat wij doen'/'Wat jullie doen'`);
  }
  expect(await phases.nth(0).locator("[data-free]").count() === 1 && await phases.nth(1).locator("[data-free]").count() === 1, "'Gratis' ontbreekt bij gesprek of plan");
  expect(await phases.nth(2).locator("[data-free]").count() === 0 && await phases.nth(3).locator("[data-free]").count() === 0, "'Gratis' bij bouwen of beheer");
  const plan = page.locator("#plan [data-sample-plan]");
  expect(await plan.count() === 1, "voorbeeldplan ontbreekt in #plan");
  expect((await plan.locator("[data-sample-plan-label]").innerText()).trim() === "Voorbeeld", "voorbeeldplan niet gelabeld 'Voorbeeld'");
  expect(await page.locator("main h2", { hasText: "Wat staat er in het plan" }).count() === 1, "kop 'Wat staat er in het plan' ontbreekt");
  const beheer = page.locator("[data-section=beheer]");
  expect(await beheer.count() === 1 && (await beheer.innerText()).includes("Monitoring"), "sectie 'Wat beheer inhoudt' ontbreekt of noemt geen monitoring");
  expect(await page.locator("[data-section=vragen] [data-state]").count() >= 4, "FAQ ontbreekt of heeft minder dan 4 vragen");
  const order = await page.evaluate(() => ["[data-phase]", "#plan", "[data-section=beheer]", "[data-section=vragen]", "[data-closing-cta]"].map((q) => document.querySelector(q).getBoundingClientRect().top));
  expect(order.every((y, i) => i === 0 || y > order[i - 1]), `volgorde fasen → plan → beheer → vragen → slotblok klopt niet (${order.map(Math.round).join(",")})`);
});

await t("/aanpak#plan springt naar het voorbeeldplan", async () => {
  await page.goto(BASE + "/aanpak#plan", { waitUntil: "networkidle" });
  await page.waitForFunction(() => { const r = document.getElementById("plan").getBoundingClientRect(); return r.top >= -2 && r.top < window.innerHeight / 2; }, null, { timeout: 3000 });
});

await t("/voorbeelden: 5 voorbeelden met id, elk 'Voorbeeld'-label, springlinks werken", async () => {
  await page.goto(BASE + "/voorbeelden", { waitUntil: "networkidle" });
  const ids = await page.$$eval("[data-example]", (els) => els.map((e) => e.id));
  expect(ids.join(",") === DEMO_IDS.join(","), `voorbeeld-ids: ${ids.join(",")}`);
  for (const id of DEMO_IDS) {
    const ex = page.locator(`#${id}`);
    expect(await ex.locator("[data-demo-stepper]").count() === 1, `${id}: geen DemoStepper`);
    expect((await ex.locator("[data-demo-label]").innerText()).trim() === "Voorbeeld", `${id}: label is geen 'Voorbeeld'`);
    expect(await ex.locator("[data-object-slot]").count() === 1, `${id}: geen 3D-icoon`);
  }
  const jumps = await page.$$eval("[data-jump-bar] a", (as) => as.map((a) => a.getAttribute("href")));
  expect(jumps.join(",") === DEMO_IDS.map((d) => `#${d}`).join(","), `springbalk: ${jumps.join(",")}`);
  await page.locator("[data-jump-bar] a[href='#rapportage']").click();
  await page.waitForFunction(() => { const r = document.getElementById("rapportage").getBoundingClientRect(); return r.top >= 0 && r.top < 300; }, null, { timeout: 3000 });
  const covered = await page.evaluate(() => {
    const bar = document.querySelector("[data-jump-bar]").getBoundingClientRect();
    return document.querySelector("#rapportage h2").getBoundingClientRect().top < bar.bottom;
  });
  expect(!covered, "kop van het voorbeeld valt onder de springbalk");
});

for (const id of DEMO_IDS) {
  await t(`/voorbeelden#${id}: element bestaat en staat in beeld`, async () => {
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    await page.goto(BASE + `/voorbeelden#${id}`, { waitUntil: "networkidle" });
    expect(await page.locator(`#${id}`).count() === 1, `#${id} ontbreekt`);
    await page.waitForFunction((x) => { const r = document.getElementById(x).getBoundingClientRect(); return r.top >= -2 && r.top < window.innerHeight / 2; }, id, { timeout: 3000 });
  });
}

await t("homepage-bento: link naar /voorbeelden#rapportage komt bij het voorbeeld uit", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.locator("[data-bento-tile=platformen] a[href='/voorbeelden#rapportage']").click();
  await page.waitForURL("**/voorbeelden#rapportage");
  await page.waitForFunction(() => { const el = document.getElementById("rapportage"); if (!el) return false; const r = el.getBoundingClientRect(); return r.top >= -2 && r.top < window.innerHeight / 2; }, null, { timeout: 3000 });
});

await t("/prijzen: gratis-kaart met knop vóór de pakketten, voorwaarden zonder analyse", async () => {
  await page.goto(BASE + "/prijzen", { waitUntil: "networkidle" });
  const card = page.locator("[data-free-card]");
  expect(await card.count() === 1, "gratis-kaart ontbreekt");
  const txt = norm(await card.innerText());
  expect(txt.includes("Gratis: strategiegesprek + kort plan"), `kop gratis-kaart onjuist: ${txt.slice(0, 80)}`);
  expect(await card.locator(`a[href^='${FORM}']`).count() === 1, "gratis-kaart zonder knop naar het formulier");
  const y = await page.evaluate(() => ({ card: document.querySelector("[data-free-card]").getBoundingClientRect().top, pkg: document.querySelector("[data-package]").getBoundingClientRect().top }));
  expect(y.card < y.pkg, "gratis-kaart staat niet vóór de pakketten");
  const terms = norm(await page.locator("[data-terms]").innerText());
  expect(terms.includes("De maandkosten starten na acceptatie.") && !/analyse|750/i.test(terms), `voorwaarden onjuist: ${terms.slice(0, 120)}`);
});

await t(`${FORM}: de vier stappen uit het plan, link naar het voorbeeldplan`, async () => {
  await page.goto(BASE + FORM, { waitUntil: "networkidle" });
  const steps = (await page.locator("[data-next-steps] li").allInnerTexts()).map(norm);
  expect(/aanvraag/i.test(steps[0]) && /contact op/i.test(steps[0]), `stap 1: ${steps[0]}`);
  expect(/20 minuten/.test(steps[1]) && /gesprek/i.test(steps[1]), `stap 2: ${steps[1]}`);
  expect(/ontvang/i.test(steps[2]) && /kort plan/i.test(steps[2]), `stap 3: ${steps[2]}`);
  expect(/geen vervolgverplichting/i.test(steps[3]), `stap 4: ${steps[3]}`);
  const link = page.locator("main a[href='/aanpak#plan']");
  expect(await link.count() === 1 && (await link.innerText()).includes("Bekijk een voorbeeldplan"), "link 'Bekijk een voorbeeldplan' naar /aanpak#plan ontbreekt");
  const txt = norm(await page.locator("main").innerText()).toLowerCase();
  for (const bad of ["bevestiging", "werkdag", "binnen 24", "binnen 48", "binnen één", "binnen een dag"]) expect(!new RegExp(`\\b${bad}\\b`).test(txt), `'${bad}' hoort niet op ${FORM}`);
});

await t("/bedankt: verwijzing naar het voorbeeldplan", async () => {
  await page.goto(BASE + "/bedankt", { waitUntil: "networkidle" });
  expect(await page.locator("main a[href='/aanpak#plan']").count() === 1, "link naar /aanpak#plan ontbreekt op /bedankt");
});

await t("geen 'fictief' op voorbeelden, aanpak, prijzen, strategiegesprek en home", async () => {
  for (const r of ["/", "/voorbeelden", "/aanpak", "/prijzen", FORM, "/bedankt"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    // Doorloop alle demo-stappen, zodat ook verborgen tabpanelen meetellen.
    for (const stepper of await page.locator("[data-demo-stepper]").all()) {
      for (const i of [1, 2]) await stepper.locator("[role=tab]").nth(i).click();
    }
    const txt = await page.evaluate(() => document.body.innerText + " " + document.title + " " + (document.querySelector('meta[name="description"]')?.content ?? ""));
    const m = txt.match(/.{0,30}fictie.{0,30}/i);
    expect(!m, `${r}: "${m?.[0]}"`);
  }
});

// Task 4, fixronde 1
for (const [q, id] of [["klantvraag", "klantvraag"], ["aftersales", "klantvraag"], ["offerte-intake", "offerte"], ["service-intake", "planning"], ["project-intake", "offerte"]]) {
  await t(`/voorbeelden?demo=${q} komt uit bij #${id}`, async () => {
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    await page.goto(BASE + `/voorbeelden?demo=${q}`, { waitUntil: "networkidle" });
    await page.waitForFunction((x) => { const el = document.getElementById(x); if (!el) return false; const r = el.getBoundingClientRect(); return r.top >= -2 && r.top < window.innerHeight / 2; }, id, { timeout: 3000 });
  });
}

await t("formulier vanuit een voorbeeld (klantvraag): demo gaat mee in de gestubde body", async () => {
  let body = null;
  await page.route("**/functions/v1/werkstroomcheck", async (r) => { body = r.request().postDataJSON(); await r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }); });
  try {
    await page.goto(BASE + "/voorbeelden#klantvraag", { waitUntil: "networkidle" });
    const stepper = page.locator("[data-demo-stepper=klantvraag]");
    await stepper.locator("[role=tab]").nth(2).click();
    await stepper.locator(`a[href^='${FORM}']`).click();
    await page.waitForURL(`**${FORM}?**`);
    await page.fill("#name", "Test Persoon"); await page.fill("#company", "Testbedrijf"); await page.fill("#email", "t@testbedrijf.nl"); await page.fill("#work", "Klantvragen beantwoorden");
    await page.click("button[type=submit]");
    await page.waitForURL("**/bedankt");
    expect(body?.context?.demo === "klantvraag" && body?.context?.source === "voorbeelden", `context onjuist: ${JSON.stringify(body?.context)}`);
    await page.locator("main a[href^='/voorbeelden?demo=klantvraag']").click();
    await page.waitForFunction(() => { const el = document.getElementById("klantvraag"); if (!el) return false; const r = el.getBoundingClientRect(); return r.top >= -2 && r.top < window.innerHeight / 2; }, null, { timeout: 3000 });
  } finally {
    await page.unroute("**/functions/v1/werkstroomcheck");
  }
});

await t("390px /voorbeelden: springbalk laat zien dat hij scrolt (fade rechts)", async () => {
  const m = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await m.goto(BASE + "/voorbeelden", { waitUntil: "networkidle" });
  const fade = m.locator("[data-jump-bar] [data-jump-fade]");
  expect(await fade.count() === 1 && await fade.isVisible(), "fade aan de rechterkant ontbreekt op mobiel");
  await m.close();
  await page.goto(BASE + "/voorbeelden", { waitUntil: "networkidle" });
  expect(!(await page.locator("[data-jump-bar] [data-jump-fade]").isVisible()), "fade zichtbaar op desktop");
});

await t("/aanpak: 'De maandkosten starten pas na acceptatie.' precies één keer", async () => {
  await page.goto(BASE + "/aanpak", { waitUntil: "networkidle" });
  const n = (await page.locator("main").innerText()).split("De maandkosten starten pas na acceptatie.").length - 1;
  expect(n === 1, `staat er ${n}×`);
});

// ── 3D-objecten (Task 2, Review Focus 3) ─────────────────────────────────
// Het heroslot staat op de homepage; `?objtest=broken` werkt alleen in DEV.
const OBJ = "/";
const heroSlot = () => page.locator("[data-object-slot=hero]");
const slotHeight = () => heroSlot().evaluate((el) => el.getBoundingClientRect().height);
let heroHoogte = 0;

await t("ObjectSlot: heroafbeelding geladen, hoge prioriteit, geen fallback", async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + OBJ, { waitUntil: "networkidle" });
  expect(await heroSlot().count() === 1, "[data-object-slot=hero] ontbreekt");
  heroHoogte = await slotHeight();
  expect(heroHoogte > 200, `slothoogte ${heroHoogte}px (≤ 200)`);
  const img = heroSlot().locator("img");
  expect(await img.count() === 1, "hero-img ontbreekt");
  const info = await img.evaluate((el) => ({ w: el.naturalWidth, prio: el.getAttribute("fetchpriority"), loading: el.getAttribute("loading"), width: el.getAttribute("width"), height: el.getAttribute("height"), src: el.currentSrc }));
  expect(info.w > 0, `hero-afbeelding niet geladen (naturalWidth ${info.w})`);
  expect(info.src.endsWith("/objects/hero.webp"), `onverwachte src ${info.src}`);
  expect(info.prio === "high" && info.loading === "eager", `prioriteit ${info.prio}/${info.loading}`);
  expect(!!info.width && !!info.height, "width/height ontbreken op de hero-img");
  expect(await heroSlot().locator("[data-object-fallback]").count() === 0, "fallback zichtbaar terwijl de afbeelding laadt");
});

await t("ObjectSlot: lazy slot laadt na scrollen (bento-tegel)", async () => {
  const img = page.locator("[data-bento-tile=aanvragen] [data-object-slot=offerte] img");
  expect(await img.count() === 1, "offerte-img ontbreekt");
  expect(await img.getAttribute("loading") === "lazy", "offerte-img is niet lazy");
  await img.scrollIntoViewIfNeeded();
  await page.waitForFunction(() => { const i = document.querySelector("[data-bento-tile=aanvragen] img"); return i && i.complete && i.naturalWidth > 0; }, null, { timeout: 5000 });
  expect(await page.locator("[data-bento-tile=aanvragen] [data-object-fallback]").count() === 0, "fallback naast geladen afbeelding");
});

await t("ObjectSlot: slot zonder afbeelding toont CSS-fallback", async () => {
  await page.goto(BASE + "/aanpak", { waitUntil: "networkidle" });
  const slot = page.locator("[data-object-slot=clock]");
  await slot.scrollIntoViewIfNeeded();
  expect(await slot.locator("img").count() === 0, "img aanwezig in slot zonder image");
  expect(await slot.locator("[data-object-fallback]").isVisible(), "CSS/SVG-fallback niet zichtbaar");
});

await t("ObjectSlot: kapotte afbeelding valt terug", async () => {
  let gevraagd = false;
  await page.route("**/objects/hero.webp", (route) => { gevraagd = true; return route.fulfill({ status: 404, body: "" }); });
  try {
    await page.goto(BASE + OBJ + "?objtest=broken", { waitUntil: "networkidle" });
    expect(gevraagd, "?objtest=broken vroeg /objects/hero.webp niet op");
    await heroSlot().locator("[data-object-fallback]").waitFor({ state: "visible", timeout: 3000 });
    expect(await heroSlot().locator("img").count() === 0, "kapotte img blijft staan");
    const h = await slotHeight();
    expect(Math.abs(h - heroHoogte) <= 1, `slothoogte verspringt: ${heroHoogte}px → ${h}px`);
  } finally {
    await page.unroute("**/objects/hero.webp");
  }
});

const contrastAudit = (pg) => pg.evaluate(() => {
  const parse = (c) => { const m = (c.match(/[\d.]+/g) || []).map(Number); return m.length >= 3 ? [m[0], m[1], m[2], m[3] ?? 1] : [0, 0, 0, 0]; };
  const over = (fg, bg) => [0, 1, 2].map((i) => fg[i] * fg[3] + bg[i] * (1 - fg[3]));
  const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  /** Effectieve achtergrond; null bij een achtergrondafbeelding of verloop (niet te meten uit CSS). */
  const bgOf = (el) => {
    const layers = [];
    for (let n = el; n; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.backgroundImage !== "none") return null;
      const c = parse(s.backgroundColor);
      if (c[3] > 0) layers.push(c);
      if (c[3] === 1) break;
    }
    return layers.reverse().reduce((b, c) => over(c, b), [255, 255, 255]);
  };
  const shown = (el) => {
    const r = el.getBoundingClientRect(); const s = getComputedStyle(el);
    if (r.width <= 1 || r.height <= 1 || s.visibility === "hidden" || s.clipPath !== "none" || s.clip !== "auto") return false;
    return !el.closest("[aria-hidden='true']");
  };
  const bad = []; let measured = 0;
  const measure = (el, color, label) => {
    const bg = bgOf(el);
    if (!bg) return;
    const c = ratio(over(parse(color), bg), bg);
    measured++;
    if (c < 4.5) bad.push(`${label} "${(el.textContent || el.placeholder || "").trim().slice(0, 40)}" ${c.toFixed(2)}:1`);
  };
  for (const el of document.querySelectorAll("body *")) {
    if (["SCRIPT", "STYLE", "NOSCRIPT", "OPTION"].includes(el.tagName) || !shown(el)) continue;
    if ([...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) measure(el, getComputedStyle(el).color, "tekst");
    if (el.placeholder) measure(el, getComputedStyle(el, "::placeholder").color, "placeholder");
  }
  return { measured, bad };
});

await t("contrast: tekst en placeholders ≥ 4.5:1 op alle hoofdroutes, archief en nichepagina's (1440 en 390)", async () => {
  const routes = [...ROUTES, "/inzichten/ai-in-nederlandse-technische-groothandel-2026", "/groothandels", "/campagnes/aftersales", "/whitepapers/ai-in-technische-groothandel-2026", "/bronnen/prompts/groothandel-2026"];
  const opts = [{ width: 1440, height: 900 }, { width: 390, height: 844 }];
  for (const viewport of opts) {
    const p = await browser.newPage({ viewport });
    await p.addInitScript(() => addEventListener("DOMContentLoaded", () => {
      const s = document.createElement("style");
      s.textContent = ".reveal{opacity:1!important;transform:none!important}*{transition:none!important;animation:none!important}";
      document.head.append(s);
    }));
    try {
      for (const r of routes) {
        await p.goto(BASE + r, { waitUntil: "networkidle" });
        const { measured, bad } = await contrastAudit(p);
        expect(measured > 5, `${r}: test meet niets (${measured})`);
        expect(bad.length === 0, `${r} (${viewport.width}px): ${bad.slice(0, 4).join("; ")}`);
      }
      // De test moet kunnen falen: een lichtgrijze regel wordt gevonden, aria-hidden niet.
      await p.evaluate(() => { const m = document.querySelector("main"); m.insertAdjacentHTML("beforeend", '<p data-neg style="color:#bbb;background:#fff">te licht</p><p data-neg aria-hidden="true" style="color:#bbb;background:#fff">decoratief</p>'); });
      const neg = await contrastAudit(p);
      expect(neg.bad.filter((b) => b.includes("te licht")).length === 1 && !neg.bad.some((b) => b.includes("decoratief")), `negatieve controle: ${neg.bad.join("; ")}`);
    } finally { await p.close(); }
  }
});

await t("390px: Escape sluit het mobiele menu en zet de focus terug op de menuknop", async () => {
  const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await p.goto(BASE + "/", { waitUntil: "networkidle" });
    const btn = p.locator("button[aria-controls='mobile-nav']");
    await btn.click();
    await p.locator("#mobile-nav a").first().focus();
    await p.keyboard.press("Escape");
    expect(await p.locator("#mobile-nav").count() === 0, "menu blijft open");
    expect(await btn.getAttribute("aria-expanded") === "false", "aria-expanded niet bijgewerkt");
    expect(await btn.evaluate((e) => e === document.activeElement), "focus staat niet op de menuknop");
  } finally { await p.close(); }
});

await t("redirect /voor-wie?category=groothandels: knoppen op de homepage houden de context", async () => {
  await page.goto(BASE + "/voor-wie?category=groothandels&process=offerte-intake", { waitUntil: "networkidle" });
  expect(new URL(page.url()).pathname === "/", `kwam op ${page.url()}`);
  for (const q of ["[data-section=hero] a[href*='source=home-hero']", "a[href*='source=home-build']", "[data-closing-cta] a[href*='source=home-closing']"]) {
    const href = await page.locator(q).first().getAttribute("href");
    expect(href.includes("category=groothandels") && href.includes("process=offerte-intake"), `${q}: ${href}`);
  }
});

await t("linkpreview: ruwe index.html en Seo-tags kloppen, og-image 1200×630", async () => {
  const raw = await (await fetch(BASE + "/")).text();
  const meta = (attr) => raw.match(new RegExp(`<meta[^>]*${attr}[^>]*content="([^"]*)"`))?.[1];
  const title = "AI-implementatiepartner voor het MKB | Lead Velocity";
  expect(raw.includes(`<title>${title}</title>`) || raw.includes(`<title data-rh="true">${title}</title>`), "ruwe <title> onjuist");
  expect(meta('property="og:title"') === title && meta('name="twitter:title"') === title, "og/twitter-titel onjuist in de ruwe html");
  expect(/^Wij bouwen en beheren/.test(meta('property="og:description"') ?? ""), "og:description onjuist in de ruwe html");
  expect(meta('property="og:image"') === "https://www.leadvelocity.nl/og-image.jpg" && meta('name="twitter:image"') === "https://www.leadvelocity.nl/og-image.jpg", "og/twitter-image ontbreekt in de ruwe html");
  expect(/^https:\/\/www\.leadvelocity\.nl\/?$/.test(meta('property="og:url"') ?? ""), "og:url ontbreekt in de ruwe html");
  await page.goto(BASE + "/aanpak", { waitUntil: "networkidle" });
  for (const q of ['meta[property="og:image"]', 'meta[name="twitter:image"]', 'meta[property="og:url"]', 'meta[property="og:title"]']) {
    expect(await page.locator(q).count() === 1, `${q}: ${await page.locator(q).count()}× op /aanpak`);
  }
  expect((await page.locator('meta[property="og:url"]').getAttribute("content")) === "https://www.leadvelocity.nl/aanpak", "og:url volgt de pagina niet");
  expect((await page.locator('meta[property="og:image"]').getAttribute("content")).endsWith("/og-image.jpg"), "og:image op /aanpak onjuist");
  const size = await page.evaluate(async () => { const i = new Image(); i.src = "/og-image.jpg"; await i.decode(); return [i.naturalWidth, i.naturalHeight]; });
  expect(size.join("x") === "1200x630", `og-image ${size.join("x")}`);
  const bytes = (await (await fetch(BASE + "/og-image.jpg")).arrayBuffer()).byteLength;
  expect(bytes <= 200 * 1024, `og-image ${Math.round(bytes / 1024)} kB`);
});

await t("3D-beelden: transparant aan de rand, dekkend object, geen mix-blend", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const blend = await page.locator("[data-object-slot=hero] img").evaluate((e) => getComputedStyle(e).mixBlendMode);
  expect(blend === "normal", `mix-blend-mode ${blend}`);
  await page.locator("[data-section=herken] .reveal").first().waitFor();
  await page.waitForFunction(() => document.querySelector(".reveal.visible"));
  await page.waitForTimeout(800);
  const tf = await page.evaluate(() => getComputedStyle(document.querySelector(".reveal.visible")).transform);
  expect(tf === "matrix(1, 0, 0, 1, 0, 0)", `.reveal.visible transform ${tf} (verwacht translateY(0))`);
  for (const id of ["hero", "plan", "offerte", "klantvraag", "opvolging", "rapportage", "planning"]) {
    const m = await page.evaluate(async (src) => {
      const img = new Image(); img.src = src; await img.decode();
      const c = document.createElement("canvas"); c.width = img.naturalWidth; c.height = img.naturalHeight;
      const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(img, 0, 0);
      const { data } = x.getImageData(0, 0, c.width, c.height);
      const a = (px, py) => data[(py * c.width + px) * 4 + 3];
      let edge = 0;
      for (let i = 0; i < c.width; i++) edge = Math.max(edge, a(i, 0), a(i, c.height - 1));
      for (let i = 0; i < c.height; i++) edge = Math.max(edge, a(0, i), a(c.width - 1, i));
      return { w: c.width, edge, centre: a(c.width >> 1, c.height >> 1) };
    }, `/objects/${id}.webp`);
    expect(m.w <= 1200, `${id}: ${m.w}px breed`);
    expect(m.edge === 0, `${id}: rand niet transparant (alpha ${m.edge})`);
    expect(m.centre === 255, `${id}: objectmidden niet dekkend (alpha ${m.centre})`);
  }
});

await mobile.close();

await browser.close();
for (const [s, n] of results) console.log(`${s}  ${n}`);
const failed = results.filter(([s]) => s === "FAIL").length;
console.log(`\n${results.length - failed}/${results.length} geslaagd`);
process.exit(failed ? 1 : 0);
