import { useEffect, useMemo, useRef, useState } from "react";
import { roiCalculator as t, roiCalculatorPath } from "@/content/tools";
import { calculatorSchema } from "@/content/schema";
import { formatEuro } from "@/content/pricing";
import { home } from "@/content/pages";
import { ctaLabels } from "@/content/site";
import { checkHref } from "@/lib/cta";
import { track } from "@/lib/track";
import { Seo } from "@/components/site/Seo";
import { Layout, PageHero, Button, Reveal, SectionHead, ChatFaq, ClosingBurst, TextLink } from "@/components/nx";

type Values = typeof t.defaults;
type Key = keyof Values;
const LIMITS: Record<Key, [number, number]> = {
  perWeek: [0, 100000], minutes: [0, 600], people: [1, 1000], weeks: [1, 52], hourlyCost: [0, 1000],
  share: [0, 100], hardShare: [0, 100], setup: [0, 10000000], monthly: [0, 1000000],
};
const clamp = (k: Key, v: number) => Math.min(LIMITS[k][1], Math.max(LIMITS[k][0], Number.isFinite(v) ? v : 0));
const num = (n: number, digits = 0) => n.toLocaleString("nl-NL", { maximumFractionDigits: digits, minimumFractionDigits: 0 });

/** De rekensom, los van de weergave. Alle bedragen exclusief btw, zoals ingevuld. */
function calculateRoi(v: Values) {
  const hoursNow = (v.perWeek * v.minutes) / 60 * v.weeks;
  const hoursFreed = hoursNow * (v.share / 100);
  const capacity = hoursFreed * v.hourlyCost;
  const hard = capacity * (v.hardShare / 100);
  const costYear = v.setup + 12 * v.monthly;
  const payback = (value: number) => {
    const perMonth = value / 12 - v.monthly;
    return perMonth > 0 ? v.setup / perMonth : null;
  };
  return {
    hoursNow, hoursFreed, hoursFreedPerWeek: hoursFreed / v.weeks, perPersonPerWeek: hoursFreed / v.weeks / v.people,
    capacity, hard, costYear, net: capacity - costYear, paybackCapacity: payback(capacity), paybackHard: v.hardShare > 0 ? payback(hard) : undefined,
  };
}

function NumberField({ id, label, hint, value, onChange, prefix, suffix, step = 1 }: {
  id: Key; label: string; hint: string; value: number; onChange: (k: Key, v: number) => void; prefix?: string; suffix?: string; step?: number;
}) {
  return (
    <div>
      <label htmlFor={`roi-${id}`} className="block text-[16px] font-medium tracking-[-0.01em]">{label}</label>
      <div className="mt-2 flex items-center gap-2 rounded-[14px] bg-white px-4 ring-1 ring-[var(--nx-line)] focus-within:ring-2 focus-within:ring-nx-blue">
        {prefix && <span aria-hidden className="text-nx-body">{prefix}</span>}
        <input id={`roi-${id}`} type="number" inputMode="decimal" min={LIMITS[id][0]} max={LIMITS[id][1]} step={step} value={Number.isFinite(value) ? value : ""}
          onChange={(e) => onChange(id, e.target.value === "" ? 0 : Number(e.target.value))} aria-describedby={`roi-${id}-hint`}
          className="h-12 w-full min-w-0 bg-transparent text-[17px] tabular-nums outline-none" />
        {suffix && <span aria-hidden className="flex-none text-[14.5px] text-nx-body">{suffix}</span>}
      </div>
      <p id={`roi-${id}-hint`} className="mt-2 text-[14.5px] leading-[1.45] text-nx-body">{hint}</p>
    </div>
  );
}

function RangeField({ id, label, hint, value, onChange }: { id: Key; label: string; hint: string; value: number; onChange: (k: Key, v: number) => void }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={`roi-${id}`} className="block text-[16px] font-medium tracking-[-0.01em]">{label}</label>
        <output htmlFor={`roi-${id}`} className="flex-none text-[17px] font-medium tabular-nums">{value}%</output>
      </div>
      <input id={`roi-${id}`} type="range" min={0} max={100} step={5} value={value} onChange={(e) => onChange(id, Number(e.target.value))}
        aria-describedby={`roi-${id}-hint`} className="mt-3 h-2 w-full cursor-pointer accent-[#3a7af2]" />
      <p id={`roi-${id}-hint`} className="mt-2 text-[14.5px] leading-[1.45] text-nx-body">{hint}</p>
    </div>
  );
}

