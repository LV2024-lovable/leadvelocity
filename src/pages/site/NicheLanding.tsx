import { useCallback, useMemo, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Check, Minus, QrCode } from "lucide-react";
import { landingBySlug, nichePath, type NicheLanding as Landing } from "@/content/niches";
import { contact } from "@/content/site";
import { submitNicheRequest, type SubmitResult } from "@/lib/niches/submission";
import { scrollToTarget } from "@/hooks/useSmoothScroll";
import { track } from "@/lib/track";
import { Seo } from "@/components/site/Seo";
import { Button, ChatFaq, Layout, Reveal, SplitHeading, Steps, Tag } from "@/components/nx";

/**
 * /automatisering/<slug> voor een korte campagnelanding (restaurantlanding 2027-01-01). Inhoud uit
 * src/content/niches/<slug>.ts. Volgorde: hero → drie stappen → rekenvoorbeeld → wel/niet → vragen → terugbelformulier.
 * Noindex; het formulier gaat als terugbelverzoek naar niche-intake.
 */
export default function NicheLanding({ slug }: { slug: string }) {
  const l = landingBySlug(slug)!;
  const toForm = useCallback(() => {
    const el = document.getElementById("aanvragen");
    if (el) scrollToTarget(el);
    el?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
  }, []);

  return (
    <Layout>
      <Seo title={l.seo.title} description={l.seo.description} path={nichePath(l.slug)} noindex />
      <Hero l={l} onCta={toForm} />
      <Steps eyebrow={l.steps.eyebrow} title={l.steps.title} items={l.steps.items} freeCount={0} />
      <Calculator l={l} />
      <Scope l={l} />
      <ChatFaq eyebrow={l.faq.eyebrow} title={l.faq.title} ids={[]} extra={l.faq.items} />
      <CallbackForm l={l} />
    </Layout>
  );
}

function Hero({ l, onCta }: { l: Landing; onCta: () => void }) {
  const v = l.hero.visual;
  return (
    <section data-tone="dark" className="nx-hero nx-panel nx-dark relative isolate">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_70%_at_85%_25%,rgba(58,122,242,0.22),transparent_70%)]" />
      <div className="nx-gutter relative grid gap-12 pb-[clamp(40px,5vw,64px)] pt-[130px] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-16 lg:pt-[150px]">
        <div className="max-w-[820px]">
          <Reveal><Tag tone="light">{l.hero.eyebrow}</Tag></Reveal>
          <SplitHeading as="h1" text={l.hero.title} className="nx-h1 mt-7 [hyphens:auto] [overflow-wrap:anywhere] sm:[hyphens:manual] lg:text-[clamp(44px,4.6vw,76px)]" delay={0.1} />
          <Reveal delay={0.4}><p className="nx-lead mt-7 max-w-[620px] text-white/75">{l.hero.subtitle}</p></Reveal>
          <Reveal delay={0.5}>
            <div className="mt-9">
              <Button variant="blue" onClick={onCta} ctaId={`landing_${l.slug}_hero`} trackParams={{ niche_slug: l.nicheSlug }}>{l.hero.cta}</Button>
            </div>
            <p className="mt-5 max-w-[520px] text-[15px] leading-[1.5] text-white/75">{l.hero.ctaNote}</p>
          </Reveal>
        </div>
        <Reveal delay={0.55} className="w-full max-w-[380px] lg:justify-self-end">
          <figure aria-label={`${v.label}: ${v.message}`}>
            <figcaption className="nx-label mb-3 inline-flex rounded-full bg-nx-orange px-2.5 py-1.5 text-white">{v.label}</figcaption>
            <div aria-hidden className="space-y-3">
              {/* Tafelkaartje met QR (decoratief patroon, scant nergens naartoe) */}
              <div className="flex items-center gap-4 rounded-[18px] bg-white p-4 text-nx-ink shadow-[0_30px_60px_-40px_rgba(0,0,0,.8)]">
                <FakeQr className="h-20 w-20 flex-none" />
                <div>
                  <p className="text-[16px] font-medium leading-tight tracking-[-0.02em]">{v.cardTitle}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-[13.5px] text-nx-body"><QrCode className="h-3.5 w-3.5" />{v.cardBody}</p>
                </div>
              </div>
              {/* Bericht zoals de gast het ontvangt */}
              <div className="rounded-[18px] bg-[#0b141a] p-4">
                <p className="text-[12.5px] font-medium text-[#25d366]">{v.chatName}</p>
                <p className="mt-2 max-w-[300px] rounded-[14px] rounded-tl-[4px] bg-[#1f2c34] px-3.5 py-2.5 text-[15px] leading-[1.45] text-white">{v.message}</p>
              </div>
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

