// Unit-tests voor de niche-engine. Run: npm test  (node:test via tsx, geen extra dependency)
import { test } from "node:test";
import assert from "node:assert/strict";
import { enabledNiches, nicheBySlug } from "@/content/niches";
import { demoReducer, initialDemoState, processFixture } from "./demo-engine";
import { emptyAnswers, recommendFor, whyText } from "./recommendations";
import { parseUseCaseParam, nicheSource } from "./attribution";

const R = nicheBySlug("restaurants")!;

// --- demo-engine: elke fixture van elke niche --------------------------------------------------------------------
for (const n of enabledNiches) {
  for (const f of n.demo.fixtures) {
    test(`demo ${n.slug}/${f.id} (${f.kind}) geeft de verwachte status`, () => {
      const o = processFixture(n.demo, f);
      const expected = { normal: "ready_for_review", missing: "needs_info", exception: "escalate" }[f.kind];
      assert.equal(o.status, expected);
      if (f.kind === "exception") {
        assert.equal(o.draft, null, "uitzondering: geen concept naar de klant");
        assert.equal(o.canApprove, false);
        assert.ok(o.warnings.length > 0);
        assert.ok(o.warnings.every((w) => !Object.keys(n.demo.flagLabels).includes(w)), "flag heeft een leesbare uitleg");
      }
      if (f.kind === "missing") {
        assert.ok(o.missing.length > 0);
        for (const k of o.missing) assert.ok(o.draft!.includes(n.demo.missingQuestions[k]), `vraag voor ${k} in concept`);
      }
      if (f.kind === "normal") assert.equal(o.draft, n.demo.draftComplete);
    });
  }
  test(`demo ${n.slug} heeft normaal, ontbrekend en uitzondering`, () => {
    assert.deepEqual(new Set(n.demo.fixtures.map((f) => f.kind)), new Set(["normal", "missing", "exception"]));
  });
}

test("demo-reducer: stap voor stap, goedkeuren alleen in review", () => {
  const c = R.demo;
  let s = initialDemoState(c);
  assert.equal(s.stage, "source");
  s = demoReducer(c, s, { type: "approve" });
  assert.equal(s.stage, "source", "niet goedkeuren vóór review");
  s = demoReducer(c, s, { type: "next" });
  s = demoReducer(c, s, { type: "next" });
  assert.equal(s.stage, "review");
  s = demoReducer(c, s, { type: "next" });
  assert.equal(s.stage, "review", "van review alleen verder via een beslissing");
  s = demoReducer(c, s, { type: "approve" });
  assert.deepEqual([s.stage, s.decision], ["done", "approved"]);
  s = demoReducer(c, s, { type: "back" });
  assert.deepEqual([s.stage, s.decision], ["review", null]);
  s = demoReducer(c, s, { type: "reset" });
  assert.equal(s.stage, "source");
});

test("demo-reducer: uitzondering kan niet normaal worden goedgekeurd", () => {
  const c = R.demo;
  const ex = c.fixtures.find((f) => f.kind === "exception")!;
  let s = demoReducer(c, initialDemoState(c), { type: "select", fixtureId: ex.id });
  s = demoReducer(c, demoReducer(c, s, { type: "next" }), { type: "next" });
  assert.equal(demoReducer(c, s, { type: "approve" }).stage, "review");
  const e = demoReducer(c, s, { type: "escalate" });
  assert.deepEqual([e.stage, e.decision], ["done", "escalated"]);
});

test("demo-reducer: onbekende fixture wordt genegeerd", () => {
  const s = initialDemoState(R.demo);
  assert.deepEqual(demoReducer(R.demo, s, { type: "select", fixtureId: "bestaat-niet" }), s);
  assert.equal(initialDemoState(R.demo, "bestaat-niet").fixtureId, R.demo.fixtures[0].id);
});

// --- aanbevelingen (brief §8, testgevallen) ------------------------------------------------------------------------
test("restaurant: groepsaanvragen + e-mail → groepsintake bovenaan", () => {
  const r = recommendFor(R, { ...emptyAnswers(["group-booking-intake"]), channels: ["email"], goals: ["complete"] });
  assert.equal(r.items[0].useCaseId, "group-booking-intake");
  assert.equal(r.items.length, 3);
  assert.equal(r.tentative, false);
});

