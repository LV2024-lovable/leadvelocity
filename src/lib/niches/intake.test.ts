// Tests voor de backendkern van niche-intake (supabase/functions/niche-intake/core.ts) met nepdiensten.
// Dekt: validatie, honeypot, 429, opslaan vóór succes, dubbele aanvraag zonder tweede mail, mailfout, testmodus,
// fail-closed mail naar de aanvrager, server-side herberekening en escaping.
import { test } from "node:test";
import assert from "node:assert/strict";
import { z } from "zod";
import { makeHandler, type Deps, type Mail, type Manifest } from "../../../supabase/functions/niche-intake/core";
import { buildManifest } from "../../../scripts/niches-manifest";

const manifest = buildManifest() as Manifest;
const handle = makeHandler(manifest, z);

function fakeDeps(over: Partial<Deps> = {}) {
  const rows = new Map<string, Record<string, unknown>>();
  const jobs = new Map<string, { status: string; last_safe_error?: string | null }>();
  const sent: Mail[] = [];
  const deps: Deps = {
    mailMode: "live", siteUrl: "https://leadvelocity.nl", calendarUrl: "https://agenda.example.invalid", notifyTo: "team@example.invalid",
    now: () => new Date("2026-12-23T10:00:00Z"),
    gateRequest: async () => "ok",
    gateRecipient: async () => "ok",
    insertRequest: async (row) => { const id = row.request_id as string; if (rows.has(id)) return "duplicate"; rows.set(id, row); return "inserted"; },
    insertJobs: async (js) => { for (const j of js) { if (jobs.has(j.idempotency_key)) return false; jobs.set(j.idempotency_key, { status: "pending" }); } return true; },
    updateJob: async (key, patch) => { jobs.set(key, { ...jobs.get(key)!, ...patch }); },
    sendMail: async (m) => { sent.push(m); return { id: `id-${sent.length}` }; },
    log: () => {},
    ...over,
  };
  return { deps, rows, jobs, sent };
}

const body = (over: Record<string, unknown> = {}) => ({
  request_id: "0b7a3c3e-2f7e-4c1a-9a63-6a6b8f6b9a01",
  schema_version: 1,
  niche_slug: "restaurants",
  usecase_id: "group-booking-intake",
  intent: "guide_email",
  answers: { channels: ["email"], pain: ["group-booking-intake", "guest-questions"], frequency: "6-20", system: "unknown", access: "unknown", goals: ["complete"] },
  contact: { email: "demo@example.invalid", name: "Voorbeeld <b>Naam</b>", company: "Voorbeeldbedrijf" },
  contact_preference: "email",
  marketing_opt_in: false,
  privacy_version: "2026-12-23",
  offer_version: "free-check-1",
  context: { utm_source: "outreach", utm_campaign: "restaurant_pilot_01", utm_content: "B" },
  honeypot: "",
  ...over,
});

test("geldige gidsaanvraag: opgeslagen, twee mails, 201", async () => {
  const f = fakeDeps();
  const r = await handle(body(), f.deps);
  assert.equal(r.status, 201);
  assert.deepEqual(r.body, { ok: true, status: "request_received", duplicate: false, mail: "sent" });
  assert.equal(f.rows.size, 1);
  assert.equal(f.sent.length, 2);
  assert.equal(f.sent[0].to, "team@example.invalid");
  assert.equal(f.sent[1].to, "demo@example.invalid");
  assert.match(f.sent[1].text, /https:\/\/leadvelocity\.nl\/gidsen\/restaurants-v1\.pdf/);
  assert.ok(!f.sent[1].html.includes("<b>"), "geen ruwe user-content in de mail");
  assert.ok([...f.jobs.values()].every((j) => j.status === "sent"));
});

test("aanbevelingen worden server-side opnieuw berekend", async () => {
  const f = fakeDeps();
  await handle(body({ recommendations: "verzonnen" }), f.deps).then((r) => assert.equal(r.status, 400, "onbekend veld wordt geweigerd (strict)"));
  await handle(body(), f.deps);
  const row = [...f.rows.values()][0];
  assert.equal((row.recommendations as { items: { useCaseId: string }[] }).items[0].useCaseId, "group-booking-intake");
});

test("dubbele request_id: geen tweede opslag en geen tweede mail", async () => {
  const f = fakeDeps();
  await handle(body(), f.deps);
  const r = await handle(body(), f.deps);
  assert.equal(r.status, 200);
  assert.equal(r.body.duplicate, true);
  assert.equal(f.sent.length, 2);
});

