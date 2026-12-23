import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { ArrowLeft, Check, Download, Mail, CalendarDays } from "lucide-react";
import { makeNicheSchema } from "../../../supabase/functions/niche-intake/schema";
import { accessOptions, checkLabels as L, frequencyOptionsFor, guidePath, nicheLabels, OFFER_VERSION, toManifest, type Niche } from "@/content/niches";
import { contact } from "@/content/site";
import { emptyAnswers, recommendFor, whyText, type Answers } from "@/lib/niches/recommendations";
import { submitNicheRequest, buildBody, type Intent, type SubmitResult } from "@/lib/niches/submission";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";
import { Reveal, SectionHead } from "@/components/nx";

type Step = "channels" | "pain" | "frequency" | "system" | "goals" | "results" | "contact" | "done";
const QUESTION_STEPS: Step[] = ["channels", "pain", "frequency", "system", "goals"];
const TOTAL = 7; // vijf vragen, resultaat, aanvraag

const field = "w-full rounded-xl border border-[var(--nx-line)] bg-white px-4 py-3 text-[15.5px] outline-none transition-colors focus:border-nx-ink";

/**
 * Automatiseringscheck (brief §8): vijf procesvragen, direct drie aanbevelingen zonder gegevens, daarna kiezen:
 * gids downloaden (anoniem), gids per mail of een gesprek. Geen opslag in localStorage; contactgegevens pas na de
 * uitkomst. Succes alleen als de server de aanvraag echt heeft opgeslagen.
 */
type CheckAnswers = Omit<Answers, "pain"> & { pain: string[]; system_name?: string };

