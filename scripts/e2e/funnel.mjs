// Funnelcheck (handover §18). Run:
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

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });

const ROUTES = ["/", "/voor-wie", "/groothandels", "/importeurs-distributeurs", "/service-onderhoud", "/maatwerk-montage",
  "/oplossingen", "/oplossingen/aanvragen-dossiers", "/oplossingen/communicatie-opvolging", "/oplossingen/data-inzicht",
  "/oplossingen/commerciele-voorbereiding", "/samenwerken", "/prijzen", "/voorbeelden", "/over", "/adviesgesprek",
  "/privacy", "/campagnes/offerte-intake", "/campagnes/aftersales", "/campagnes/service-intake", "/campagnes/project-intake", "/inzichten"];

for (const width of [360, 390, 1440]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  for (const r of ROUTES) {
    await t(`${width}px ${r}: laadt, één h1, geen horizontale scroll`, async () => {
      await page.goto(BASE + r, { waitUntil: "networkidle" });
      expect(await page.locator("h1").count() === 1, `h1-count ${await page.locator("h1").count()}`);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow <= 1, `horizontale overflow ${overflow}px`);
      if (width !== 1440 || ["/", "/prijzen", "/groothandels", "/adviesgesprek"].includes(r)) {
        await page.screenshot({ path: `${OUT}/${width}${r.replaceAll("/", "_") || "_home"}.png`, fullPage: true });
      }
    });
  }
  await page.close();
}

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

await t("alle interne links wijzen naar bestaande pagina's", async () => {
  const seen = new Set();
  for (const r of ROUTES) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    for (const href of await page.$$eval("a[href^='/']", (as) => as.map((a) => a.getAttribute("href")))) seen.add(href.split("#")[0]);
  }
  for (const href of seen) {
    await page.goto(BASE + href, { waitUntil: "networkidle" });
    expect(!(await page.locator("text=Deze pagina bestaat niet (meer).").count()), `404 voor ${href}`);
  }
});

await t("/inzichten linkt het gearchiveerde prijsartikel niet", async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/inzichten", { waitUntil: "networkidle" });
  expect(await page.locator("a[href*='ai-pricing-voor-groothandel']").count() === 0, "/inzichten linkt het gearchiveerde prijsartikel");
});

await t("header: geen CTA naar de pagina zelf op /adviesgesprek (1440), wel elders", async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/adviesgesprek", { waitUntil: "networkidle" });
  expect(await page.locator("header a[href^='/adviesgesprek']").count() === 0, "header-CTA aanwezig op /adviesgesprek");
  await page.goto(BASE + "/prijzen", { waitUntil: "networkidle" });
  expect(await page.locator("header a[href^='/adviesgesprek']:visible").count() >= 1, "header-CTA ontbreekt op /prijzen");
});

const ARCHIVED = ["/inzichten/ai-voor-nederlandse-maakindustrie-oee", "/inzichten/predictive-maintenance-machinebouw", "/inzichten/vrachtwagenheffing-2026-ai-compensatie",
  "/inzichten/csrd-scope-3-automatisering-transport", "/inzichten/ai-pricing-voor-groothandel", "/whitepapers/ai-in-technische-groothandel-2026",
  "/whitepapers/ai-voor-nederlandse-maakindustrie-2026", "/whitepapers/ai-voor-nederlandse-transport-2026", "/bronnen/prompts/groothandel-2026",
  "/bronnen/prompts/maakindustrie-2026", "/bronnen/prompts/transport-2026"];

await t("groothandelsartikel linkt geen gearchiveerde route (ook niet als gerelateerd)", async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/inzichten/ai-in-nederlandse-technische-groothandel-2026", { waitUntil: "networkidle" });
  const hrefs = await page.locator("a[href]").evaluateAll((els) => els.map((e) => new URL(e.href).pathname.replace(/\/+$/, "")));
  for (const r of ARCHIVED) expect(!hrefs.includes(r), `link naar gearchiveerde route ${r}`);
});

await t("noindex op campagnes en /bedankt, niet op categorieën", async () => {
  for (const [r, want] of [["/campagnes/aftersales", true], ["/bedankt", true], ["/groothandels", false],
    // Ronde 4 (M9): off-positioning archief blijft bereikbaar, maar noindex; groothandelsartikel blijft indexeerbaar
    ["/inzichten/vrachtwagenheffing-2026-ai-compensatie", true], ["/whitepapers/ai-voor-nederlandse-transport-2026", true],
    ["/bronnen/prompts/maakindustrie-2026", true], ["/inzichten/ai-pricing-voor-groothandel", true], ["/inzichten/ai-in-nederlandse-technische-groothandel-2026", false]]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    const has = await page.locator('meta[name="robots"][content*="noindex"]').count();
    expect(!!has === want, `${r}: noindex=${!!has}`);
  }
});

for (const [from, to] of [["/groothandel", "/groothandels"], ["/maakindustrie", "/maatwerk-montage"], ["/transport", "/service-onderhoud"],
  ["/ai-kansenscan", "/adviesgesprek"], ["/werkstroomcheck", "/adviesgesprek"], ["/oplossingen/chatbots", "/oplossingen/communicatie-opvolging"], ["/faq", "/prijzen"]]) {
  await t(`redirect ${from} → ${to}`, async () => {
    await page.goto(BASE + from, { waitUntil: "networkidle" });
    expect(new URL(page.url()).pathname === to, `kwam op ${page.url()}`);
  });
}

await t("redirect /werkstroomcheck behoudt querystring (outreach-context)", async () => {
  await page.goto(BASE + "/werkstroomcheck?category=groothandels&source=mail-a&utm_campaign=x", { waitUntil: "networkidle" });
  const u = new URL(page.url());
  expect(u.pathname === "/adviesgesprek", `kwam op ${u.pathname}`);
  expect(u.searchParams.get("category") === "groothandels" && u.searchParams.get("source") === "mail-a" && u.searchParams.get("utm_campaign") === "x", `query kwijt: ${u.search}`);
  expect(await page.locator("#category").inputValue() === "groothandels", "categorie niet voorgevuld na redirect");
});

await t("hero: generiek zonder context, geen segment gekozen", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  expect((await page.locator("h1").textContent()).includes("Jouw AI-partner voor het MKB"), "generieke H1 ontbreekt");
  expect(await page.locator("[data-segment-picker] [aria-pressed=true]").count() === 0, "segment voorgeselecteerd zonder context");
  await page.goto(BASE + "/?category=onzin", { waitUntil: "networkidle" });
  expect((await page.locator("h1").textContent()).includes("Jouw AI-partner voor het MKB"), "onbekende category breekt hero");
});

await t("hero: ?category= toont segment-H1, demo en CTA-context", async () => {
  await page.goto(BASE + "/?category=service-onderhoud", { waitUntil: "networkidle" });
  expect((await page.locator("h1").textContent()).includes("servicebedrijven"), "segment-H1 niet getoond");
  expect(await page.locator("[data-segment-picker] [aria-pressed=true]").count() === 1, "segmentknop niet actief");
  expect(await page.locator("text=Servicemelding").first().count() === 1, "demo niet gewisseld");
  const href = await page.locator("a:has-text('Plan een gratis adviesgesprek')").first().getAttribute("href");
  expect(href.includes("category=service-onderhoud") && href.includes("process=service-intake"), `href ${href}`);
});

await t("keuzeknoppen: klik en toetsenbord wisselen alles mee", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.locator("[data-segment-picker] button", { hasText: /garantieclaims/i }).click();
  expect((await page.locator("h1").textContent()).includes("importeurs en distributeurs"), "H1 wisselt niet");
  expect(await page.locator("text=aankoopbewijs of serienummer").count() >= 1, "situaties wisselen niet");
  const btn = page.locator("[data-segment-picker] button", { hasText: /projectaanvragen/i });
  await btn.focus(); await page.keyboard.press("Enter");
  expect(await btn.getAttribute("aria-pressed") === "true", "toetsenbord kiest niet");
  const href = await page.locator("a:has-text('Plan een gratis adviesgesprek')").first().getAttribute("href");
  expect(href.includes("category=maatwerk-montage"), `href ${href}`);
});

const STORY = ["herkenbaar", "bouwen", "voorbeelden", "samenwerken", "prijzen", "vragen"];

await t("homepage: 6 verhaalstappen in vaste volgorde met vaste labels", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const order = await page.$$eval("[data-story]", (els) => els.map((e) => e.getAttribute("data-story")));
  expect(order.join(",") === STORY.join(","), `volgorde: ${order.join(",")}`);
  const labels = ["Herkenbaar", "Wat we bouwen", "Voorbeelden", "Samenwerken", "Prijzen", "Vragen"];
  for (const [i, s] of STORY.entries()) {
    const txt = await page.locator(`[data-story='${s}']`).first().innerText();
    expect(txt.includes(labels[i]), `label ${labels[i]} ontbreekt in ${s}`);
  }
  expect(await page.locator("section").count() <= 8, `te veel secties: ${await page.locator("section").count()}`);
  for (const h of ["Past in wat je al hebt", "Waar je op kunt rekenen", "Van eerste gesprek tot werkende oplossing."]) {
    expect(await page.locator(`h2:has-text("${h}")`).count() === 0, `oude sectie nog aanwezig: ${h}`);
  }
  expect(await page.locator("[data-partner-track]").count() === 1, "PartnerTrack ontbreekt op home");
  expect(await page.locator('h2:has-text("Voor wie dit werkt (en voor wie niet)"), h3:has-text("Voor wie dit werkt (en voor wie niet)")').count() === 1, "qualifier ontbreekt");
});

