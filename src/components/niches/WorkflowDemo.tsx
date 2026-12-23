import { useMemo, useReducer, useRef } from "react";
import { AlertTriangle, Check, CircleDashed, Inbox, ListChecks, Mail, RotateCcw, Undo2, UserRound } from "lucide-react";
import { demoLabels as L, nicheLabels, OFFER_VERSION, type Niche } from "@/content/niches";
import { DEMO_STAGES, demoReducer, fixtureOf, initialDemoState, processFixture, type DemoAction } from "@/lib/niches/demo-engine";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";
import { Reveal, SectionHead } from "@/components/nx";

/**
 * Interactieve workflowdemo (brief §5.3, §7): fictieve aanvraag → verwerking → concept → besluit van het team.
 * Alles gebeurt in de browser op vaste fixtures; er gaat niets naar buiten. Status wordt voorgelezen via aria-live.
 */
export function WorkflowDemo({ niche, onFitClick }: { niche: Niche; onFitClick: () => void }) {
  const config = niche.demo;
  const [state, rawDispatch] = useReducer((s: ReturnType<typeof initialDemoState>, a: DemoAction) => demoReducer(config, s, a), undefined, () => initialDemoState(config));
  const fixture = fixtureOf(config, state);
  const outcome = useMemo(() => processFixture(config, fixture), [config, fixture]);
  const opened = useRef(false);
  const stageIndex = DEMO_STAGES.indexOf(state.stage);
  const base = { niche_slug: niche.slug, usecase_id: config.useCaseId, offer_version: OFFER_VERSION, scenario: fixture.kind };

  const dispatch = (a: DemoAction) => {
    if (!opened.current) { opened.current = true; track("demo_open", { ...base, demo_id: config.id }); }
    const next = demoReducer(config, state, a);
    if (next.stage !== state.stage) track("demo_step", { ...base, demo_id: config.id, step: DEMO_STAGES.indexOf(next.stage) + 1 });
    if (next.stage === "done" && state.stage !== "done") track("demo_complete", { ...base, demo_id: config.id });
    rawDispatch(a);
  };

  const live =
    state.stage === "done"
      ? state.decision === "approved" ? L.doneApproved : L.doneEscalated
      : state.stage === "source" ? `${L.stages.source}: ${fixture.label}` : `${L.status[outcome.status]}`;

  return (
    <section id="demo" data-tone="light" className="nx-panel nx-grey nx-section scroll-mt-24">
      <div className="nx-gutter">
        <SectionHead eyebrow={nicheLabels.demoEyebrow} title={nicheLabels.demoTitle} intro={nicheLabels.demoIntro} />
        <Reveal className="mt-12">
          <p className="nx-label inline-flex rounded-xl bg-white px-3 py-2 leading-[1.6] text-nx-body sm:rounded-full">{nicheLabels.demoLabel}</p>
        </Reveal>

        <div className="mt-6 grid gap-[10px] lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)]">
          {/* Scenario's en voortgang */}
          <div className="rounded-tile bg-white p-6 sm:p-7">
            <fieldset>
              <legend className="nx-label text-nx-body">{L.scenario}</legend>
              <div className="mt-4 grid gap-2">
                {config.fixtures.map((f) => (
                  <label key={f.id} className={cn("flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-[15.5px] ring-1 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-nx-ink", f.id === state.fixtureId ? "bg-nx-ink text-white ring-nx-ink" : "bg-white ring-[var(--nx-line)] hover:bg-nx-grey")}>
                    <input type="radio" name={`scenario-${niche.slug}`} value={f.id} checked={f.id === state.fixtureId} onChange={() => dispatch({ type: "select", fixtureId: f.id })} className="sr-only" />
                    <span aria-hidden className={cn("flex h-5 w-5 flex-none items-center justify-center rounded-full ring-1", f.id === state.fixtureId ? "bg-white ring-white" : "ring-[var(--nx-line)]")}>
                      {f.id === state.fixtureId && <span className="h-2 w-2 rounded-full bg-nx-ink" />}
                    </span>
                    {f.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <ol className="mt-7 grid grid-cols-4 gap-1.5" aria-label="Voortgang">
              {DEMO_STAGES.map((s, i) => (
                <li key={s} aria-current={i === stageIndex ? "step" : undefined} className="min-w-0">
                  <span className={cn("block h-1.5 rounded-full transition-colors", i <= stageIndex ? "bg-nx-blue" : "bg-nx-grey")} />
                  <span className={cn("mt-2 block truncate text-[12.5px]", i === stageIndex ? "font-medium text-nx-ink" : "text-nx-body")}>{L.stages[s]}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 flex items-start gap-2 text-[14px] leading-[1.5] text-nx-body"><UserRound aria-hidden className="mt-0.5 h-4 w-4 flex-none" />{niche.useCases.find((u) => u.id === config.useCaseId)?.humanDecision}</p>
          </div>

          {/* Werkvlak */}
          <div className="flex min-h-[460px] flex-col rounded-tile bg-white p-6 sm:p-8">
            <p className="sr-only" aria-live="polite" role="status">{live}</p>

            {state.stage === "source" && (
              <div>
                <h3 className="nx-h4 flex items-center gap-2.5"><Inbox aria-hidden className="h-5 w-5 text-nx-blue" />{L.sourceTitle}</h3>
                <div className="mt-6 rounded-2xl ring-1 ring-[var(--nx-line)]">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--nx-line)] px-5 py-3 text-[13.5px] text-nx-body">
                    <span className="flex items-center gap-2"><Mail aria-hidden className="h-4 w-4" />{fixture.source.channel}</span>
                    <span className="nx-label">Fictief</span>
                  </div>
                  <div className="px-5 py-4">
                    <p className="font-medium">{fixture.source.subject}</p>
                    <p className="mt-2 text-[15.5px] leading-[1.6] text-nx-body">{fixture.source.body}</p>
                  </div>
                </div>
              </div>
            )}

            {state.stage === "processed" && (
              <div>
                <h3 className="nx-h4 flex items-center gap-2.5"><ListChecks aria-hidden className="h-5 w-5 text-nx-blue" />{L.processedTitle}</h3>
                <dl className="mt-6 grid gap-2 sm:grid-cols-2">
                  {outcome.fields.map((f) => (
                    <div key={f.key} className={cn("rounded-xl px-4 py-3", f.missing ? "bg-[#fff3ee] ring-1 ring-nx-orange/40" : "bg-nx-grey")}>
                      <dt className="text-[12.5px] text-nx-body">{f.label}</dt>
                      <dd className={cn("mt-0.5 text-[15.5px]", f.missing ? "font-medium text-[#a83210]" : "text-nx-ink")}>{f.value ?? (f.missing ? L.missingValue : "–")}</dd>
                    </div>
                  ))}
                </dl>
                {outcome.warnings.length > 0 && (
                  <div className="mt-4 rounded-xl bg-[#fff3ee] px-4 py-3 text-[14.5px] text-[#7a2610] ring-1 ring-nx-orange/40">
                    <p className="flex items-center gap-2 font-medium"><AlertTriangle aria-hidden className="h-4 w-4" />{L.warningsTitle}</p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5">{outcome.warnings.map((w) => <li key={w}>{w}</li>)}</ul>
                  </div>
                )}
              </div>
            )}

            {(state.stage === "review" || state.stage === "done") && (
              <div>
                <h3 className="nx-h4 flex items-center gap-2.5"><CircleDashed aria-hidden className="h-5 w-5 text-nx-blue" />{L.reviewTitle}</h3>
                <p className={cn("mt-4 inline-flex rounded-full px-3 py-1.5 text-[13.5px] font-medium", outcome.status === "escalate" ? "bg-[#fff3ee] text-[#7a2610]" : "bg-nx-grey text-nx-ink")}>{L.status[outcome.status]}</p>
                {outcome.warnings.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-[14.5px] text-[#7a2610]">{outcome.warnings.map((w) => <li key={w} className="flex gap-2"><AlertTriangle aria-hidden className="mt-0.5 h-4 w-4 flex-none" />{w}</li>)}</ul>
                )}
                <div className="mt-6 grid gap-[10px] md:grid-cols-2">
                  <div className="rounded-2xl bg-nx-grey p-5">
                    <p className="nx-label text-nx-body">{L.tasksTitle}</p>
                    <ul className="mt-3 space-y-2 text-[15px]">{outcome.tasks.map((t) => <li key={t} className="flex gap-2"><Check aria-hidden className="mt-1 h-4 w-4 flex-none text-nx-blue" strokeWidth={3} />{t}</li>)}</ul>
                  </div>
                  <div className="rounded-2xl p-5 ring-1 ring-[var(--nx-line)]">
                    <p className="nx-label text-nx-body">{L.draftTitle}</p>
                    {outcome.draft
                      ? <p className="mt-3 whitespace-pre-line text-[15px] leading-[1.6]">{outcome.draft}</p>
                      : <p className="mt-3 text-[15px] leading-[1.6] text-nx-body">{L.noDraft}</p>}
                  </div>
                </div>
                {state.stage === "done" && (
                  <p className="mt-6 flex gap-2.5 rounded-2xl bg-nx-ink px-5 py-4 text-[15px] text-white">
                    {state.decision === "approved" ? <Check aria-hidden className="mt-0.5 h-4 w-4 flex-none" strokeWidth={3} /> : <UserRound aria-hidden className="mt-0.5 h-4 w-4 flex-none" />}
                    {state.decision === "approved" ? L.doneApproved : L.doneEscalated}
                  </p>
                )}
              </div>
            )}

            <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-8">
              {state.stage === "source" && <button type="button" className="nx-btn" data-variant="blue" onClick={() => dispatch({ type: "next" })}>{L.process}</button>}
              {state.stage === "processed" && <button type="button" className="nx-btn" data-variant="blue" onClick={() => dispatch({ type: "next" })}>{L.toReview}</button>}
              {state.stage === "review" && outcome.canApprove && <button type="button" className="nx-btn" data-variant="blue" onClick={() => dispatch({ type: "approve" })}>{L.approve}</button>}
              {state.stage === "review" && !outcome.canApprove && <button type="button" className="nx-btn" onClick={() => dispatch({ type: "escalate" })}>{L.escalate}</button>}
              {state.stage === "done" && <button type="button" className="nx-btn" data-variant="blue" onClick={onFitClick}>{nicheLabels.demoFitCta}</button>}
              {stageIndex > 0 && <button type="button" className="nx-btn" data-variant="outline" data-size="sm" onClick={() => dispatch({ type: "back" })}><Undo2 aria-hidden className="h-4 w-4" />{L.back}</button>}
              {stageIndex > 0 && <button type="button" className="nx-btn" data-variant="outline" data-size="sm" onClick={() => dispatch({ type: "reset" })}><RotateCcw aria-hidden className="h-4 w-4" />{L.reset}</button>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