export function NicheCheck({ niche, preselect, preselectNonce }: { niche: Niche; preselect?: string; preselectNonce: number }) {
  const [step, setStep] = useState<Step>("channels");
  const [answers, setAnswers] = useState<CheckAnswers>(() => emptyAnswers(preselect ? [preselect] : []) as CheckAnswers);
  const [touchedPain, setTouchedPain] = useState(!!preselect);
  const [intent, setIntent] = useState<Intent | null>(null);
  const [form, setForm] = useState({ email: "", name: "", company: "", phone: "", pref: "email" as "email" | "bel", marketing: false, honeypot: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const requestId = useRef<string | null>(null);
  const started = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const prevStep = useRef<string | null>(null);
  const base = { niche_slug: niche.slug, offer_version: OFFER_VERSION };

  // Kaart aangeklikt: proces invullen (bewerkbaar).
  useEffect(() => {
    // Kaart aangeklikt: dat proces aanvinken, eerdere keuzes blijven staan ("weet ik niet" vervalt).
    if (preselect) { setAnswers((a) => ({ ...a, pain: [...new Set([...a.pain.filter((p) => p !== "unknown"), preselect])] })); setTouchedPain(true); }
  }, [preselect, preselectNonce]);

  // Focus naar de kop van de nieuwe stap; niet bij het laden (ook niet bij dubbele effecten in StrictMode).
  useEffect(() => {
    const prev = prevStep.current;
    prevStep.current = step;
    if (prev === null || prev === step) return;
    headingRef.current?.focus();
  }, [step]);

  const rec = useMemo(() => recommendFor(niche, answers), [niche, answers]);
  const ucById = (id: string) => niche.useCases.find((u) => u.id === id)!;

  const markStart = () => {
    if (!started.current) { started.current = true; track("check_start", base); }
  };
  const update = (patch: Partial<CheckAnswers>) => { markStart(); setAnswers((a) => ({ ...a, ...patch })); };

  const stepNo = step === "results" ? 6 : step === "contact" || step === "done" ? 7 : QUESTION_STEPS.indexOf(step) + 1;
  const goNext = () => {
    const i = QUESTION_STEPS.indexOf(step);
    if (i < QUESTION_STEPS.length - 1) setStep(QUESTION_STEPS[i + 1]);
    else {
      setStep("results");
      track("check_complete", { ...base, usecase_id: rec.items[0]?.useCaseId, fit: rec.items[0]?.fit });
    }
  };
  const goBack = () => {
    if (step === "results") return setStep("goals");
    if (step === "contact") { setResult(null); return setStep("results"); }
    const i = QUESTION_STEPS.indexOf(step);
    if (i > 0) setStep(QUESTION_STEPS[i - 1]);
  };
  const restart = () => {
    setAnswers(emptyAnswers() as CheckAnswers); setTouchedPain(false); setIntent(null); setResult(null); setErrors({}); requestId.current = null; setStep("channels");
  };

  // Meerdere processen mogen; "weet ik niet" sluit de rest uit.
  const togglePain = (value: string) => {
    if (value === "unknown") return update({ pain: answers.pain.includes("unknown") ? [] : ["unknown"] });
    setTouchedPain(true);
    const cur = answers.pain.filter((p) => p !== "unknown");
    update({ pain: cur.includes(value) ? cur.filter((p) => p !== value) : [...cur, value] });
  };
  const toggle = (key: "channels" | "goals", value: string, max?: number) => {
    const cur = answers[key];
    if (cur.includes(value)) return update({ [key]: cur.filter((v) => v !== value) } as Partial<CheckAnswers>);
    if (max && cur.length >= max) return;
    update({ [key]: [...cur, value] } as Partial<CheckAnswers>);
  };

  const downloadHref = guidePath(niche);
  const onDownload = () => track("guide_download", { ...base, usecase_id: rec.items[0]?.useCaseId });
  const onCalendar = () => track("calendar_click", { ...base, cta_id: `niche_${niche.slug}_check` });

  const chooseIntent = (i: Intent) => { setIntent(i); setResult(null); setErrors({}); requestId.current ??= crypto.randomUUID(); setStep("contact"); };

  const schema = useMemo(() => makeNicheSchema(z, [toManifest(niche)]), [niche]);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!intent || submitting) return;
    requestId.current ??= crypto.randomUUID();
    const input = {
      requestId: requestId.current, nicheSlug: niche.slug, usecaseId: rec.items[0]?.useCaseId, intent,
      answers: { ...answers, system_name: answers.system_name?.trim() || undefined },
      contact: { email: form.email.trim(), name: form.name.trim() || undefined, company: form.company.trim() || undefined, phone: form.pref === "bel" ? form.phone.trim() || undefined : undefined },
      contactPreference: intent === "session_request" ? form.pref : "email" as const,
      marketingOptIn: form.marketing, honeypot: form.honeypot,
    };
    const parsed = schema.safeParse(buildBody(input));
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] === "contact" ? String(issue.path[1]) : String(issue.path[0]);
        errs[key] ??= issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);
    const r = await submitNicheRequest(input);
    setSubmitting(false);
    setResult(r);
    if (r.state === "received") {
      track(intent === "guide_email" ? "guide_request_success" : "session_request_success", { ...base, usecase_id: input.usecaseId });
      setStep("done");
    } else {
      track("form_submit_error", { ...base, cta_id: intent });
    }
  };

  const canNext =
    step === "channels" ? answers.channels.length > 0 :
    step === "pain" ? answers.pain.length > 0 :
    step === "frequency" ? !!answers.frequency :
    step === "system" ? !!answers.system :
    step === "goals" ? answers.goals.length > 0 : true;

  const q = niche.questions;
  const title =
    step === "channels" ? q.channels.title :
    step === "pain" ? q.pain.title :
    step === "frequency" ? q.frequency.title :
    step === "system" ? q.system.title :
    step === "goals" ? q.goals.title :
    step === "results" ? (rec.tentative ? L.resultsTitleTentative : L.resultsTitle) :
    step === "contact" ? (intent === "session_request" ? L.optSession : L.optGuide) :
    result?.state === "received" && result.duplicate ? L.successGuideTitle : intent === "session_request" ? L.successSessionTitle : L.successGuideTitle;

  return (
    <section id="check" data-tone="dark" className="nx-panel nx-dark nx-section scroll-mt-24">
      <div className="nx-gutter grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="lg:sticky lg:top-[120px] lg:self-start">
          <SectionHead dark eyebrow={nicheLabels.checkEyebrow} title={nicheLabels.checkTitle} intro={nicheLabels.checkIntro} className="lg:flex-col lg:items-start" />
        </div>

        <Reveal className="rounded-tile bg-white p-6 text-nx-ink sm:p-9" data-tone="light">
          {/* Voortgang */}
          <div className="flex items-center justify-between gap-4">
            <p className="nx-label text-nx-body">{L.progress(stepNo, TOTAL)}</p>
            {step !== "channels" && step !== "done" && (
              <button type="button" onClick={goBack} className="inline-flex items-center gap-1.5 text-[14px] text-nx-body underline-offset-4 hover:underline"><ArrowLeft aria-hidden className="h-4 w-4" />{L.back}</button>
            )}
          </div>
          <div className="mt-3 h-1.5 rounded-full bg-nx-grey" role="progressbar" aria-valuemin={1} aria-valuemax={TOTAL} aria-valuenow={stepNo} aria-label={L.progress(stepNo, TOTAL)}>
            <div className="h-full rounded-full bg-nx-blue transition-[width] duration-600 ease-nx" style={{ width: `${(stepNo / TOTAL) * 100}%` }} />
          </div>

          <h3 ref={headingRef} tabIndex={-1} className="nx-h4 mt-8 outline-none">{title}</h3>

          {/* 1. Kanalen */}
          {step === "channels" && (
            <fieldset className="mt-5">
              <legend className="text-[14.5px] text-nx-body">{q.channels.help}</legend>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {q.channels.options.map((o) => <Choice key={o.value} type="checkbox" name="channels" checked={answers.channels.includes(o.value)} onChange={() => toggle("channels", o.value)} label={o.label} />)}
              </div>
            </fieldset>
          )}

          {/* 2. Proces */}
          {step === "pain" && (
            <fieldset className="mt-5">
              <legend className="text-[14.5px] text-nx-body">{touchedPain && preselect && answers.pain.includes(preselect) ? L.painPreselected : q.pain.help}</legend>
              <div className="mt-4 grid gap-2">
                {niche.useCases.map((u) => <Choice key={u.id} type="checkbox" name="pain" checked={answers.pain.includes(u.id)} onChange={() => togglePain(u.id)} label={u.title} />)}
                <Choice type="checkbox" name="pain" checked={answers.pain.includes("unknown")} onChange={() => togglePain("unknown")} label={L.unknown} />
              </div>
            </fieldset>
          )}

          {/* 3. Frequentie */}
          {step === "frequency" && (
            <fieldset className="mt-5">
              <legend className="sr-only">{q.frequency.title}</legend>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {frequencyOptionsFor(niche).map((o) => <Choice key={o.value} type="radio" name="frequency" checked={answers.frequency === o.value} onChange={() => update({ frequency: o.value })} label={o.label} />)}
              </div>
            </fieldset>
          )}

          {/* 4. Software en toegang */}
          {step === "system" && (
            <div className="mt-5 space-y-6">
              <fieldset>
                <legend className="sr-only">{q.system.title}</legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {q.system.options.map((o) => <Choice key={o.value} type="radio" name="system" checked={answers.system === o.value} onChange={() => update({ system: o.value })} label={o.label} />)}
                </div>
              </fieldset>
              <div>
                <label htmlFor={`${niche.slug}-system-name`} className="mb-1.5 block text-[14px] font-medium">{L.systemName}</label>
                <input id={`${niche.slug}-system-name`} maxLength={80} autoComplete="off" className={field} value={answers.system_name ?? ""} onChange={(e) => update({ system_name: e.target.value })} aria-describedby={`${niche.slug}-system-help`} />
                <p id={`${niche.slug}-system-help`} className="mt-1.5 text-[13px] text-nx-body">{L.systemNameHelp}</p>
              </div>
              <fieldset>
                <legend className="text-[14px] font-medium">{L.access}</legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {accessOptions.map((o) => <Choice key={o.value} type="radio" name="access" checked={answers.access === o.value} onChange={() => update({ access: o.value })} label={o.label} />)}
                </div>
              </fieldset>
            </div>
          )}

          {/* 5. Doelen */}
          {step === "goals" && (
            <fieldset className="mt-5">
              <legend className="text-[14.5px] text-nx-body">{q.goals.help}</legend>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {q.goals.options.map((o) => (
                  <Choice key={o.value} type="checkbox" name="goals" checked={answers.goals.includes(o.value)} disabled={!answers.goals.includes(o.value) && answers.goals.length >= 2} onChange={() => toggle("goals", o.value, 2)} label={o.label} />
                ))}
              </div>
              {answers.goals.length >= 2 && <p className="mt-3 text-[13.5px] text-nx-body" role="status">{L.maxTwo}</p>}
            </fieldset>
          )}

          {QUESTION_STEPS.includes(step) && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button type="button" className="nx-btn" data-variant="blue" disabled={!canNext} aria-disabled={!canNext} onClick={goNext}>{step === "goals" ? L.showResults : L.next}</button>
              {!canNext && <p className="text-[13.5px] text-nx-body">{L.required}</p>}
            </div>
          )}

          {/* Resultaat: drie aanbevelingen, zonder gegevens */}
          {step === "results" && (
            <div>
              <p className="mt-3 text-[15px] leading-[1.6] text-nx-body">{rec.tentative ? L.resultsIntroTentative : L.resultsIntro}</p>
              <ol className="mt-6 space-y-3" data-recommendations>
                {rec.items.map((r, i) => {
                  const uc = ucById(r.useCaseId);
                  return (
                    <li key={r.useCaseId} data-usecase={r.useCaseId} className="rounded-2xl bg-nx-grey p-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-[18px] font-medium tracking-[-0.02em]"><span className="nx-label mr-2 text-nx-orange">{i + 1}</span>{uc.title}</h4>
                        <span className={cn("rounded-full px-2.5 py-1 text-[12.5px] font-medium", r.fit === "likely" ? "bg-nx-ink text-white" : "bg-white text-nx-ink ring-1 ring-[var(--nx-line)]")}>{L.fit[r.fit]}</span>
                      </div>
                      <dl className="mt-3 grid gap-2 text-[14.5px] leading-[1.5] sm:grid-cols-2">
                        <div className="sm:col-span-2"><dt className="font-medium">{L.why}</dt><dd className="text-nx-body">{whyText(niche, uc, r.reasons)}</dd></div>
                        <div><dt className="font-medium">{L.needs}</dt><dd className="text-nx-body">{uc.requiredInputs.join("; ")}</dd></div>
                        <div><dt className="font-medium">{L.decides}</dt><dd className="text-nx-body">{uc.humanDecision}</dd></div>
                        <div className="sm:col-span-2"><dt className="font-medium">{L.measure}</dt><dd className="text-nx-body">{uc.metrics.join(" · ")}</dd></div>
                      </dl>
                    </li>
                  );
                })}
              </ol>

              <h4 className="mt-10 text-[19px] font-medium tracking-[-0.02em]">{L.nextTitle}</h4>
              <p className="mt-1.5 text-[14.5px] text-nx-body">{L.nextIntro}</p>
              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                <a href={downloadHref} download onClick={onDownload} className="group rounded-2xl p-5 ring-1 ring-[var(--nx-line)] transition-colors hover:bg-nx-grey">
                  <Download aria-hidden className="h-5 w-5 text-nx-blue" /><span className="mt-3 block font-medium">{L.optDownload}</span><span className="mt-1 block text-[13.5px] text-nx-body">{L.optDownloadBody}</span>
                </a>
                <button type="button" onClick={() => chooseIntent("guide_email")} className="rounded-2xl p-5 text-left ring-1 ring-[var(--nx-line)] transition-colors hover:bg-nx-grey">
                  <Mail aria-hidden className="h-5 w-5 text-nx-blue" /><span className="mt-3 block font-medium">{L.optGuide}</span><span className="mt-1 block text-[13.5px] text-nx-body">{L.optGuideBody}</span>
                </button>
                <button type="button" onClick={() => chooseIntent("session_request")} className="rounded-2xl bg-nx-ink p-5 text-left text-white transition-colors hover:bg-black">
                  <CalendarDays aria-hidden className="h-5 w-5 text-nx-blue" /><span className="mt-3 block font-medium">{L.optSession}</span><span className="mt-1 block text-[13.5px] text-white/70">{L.optSessionBody}</span>
                </button>
              </div>
              <button type="button" onClick={restart} className="mt-6 text-[14px] text-nx-body underline underline-offset-4">{L.restart}</button>
            </div>
          )}

          {/* Aanvraag: alleen wat nodig is */}
          {step === "contact" && intent && (
            <form onSubmit={submit} noValidate className="mt-6 space-y-5">
              <div className="rounded-2xl bg-nx-grey p-4 text-[14px] text-nx-body">
                <p className="font-medium text-nx-ink">{L.summary}</p>
                <ol className="mt-1.5 list-decimal pl-5">{rec.items.map((r) => <li key={r.useCaseId}>{ucById(r.useCaseId).title}</li>)}</ol>
              </div>
              <div className="absolute left-[-9999px]" aria-hidden="true">
                <label htmlFor={`${niche.slug}-website`}>Website</label>
                <input id={`${niche.slug}-website`} tabIndex={-1} autoComplete="off" value={form.honeypot} onChange={(e) => setForm({ ...form, honeypot: e.target.value })} />
              </div>
              <TextField id="email" label={intent === "session_request" ? L.businessEmail : L.email} type="email" autoComplete="email" value={form.email} error={errors.email} onChange={(v) => setForm({ ...form, email: v })} niche={niche.slug} />
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField id="name" label={L.name} optional={intent === "guide_email"} autoComplete="name" value={form.name} error={errors.name} onChange={(v) => setForm({ ...form, name: v })} niche={niche.slug} />
                <TextField id="company" label={L.company} optional={intent === "guide_email"} autoComplete="organization" value={form.company} error={errors.company} onChange={(v) => setForm({ ...form, company: v })} niche={niche.slug} />
              </div>
              {intent === "session_request" && (
                <fieldset>
                  <legend className="mb-1.5 block text-[14px] font-medium">{L.preference}</legend>
                  <div className="flex flex-wrap gap-2">
                    {(["email", "bel"] as const).map((p) => <Choice key={p} type="radio" name="pref" checked={form.pref === p} onChange={() => setForm({ ...form, pref: p })} label={p === "email" ? L.prefEmail : L.prefCall} compact />)}
                  </div>
                </fieldset>
              )}
              {intent === "session_request" && form.pref === "bel" && (
                <TextField id="phone" label={L.phone} type="tel" autoComplete="tel" value={form.phone} error={errors.phone} onChange={(v) => setForm({ ...form, phone: v })} niche={niche.slug} />
              )}
              <label className="flex items-start gap-3 text-[14px] leading-[1.5] text-nx-body">
                <input type="checkbox" checked={form.marketing} onChange={(e) => setForm({ ...form, marketing: e.target.checked })} className="mt-1 h-4 w-4 flex-none accent-[#0e0e0e]" />
                <span>{L.marketing} {L.optional}</span>
              </label>
              <p className="text-[13.5px] text-nx-body">{L.privacy} <Link to="/privacy" className="underline underline-offset-4">{L.privacyLink}</Link></p>

              {result && result.state !== "received" && (
                <div role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[14.5px] text-red-800">
                  <p className="font-medium">{L.errorTitle}</p>
                  <p className="mt-1">{result.state === "rate_limited" ? L.rateLimited : L.error} <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a></p>
                </div>
              )}

              <div className="flex flex-wrap gap-2.5">
                <button type="submit" className="nx-btn" data-variant="blue" disabled={submitting}>{submitting ? L.submitting : result && result.state !== "received" ? L.retry : intent === "session_request" ? L.submitSession : L.submitGuide}</button>
                <a href={downloadHref} download onClick={onDownload} className="nx-btn" data-variant="outline"><Download aria-hidden className="h-4 w-4" />{L.optDownload}</a>
              </div>
            </form>
          )}

          {/* Bevestiging: alleen na een echte opslag */}
          {step === "done" && result?.state === "received" && (
            <div className="mt-5 space-y-5" role="status">
              <p className="flex gap-2.5 text-[15.5px] leading-[1.6]"><Check aria-hidden className="mt-1 h-4 w-4 flex-none text-nx-blue" strokeWidth={3} />
                {result.duplicate ? L.duplicate : intent === "session_request" ? L.successSession : result.mail === "testmode" ? L.successGuideTestmode : L.successGuide}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {intent === "session_request" && contact.calendarUrl && (
                  <a href={contact.calendarUrl} target="_blank" rel="noopener" onClick={onCalendar} className="nx-btn" data-variant="blue"><CalendarDays aria-hidden className="h-4 w-4" />{L.calendar}</a>
                )}
                <a href={downloadHref} download onClick={onDownload} className="nx-btn" data-variant={intent === "session_request" ? "outline" : "blue"}><Download aria-hidden className="h-4 w-4" />{L.optDownload}</a>
              </div>
              <button type="button" onClick={restart} className="text-[14px] text-nx-body underline underline-offset-4">{L.restart}</button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function Choice({ type, name, checked, onChange, label, disabled, compact }: { type: "radio" | "checkbox"; name: string; checked: boolean; onChange: () => void; label: string; disabled?: boolean; compact?: boolean }) {
  return (
    <label className={cn("flex cursor-pointer items-center gap-3 rounded-2xl px-4 text-[15.5px] ring-1 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-nx-blue", compact ? "py-2.5" : "py-3.5", checked ? "bg-nx-ink text-white ring-nx-ink" : "bg-white ring-[var(--nx-line)] hover:bg-nx-grey", disabled && "cursor-not-allowed opacity-50")}>
      <input type={type} name={name} checked={checked} onChange={onChange} disabled={disabled} className="sr-only" />
      <span aria-hidden className={cn("flex h-5 w-5 flex-none items-center justify-center ring-1", type === "radio" ? "rounded-full" : "rounded-md", checked ? "bg-white ring-white" : "ring-[var(--nx-line)]")}>
        {checked && (type === "radio" ? <span className="h-2 w-2 rounded-full bg-nx-ink" /> : <Check className="h-3.5 w-3.5 text-nx-ink" strokeWidth={3} />)}
      </span>
      {label}
    </label>
  );
}

function TextField({ id, label, value, onChange, error, type = "text", autoComplete, optional, niche }: { id: string; label: string; value: string; onChange: (v: string) => void; error?: string; type?: string; autoComplete?: string; optional?: boolean; niche: string }) {
  const fid = `${niche}-${id}`;
  return (
    <div>
      <label htmlFor={fid} className="mb-1.5 block text-[14px] font-medium">{label} {optional && <span className="font-normal text-nx-body">{L.optional}</span>}</label>
      <input id={fid} type={type} autoComplete={autoComplete} value={value} onChange={(e) => onChange(e.target.value)} className={cn(field, error && "border-red-600")} aria-invalid={!!error} aria-describedby={error ? `${fid}-err` : undefined} />
      {error && <p id={`${fid}-err`} className="mt-1 text-[13px] text-red-700">{error}</p>}
    </div>
  );
}