await t("homepage: 'Wat we bouwen' volgt doelgroep (klik en ?category=)", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const h = page.locator("[data-story='bouwen'] h2");
  expect((await h.textContent()).trim() === "Wat we voor jullie bouwen.", `generiek: ${await h.textContent()}`);
  await page.locator("[aria-label='Kies een aanvraagstroom'] button", { hasText: /garantieclaims/i }).click();
  expect((await h.textContent()).includes("importeurs en distributeurs"), `na klik: ${await h.textContent()}`);
  await page.goto(BASE + "/?category=groothandels", { waitUntil: "networkidle" });
  expect((await h.textContent()).includes("technische groothandels"), `via query: ${await h.textContent()}`);
});

// Ronde 3 (C7): onder de knoppen staat de risico-omkering; het analysebedrag verhuist naar Samenwerken en Prijzen.
await t("homepage: risico-omkering onder de knoppen; analysebedrag in PartnerTrack en op /prijzen", async () => {
  const norm = (s) => s.replace(/[\u00a0\u202f]/g, " ");
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const hero = norm(await page.locator("section").first().innerText());
  expect(hero.includes("20 minuten, gratis. Past het niet, dan zeggen we dat, en stopt het daar."), "risico-omkering ontbreekt in hero");
  expect(!/analyse €\s?750/.test(hero), "analysebedrag staat nog in de hero");
  const track = norm(await page.locator("[data-partner-track]").innerText());
  expect(/Analyse \(€\s?750, verrekenbaar binnen 60 dagen\)/.test(track), "analysebedrag ontbreekt in PartnerTrack");
  await page.goto(BASE + "/prijzen", { waitUntil: "networkidle" });
  const prijzen = norm(await page.evaluate(() => document.body.innerText));
  expect(/€\s?750/.test(prijzen) && prijzen.includes("verrekenbaar binnen 60 dagen"), "analysebedrag ontbreekt op /prijzen");
});

await t("tabs 'wat we bouwen' werken; geen nep-bewijs op home", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const tab = page.locator("[aria-label='Kies een aanvraagstroom'] button", { hasText: /servicemeldingen/i });
  await tab.click();
  expect(await tab.getAttribute("aria-pressed") === "true", "tab niet actief");
  expect((await page.locator("h1").textContent()).includes("servicebedrijven"), "hero volgt tab niet");
  const txt = (await page.evaluate(() => document.body.innerText)).toLowerCase();
  for (const bad of ["trusted by", "★", "case study", "klanten geholpen"]) expect(!txt.includes(bad), `nep-bewijs gevonden: ${bad}`);
});

await t("geen 'werkstroomcheck' meer zichtbaar op hoofdpagina's", async () => {
  for (const r of ["/", "/prijzen", "/adviesgesprek", "/groothandels", "/campagnes/aftersales"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    const txt = await page.evaluate(() => document.body.innerText.toLowerCase());
    expect(!txt.includes("werkstroomcheck"), `${r} toont nog 'werkstroomcheck'`);
  }
});

await t("oplossingen per doelgroep: /groothandels en homepage-tabs", async () => {
  await page.goto(BASE + "/groothandels", { waitUntil: "networkidle" });
  const sec = page.locator("section", { has: page.locator('h2:has-text("Wat we voor technische groothandels bouwen.")') });
  expect(await sec.count() === 1, "sectie 'Wat we voor technische groothandels bouwen.' ontbreekt");
  expect(await sec.locator("[data-solution-card]").count() === 4, `verwacht 4 kaarten, kreeg ${await sec.locator("[data-solution-card]").count()}`);
  expect(await sec.locator("a[href^='/oplossingen/']").count() === 4, "kaarten linken niet naar /oplossingen/…");
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.locator("[aria-label='Kies een aanvraagstroom'] button", { hasText: /garantieclaims/i }).click();
  const list = page.locator("[data-solutions]");
  expect(await list.locator("[data-solution]").count() === 4, `verwacht 4 oplossingen in de tabs, kreeg ${await list.locator("[data-solution]").count()}`);
  expect((await list.innerText()).includes("Garantieclaims compleet"), "tabs tonen niet de oplossingen van de actieve doelgroep");
});

await t("geen 'werkstroom' meer zichtbaar", async () => {
  for (const r of ["/", "/prijzen", "/samenwerken", "/groothandels", "/voorbeelden"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    const txt = await page.evaluate(() => document.body.innerText.toLowerCase());
    expect(!txt.includes("werkstroom"), `${r} toont nog 'werkstroom'`);
  }
});

await t("prefill vanuit categorie, pakket en onbekende waarden", async () => {
  await page.goto(BASE + "/adviesgesprek?category=groothandels&process=offerte-intake&package=werkstroom", { waitUntil: "networkidle" });
  expect(await page.locator("#category").inputValue() === "groothandels", "categorie niet voorgevuld");
  expect(await page.locator("#process").inputValue() === "offerte-intake", "proces niet voorgevuld");
  await page.goto(BASE + "/adviesgesprek?category=hacker&process=gratis", { waitUntil: "networkidle" });
  expect(await page.locator("#category").inputValue() === "", "onbekende categorie toch voorgevuld");
});

await t("validatie: lege velden en Bel mij zonder telefoon", async () => {
  await page.goto(BASE + "/adviesgesprek", { waitUntil: "networkidle" });
  await page.click("button[type=submit]");
  for (const id of ["name-err", "company-err", "email-err", "work-err"]) expect(await page.locator(`#${id}`).count() === 1, `${id} ontbreekt`);
  await page.check("input[value=bel]");
  await page.fill("#name", "Test Persoon"); await page.fill("#company", "Testbedrijf"); await page.fill("#email", "t@testbedrijf.nl"); await page.fill("#work", "Offertes overtypen");
  await page.click("button[type=submit]");
  expect(await page.locator("#phone-err").count() === 1, "geen telefoonfout bij Bel mij");
});

const fill = async () => {
  await page.goto(BASE + "/adviesgesprek?source=e2e&category=groothandels", { waitUntil: "networkidle" });
  await page.fill("#name", "Test Persoon"); await page.fill("#company", "Testbedrijf"); await page.fill("#email", "t@testbedrijf.nl"); await page.fill("#work", "Offertes overtypen");
};

await t("serverfout (gestubd 500): invoer blijft, foutmelding, geen navigatie", async () => {
  await page.route("**/functions/v1/werkstroomcheck", (r) => r.fulfill({ status: 500, contentType: "application/json", body: '{"ok":false}' }));
  await fill();
  await page.click("button[type=submit]");
  await page.waitForSelector("#form-error");
  expect(new URL(page.url()).pathname === "/adviesgesprek", "navigeerde toch weg");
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

await t("redirect /werkwijze → /samenwerken behoudt querystring", async () => {
  await page.goto(BASE + "/werkwijze?source=oud", { waitUntil: "networkidle" });
  const u = new URL(page.url());
  expect(u.pathname === "/samenwerken" && u.searchParams.get("source") === "oud", `kwam uit op ${page.url()}`);
});

await t("toetsenbord: eerste Tab geeft zichtbare focus", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  const outline = await page.evaluate(() => { const el = document.activeElement; const s = getComputedStyle(el); return s.boxShadow !== "none" || s.outlineStyle !== "none"; });
  expect(outline, "geen zichtbare focus");
});

await t("demo: stappen doorlopen en knop met context", async () => {
  await page.goto(BASE + "/voorbeelden?demo=aftersales", { waitUntil: "networkidle" });
  const first = page.locator("[role=tablist]").first();
  await first.locator("[role=tab]").nth(2).click();
  const href = await page.locator("a:has-text('Bekijk of dit bij jullie past')").first().getAttribute("href");
  expect(href.includes("demo=aftersales") && href.includes("process=aftersales"), `href ${href}`);
});

await t("header: precies 4 menupunten + CTA, dropdown met 4 doelgroepen", async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const nav = page.locator("nav[aria-label='Hoofdnavigatie']");
  const top = await nav.locator(":scope > ul > li > a, :scope > ul > li > button").allInnerTexts();
  expect(top.map((s) => s.trim()).join("|") === "Voor wie|Samenwerken|Voorbeelden|Prijzen", `menu: ${top.join("|")}`);
  await nav.locator("button", { hasText: "Voor wie" }).focus();
  await page.keyboard.press("Enter");
  const sub = nav.locator("[data-nav-dropdown] a");
  expect(await sub.count() === 5, `dropdown: verwacht 4 doelgroepen + overzicht, kreeg ${await sub.count()}`);
  await page.keyboard.press("Escape");
  expect(await nav.locator("[data-nav-dropdown]").isHidden(), "Escape sluit dropdown niet");
  const btn = nav.locator("button", { hasText: "Voor wie" });
  expect(await btn.evaluate((el) => el === document.activeElement), "na Escape staat focus niet op 'Voor wie'");
  // klik buiten de dropdown sluit hem
  await btn.click();
  expect(await nav.locator("[data-nav-dropdown]").isVisible(), "klik opent dropdown niet");
  await page.mouse.click(700, 600);
  expect(await nav.locator("[data-nav-dropdown]").isHidden(), "klik op body sluit dropdown niet");
  // voorbij de laatste link tabben sluit hem
  await btn.focus();
  await page.keyboard.press("Enter");
  await sub.last().focus();
  await page.keyboard.press("Tab");
  expect(await nav.locator("[data-nav-dropdown]").isHidden(), "tabben voorbij de laatste link sluit dropdown niet");
  // actieve staat op doelgroeppagina's en /voor-wie
  for (const [r, want] of [["/groothandels", true], ["/voor-wie", true], ["/prijzen", false]]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    const active = await nav.locator("button", { hasText: "Voor wie" }).evaluate((el) => el.classList.contains("text-lv-ink"));
    expect(active === want, `${r}: actieve staat 'Voor wie' = ${active}`);
  }
});

await t("footer: kolom Voor wie linkt naar /voor-wie", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  expect(await page.locator("footer a[href='/voor-wie']").count() === 1, "footer mist /voor-wie");
});

await t("mobiel menu: doelgroepen als links, geen horizontale scroll", async () => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.locator("button[aria-controls='mobile-nav']").click();
  const m = page.locator("#mobile-nav");
  for (const h of ["/groothandels", "/importeurs-distributeurs", "/service-onderhoud", "/maatwerk-montage", "/voor-wie", "/samenwerken"]) {
    expect(await m.locator(`a[href='${h}']`).count() === 1, `mobiel menu mist ${h}`);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), "horizontale scroll");
  await page.setViewportSize({ width: 1440, height: 900 });
});

