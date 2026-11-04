import { Check, Minus, X } from "lucide-react";
import { aanpakPage as A } from "@/content/pages";
import { managementIncludes } from "@/content/pricing";
import { SiteLayout, Seo, Section, SectionHead, Reveal, Card, SamplePlan, Faq, ClosingCta, CtaLink, ObjectSlot } from "@/components/site";

/**
 * /aanpak (spec 2026-11-04 §5): vier fasen met per fase wat wij en wat jullie doen, daarna het voorbeeldplan (#plan),
 * wat beheer inhoudt (ink-paneel) en de FAQ. Ritme: wit → lichtgrijs → wit → ink → lichtgrijs → slotblok.
 */
export default function Aanpak() {
  return (
    <SiteLayout>
      <Seo title={A.seoTitle} description={A.seoDescription} path="/aanpak" />

      {/* Hero: kop links, de vier stappen als korte keten rechts. */}
      <Section className="pb-12 pt-14 md:pb-16 md:pt-20">
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <SectionHead as="h1" compact eyebrow={A.eyebrow} title={A.h1} intro={A.intro} />
          <Reveal>
            <ol aria-label={A.phasesTitle} className="grid grid-cols-2 gap-3">
              {A.phases.map((p, i) => (
                <li key={p.title} className="flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-float ring-1 ring-black/[0.04]">
                  <span className="flex items-center gap-3 text-[16px] font-semibold tracking-[-0.02em]">
                    <span aria-hidden className="flex h-7 w-7 items-center justify-center rounded-full bg-lv-ink text-[13px] text-white shadow-button">{i + 1}</span>
                    {p.title}
                  </span>
                  {p.free && <span className="rounded-full bg-lv-lime px-2.5 py-0.5 text-[12px] font-medium text-lv-ink">{A.freeLabel}</span>}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      {/* Vier fasen: per fase een brede kaart met wat wij en wat jullie doen, en het beslismoment. */}
      <Section name="fasen" tone="surface">
        <h2 className="sr-only">{A.phasesTitle}</h2>
        <ol className="space-y-5">
          {A.phases.map((p, i) => (
            <li key={p.title} data-phase={i + 1}>
              <Reveal delay={i * 0.04}>
                <Card className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.75fr_1fr_1fr] lg:gap-10">
                  <div>
                    <div className="flex items-center gap-3">
                      <span aria-hidden className="text-[44px] font-medium leading-none tracking-[-0.04em] text-lv-ink/15">{String(i + 1).padStart(2, "0")}</span>
                      {p.free && <span data-free className="rounded-full bg-lv-lime px-3 py-1 text-[13px] font-medium text-lv-ink">{A.freeLabel}</span>}
                    </div>
                    <h3 className="mt-4 text-[26px] font-semibold tracking-[-0.03em]">{p.title}</h3>
                    {p.steps && (
                      <p className="mt-3 flex flex-wrap gap-1.5">
                        {p.steps.map((s) => <span key={s} className="rounded-full bg-lv-surface px-2.5 py-1 text-[12.5px] font-medium text-lv-body ring-1 ring-lv-line">{s}</span>)}
                      </p>
                    )}
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-lv-muted">{A.weLabel}</p>
                    <p className="mt-2 text-[15.5px] leading-relaxed text-lv-ink">{p.we}</p>
                  </div>
                  <div className="rounded-2xl bg-lv-surface p-5">
                    <p className="text-[13px] font-medium text-lv-muted">{A.youLabel}</p>
                    <p className="mt-2 text-[15.5px] leading-relaxed text-lv-body">{p.you}</p>
                    <p className="mt-4 border-t border-lv-line pt-3 text-[14px] text-lv-body">
                      <span className="font-medium text-lv-ink">{A.decisionLabel}:</span> {p.decision}
                    </p>
                  </div>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* Wat staat er in het plan: het voorbeeldplan links, de uitleg rechts (gespiegeld t.o.v. de homepage). */}
      <Section id="plan" name="plan" className="scroll-mt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal className="lg:order-2">
            <SectionHead title={A.planTitle} intro={A.planIntro} />
            <ul className="mt-8 space-y-5">
              {A.planPoints.map((p) => (
                <li key={p.title} className="flex gap-3.5">
                  <span aria-hidden className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lv-ink"><Check className="h-3.5 w-3.5 text-white" strokeWidth={3} /></span>
                  <div>
                    <h3 className="text-[17px] font-semibold tracking-[-0.02em]">{p.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-lv-body">{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-7 text-[15px] font-medium text-lv-ink">{A.planNote}</p>
          </Reveal>
          <Reveal className="lg:order-1"><SamplePlan /></Reveal>
        </div>
      </Section>

      {/* Wat beheer inhoudt: ink-paneel als contrast, met de lijst uit pricing.ts en uitbreiden. */}
      <section data-section="beheer" className="px-4 pb-16 sm:px-6 md:pb-24">
        <Reveal className="mx-auto max-w-6xl">
          <div className="grid gap-10 rounded-[32px] bg-lv-ink px-6 py-12 text-white shadow-float-lg sm:px-10 md:px-14 md:py-16 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <h2 className="text-balance text-[clamp(2rem,4.4vw,3.3rem)] font-medium leading-[1.05] tracking-[-0.03em]">{A.managementTitle}</h2>
              <p className="mt-5 max-w-md text-[16.5px] leading-relaxed text-white/75">{A.managementIntro}</p>
              <p className="mt-6 inline-flex items-center gap-2.5 text-[15px] font-medium">
                <span aria-hidden className="h-2 w-2 rounded-full bg-lv-lime" />{A.managementStart}
              </p>
              <ObjectSlot id="clock" className="mt-8 hidden max-w-[150px] lg:block" />
            </div>
            <div>
              <ul className="divide-y divide-white/15 border-y border-white/15">
                {managementIncludes.map((x) => (
                  <li key={x} className="flex gap-3 py-3.5 text-[15.5px] leading-snug">
                    <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-lv-lime" />{x}
                  </li>
                ))}
              </ul>
              <h3 className="mt-8 text-[19px] font-semibold tracking-[-0.02em]">{A.expandTitle}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/75">{A.expandBody}</p>
              <CtaLink to="/prijzen" ctaId="aanpak-prijzen" variant="text" className="mt-4 text-white">{A.pricingLink}</CtaLink>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Past dit bij jullie: de lezer valt zelf af of door. */}
      <Section name="past">
        <SectionHead title={A.fit.title} intro={A.fit.intro} />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {[
            { label: A.fit.yesLabel, items: A.fit.yes, Icon: Check },
            { label: A.fit.noLabel, items: A.fit.no, Icon: X },
            { label: A.fit.notDoLabel, items: A.fit.notDo, Icon: Minus },
          ].map(({ label, items, Icon }, i) => (
            <Reveal key={label} delay={i * 0.04}>
              <Card float={false} className="h-full p-6 shadow-float sm:p-7">
                <h3 className="text-[19px] font-semibold tracking-[-0.02em]">{label}</h3>
                <ul className="mt-4 space-y-3">
                  {items.map((x) => (
                    <li key={x} className="flex gap-3 text-[15.5px] leading-snug text-lv-body">
                      <Icon aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-lv-ink" />{x}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Vergelijking: de FAQ-argumenten naast elkaar; op mobiel horizontaal scrollen in eigen vlak. */}
      <Section name="vergelijking" tone="surface">
        <SectionHead title={A.compare.title} intro={A.compare.intro} />
        <Reveal className="mt-10">
          <div className="overflow-x-auto rounded-2xl bg-white shadow-float">
            <table className="w-full min-w-[760px] border-collapse text-left text-[15px] leading-snug">
              <thead>
                <tr>
                  <th scope="col" className="p-4 font-medium text-lv-muted"><span className="sr-only">{A.compare.rowLabel}</span></th>
                  {A.compare.columns.map((c, i) => (
                    <th key={c} scope="col" className={`p-4 font-semibold ${i === A.compare.columns.length - 1 ? "bg-lv-lime text-lv-ink" : ""}`}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {A.compare.rows.map((r) => (
                  <tr key={r.label} className="border-t border-lv-line">
                    <th scope="row" className="p-4 font-medium text-lv-ink">{r.label}</th>
                    {r.cells.map((c, i) => (
                      <td key={c} className={`p-4 ${i === r.cells.length - 1 ? "bg-lv-surface font-medium text-lv-ink" : "text-lv-body"}`}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Section>

      <Section name="vragen">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <SectionHead title={A.faqTitle} className="lg:sticky lg:top-28 lg:self-start" />
          <Reveal><Faq ids={A.faqIds} /></Reveal>
        </div>
      </Section>

      <ClosingCta source="aanpak" />
    </SiteLayout>
  );
}