test("restaurant: opvolging + meer bevestigingen → opvolging bovenaan", () => {
  const r = recommendFor(R, { ...emptyAnswers(["event-follow-up"]), channels: ["email"], goals: ["faster", "less_admin"] });
  assert.equal(r.items[0].useCaseId, "event-follow-up");
});

test("andere antwoorden geven een andere top drie", () => {
  const a = recommendFor(R, { ...emptyAnswers(["group-booking-intake"]), channels: ["email"], goals: ["complete"] });
  const b = recommendFor(R, { ...emptyAnswers(["booking-reminders"]), channels: ["booking_system"], goals: ["fewer_noshows"], system: "booking_tool", access: "yes" });
  assert.notDeepEqual(a.items.map((i) => i.useCaseId), b.items.map((i) => i.useCaseId));
});

test("zelfde invoer = zelfde uitvoer", () => {
  const ans = { ...emptyAnswers(["guest-questions"]), channels: ["email", "form"], goals: ["faster"], frequency: "21-50" };
  assert.deepEqual(recommendFor(R, ans), recommendFor(R, structuredClone(ans)));
});

test("geen antwoorden: voorlopige suggesties met de heroproces als tie-break", () => {
  const r = recommendFor(R, emptyAnswers());
  assert.equal(r.tentative, true);
  assert.equal(r.items[0].useCaseId, R.heroUseCaseId);
});

test("onbekende waarden worden genegeerd, niet als feit gebruikt", () => {
  const r = recommendFor(R, { channels: ["fax"], pain: "verzonnen", frequency: "veel", system: "x", access: "misschien", goals: ["winst", "x", "y"] });
  assert.equal(r.tentative, true);
  assert.ok(r.items.every((i) => i.score === 0));
});

test("koppeling: onbekende toegang → koppeling controleren; geen toegang → maatwerk", () => {
  const base = { ...emptyAnswers(["booking-reminders"]), channels: ["booking_system"] };
  const unknown = recommendFor(R, { ...base, system: "booking_tool", access: "unknown" }).items.find((i) => i.useCaseId === "booking-reminders")!;
  assert.equal(unknown.fit, "check_integration");
  const none = recommendFor(R, { ...base, system: "booking_tool", access: "no" }).items.find((i) => i.useCaseId === "booking-reminders")!;
  assert.equal(none.fit, "custom");
  const yes = recommendFor(R, { ...base, system: "booking_tool", access: "yes" }).items.find((i) => i.useCaseId === "booking-reminders")!;
  assert.equal(yes.fit, "likely");
});

test("waarom-tekst komt uit de antwoorden", () => {
  const uc = R.useCases[0];
  assert.match(whyText(R, uc, ["pain", "channel"]), /^Je koos dit .* en het sluit aan/);
});

// --- attributie ------------------------------------------------------------------------------------------------------
test("usecase-parameter: alleen allowlist", () => {
  assert.equal(parseUseCaseParam(R, "?usecase=event-follow-up"), "event-follow-up");
  assert.equal(parseUseCaseParam(R, "?usecase=<script>"), undefined);
  assert.equal(parseUseCaseParam(R, "?usecase=quote-follow-up"), undefined, "id van een andere niche telt niet");
});

test("bron voor het strategiegesprek is veilig", () => {
  assert.equal(nicheSource("restaurants", "group-booking-intake", "hero"), "niche_restaurants_group-booking-intake_hero");
  assert.match(nicheSource("x".repeat(100)), /^[a-z0-9_-]{1,64}$/);
});

test("meerdere taken: elk gekozen proces telt volledig mee", () => {
  const r = recommendFor(R, { ...emptyAnswers(["booking-reminders", "review-request"]) });
  const top = r.items.map((i) => i.useCaseId);
  assert.ok(top.includes("booking-reminders") && top.includes("review-request"));
  for (const i of r.items.filter((x) => x.useCaseId !== "group-booking-intake")) assert.ok(i.reasons.includes("pain"));
});

test("weet ik niet en een losse string (oude versie) worden goed gelezen", () => {
  assert.deepEqual(recommendFor(R, emptyAnswers(["unknown"])), recommendFor(R, emptyAnswers()));
  assert.deepEqual(recommendFor(R, { ...emptyAnswers(), pain: "event-follow-up" }), recommendFor(R, emptyAnswers(["event-follow-up"])));
});