await t("/samenwerken: H1, 4 fasen, alle 6 stappen, uitbreiden", async () => {
  await page.goto(BASE + "/samenwerken", { waitUntil: "networkidle" });
  expect((await page.locator("h1").textContent()).includes("Wij bouwen het, wij beheren het"), "H1 onjuist");
  const track = page.locator("[data-partner-track]");
  expect(await track.count() === 1, "PartnerTrack ontbreekt");
  expect(await track.locator("[data-phase]").count() === 4, "verwacht 4 fasen");
  for (const s of ["Adviesgesprek", "Analyse", "Voorstel", "Inrichting", "Acceptatie", "Beheer"]) {
    expect(await page.locator(`[data-step]:has-text("${s}")`).count() >= 1, `stap ${s} ontbreekt`);
  }
  expect(await page.locator('h2:has-text("Uitbreiden")').count() >= 1, "blok Uitbreiden ontbreekt");
  const pills = await page.locator("main span.rounded-full, section span.rounded-full").evaluateAll((els) => els.filter((e) => e.textContent.trim() === "Samenwerken").length);
  expect(pills === 1, `verwacht één 'Samenwerken'-label, kreeg ${pills}`);
  // Ronde 2 (D8): PartnerTrack zonder eigen H2 (hideHead); de kaarten volgen direct op de hero.
  expect(await track.locator("h2").count() === 0, "PartnerTrack toont nog een eigen H2 onder de H1");
  const gap = await page.evaluate(() => {
    const h = document.querySelector("section > div").getBoundingClientRect().bottom;
    const t = document.querySelector("[data-partner-track] [data-phase]").getBoundingClientRect().top;
    return t - h;
  });
  expect(gap >= 32 && gap <= 64, `ruimte tussen hero en PartnerTrack ${gap}px (verwacht ~48px)`);
  const faq = page.locator("[data-story='vragen']");
  expect(await faq.count() === 1, "FAQ-sectie ontbreekt");
  expect(await faq.locator("button[aria-expanded]").count() === 3, "verwacht 3 vragen");
  const order = await page.evaluate(() => {
    const f = document.querySelector("[data-story='vragen'] [data-state]");
    const ctas = [...document.querySelectorAll("a[href*='source=samenwerken']")];
    const c = ctas[ctas.length - 1];
    return !!f && !!c && !!(f.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING);
  });
  expect(order, "CTA staat niet na de FAQ");
});

await t("home: 'Werkt vanuit jullie mailbox' komt één keer voor", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const n = await page.locator("text=Werkt vanuit jullie mailbox").count();
  expect(n === 1, `komt ${n}× voor`);
});

for (const cat of ["groothandels", "importeurs-distributeurs", "service-onderhoud", "maatwerk-montage"]) {
  await t(`/${cat}: 6 verhaalstappen in vaste volgorde, PartnerTrack, AI-partner-label`, async () => {
    await page.goto(BASE + "/" + cat, { waitUntil: "networkidle" });
    const order = await page.$$eval("[data-story]", (els) => els.map((e) => e.getAttribute("data-story")));
    expect(order.join(",") === STORY.join(","), `volgorde: ${order.join(",")}`);
    expect(await page.locator("[data-partner-track]").count() === 1, "PartnerTrack ontbreekt");
    expect((await page.locator("section").first().innerText()).includes("AI-partner voor"), "label 'AI-partner voor …' ontbreekt boven H1");
    for (const h of ["Zo loopt het proces", "Je team houdt het oordeel."]) {
      expect(await page.locator(`h2:has-text("${h}")`).count() === 0, `oude sectie nog aanwezig: ${h}`);
    }
    expect(await page.locator("[data-solution-card] a:has-text('Hoe dit proces werkt')").count() === 4, "kaartlinks 'Hoe dit proces werkt' ontbreken");
  });
}

await t("/voor-wie: kaart per doelgroep met 4 oplossingen, geen procesingangen", async () => {
  await page.goto(BASE + "/voor-wie", { waitUntil: "networkidle" });
  expect((await page.locator("h1").textContent()).includes("Jouw AI-partner, ingericht op jouw branche"), "H1 onjuist");
  expect(await page.locator("[data-audience-card]").count() === 4, "verwacht 4 doelgroepkaarten");
  expect(await page.locator("[data-audience-card] li").count() === 16, "verwacht 4×4 oplossingstitels");
  expect(await page.locator('h2:has-text("Procesingangen")').count() === 0, "Procesingangen nog aanwezig");
});

await t("/voorbeelden: elke demo linkt naar zijn doelgroep", async () => {
  await page.goto(BASE + "/voorbeelden", { waitUntil: "networkidle" });
  const pairs = [["offerte-intake", "groothandels"], ["aftersales", "importeurs-distributeurs"], ["service-intake", "service-onderhoud"], ["project-intake", "maatwerk-montage"]];
  for (const [demoId, c] of pairs) {
    const link = page.locator(`[id='${demoId}'] a[href='/${c}']`);
    expect(await link.count() === 1, `demo ${demoId} linkt niet naar /${c}`);
    expect((await link.textContent()).trim().startsWith("Voor "), `linktekst bij ${demoId} begint niet met 'Voor '`);
  }
});

// ── Ronde 1: gedeelde basis ──────────────────────────────────────────────

await t("slotblok (ClosingCta) op hoofdpagina's, niet op formulier, bedankt en privacy", async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const r of ["/", "/prijzen", "/voorbeelden", "/samenwerken", "/voor-wie", "/over", "/groothandels"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    const block = page.locator("[data-closing-cta]");
    expect(await block.count() === 1, `${r}: verwacht één slotblok, kreeg ${await block.count()}`);
    expect(await block.locator("a:has-text('Plan een gratis adviesgesprek'), a[href^='/adviesgesprek']").count() >= 1, `${r}: slotblok zonder knop`);
    expect((await block.innerText()).includes("20 minuten · vrijblijvend"), `${r}: microregel ontbreekt in slotblok`);
    expect(await block.getAttribute("data-story") === null, `${r}: slotblok mag geen data-story hebben`);
  }
  for (const r of ["/adviesgesprek", "/bedankt", "/privacy", "/campagnes/aftersales"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    expect(await page.locator("[data-closing-cta]").count() === 0, `${r}: slotblok hoort hier niet`);
  }
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  expect((await page.locator("[data-closing-cta]").innerText()).includes("Of kies je situatie"), "keuzeregel ontbreekt op home");
  await page.goto(BASE + "/prijzen", { waitUntil: "networkidle" });
  expect(!(await page.locator("[data-closing-cta]").innerText()).includes("Of kies je situatie"), "keuzeregel hoort alleen op home");
  await page.goto(BASE + "/groothandels", { waitUntil: "networkidle" });
  expect(await page.locator("[data-closing-cta] a[href*='category=groothandels']").count() >= 1, "slotblok op doelgroeppagina zonder categoriecontext");
});

await t("footer: onderste rij met ©-jaar, Privacy en LinkedIn", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const row = page.locator("footer [data-footer-legal]");
  expect(await row.count() === 1, "onderste rij ontbreekt");
  const txt = await row.innerText();
  expect(txt.includes(`© ${new Date().getFullYear()} Lead Velocity`), `©-regel onjuist: ${txt}`);
  expect(await row.locator("a[href='/privacy']").count() === 1, "Privacy-link ontbreekt in onderste rij");
  expect(await row.locator("a[href*='linkedin.com']").count() === 1, "LinkedIn-link ontbreekt in onderste rij");
});

await t("tabs 'wat we bouwen': eerste tab zichtbaar actief zonder keuze, H1 blijft generiek", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const tabs = page.locator("[aria-label='Kies een aanvraagstroom'] button");
  expect(await tabs.nth(0).getAttribute("data-active") === "true", "eerste tab niet actief");
  expect(await page.locator("[aria-label='Kies een aanvraagstroom'] button[data-active='true']").count() === 1, "meer dan één actieve tab");
  expect((await page.locator("h1").textContent()).includes("Jouw AI-partner voor het MKB"), "H1 veranderd door voorbeeldtab");
  await tabs.nth(2).click();
  expect(await tabs.nth(2).getAttribute("data-active") === "true" && await tabs.nth(0).getAttribute("data-active") !== "true", "actieve staat volgt klik niet");
});

await t("header: haarlijn pas na scrollen, op 1440", async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const header = page.locator("header").first();
  expect(await header.getAttribute("data-scrolled") === "false", "header meldt scroll terwijl bovenaan");
  await page.evaluate(() => window.scrollTo(0, 400));
  await page.waitForFunction(() => document.querySelector("header")?.getAttribute("data-scrolled") === "true");
});

// ── Ronde 2: hero's en paginalayout ─────────────────────────────────────

await t("home-hero 1440×900: minstens 280px beeld en de demokaart boven de vouw", async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const r of ["/", "/?category=importeurs-distributeurs"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    const m = await page.evaluate(() => {
      const hero = document.querySelector("main section");
      const art = hero.querySelector("[data-demo-stepper]").closest(".isolate");
      return { art: art.getBoundingClientRect().top, demo: hero.querySelector("[data-demo-stepper]").getBoundingClientRect().top };
    });
    expect(900 - m.art >= 280, `${r}: maar ${Math.round(900 - m.art)}px beeld zichtbaar`);
    expect(m.demo < 900 - 40, `${r}: demokaart begint onder de vouw (${Math.round(m.demo)})`);
  }
  // keuzeknoppen staan onder de knoppen, niet in het beeld
  expect(await page.locator(".isolate [data-segment-picker]").count() === 0, "keuzeknoppen staan in het beeld");
});