/** Vast, deterministisch QR-achtig patroon: herkenbaar als QR, maar geen echte code. */
function FakeQr({ className }: { className?: string }) {
  const n = 21;
  const cells = useMemo(() => {
    const out: [number, number][] = [];
    let seed = 7;
    const finder = (x: number, y: number) => [[0, 0], [n - 7, 0], [0, n - 7]].some(([fx, fy]) => x >= fx - 1 && x < fx + 8 && y >= fy - 1 && y < fy + 8);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      seed = (seed * 9301 + 49297) % 233280;
      if (!finder(x, y) && seed / 233280 > 0.52) out.push([x, y]);
    }
    return out;
  }, []);
  const eye = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={7} height={7} fill="#0e0e0e" />
      <rect x={x + 1} y={y + 1} width={5} height={5} fill="#fff" />
      <rect x={x + 2} y={y + 2} width={3} height={3} fill="#0e0e0e" />
    </g>
  );
  return (
    <svg viewBox={`-1 -1 ${n + 2} ${n + 2}`} className={className} shapeRendering="crispEdges">
      <rect x={-1} y={-1} width={n + 2} height={n + 2} fill="#fff" />
      {cells.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="#0e0e0e" />)}
      {eye(0, 0)}{eye(n - 7, 0)}{eye(0, n - 7)}
    </svg>
  );
}

const euro = new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const num = new Intl.NumberFormat("nl-NL");

