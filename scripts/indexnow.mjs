// Meldt de URL's uit de live sitemap bij IndexNow (Bing, Yandex, Naver, Seznam; Google doet niet mee).
// Zonder --send alleen een proefrun die laat zien wat er verstuurd zou worden.
//   node scripts/indexnow.mjs                  proefrun, alle URL's uit de sitemap
//   node scripts/indexnow.mjs --send           alle URL's melden (na een publicatie met veel wijzigingen)
//   node scripts/indexnow.mjs --send /prijzen  alleen deze paden melden
// Het sleutelbestand staat in public/ en moet live staan voordat een melding wordt geaccepteerd.
const HOST = "leadvelocity.nl";
const KEY = "fac907135ffb7489bb7e22c7bc9d05ad";
const KEY_URL = `https://${HOST}/${KEY}.txt`;

const args = process.argv.slice(2);
const send = args.includes("--send");
const paths = args.filter((a) => a.startsWith("/"));

const text = async (url) => { const r = await fetch(url); return { ok: r.ok, status: r.status, body: await r.text() }; };

const key = await text(KEY_URL);
if (!key.ok || key.body.trim() !== KEY) {
  console.error(`✗ sleutelbestand ${KEY_URL} staat niet live (status ${key.status}); eerst publiceren`);
  process.exit(1);
}
const sitemap = await text(`https://${HOST}/sitemap.xml`);
const inSitemap = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!sitemap.ok || !inSitemap.length) { console.error("✗ sitemap.xml niet gevonden of leeg"); process.exit(1); }

const wanted = paths.map((p) => `https://${HOST}${p === "/" ? "/" : p}`);
const unknown = wanted.filter((u) => !inSitemap.includes(u));
if (unknown.length) { console.error(`✗ niet in de sitemap (dus niet indexeerbaar): ${unknown.join(", ")}`); process.exit(1); }
const urlList = wanted.length ? wanted : inSitemap;

console.log(`${urlList.length} URL('s):`);
for (const u of urlList) console.log(`  ${u}`);
if (!send) { console.log("Proefrun: niets verstuurd. Voeg --send toe om te melden."); process.exit(0); }

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_URL, urlList }),
});
// 200 en 202 betekenen: ontvangen. 403: sleutel niet gevonden. 422: URL's horen niet bij de host.
console.log(res.ok ? `✓ gemeld (status ${res.status})` : `✗ geweigerd (status ${res.status}): ${await res.text()}`);
process.exit(res.ok ? 0 : 1);