for (const cat of [["groothandels", "offerte-intake"], ["importeurs-distributeurs", "aftersales"], ["service-onderhoud", "service-intake"], ["maatwerk-montage", "project-intake"]]) {
  const [c, demoId] = cat;
  await t(`/${c}: hero-demo werkt van stap 1 tot knop; Voorbeelden toont strook en voorbeeldanalyse, geen tweede demo`, async () => {
    await page.goto(BASE + "/" + c, { waitUntil: "networkidle" });
    const hero = page.locator("main section").first();
    expect(await hero.locator(`[data-demo-stepper='${demoId}']`).count() === 1, "geen DemoStepper van deze doelgroep in de hero");
    expect(await hero.locator(".isolate [data-demo-stepper]").count() === 1, "hero-demo staat niet in het beeld");
    // Eind-tot-eind: tabs en volgende-knop doorlopen tot de knop met context.
    await hero.locator("[role=tab]").nth(1).click();
    expect(await hero.locator("[role=tab]").nth(1).getAttribute("aria-selected") === "true", "hero-demo wisselt niet van stap");
    await hero.locator("[data-demo-stepper] button:not([role=tab])").first().click();
    expect(await hero.locator("[role=tab]").nth(2).getAttribute("aria-selected") === "true", "volgende-knop gaat niet naar stap 3");
    const demoCta = hero.locator("[data-demo-stepper] a:has-text('Bekijk of dit bij jullie past')");
    expect(await demoCta.count() === 1, "knop in de laatste demostap ontbreekt");
    const dh = await demoCta.getAttribute("href");
    expect(dh.includes(`demo=${demoId}`) && dh.includes(`process=${demoId}`), `href ${dh}`);
    // Tweede knop in de hero: naar alle voorbeelden, met deze demo voorop.
    const sec = hero.locator(`a[href^='/voorbeelden?demo=${demoId}']`);
    expect(await sec.count() === 1 && (await sec.innerText()).trim() === "Bekijk alle voorbeelden", "tweede heroknop is niet 'Bekijk alle voorbeelden' naar /voorbeelden?demo=…");
    // Sectie Voorbeelden: label en data-story blijven, met strook, teaser en link; geen tweede DemoStepper.
    const ex = page.locator("#demo[data-story='voorbeelden']");
    expect(await ex.count() === 1, "sectie Voorbeelden (#demo) ontbreekt");
    expect((await ex.innerText()).includes("Voorbeelden"), "label Voorbeelden ontbreekt");
    expect(await ex.locator("h2:has-text('Zo loopt het van aanvraag tot actie')").count() === 1, "kop van de strook ontbreekt");
    expect(await ex.locator("[data-example-flow] li").count() === 6, "strook heeft geen 6 stappen");
    expect(await ex.locator("[data-sample-teaser] a[href='/prijzen#voorbeeldanalyse']").count() === 1, "teaser naar de voorbeeldanalyse ontbreekt");
    expect((await ex.locator("[data-sample-teaser]").innerText()).includes("fictieve gegevens"), "teaser noemt geen fictieve gegevens");
    expect(await ex.locator("a[href^='/voorbeelden']").count() === 1, "link naar alle voorbeelden ontbreekt");
    expect(await page.locator("[data-demo-stepper]").count() === 1, `verwacht één DemoStepper op de pagina, kreeg ${await page.locator("[data-demo-stepper]").count()}`);
    const dupes = await page.evaluate(() => {
      const ids = [...document.querySelectorAll("[id]")].map((e) => e.id);
      return ids.filter((id, i) => ids.indexOf(id) !== i);
    });
    expect(dupes.length === 0, `dubbele id's: ${dupes.join(",")}`);
  });
}

await t("'Herken je dit?': redactionele lijst op home en doelgroeppagina's, met kostregel op home", async () => {
  for (const r of ["/", "/groothandels", "/maatwerk-montage"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    const sec = page.locator("[data-story='herkenbaar']");
    expect(await sec.locator("[data-situations] > li").count() === 3, `${r}: verwacht 3 regels in de lijst`);
    expect(await sec.locator("li.bg-lv-card, li .bg-lv-card").count() === 0, `${r}: nog grijze kaarten in 'Herken je dit?'`);
  }
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  expect((await page.locator("[data-story='herkenbaar']").innerText()).includes("Tel eens hoeveel aanvragen"), "kostregel ontbreekt op home");
});

// Ronde 4 (M2, M3): status quo verslaan binnen Herkenbaar, met één UWV-bron op de hele site.
await t("home: 'Waarom niet gewoon…' binnen Herkenbaar, met UWV-bron als link", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const sec = page.locator("[data-story='herkenbaar']");
  const alt = sec.locator("[data-alternatives]");
  expect(await alt.count() === 1, "'Waarom niet gewoon…' ontbreekt in Herkenbaar");
  const txt = await alt.innerText();
  expect(txt.includes("Waarom niet gewoon"), "kop 'Waarom niet gewoon…' ontbreekt");
  for (const s of ["iemand extra aannemen?", "ChatGPT of Copilot gebruiken?", "een module van ons ERP?"]) expect(txt.includes(s), `alternatief ontbreekt: ${s}`);
  const uwv = sec.locator("a[href^='https://www.uwv.nl/']");
  expect(await uwv.count() === 1, `verwacht 1 UWV-link in Herkenbaar, kreeg ${await uwv.count()}`);
  expect(await page.locator("a[href*='uwv.nl']").count() === 1, "UWV-link staat vaker dan één keer op home");
  for (const r of ["/groothandels", "/prijzen", "/samenwerken"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    expect(await page.locator("a[href*='uwv.nl']").count() === 0, `${r}: UWV-bron hoort alleen op home`);
  }
});

await t("home: FAQ heeft max 8 vragen, met fouten, doorlooptijd, inzet en rommelig", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const faq = page.locator("[data-story='vragen']");
  const n = await faq.locator("button[aria-expanded]").count();
  expect(n >= 4 && n <= 8, `verwacht 4–8 vragen, kreeg ${n}`);
  const txt = await faq.innerText();
  for (const q of ["Wat als het systeem iets verkeerd leest?", "Hoe lang duurt het voordat het werkt?", "Hoeveel tijd kost het ons?", "Onze aanvragen zijn rommelig. Werkt dit dan wel?"]) {
    expect(txt.includes(q), `FAQ-vraag ontbreekt: ${q}`);
  }
});

await t("home: hero-eyebrow en onderscheid onder 'Wat we bouwen'", async () => {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const hero = await page.locator("section").first().innerText();
  expect(hero.includes("Aanvragen, claims en meldingen: compleet en opgevolgd"), "nieuwe eyebrow ontbreekt");
  expect(hero.includes("Wij halen het overtypen, nabellen en nazoeken uit aanvragen, claims en meldingen."), "nieuwe sub ontbreekt");
  const bouwen = await page.locator("[data-story='bouwen']").innerText();
  expect(bouwen.includes("Geen losse AI-tool en geen nieuw systeem."), "onderscheid ontbreekt onder 'Wat we bouwen'");
  for (const s of ["Outlook", "Exact", "AFAS", "Business Central", "SAP Business One"]) expect(bouwen.includes(s), `systeem ontbreekt: ${s}`);
});

await t("/prijzen: eerste jaar vanaf (inrichting + 12 × beheer) en regel 'geen losse tool'", async () => {
  const norm = (s) => s.replace(/[  ]/g, " ");
  await page.goto(BASE + "/prijzen", { waitUntil: "networkidle" });
  const body = norm(await page.evaluate(() => document.body.innerText));
  // 2.950 + 12 × 595 = 10.090 · 4.950 + 12 × 1.250 = 19.950 · 7.950 + 12 × 1.950 = 31.350
  for (const b of ["€10.090", "€19.950", "€31.350"]) expect(body.includes(b), `eerstejaarsbedrag ${b} ontbreekt`);
  expect(body.includes("Inrichting + eerste 12 maanden beheer vanaf"), "'Inrichting + eerste 12 maanden beheer vanaf' ontbreekt");
  expect(body.includes("niet voor een losse tool"), "regel 'geen losse tool' ontbreekt");
  expect(!/templateproces|conceptactie/i.test(body), "jargon staat nog op /prijzen");
});

await t("/maatwerk-montage: 4e oplossing is 'Offerte na inmeting opvolgen'", async () => {
  await page.goto(BASE + "/maatwerk-montage", { waitUntil: "networkidle" });
  const body = await page.evaluate(() => document.body.innerText);
  expect(body.includes("Offerte na inmeting opvolgen"), "nieuwe oplossing ontbreekt");
  expect(!body.includes("Geschikte projecten en bedrijven onderzoeken"), "oude oplossing staat er nog");
});

await t("/samenwerken: tijdlijn, groepskop alleen bij fasen met meer stappen", async () => {
  await page.goto(BASE + "/samenwerken", { waitUntil: "networkidle" });
  const tl = page.locator("[data-timeline]");
  expect(await tl.count() === 1, "tijdlijn ontbreekt");
  expect(await tl.locator("[data-step]").count() === 6, "verwacht 6 stappen op de tijdlijn");
  expect(await tl.locator("[data-step].bg-lv-card").count() === 0, "stappen zijn nog grijze rijen");
  expect(await tl.locator('h2:has-text("Analyse en inrichting")').count() === 1, "groepskop 'Analyse en inrichting' ontbreekt");
  for (const single of ["Adviesgesprek", "Beheer"]) {
    expect(await tl.locator(`h2:text-is("${single}")`).count() === 0, `groepskop '${single}' herhaalt de enige stap`);
  }
});