function Stat({ label, value, hint, big }: { label: string; value: string; hint?: string; big?: boolean }) {
  return (
    <div className="border-t border-white/15 py-5 first:border-t-0 first:pt-0">
      <p className="nx-label text-white/60">{label}</p>
      <p className={big ? "mt-2 text-[clamp(34px,3.6vw,52px)] font-medium leading-none tracking-[-0.04em] tabular-nums" : "mt-2 text-[clamp(22px,2vw,28px)] font-medium tracking-[-0.03em] tabular-nums"}>{value}</p>
      {hint && <p className="mt-2 text-[14.5px] leading-[1.45] text-white/65">{hint}</p>}
    </div>
  );
}

/** /ai-roi-calculator: rekent in de browser, toont het resultaat direct en vraagt nergens om contactgegevens. */
export default function RoiCalculator() {
  const [v, setV] = useState<Values>(t.defaults);
  const [copied, setCopied] = useState(false);
  const started = useRef(false);
  const shown = useRef(false);

  // Een gedeelde link vult de velden vooraf in. Pas na het laden, zodat de prerender en de eerste render gelijk zijn.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const next = { ...t.defaults };
    let any = false;
    for (const k of Object.keys(next) as Key[]) {
      const raw = q.get(k);
      if (raw !== null && raw !== "" && Number.isFinite(Number(raw))) { next[k] = clamp(k, Number(raw)); any = true; }
    }
    if (any) setV(next);
  }, []);

  const r = useMemo(() => calculateRoi(v), [v]);
  const set = (k: Key, value: number) => {
    setV((old) => ({ ...old, [k]: clamp(k, value) }));
    if (!started.current) { started.current = true; track("calculator_start", { page_type: "tool" }); }
    if (!shown.current) { shown.current = true; setTimeout(() => track("calculator_result", { page_type: "tool" }), 1500); }
  };
  const copy = async () => {
    const q = new URLSearchParams(Object.entries(v).map(([k, val]) => [k, String(val)]));
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${roiCalculatorPath}?${q}`);
      setCopied(true); setTimeout(() => setCopied(false), 2500);
      track("cta_click", { cta_id: "roi_calculator_copy", page_type: "tool" });
    } catch { /* klembord niet beschikbaar */ }
  };
  const months = (m: number | null | undefined) => m == null ? t.results.never : `${num(Math.max(1, Math.ceil(m)))} ${Math.ceil(m) <= 1 ? t.results.month : t.results.months}`;
  const I = t.inputs;
  const R = t.results;

  return (
    <Layout>
      <Seo title={t.seoTitle} description={t.seoDescription} path={roiCalculatorPath} schema={calculatorSchema("AI ROI-calculator", t.seoDescription, roiCalculatorPath)} />
      <PageHero compact eyebrow={t.eyebrow} title={t.title} intro={t.intro}
        actions={<Button to="#calculator" variant="blue" arrow={false}>{R.title}</Button>} />

      <section id="calculator" data-tone="light" className="nx-section scroll-mt-24">
        <div className="nx-gutter grid gap-[10px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <form className="rounded-tile bg-nx-grey p-[clamp(24px,3vw,44px)]" onSubmit={(e) => e.preventDefault()} noValidate>
            <fieldset>
              <legend className="nx-label text-nx-orange">{I.groupWork}</legend>
              <div className="mt-6 grid gap-7 sm:grid-cols-2">
                <NumberField id="perWeek" {...I.perWeek} value={v.perWeek} onChange={set} />
                <NumberField id="minutes" {...I.minutes} value={v.minutes} onChange={set} suffix="min" />
                <NumberField id="people" {...I.people} value={v.people} onChange={set} />
                <NumberField id="weeks" {...I.weeks} value={v.weeks} onChange={set} />
                <NumberField id="hourlyCost" {...I.hourlyCost} value={v.hourlyCost} onChange={set} prefix="€" suffix="per uur" />
              </div>
            </fieldset>
            <fieldset className="mt-10 border-t border-[var(--nx-line)] pt-8">
              <legend className="nx-label float-left mb-6 w-full text-nx-orange">{I.groupEffect}</legend>
              <div className="clear-both grid gap-8">
                <RangeField id="share" {...I.share} value={v.share} onChange={set} />
                <RangeField id="hardShare" {...I.hardShare} value={v.hardShare} onChange={set} />
              </div>
            </fieldset>
            <fieldset className="mt-10 border-t border-[var(--nx-line)] pt-8">
              <legend className="nx-label float-left mb-6 w-full text-nx-orange">{I.groupCost}</legend>
              <div className="clear-both grid gap-7 sm:grid-cols-2">
                <NumberField id="setup" {...I.setup} value={v.setup} onChange={set} prefix="€" step={50} />
                <NumberField id="monthly" {...I.monthly} value={v.monthly} onChange={set} prefix="€" suffix="per maand" step={5} />
              </div>
            </fieldset>
          </form>

          <div className="lg:sticky lg:top-[96px] lg:self-start">
            <div className="rounded-tile bg-nx-ink p-[clamp(24px,3vw,44px)] text-white" data-tone="dark" role="region" aria-live="polite" aria-label={R.title}>
              <h2 className="nx-label text-nx-orange">{R.title}</h2>
              <div className="mt-6">
                <Stat big label={R.hoursFreed} value={`${num(r.hoursFreed)} ${R.hours}`} hint={`${num(r.hoursFreedPerWeek, 1)} ${R.hours} ${R.perWeek} · ${num(r.perPersonPerWeek, 1)} ${R.hours} ${R.perPerson} · ${R.hoursNow}: ${num(r.hoursNow)}`} />
                <Stat label={R.capacity} value={formatEuro(r.capacity)} hint={R.capacityHint} />
                <Stat label={R.hard} value={v.hardShare > 0 ? formatEuro(r.hard) : "–"} hint={v.hardShare > 0 ? R.hardHint : R.hardNone} />
                <Stat label={R.costYear} value={formatEuro(r.costYear)} hint={R.costYearHint} />
                <Stat label={R.net} value={`${r.net < 0 ? "−" : ""}${formatEuro(Math.abs(r.net))}`} />
                <Stat label={`${R.payback} (${R.paybackCapacity})`} value={months(r.paybackCapacity)} hint={r.paybackCapacity == null ? R.neverHint : undefined} />
                {r.paybackHard !== undefined && <Stat label={`${R.payback} (${R.paybackHard})`} value={months(r.paybackHard)} />}
              </div>
              <p className="mt-4 border-t border-white/15 pt-5 text-[14px] leading-[1.5] text-white/65">{R.disclaimer}</p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <Button onClick={copy} variant="light" arrow={false} type="button">{copied ? t.actions.copied : t.actions.copy}</Button>
                <Button onClick={() => setV(t.defaults)} variant="outline-dark" arrow={false} type="button">{t.actions.reset}</Button>
              </div>
            </div>
            <div className="mt-[10px] rounded-tile bg-nx-grey p-[clamp(24px,3vw,36px)]">
              <h2 className="nx-h4">{t.actions.ctaTitle}</h2>
              <p className="mt-3 text-[16px] leading-[1.55] text-nx-body">{t.actions.ctaBody}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Button to={checkHref({ source: "roi_calculator" })} ctaId="roi_calculator" variant="blue">{ctaLabels.primary}</Button>
                <TextLink to="/kennisbank/roi-van-ai-berekenen">{t.actions.article}</TextLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section data-tone="light" className="nx-panel nx-grey nx-section">
        <div className="nx-gutter">
          <SectionHead eyebrow={t.explain.eyebrow} title={t.explain.title} intro={t.explain.intro} />
          <ul className="mt-12 grid gap-[10px] md:grid-cols-3">
            {t.explain.items.map((it, i) => (
              <Reveal as="li" key={it.title} delay={i * 0.06} className="rounded-tile bg-white p-7">
                <p className="nx-label text-nx-orange">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="nx-h4 mt-6">{it.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.55] text-nx-body">{it.body}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-[10px] rounded-tile bg-white p-7">
            <h3 className="nx-h4">{t.explain.formulaTitle}</h3>
            <ul className="mt-5 space-y-2.5 font-mono text-[14.5px] leading-[1.5] text-nx-body">{t.explain.formulas.map((f) => <li key={f}>{f}</li>)}</ul>
          </Reveal>
        </div>
      </section>

      <ChatFaq eyebrow="Vragen" title="Vragen over de calculator." ids={[]} extra={t.faqs} />
      <ClosingBurst title={t.closingTitle} body={home.closing.body} source="roi_calculator_closing" />
    </Layout>
  );
}