function Calculator({ l }: { l: Landing }) {
  const c = l.calculator;
  const [vals, setVals] = useState<Record<string, string>>(() => Object.fromEntries(c.fields.map((f) => [f.key, String(f.value)])));
  const n = (k: string) => { const x = Number(vals[k]?.replace(",", ".")); return Number.isFinite(x) && x > 0 ? x : 0; };
  const result = n("guests") * (n("response") / 100) * n("party") * n("spend");
  const sum = `${num.format(n("guests"))} × ${num.format(n("response"))} op de 100 × ${num.format(n("party"))} × ${euro.format(n("spend"))}`;
  return (
    <section data-tone="light" className="nx-panel nx-grey nx-section">
      <div className="nx-gutter grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <Reveal><Tag>{c.eyebrow}</Tag></Reveal>
          <SplitHeading text={c.title} className="nx-h2 mt-6" />
          <Reveal delay={0.08}><p className="nx-lead mt-6 max-w-[480px] text-nx-body">{c.intro}</p></Reveal>
          <p className="nx-label mt-6 inline-flex rounded-full bg-white px-2.5 py-1.5 text-nx-ink ring-1 ring-[var(--nx-line)]">{c.label}</p>
        </div>
        <Reveal className="rounded-tile bg-white p-[clamp(22px,2.6vw,36px)]">
          <div className="grid gap-4 sm:grid-cols-2">
            {c.fields.map((f) => (
              <div key={f.key}>
                <label htmlFor={`calc-${f.key}`} className="mb-1.5 block text-[14px] font-medium">{f.label}</label>
                <input id={`calc-${f.key}`} type="number" inputMode="decimal" min={f.min} max={f.max} step={f.step} value={vals[f.key]}
                  onChange={(e) => setVals({ ...vals, [f.key]: e.target.value })}
                  className="min-h-[48px] w-full rounded-xl border border-[var(--nx-line)] bg-white px-4 py-3 text-[16px] tabular-nums outline-none transition-colors focus:border-nx-ink" />
              </div>
            ))}
          </div>
          <div className="mt-6 border-t border-[var(--nx-line)] pt-5" aria-live="polite">
            <p className="text-[14px] text-nx-body">{sum}</p>
            <p className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[15px] font-medium">{c.resultLabel}</span>
              <span className="text-[clamp(32px,3.4vw,44px)] font-medium tabular-nums tracking-[-0.04em]">{euro.format(Math.round(result))}</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Scope({ l }: { l: Landing }) {
  const s = l.scope;
  return (
    <section data-tone="light" className="nx-section">
      <div className="nx-gutter">
        <Reveal><Tag>{s.eyebrow}</Tag></Reveal>
        <div className="mt-8 grid gap-[10px] lg:grid-cols-2">
          <Reveal className="rounded-tile bg-nx-grey p-[clamp(26px,3vw,44px)]">
            <h2 className="nx-h3">{s.doTitle}</h2>
            <ul className="mt-6 space-y-3">{s.doItems.map((x) => <li key={x} className="flex gap-3 text-[16.5px]"><Check aria-hidden className="mt-1 h-4 w-4 flex-none text-nx-blue" strokeWidth={3} />{x}</li>)}</ul>
          </Reveal>
          <Reveal delay={0.06} className="rounded-tile bg-nx-ink p-[clamp(26px,3vw,44px)] text-white" data-tone="dark">
            <h2 className="nx-h3">{s.dontTitle}</h2>
            <ul className="mt-6 space-y-3">{s.dontItems.map((x) => <li key={x} className="flex gap-3 text-[16.5px] text-nx-on-dark"><Minus aria-hidden className="mt-1 h-4 w-4 flex-none text-nx-orange" strokeWidth={3} />{x}</li>)}</ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

type Errors = Partial<Record<"name" | "company" | "phone", string>>;

function CallbackForm({ l }: { l: Landing }) {
  const f = l.form;
  const [form, setForm] = useState({ name: "", company: "", phone: "", note: "", honeypot: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const requestId = useRef<string>(crypto.randomUUID());
  const started = useRef(false);
  const base = { niche_slug: l.nicheSlug, cta_id: `landing_${l.slug}` };

  const onStart = () => { if (!started.current) { started.current = true; track("form_start", base); } };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const errs: Errors = {};
    if (form.name.trim().length < 2) errs.name = f.errors.name;
    if (form.company.trim().length < 2) errs.company = f.errors.company;
    if (form.phone.replace(/\D/g, "").length < 8) errs.phone = f.errors.phone;
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`cb-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setSubmitting(true);
    const r = await submitNicheRequest({
      requestId: requestId.current, nicheSlug: l.nicheSlug, intent: "callback",
      contact: { name: form.name.trim(), company: form.company.trim(), phone: form.phone.trim() },
      contactPreference: "bel", marketingOptIn: false, note: form.note.trim() || undefined, honeypot: form.honeypot,
    });
    setSubmitting(false);
    setResult(r);
    track(r.state === "received" ? "form_submit_success" : "form_submit_error", base);
  };

  const done = result?.state === "received";
  const field = "min-h-[48px] w-full rounded-xl border border-[var(--nx-line)] bg-white px-4 py-3 text-[16px] outline-none transition-colors focus:border-nx-ink";
  const input = (key: "name" | "company" | "phone", type: string, autoComplete: string) => (
    <div>
      <label htmlFor={`cb-${key}`} className="mb-1.5 block text-[14px] font-medium">{f.fields[key]}</label>
      <input id={`cb-${key}`} type={type} autoComplete={autoComplete} value={form[key]} onFocus={onStart}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })} className={`${field} ${errors[key] ? "border-red-600" : ""}`}
        aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `cb-${key}-err` : undefined} />
      {errors[key] && <p id={`cb-${key}-err`} className="mt-1 text-[13px] text-red-700">{errors[key]}</p>}
    </div>
  );

  return (
    <section id="aanvragen" data-tone="light" className="nx-panel nx-grey nx-section scroll-mt-24">
      <div className="nx-gutter grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <SplitHeading text={f.title} className="nx-h2 max-w-[560px]" />
          <Reveal delay={0.08}><p className="nx-lead mt-6 max-w-[520px] text-nx-body">{f.line}</p></Reveal>
        </div>
        <Reveal className="rounded-tile bg-white p-[clamp(22px,2.6vw,36px)]">
          {done ? (
            <p role="status" className="flex gap-2.5 text-[16px] leading-[1.6]"><Check aria-hidden className="mt-1 h-4 w-4 flex-none text-nx-blue" strokeWidth={3} />
              {result.mail === "testmode" ? f.successTestmode : f.success}
            </p>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-5">
              <div className="absolute left-[-9999px]" aria-hidden="true">
                <label htmlFor="cb-website">Website</label>
                <input id="cb-website" tabIndex={-1} autoComplete="off" value={form.honeypot} onChange={(e) => setForm({ ...form, honeypot: e.target.value })} />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                {input("name", "text", "name")}
                {input("company", "text", "organization")}
              </div>
              {input("phone", "tel", "tel")}
              <div>
                <label htmlFor="cb-note" className="mb-1.5 block text-[14px] font-medium">{f.fields.note} <span className="font-normal text-nx-body">{f.fields.optional}</span></label>
                <textarea id="cb-note" rows={3} maxLength={300} value={form.note} onFocus={onStart} onChange={(e) => setForm({ ...form, note: e.target.value })} className={`${field} resize-y`} />
              </div>
              <p className="text-[13.5px] text-nx-body">{f.privacy} <Link to="/privacy" className="underline underline-offset-4">{f.privacyLink}</Link></p>
              {result && !done && (
                <div role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[14.5px] text-red-800">
                  {result.state === "rate_limited" ? f.rateLimited : f.error}{" "}
                  <a className="underline" href={contact.phoneHref}>{contact.phone}</a> · <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
              )}
              <button type="submit" className="nx-btn min-h-[48px]" data-variant="blue" disabled={submitting}>{submitting ? f.submitting : f.submit}</button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