await t("/voorbeelden: springbalk met 4 doelgroepen, elke demo in een eigen tint", async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/voorbeelden", { waitUntil: "networkidle" });
  const links = page.locator("[data-jump-bar] a[href^='#']");
  expect(await links.count() === 4, `verwacht 4 springlinks, kreeg ${await links.count()}`);
  for (const href of await links.evaluateAll((as) => as.map((a) => a.getAttribute("href")))) {
    expect(await page.locator(`[id='${href.slice(1)}'] .isolate [data-demo-stepper]`).count() === 1, `${href}: demo niet in ExposureArt`);
  }
  await links.nth(3).click();
  await page.waitForTimeout(400);
  const pos = await page.evaluate(() => ({
    target: document.getElementById("project-intake").getBoundingClientRect().top,
    bar: document.querySelector("[data-jump-bar]").getBoundingClientRect().bottom,
  }));
  expect(pos.target >= pos.bar - 1 && pos.target < 400, `springlink landt niet onder de balk (doel ${Math.round(pos.target)}, balk ${Math.round(pos.bar)})`);
});

await t("/prijzen: lijsten in de tabel, badge op één regel, costMicrocopy één keer", async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/prijzen", { waitUntil: "networkidle" });
  const table = page.locator("table:not([data-sample-table])"); // pakkettabel, niet de voorbeeldanalyse (ronde 5)
  expect(await table.isVisible(), "tabel niet zichtbaar op desktop");
  expect(await table.locator("td ul li").count() >= 16, "'Wat erin zit' en 'Niet inbegrepen' zijn geen lijsten");
  expect(!(await table.innerText()).includes(" · "), "tabel bevat nog ·-opsommingen");
  const ws = await table.locator("th span.rounded-full").first().evaluate((e) => getComputedStyle(e).whiteSpace);
  expect(ws === "nowrap", `badge white-space ${ws}`);
  const n = await page.locator("text=dat leggen we vooraf vast, net als het verbruik").count();
  expect(n === 1, `costMicrocopy staat ${n}× op /prijzen`);
});

await t("slotblok heeft ruimte boven zich (/voor-wie)", async () => {
  await page.goto(BASE + "/voor-wie", { waitUntil: "networkidle" });
  const gap = await page.evaluate(() => {
    const block = document.querySelector("[data-closing-cta]");
    const prev = block.previousElementSibling.getBoundingClientRect().bottom;
    return block.querySelector(".isolate").getBoundingClientRect().top - prev;
  });
  expect(gap >= 24, `slotblok plakt tegen de vorige band (${Math.round(gap)}px)`);
});

// ── Ronde 3: formulier en bedankpagina ──────────────────────────────────

const visibleFields = async () => {
  const all = page.locator("form [data-field]");
  let n = 0;
  for (let i = 0; i < await all.count(); i++) if (await all.nth(i).isVisible()) n++;
  return n;
};

await t("formulier: 5 velden met context, telefoon pas na 'Bel mij', extra context ingeklapt", async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/adviesgesprek?category=groothandels&process=offerte-intake", { waitUntil: "networkidle" });
  expect(await visibleFields() === 5, `verwacht 5 zichtbare velden, kreeg ${await visibleFields()}`);
  expect(await page.locator("#phone").count() === 0, "telefoonveld zichtbaar zonder 'Bel mij'");
  const details = page.locator("form details");
  expect(await details.count() === 1 && !(await details.evaluate((d) => d.open)), "'Meer context geven' ontbreekt of staat open");
  expect((await details.locator("summary").innerText()).includes("Meer context geven (optioneel)"), "summary-tekst onjuist");
  expect(!(await page.locator("#frequency").isVisible()) && !(await page.locator("#software").isVisible()), "frequentie/software zichtbaar buiten <details>");
  await page.check("input[value=bel]");
  expect(await page.locator("#phone").isVisible(), "telefoonveld verschijnt niet na 'Bel mij'");
  expect(await visibleFields() === 6, `verwacht 6 velden na 'Bel mij', kreeg ${await visibleFields()}`);
  await details.locator("summary").click();
  expect(await page.locator("#frequency").isVisible() && await page.locator("#software").isVisible(), "<details> opent niet");
  // werkveld: placeholder en hulptekst
  expect(((await page.locator("#work").getAttribute("placeholder")) ?? "").startsWith("Bijvoorbeeld:"), "placeholder ontbreekt");
  expect((await page.locator("#work").getAttribute("aria-describedby") ?? "").includes("work-help"), "hulptekst niet gekoppeld");
  expect((await page.locator("#work-help").innerText()).includes("Eén of twee zinnen is genoeg"), "hulptekst ontbreekt");
  // zonder context: categorie en proces zichtbaar als keuzelijst met eigen chevron
  await page.goto(BASE + "/adviesgesprek", { waitUntil: "networkidle" });
  expect(await visibleFields() === 7, `zonder context verwacht 7 velden, kreeg ${await visibleFields()}`);
  expect(await page.locator("select#category").isVisible() && await page.locator("select#process").isVisible(), "categorie/proces niet zichtbaar zonder context");
  expect(await page.locator("select#category").evaluate((e) => getComputedStyle(e).appearance) === "none", "select heeft nog de native chevron");
});

await t("formulier: contactvoorkeur als segmentpillen, echte radio's met zichtbare focus", async () => {
  await page.goto(BASE + "/adviesgesprek?category=groothandels&process=offerte-intake", { waitUntil: "networkidle" });
  const radios = page.locator("input[type=radio][name=contact_preference]");
  expect(await radios.count() === 2, "verwacht 2 radio-inputs");
  expect(await radios.evaluateAll((els) => els.every((e) => getComputedStyle(e).opacity === "0" && e.nextElementSibling?.tagName === "SPAN")), "native radio-stip nog zichtbaar of pil ontbreekt");
  await page.locator("#work").focus();
  await page.keyboard.press("Tab");
  const focused = await page.evaluate(() => document.activeElement?.getAttribute("type"));
  expect(focused === "radio", `Tab na werkveld landt op ${focused}`);
  const ring = await page.evaluate(() => getComputedStyle(document.activeElement.nextElementSibling).boxShadow);
  expect(ring && ring !== "none", "geen zichtbare focusring op de pil");
  await page.keyboard.press("ArrowRight");
  expect(await page.locator("input[value=bel]").isChecked(), "pijltjestoets wisselt de keuze niet");
  expect(await page.locator("#phone").isVisible(), "telefoonveld verschijnt niet na keuze met toetsenbord");
});

await t("formulier: verborgen categorie en proces worden toch meegestuurd (gestubde body)", async () => {
  let body = null;
  await page.route("**/functions/v1/werkstroomcheck", async (r) => { body = r.request().postDataJSON(); await r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }); });
  await page.goto(BASE + "/adviesgesprek?source=e2e&category=groothandels&process=offerte-intake", { waitUntil: "networkidle" });
  expect(!(await page.locator("#category").isVisible()) && !(await page.locator("#process").isVisible()), "categorie/proces zichtbaar terwijl de link ze invult");
  await page.fill("#name", "Test Persoon"); await page.fill("#company", "Testbedrijf"); await page.fill("#email", "t@testbedrijf.nl"); await page.fill("#work", "Offertes overtypen");
  await page.click("button[type=submit]");
  await page.waitForURL("**/bedankt");
  expect(body?.category === "groothandels" && body?.process === "offerte-intake", `body mist categorie/proces: ${JSON.stringify(body && { category: body.category, process: body.process })}`);
  expect(body?.website === "" || body?.website === undefined, "honeypot niet leeg");
  expect(/^[0-9a-f-]{36}$/.test(body?.request_id ?? ""), "request_id ontbreekt");
  await page.unroute("**/functions/v1/werkstroomcheck");
});

await t("formulier: fout in ingeklapte extra context opent <details> en is zichtbaar", async () => {
  await page.goto(BASE + "/adviesgesprek?category=groothandels&process=offerte-intake", { waitUntil: "networkidle" });
  await page.fill("#name", "Test Persoon"); await page.fill("#company", "Testbedrijf"); await page.fill("#email", "t@testbedrijf.nl"); await page.fill("#work", "Offertes overtypen");
  await page.locator("form summary").click();
  await page.fill("#software", "x".repeat(301));
  await page.locator("form summary").click();
  expect(!(await page.locator("form details").evaluate((d) => d.open)), "details had dicht moeten zijn voor de test");
  await page.click("button[type=submit]");
  await page.waitForSelector("#software-err", { state: "visible", timeout: 3000 });
  expect(await page.locator("form details").evaluate((d) => d.open), "details opent niet bij een fout");
  expect(await page.locator("#software").getAttribute("aria-invalid") === "true", "software niet als ongeldig gemarkeerd");
  expect(new URL(page.url()).pathname === "/adviesgesprek", "navigeerde toch weg");
});

await t("formulier: telefoon wordt gewist als de voorkeur terug naar e-mail gaat", async () => {
  let body = null;
  await page.route("**/functions/v1/werkstroomcheck", async (r) => { body = r.request().postDataJSON(); await r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }); });
  await page.goto(BASE + "/adviesgesprek?category=groothandels&process=offerte-intake", { waitUntil: "networkidle" });
  await page.fill("#name", "Test Persoon"); await page.fill("#company", "Testbedrijf"); await page.fill("#email", "t@testbedrijf.nl"); await page.fill("#work", "Offertes overtypen");
  await page.check("input[value=bel]");
  await page.fill("#phone", "9".repeat(60));
  await page.check("input[value=email]");
  await page.click("button[type=submit]");
  await page.waitForURL("**/bedankt", { timeout: 5000 });
  expect(!body?.phone, `oude telefoonwaarde toch verstuurd: ${body?.phone}`);
  await page.unroute("**/functions/v1/werkstroomcheck");
});