test("ongeldige invoer → 400", async () => {
  const f = fakeDeps();
  for (const b of [
    body({ niche_slug: "bestaat-niet" }),
    body({ answers: { ...body().answers as object, pain: ["group-booking-intake", "verzonnen"] } }),
    body({ answers: { ...body().answers as object, pain: [] } }),
    body({ answers: { ...body().answers as object, goals: ["complete", "faster", "less_admin"] } }),
    body({ contact: { email: "geen-mail" } }),
    body({ intent: "session_request", contact: { email: "demo@example.invalid" } }),
    body({ intent: "session_request", contact_preference: "bel", contact: { email: "demo@example.invalid", name: "Voorbeeld", company: "Bedrijf" } }),
    body({ request_id: "niet-een-uuid" }),
  ]) assert.equal((await handle(b, f.deps)).status, 400);
  assert.equal(f.rows.size, 0);
});

test("honeypot: stil 200, niets opgeslagen of verstuurd", async () => {
  const f = fakeDeps();
  const r = await handle(body({ honeypot: "spam" }), f.deps);
  assert.equal(r.status, 200);
  assert.equal(f.rows.size + f.sent.length, 0);
});

test("limiet → 429 zonder opslag", async () => {
  const f = fakeDeps({ gateRequest: async () => "limited" });
  assert.equal((await handle(body(), f.deps)).status, 429);
  assert.equal(f.rows.size, 0);
});

test("database onbereikbaar → 503, geen vals succes", async () => {
  const f = fakeDeps({ insertRequest: async () => "error" });
  const r = await handle(body(), f.deps);
  assert.equal(r.status, 503);
  assert.equal(f.sent.length, 0);
});

test("mailfout: aanvraag blijft staan, status failed, geen automatische retry", async () => {
  let calls = 0;
  const f = fakeDeps({ sendMail: async () => { calls++; throw new Error("provider down"); } });
  const r = await handle(body(), f.deps);
  assert.equal(r.status, 201);
  assert.equal(r.body.mail, "failed");
  assert.equal(f.rows.size, 1);
  assert.equal(calls, 2);
  assert.ok([...f.jobs.values()].every((j) => j.status === "failed"));
});

test("time-out bij mail → uncertain (nooit opnieuw versturen)", async () => {
  const f = fakeDeps({ sendMail: async () => { throw new Error("network timeout"); } });
  await handle(body(), f.deps);
  assert.ok([...f.jobs.values()].every((j) => j.status === "uncertain"));
});

test("testmodus: opgeslagen, niets verstuurd, jobs op skipped_testmode", async () => {
  const f = fakeDeps({ mailMode: "off" });
  const r = await handle(body(), f.deps);
  assert.equal(r.body.mail, "testmode");
  assert.equal(f.sent.length, 0);
  assert.ok([...f.jobs.values()].every((j) => j.status === "skipped_testmode"));
});

test("guard faalt: geen mail naar het opgegeven adres (fail-closed), wel interne melding", async () => {
  const f = fakeDeps({ gateRequest: async () => "error" });
  const r = await handle(body(), f.deps);
  assert.equal(r.status, 201);
  assert.equal(f.sent.length, 1);
  assert.equal(f.sent[0].to, "team@example.invalid");
  assert.equal(f.jobs.get(`${body().request_id}:guide_email`)!.status, "skipped_limit");
});

test("gesprek: bevestiging met agendalink, telefoon alleen bij bellen, marketing standaard uit", async () => {
  const f = fakeDeps();
  const r = await handle(body({ intent: "session_request", contact_preference: "bel", contact: { email: "demo@example.invalid", name: "Voorbeeld", company: "Bedrijf", phone: "06 0000 0000" } }), f.deps);
  assert.equal(r.status, 201);
  const row = [...f.rows.values()][0];
  assert.equal(row.phone, "06 0000 0000");
  assert.equal(row.marketing_opt_in, false);
  assert.equal(row.marketing_opt_in_at, null);
  assert.match(f.sent[1].text, /agenda\.example\.invalid/);
  assert.equal(row.next_action, "Contact opnemen en gesprek plannen");
});