await t("/adviesgesprek: vervolgstappen, oprichterregel, telefoon en geruststelling onder de knop", async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/adviesgesprek", { waitUntil: "networkidle" });
  const steps = page.locator("[data-next-steps] li");
  expect(await steps.count() === 4, `verwacht 4 stappen, kreeg ${await steps.count()}`);
  const txt = await page.locator("main").innerText();
  expect(await page.locator("main h2", { hasText: "Zo gaat het verder" }).count() === 1, "kop 'Zo gaat het verder' ontbreekt");
  expect(txt.includes("Je spreekt de oprichter van Lead Velocity, geen verkoper."), "oprichterregel ontbreekt");
  expect(await page.locator("main a[href='tel:+31625471528']").count() >= 1, "telefoonnummer ontbreekt");
  for (const bad of ["werkdag", "Bart", "binnen 24", "bevestiging"]) expect(!txt.includes(bad), `'${bad}' hoort niet op /adviesgesprek`);
  const after = await page.locator("button[type=submit] + p, button[type=submit] ~ p").first().innerText();
  expect(after.includes("Geen vervolgverplichting. Je zit nergens aan vast tot je een voorstel tekent."), "geruststelling onder verzendknop ontbreekt");
  expect(await page.locator("[data-next-steps]").evaluate((e) => getComputedStyle(e.closest("[data-aside]")).position) === "sticky", "linkerkolom niet sticky op desktop");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(BASE + "/adviesgesprek", { waitUntil: "networkidle" });
  const pos = await page.evaluate(() => ({ steps: document.querySelector("[data-next-steps]").getBoundingClientRect().top, form: document.querySelector("form").getBoundingClientRect().top }));
  expect(pos.steps < pos.form, "op mobiel staan de stappen niet boven het formulier");
  await page.setViewportSize({ width: 1440, height: 900 });
});

await t("/bedankt: voorbereidingsblok en telefoon, geen termijn of agenda", async () => {
  await page.goto(BASE + "/bedankt", { waitUntil: "networkidle" });
  const block = page.locator("[data-prepare]");
  expect(await block.count() === 1, "voorbereidingsblok ontbreekt");
  expect((await block.innerText()).includes("Handig om klaar te hebben"), "kop 'Handig om klaar te hebben' ontbreekt");
  expect(await block.locator("li").count() === 3, "verwacht 3 punten uit home.fits.need");
  expect((await block.innerText()).includes("Voorbeelden van aanvragen uit de afgelopen weken"), "punten komen niet uit home.fits.need");
  expect(await page.locator("main a[href='tel:+31625471528']").count() === 1, "telefoonnummer ontbreekt");
  const txt = await page.locator("main").innerText();
  for (const bad of ["werkdag", "agenda", "binnen 24"]) expect(!txt.toLowerCase().includes(bad), `'${bad}' hoort niet op /bedankt`);
});

await t("campagnes: knop 'Plan een gratis adviesgesprek' met campagnemicroregel, 3 stappen en knop", async () => {
  for (const [id, word] of [["offerte-intake", "offertestroom"], ["aftersales", "claimproces"]]) {
    await page.goto(BASE + "/campagnes/" + id, { waitUntil: "networkidle" });
    const hero = page.locator("main section").first();
    expect(await hero.locator("a:has-text('Plan een gratis adviesgesprek')").count() === 1, `${id}: hero-knop onjuist`);
    expect((await hero.innerText()).includes(`20 minuten over jullie ${word}`), `${id}: campagnemicroregel ontbreekt`);
    expect(!(await page.locator("body").innerText()).includes("Bekijk jullie"), `${id}: oud 'Bekijk jullie …'-label nog zichtbaar`);
    const how = page.locator("[data-campaign-steps]");
    expect(await how.locator("li").count() === 3, `${id}: verwacht 3 stappen`);
    const link = how.locator("xpath=ancestor::section[1]").locator("a[href^='/adviesgesprek']");
    expect(await link.count() === 1 && (await link.getAttribute("href")).includes(`campaign=${id}`), `${id}: knop in adviesgesprek-sectie ontbreekt`);
  }
});

await t("doelgroeppagina: risico-omkering onder de knoppen", async () => {
  await page.goto(BASE + "/groothandels", { waitUntil: "networkidle" });
  expect((await page.locator("main section").first().innerText()).includes("20 minuten, gratis. Past het niet, dan zeggen we dat, en stopt het daar."), "risico-omkering ontbreekt in doelgroep-hero");
});

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });

await t("390px /adviesgesprek: geen link naar de pagina zelf in het mobiele menu", async () => {
  await mobile.goto(BASE + "/adviesgesprek", { waitUntil: "networkidle" });
  await mobile.locator("button[aria-controls='mobile-nav']").click();
  expect(await mobile.locator("#mobile-nav").isVisible(), "mobiel menu niet geopend");
  expect(await mobile.locator("#mobile-nav a[href^='/adviesgesprek']").count() === 0, "CTA naar adviesgesprek in mobiel menu op /adviesgesprek");
});


await t("390px: compacte headerknop 'Adviesgesprek'", async () => {
  await mobile.goto(BASE + "/", { waitUntil: "networkidle" });
  const btn = mobile.locator("header a", { hasText: /^Adviesgesprek$/ });
  expect(await btn.count() === 1 && await btn.isVisible(), "compacte headerknop niet zichtbaar");
});

await t("390px: vaste onderbalk verschijnt na scrollen op / en verdwijnt bij footer", async () => {
  await mobile.goto(BASE + "/", { waitUntil: "networkidle" });
  const bar = mobile.locator("[data-sticky-cta]");
  expect(await bar.count() === 1, "onderbalk ontbreekt op /");
  expect(!(await bar.isVisible()), "onderbalk zichtbaar vóór scrollen");
  await mobile.evaluate(() => window.scrollTo(0, 1600));
  await mobile.waitForFunction(() => document.querySelector("[data-sticky-cta]")?.getAttribute("data-visible") === "true");
  expect(await bar.isVisible(), "onderbalk niet zichtbaar na scrollen");
  const link = bar.locator("a");
  expect((await link.innerText()).includes("Plan een gratis adviesgesprek"), "knoptekst onderbalk onjuist");
  expect((await link.getAttribute("href")).includes("source=sticky-mobile"), "onderbalk zonder source=sticky-mobile");
  expect((await bar.innerText()).includes("20 minuten · vrijblijvend"), "microregel ontbreekt in onderbalk");
  await mobile.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await mobile.waitForFunction(() => document.querySelector("[data-sticky-cta]")?.getAttribute("data-visible") === "false");
});

await t("390px: geen onderbalk op /adviesgesprek en /bedankt; niet op 1440", async () => {
  for (const r of ["/adviesgesprek", "/bedankt", "/campagnes/aftersales"]) {
    await mobile.goto(BASE + r, { waitUntil: "networkidle" });
    await mobile.evaluate(() => window.scrollTo(0, 1600));
    await mobile.waitForTimeout(150);
    expect(await mobile.locator("[data-sticky-cta]").count() === 0, `${r}: onderbalk aanwezig`);
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.evaluate(() => window.scrollTo(0, 1600));
  await page.waitForTimeout(150);
  expect(!(await page.locator("[data-sticky-cta]").isVisible()), "onderbalk zichtbaar op desktop");
});

await t("390px: demo-tablabels lopen niet over twee regels", async () => {
  await mobile.goto(BASE + "/", { waitUntil: "networkidle" });
  const heights = await mobile.locator("[role=tablist]").first().locator("[role=tab]").evaluateAll((els) => els.map((e) => {
    const lh = parseFloat(getComputedStyle(e).lineHeight) || 20;
    const pad = parseFloat(getComputedStyle(e).paddingTop) + parseFloat(getComputedStyle(e).paddingBottom);
    return (e.getBoundingClientRect().height - pad) / lh;
  }));
  expect(heights.every((h) => h < 1.6), `tablabel loopt over meerdere regels: ${heights.map((h) => h.toFixed(2)).join(",")}`);
  const overflow = await mobile.locator("[role=tablist]").first().evaluate((e) => e.scrollWidth - e.clientWidth);
  expect(overflow <= 1, `tablist loopt over (${overflow}px)`);
});

await t("390px: bovenkant van het home-beeld net boven de vouw", async () => {
  await mobile.goto(BASE + "/", { waitUntil: "networkidle" });
  const top = await mobile.evaluate(() => document.querySelector("main section [data-demo-stepper]").closest(".isolate").getBoundingClientRect().top);
  expect(top < 844 - 40, `beeld begint op ${Math.round(top)}px`);
});

await t("390px: /prijzen toont kaarten in plaats van de tabel", async () => {
  await mobile.goto(BASE + "/prijzen", { waitUntil: "networkidle" });
  // De voorbeeldanalyse (ronde 5) heeft een eigen tabel; deze test gaat over de pakkettabel.
  expect(!(await mobile.locator("table:not([data-sample-table])").isVisible()), "tabel zichtbaar op mobiel");
  const cards = mobile.locator("[data-scope-card]");
  expect(await cards.count() === 4, `verwacht 4 pakketkaarten, kreeg ${await cards.count()}`);
  expect(await cards.first().isVisible(), "pakketkaarten niet zichtbaar");
  const clipped = await mobile.locator("[data-scope-card] span.rounded-full").evaluateAll((els) => els.some((e) => e.scrollWidth > e.clientWidth + 1 || e.getBoundingClientRect().height > 28));
  expect(!clipped, "badge breekt af of loopt over");
});

// ── Ronde 5: voorbeeldanalyse als tastbaar bewijs (C8, M7) ───────────────

const SAMPLE_LABEL = "Voorbeeld van een analyse · fictieve gegevens";
const OUTCOME = /bespaar|bespaart|besparing|rendement|\bROI\b|terugverdien/i;

for (const [name, pg, w] of [["1440", page, 1440], ["390", mobile, 390]]) {
  await t(`${name}px: voorbeeldanalyse op /prijzen en /samenwerken met zichtbaar label 'fictieve gegevens'`, async () => {
    if (w === 1440) await pg.setViewportSize({ width: 1440, height: 900 });
    for (const r of ["/prijzen", "/samenwerken"]) {
      await pg.goto(BASE + r, { waitUntil: "networkidle" });
      const sample = pg.locator("[data-sample-analysis]");
      expect(await sample.count() === 1, `${r}: verwacht één voorbeeldanalyse, kreeg ${await sample.count()}`);
      const label = sample.locator("[data-sample-label]");
      await label.scrollIntoViewIfNeeded();
      expect(await label.isVisible(), `${r}: label niet zichtbaar`);
      expect((await label.innerText()).trim() === SAMPLE_LABEL, `${r}: labeltekst "${await label.innerText()}"`);
      const box = await label.boundingBox();
      expect(box && box.x >= 0 && box.x + box.width <= w + 1, `${r}: label valt buiten beeld`);
      const head = await sample.locator("[data-sample-table] thead").textContent(); // textContent: koppen staan in uppercase
      expect(head.includes("Wat we meten") && head.includes("Voorbeeldwaarde (fictief)"), `${r}: kolomkoppen nulmeting onjuist: ${head}`);
      expect(await sample.locator("[data-sample-process] li").count() === 5, `${r}: proceskaart heeft geen 5 stappen`);
      expect(!OUTCOME.test(await sample.innerText()), `${r}: uitkomstclaim in voorbeeld`);
    }
  });
}

await t("/samenwerken: voorbeeld staat onder de fase Analyse en inrichting, vóór Beheer", async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/samenwerken", { waitUntil: "networkidle" });
  const order = await page.evaluate(() => {
    const sample = document.querySelector("[data-sample-analysis]");
    const steps = [...document.querySelectorAll("[data-step] h3")];
    const acceptatie = steps.find((h) => h.textContent.trim() === "Acceptatie");
    const beheer = steps.find((h) => h.textContent.trim() === "Beheer");
    const follows = (a, b) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    return { afterAcceptatie: follows(acceptatie, sample), beforeBeheer: follows(sample, beheer) };
  });
  expect(order.afterAcceptatie && order.beforeBeheer, `volgorde onjuist: ${JSON.stringify(order)}`);
});

await t("/prijzen: voorbeeld direct na het analyseblok, analysetekst volgens M7", async () => {
  await page.goto(BASE + "/prijzen", { waitUntil: "networkidle" });
  expect(await page.locator("#voorbeeldanalyse [data-sample-analysis]").count() === 1, "voorbeeld niet onder #voorbeeldanalyse");
  const body = await page.locator("main").innerText();
  expect(body.includes("meten we op een steekproef van jullie eigen aanvragen") && body.includes("De analyse blijft van jullie, ook als je niet verder gaat."), "analysetekst (M7) ontbreekt");
  const ok = await page.evaluate(() => {
    const block = [...document.querySelectorAll("p")].find((p) => p.textContent.includes("steekproef van jullie eigen aanvragen"));
    const sample = document.querySelector("[data-sample-analysis]");
    return block && block.closest("section") === sample.closest("section");
  });
  expect(ok, "voorbeeld staat niet in dezelfde sectie als het analyseblok");
  // desktop: alles zichtbaar, geen uitklapknop
  expect(!(await page.locator("[data-sample-toggle]").isVisible()), "uitklapknop zichtbaar op desktop");
  expect(await page.locator("[data-sample-section='acceptance']").isVisible(), "acceptatiecriteria niet zichtbaar op desktop");
});

await t("390px: voorbeeld ingeklapt met zichtbaar label, uitklappen toont de rest", async () => {
  await mobile.goto(BASE + "/prijzen", { waitUntil: "networkidle" });
  const sample = mobile.locator("[data-sample-analysis]");
  const toggle = sample.locator("[data-sample-toggle]");
  await toggle.scrollIntoViewIfNeeded();
  expect(await toggle.isVisible(), "uitklapknop ontbreekt op mobiel");
  expect(await toggle.getAttribute("aria-expanded") === "false", "standaard niet ingeklapt");
  expect(!(await sample.locator("[data-sample-section='acceptance']").isVisible()), "acceptatiecriteria zichtbaar terwijl ingeklapt");
  expect(await sample.locator("[data-sample-label]").isVisible(), "label niet zichtbaar terwijl ingeklapt");
  await toggle.click();
  expect(await toggle.getAttribute("aria-expanded") === "true", "aria-expanded volgt klik niet");
  expect(await sample.locator("[data-sample-section='acceptance']").isVisible(), "acceptatiecriteria niet zichtbaar na uitklappen");
  expect(await sample.locator("[data-sample-label]").isVisible(), "label niet zichtbaar na uitklappen");
});

await t("/adviesgesprek: compacte link naar de voorbeeldanalyse, geen volledig document", async () => {
  for (const pg of [page, mobile]) {
    await pg.goto(BASE + "/adviesgesprek", { waitUntil: "networkidle" });
    expect(await pg.locator("[data-sample-analysis]").count() === 0, "volledig voorbeeld hoort niet op /adviesgesprek");
    // Eén zichtbare teaser: op desktop in de linkerkolom, op mobiel onder het formulier.
    const link = pg.locator("[data-sample-teaser]:visible a");
    expect(await link.count() === 1, `verwacht één zichtbare teaserlink, kreeg ${await link.count()}`);
    expect(await link.getAttribute("href") === "/prijzen#voorbeeldanalyse", `href ${await link.getAttribute("href")}`);
    expect((await pg.locator("[data-sample-teaser]:visible").innerText()).includes("fictieve gegevens"), "teaser noemt geen fictieve gegevens");
    expect(await link.isVisible(), "teaserlink niet zichtbaar");
  }
  await page.locator("[data-sample-teaser]:visible a").click();
  await page.waitForURL((u) => u.pathname === "/prijzen");
  await page.waitForFunction(() => {
    const r = document.querySelector("#voorbeeldanalyse")?.getBoundingClientRect();
    return r && r.top < window.innerHeight && r.bottom > 0;
  });
});

// ── Fix-ronde eindreview (2026-10-17) ───────────────────────────────────

/**
 * Contrast van tekst tegen de werkelijke achtergrond: maak de tekst transparant, fotografeer het element,
 * lees de pixels in de browser en reken per pixel het contrast met de (alfa-)tekstkleur uit.
 * Rapporteert het 5e percentiel (de slechtste plekken, zonder losse korrelpixels).
 */
const sampledContrast = async (pg, loc) => {
  await loc.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await pg.waitForTimeout(120);
  const color = await loc.evaluate((el) => getComputedStyle(el).color);
  await loc.evaluate((el) => { for (const n of [el, ...el.querySelectorAll("*")]) { n.dataset.prevColor = n.style.color; n.style.color = "transparent"; n.style.textShadow = "none"; } });
  const png = (await loc.screenshot({ animations: "disabled" })).toString("base64");
  await loc.evaluate((el) => { for (const n of [el, ...el.querySelectorAll("*")]) { n.style.color = n.dataset.prevColor; n.style.textShadow = ""; delete n.dataset.prevColor; } });
  return pg.evaluate(async ({ png, color }) => {
    const img = new Image();
    img.src = `data:image/png;base64,${png}`;
    await img.decode();
    const cv = document.createElement("canvas");
    cv.width = img.width; cv.height = img.height;
    const ctx = cv.getContext("2d");
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
    const m = color.match(/[\d.]+/g).map(Number);
    const [tr, tg, tb] = m; const ta = m.length > 3 ? m[3] : 1;
    const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
    const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
    const out = [];
    for (let i = 0; i < d.length; i += 4 * 3) {
      const [r, g, b] = [d[i], d[i + 1], d[i + 2]];
      const fg = lum(tr * ta + r * (1 - ta), tg * ta + g * (1 - ta), tb * ta + b * (1 - ta));
      const bg = lum(r, g, b);
      out.push((Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05));
    }
    out.sort((a, b) => a - b);
    return out[Math.floor(out.length * 0.05)];
  }, { png, color });
};

await t("slotblok: scrim aanwezig en body/microregel ≥ 4.5:1 op de echte achtergrond (alle tinten)", async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const r of ["/maatwerk-montage", "/groothandels", "/", "/importeurs-distributeurs", "/service-onderhoud"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    const block = page.locator("[data-closing-cta]");
    expect(await block.locator("[data-closing-scrim]").count() === 1, `${r}: scrim ontbreekt`);
    const body = block.locator("h2 + p");
    const micro = block.locator("p", { hasText: "20 minuten · vrijblijvend" });
    for (const [name, loc, min] of [["h2", block.locator("h2"), 3], ["body", body, 4.5], ["micro", micro, 4.5]]) {
      const alpha = await loc.evaluate((el) => { const m = getComputedStyle(el).color.match(/[\d.]+/g).map(Number); return m.length > 3 ? m[3] : 1; });
      expect(name === "h2" || alpha >= 0.85, `${r}: ${name} heeft tekstalfa ${alpha} (< .85)`);
      const c = await sampledContrast(page, loc);
      expect(c >= min, `${r}: ${name} contrast ${c.toFixed(2)}:1 (< ${min})`);
    }
  }
});