test("interne melding: onderwerp zonder regeleinden uit de invoer", async () => {
  const f = fakeDeps();
  await handle(body({ contact: { email: "demo@example.invalid", company: "Bedrijf\r\nBcc: x@example.invalid" } }), f.deps);
  assert.ok(!/[\r\n]/.test(f.sent[0].subject));
});

test("oude versie van de site: pain als losse string wordt nog geaccepteerd", async () => {
  const { deps, rows } = fakeDeps();
  const res = await makeHandler(manifest, z)(body({ request_id: "0b7a3c3e-2f7e-4c1a-9a63-6a6b8f6b9a77", answers: { ...body().answers as object, pain: "group-booking-intake" } }), deps);
  assert.equal(res.status, 201);
  assert.deepEqual((rows.get("0b7a3c3e-2f7e-4c1a-9a63-6a6b8f6b9a77")!.answers as { pain: string[] }).pain, ["group-booking-intake"]);
});

// Terugbelverzoek vanaf de restaurantlanding (2027-01-01): geen e-mail en geen checkantwoorden.
const callbackBody = (over: Record<string, unknown> = {}) => {
  const b: Record<string, unknown> = body({
    request_id: "5f0c9a1e-7b2d-4e3f-8a9b-1c2d3e4f5a6b",
    intent: "callback",
    usecase_id: undefined,
    contact: { name: "Voorbeeld Naam", company: "Voorbeeldrestaurant", phone: "06 12345678" },
    contact_preference: "bel",
    note: "Elke week de roosters <i>rondsturen</i>",
    ...over,
  });
  delete b.answers;
  return b;
};

test("terugbelverzoek: opgeslagen zonder e-mail, alleen interne melding, klusje geëscapet", async () => {
  const f = fakeDeps();
  const r = await handle(callbackBody(), f.deps);
  assert.equal(r.status, 201);
  assert.deepEqual(r.body, { ok: true, status: "request_received", duplicate: false, mail: "sent" });
  const row = [...f.rows.values()][0];
  assert.equal(row.intent, "callback");
  assert.equal(row.email, null);
  assert.equal(row.phone, "06 12345678");
  assert.equal(row.contact_preference, "bel");
  assert.equal(row.recommendations, null);
  assert.deepEqual(row.answers, {});
  assert.equal(row.next_action, "Terugbellen");
  assert.equal(f.sent.length, 1);
  assert.equal(f.sent[0].to, "team@example.invalid");
  assert.equal(f.sent[0].replyTo, undefined);
  assert.match(f.sent[0].subject, /Terugbelverzoek/);
  assert.match(f.sent[0].text, /Klusje: Elke week de roosters/);
  assert.ok(!f.sent[0].html.includes("<i>"), "klusje geëscapet in de html");
  assert.equal(f.jobs.size, 1);
});

test("terugbelverzoek: telefoon, naam en restaurant verplicht; klusje max 300 tekens", async () => {
  const f = fakeDeps();
  for (const contact of [{ name: "Voorbeeld Naam", company: "Voorbeeldrestaurant" }, { company: "Voorbeeldrestaurant", phone: "0612345678" }, { name: "Voorbeeld Naam", phone: "0612345678" }]) {
    const r = await handle(callbackBody({ contact }), f.deps);
    assert.equal(r.status, 400);
  }
  assert.equal((await handle(callbackBody({ note: "x".repeat(301) }), f.deps)).status, 400);
  assert.equal(f.rows.size, 0);
  assert.equal(f.sent.length, 0);
});

test("terugbelverzoek: antwoorden die toch meekomen worden niet opgeslagen", async () => {
  const f = fakeDeps();
  const r = await handle({ ...callbackBody(), answers: body().answers }, f.deps);
  assert.equal(r.status, 201);
  assert.deepEqual([...f.rows.values()][0].answers, {});
});

test("gids en gesprek blijven een e-mailadres en antwoorden vereisen", async () => {
  const f = fakeDeps();
  assert.equal((await handle(body({ contact: { name: "Voorbeeld Naam" } }), f.deps)).status, 400);
  const zonder = body(); delete (zonder as Record<string, unknown>).answers;
  assert.equal((await handle(zonder, f.deps)).status, 400);
  assert.equal(f.rows.size, 0);
});

test("terugbelverzoek in testmodus: niets verstuurd", async () => {
  const f = fakeDeps({ mailMode: "off" });
  const r = await handle(callbackBody(), f.deps);
  assert.equal(r.body.mail, "testmode");
  assert.equal(f.sent.length, 0);
});