await t("labels op lichte tinten (sand, ember): pil, oplossingen en 'Meer over' ≥ 4.5:1", async () => {
  await page.setViewportSize({ width: 1440, height: 900 });
  // Voorbeeldenkaarten op home: pil in elke tint
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const pills = page.locator("[data-story='voorbeelden'] .isolate span.rounded-full");
  expect(await pills.count() === 4, `verwacht 4 pillen, kreeg ${await pills.count()}`);
  for (let i = 0; i < 4; i++) {
    const c = await sampledContrast(page, pills.nth(i));
    expect(c >= 4.5, `voorbeeldenpil ${i + 1}: ${c.toFixed(2)}:1`);
  }
  // Tabs 'Wat we bouwen' in de lichtste tinten
  for (const cat of ["maatwerk-montage", "groothandels"]) {
    await page.goto(BASE + "/?category=" + cat, { waitUntil: "networkidle" });
    const art = page.locator("[data-story='bouwen'] .isolate");
    const line = art.locator("[data-solution] a span span").nth(1);
    const more = art.locator("a", { hasText: "Meer over" });
    for (const [name, loc] of [["oplossingsregel", line], ["Meer over", more], ["pil", art.locator("span.rounded-full").first()]]) {
      const c = await sampledContrast(page, loc);
      expect(c >= 4.5, `${cat} ${name}: ${c.toFixed(2)}:1`);
    }
  }
});

await t("koppen: geen niveau overgeslagen op /, /prijzen, /samenwerken, /groothandels, /adviesgesprek", async () => {
  for (const r of ["/", "/prijzen", "/samenwerken", "/groothandels", "/adviesgesprek"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    const levels = await page.$$eval("h1, h2, h3, h4, h5, h6", (hs) => hs.map((h) => [Number(h.tagName[1]), h.textContent.trim().slice(0, 40)]));
    expect(levels[0]?.[0] === 1, `${r}: eerste kop is geen h1 (${levels[0]})`);
    for (let i = 1; i < levels.length; i++) {
      expect(levels[i][0] <= levels[i - 1][0] + 1, `${r}: h${levels[i - 1][0]} → h${levels[i][0]} bij "${levels[i][1]}"`);
    }
  }
});

await t("home: UWV-regel alleen zonder doelgroep of bij groothandels, met de voorzichtige formulering", async () => {
  for (const [q, want] of [["", true], ["?category=groothandels", true], ["?category=service-onderhoud", false], ["?category=importeurs-distributeurs", false]]) {
    await page.goto(BASE + "/" + q, { waitUntil: "networkidle" });
    expect((await page.locator("[data-why-now]").count() === 1) === want, `${q || "/"}: UWV-regel zichtbaar = ${!want}`);
    if (want) expect((await page.locator("[data-why-now]").innerText()).includes("volgens UWV is de vraag naar personeel in de groothandel nog altijd groter dan het aanbod"), "UWV-formulering onjuist");
  }
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.locator("[data-segment-picker] button", { hasText: /garantieclaims/i }).click();
  expect(await page.locator("[data-why-now]").count() === 0, "UWV-regel blijft staan na kiezen van importeurs");
});

await t("slotblok-H2 per doelgroep", async () => {
  for (const [c, h] of [["importeurs-distributeurs", "Hoeveel claims waren gisteren niet compleet?"], ["service-onderhoud", "Hoeveel meldingen waren gisteren niet compleet?"], ["groothandels", "Hoeveel aanvragen waren gisteren niet compleet?"], ["maatwerk-montage", "Hoeveel aanvragen waren gisteren niet compleet?"]]) {
    await page.goto(BASE + "/" + c, { waitUntil: "networkidle" });
    expect((await page.locator("[data-closing-cta] h2").innerText()).trim() === h, `/${c}: slotblok-H2 "${await page.locator("[data-closing-cta] h2").innerText()}"`);
  }
});

await t("doorlooptijd: 'ingepland' in FAQ en op /prijzen, nergens 'ingericht' bij 4–6 weken", async () => {
  await page.goto(BASE + "/prijzen", { waitUntil: "networkidle" });
  const body = await page.evaluate(() => document.body.innerText);
  expect(body.includes("binnen 4–6 weken worden ingepland"), "/prijzen: 'binnen 4–6 weken worden ingepland' ontbreekt");
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const faq = page.locator("[data-story='vragen'] button", { hasText: "Hoe lang duurt het voordat het werkt?" });
  await faq.click();
  const txt = await page.locator("[data-story='vragen']").innerText();
  expect(txt.includes("voor de eerste klanten maken we een eigen planning"), "FAQ doorlooptijd mist de zin over de eerste klanten");
  for (const r of ["/", "/prijzen", "/importeurs-distributeurs"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    expect(!/4–6 weken worden ingericht/.test(await page.content()), `${r}: '4–6 weken worden ingericht' staat er nog`);
  }
});

await t("/inzichten: geen gearchiveerde artikelen of whitepaper in de lijst, beschrijving zonder hype", async () => {
  await page.goto(BASE + "/inzichten", { waitUntil: "networkidle" });
  const hrefs = await page.$$eval("main a[href]", (as) => as.map((a) => a.getAttribute("href")));
  for (const bad of ["/inzichten/ai-voor-nederlandse-maakindustrie-oee", "/inzichten/predictive-maintenance-machinebouw", "/inzichten/vrachtwagenheffing-2026-ai-compensatie", "/inzichten/csrd-scope-3-automatisering-transport", "/whitepapers/"]) {
    expect(!hrefs.some((h) => h.startsWith(bad)), `gearchiveerde link in /inzichten: ${bad}`);
  }
  expect(hrefs.some((h) => h === "/inzichten/ai-in-nederlandse-technische-groothandel-2026"), "groothandelsartikel ontbreekt in de lijst");
  const desc = await page.locator('meta[name="description"]').getAttribute("content");
  for (const w of ["groothandels", "importeurs", "servicebedrijven", "maatwerkbedrijven"]) expect(desc.includes(w), `beschrijving noemt ${w} niet`);
  // Kop en intro (de artikeltitels zelf blijven ongewijzigd).
  const hero = (await page.locator("main section").first().innerText()).toLowerCase();
  for (const bad of ["marge", "hype", "maakindustrie", "transport"]) expect(!hero.includes(bad), `/inzichten-intro bevat nog '${bad}'`);
  expect(!(await page.locator("main").innerText()).toLowerCase().match(/maakindustrie|transport/), "/inzichten toont nog maakindustrie- of transportartikelen");
});

await t("390px /adviesgesprek: formulier binnen 2 schermen, springlink werkt, teaser onder het formulier, geen compacte headerknop", async () => {
  await mobile.goto(BASE + "/adviesgesprek", { waitUntil: "networkidle" });
  const m = await mobile.evaluate(() => ({
    input: document.querySelector("form input:not([type=hidden])").getBoundingClientRect().top + window.scrollY,
    teaser: [...document.querySelectorAll("[data-sample-teaser]")].find((e) => e.offsetParent)?.getBoundingClientRect().top + window.scrollY,
    form: document.querySelector("form").getBoundingClientRect().bottom + window.scrollY,
  }));
  expect(m.input < 2 * 844, `eerste invoerveld op ${Math.round(m.input)}px (≥ 2 × 844)`);
  expect(m.teaser > m.form, "teaser staat op mobiel niet onder het formulier");
  const jump = mobile.locator("[data-to-form]");
  expect(await jump.isVisible() && (await jump.innerText()).includes("Naar het formulier"), "springlink 'Naar het formulier' ontbreekt");
  await jump.click();
  await mobile.waitForFunction(() => { const r = document.querySelector("#aanvraag").getBoundingClientRect(); return r.top >= 0 && r.top < 200; }, null, { timeout: 3000 });
  expect(await mobile.locator("header a", { hasText: /^Adviesgesprek$/ }).count() === 0, "compacte headerknop linkt op /adviesgesprek naar zichzelf");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/adviesgesprek", { waitUntil: "networkidle" });
  expect(!(await page.locator("[data-to-form]").isVisible()), "springlink zichtbaar op desktop");
});

await t("390px: onderbalk neemt gekozen doelgroep mee en zet scroll-padding-bottom zolang hij zichtbaar is", async () => {
  await mobile.goto(BASE + "/", { waitUntil: "networkidle" });
  expect(await mobile.evaluate(() => document.documentElement.style.scrollPaddingBottom) === "", "scroll-padding gezet terwijl de balk verborgen is");
  await mobile.locator("[data-segment-picker] button", { hasText: /garantieclaims/i }).click();
  expect(new URL(mobile.url()).searchParams.get("category") === "importeurs-distributeurs", `keuze staat niet in de URL: ${mobile.url()}`);
  await mobile.evaluate(() => window.scrollTo(0, 1600));
  await mobile.waitForFunction(() => document.querySelector("[data-sticky-cta]")?.getAttribute("data-visible") === "true");
  const href = await mobile.locator("[data-sticky-cta] a").getAttribute("href");
  expect(href.includes("category=importeurs-distributeurs") && href.includes("process=aftersales"), `onderbalk zonder doelgroep: ${href}`);
  const pad = await mobile.evaluate(() => ({ pad: parseFloat(document.documentElement.style.scrollPaddingBottom), bar: document.querySelector("[data-sticky-cta]").offsetHeight }));
  expect(pad.pad > 0 && Math.abs(pad.pad - pad.bar) <= 1, `scroll-padding-bottom ${pad.pad} ≠ balkhoogte ${pad.bar}`);
  await mobile.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await mobile.waitForFunction(() => document.querySelector("[data-sticky-cta]")?.getAttribute("data-visible") === "false");
  expect(await mobile.evaluate(() => document.documentElement.style.scrollPaddingBottom) === "", "scroll-padding blijft staan nadat de balk verdwijnt");
});

await mobile.close();

await browser.close();
for (const [s, n] of results) console.log(`${s}  ${n}`);
const failed = results.filter(([s]) => s === "FAIL").length;
console.log(`\n${results.length - failed}/${results.length} geslaagd`);
process.exit(failed ? 1 : 0);
