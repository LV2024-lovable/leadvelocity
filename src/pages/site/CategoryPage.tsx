import { Link } from "react-router-dom";
import { ArrowRight, Check, X } from "lucide-react";
import type { CategoryId } from "@/content/types";
import { categoryById, GENERIC_NOT_FIT } from "@/content/categories";
import { nicheDemoById } from "@/content/demos";
import { home, buildH2For, categoryPricingTitle, categoryFaqTitle, categoryPage } from "@/content/pages";
import { ctaLabels } from "@/content/site";
import { checkHref, demoHref } from "@/lib/cta";
import {
  SiteLayout, Seo, Section, SectionHead, Reveal, CtaLink, DemoStepper, PricingCards, Faq, Eyebrow,
  Card, ClosingCta, SamplePlanTeaser,
} from "@/components/site";

/**
 * Doelgroeppagina (spec 2026-11-04 §5): bereikbaar buiten het menu, noindex via `nicheRoutes`.
 * Bestaande inhoud (hero, situaties, oplossingen, demo, prijzen, FAQ) in de nieuwe stijl, plus het
 * voorbeeldplan en het slotblok. Elke knop geeft `category` mee aan het formulier.
 */
export default function CategoryPage({ id }: { id: CategoryId }) {
  const c = categoryById(id)!;
  const demo = nicheDemoById(c.demoId)!;
  const checkCtx = { category: c.id, process: c.processKey } as const;

  return (
    <SiteLayout>
      <Seo title={c.seoTitle} description={c.seoDescription} path={`/${c.id}`} />

      {/* Hero in twee kolommen: tekst links, de demo van deze doelgroep rechts */}
      <Section className="pt-10 md:pt-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div>
            <Eyebrow>{c.name}</Eyebrow>
            <SectionHead as="h1" compact title={c.h1} intro={c.sub} />
            <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
              <CtaLink to={checkHref({ ...checkCtx, source: `category-${c.id}` })} ctaId={`category-${c.id}-check`} trackParams={{ category: c.id, process: c.processKey }}>{c.primaryCta}</CtaLink>
              <CtaLink to={demoHref(c.demoId, `category-${c.id}`)} ctaId={`category-${c.id}-demo`} variant="secondary">{categoryPage.allExamples}</CtaLink>
            </Reveal>
            <p className="mt-4 text-[13px] leading-relaxed text-lv-muted">{ctaLabels.reassure}</p>
            <p className="mt-5 text-[12.5px] text-lv-muted">{categoryPage.subsegmentsLabel} {c.subsegments.join(" · ")}</p>
          </div>
          <div className="rounded-[32px] bg-lv-surface p-3 sm:p-6 lg:p-8">
            <DemoStepper demo={demo} source={`category-${c.id}-hero`} compact />
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <SectionHead title={home.recognize.h2} />
        <ul data-situations className="mt-10 grid gap-4 md:mt-12 md:grid-cols-3">
          {c.situations.map((s, i) => (
            <li key={s} className="h-full">
              <Reveal delay={i * 0.05} className="h-full">
                <Card className="flex h-full flex-col gap-4 p-6 sm:p-7">
                  <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-full bg-lv-surface text-[13px] font-semibold ring-1 ring-black/[0.05]">{i + 1}</span>
                  <p className="text-[17px] leading-snug tracking-[-0.01em] text-lv-ink">{s}</p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHead title={buildH2For(c.audience)} />
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {c.solutions.map((s) => (
            <li key={s.title} data-solution-card className="h-full">
              <Card className="flex h-full flex-col p-7">
                <h3 className="text-[21px] font-semibold leading-tight tracking-[-0.025em]">{s.title}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-lv-body">{s.line}</p>
                <p className="mt-4 text-[13.5px] text-lv-muted">{categoryPage.decidesLabel} {s.decides.charAt(0).toLowerCase() + s.decides.slice(1)}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* De volledige demo staat al in de hero. Hier de stappen als strook. */}
      <Section id="demo" tone="surface">
        <SectionHead title={categoryPage.flowTitle} intro={categoryPage.flowIntro} />
        <ol data-example-flow aria-label={categoryPage.flowLabel} className="mt-10 grid content-start gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {c.exampleFlow.map((s, i) => (
            <li key={s} className="flex items-baseline gap-3 rounded-[18px] bg-white px-4 py-3.5 text-[15px] leading-snug shadow-button-light ring-1 ring-black/[0.04]">
              <span className="text-[12px] font-medium text-lv-muted">{String(i + 1).padStart(2, "0")}</span>{s}
            </li>
          ))}
        </ol>
        <Link data-examples-link to={demoHref(c.demoId, `category-${c.id}-examples`)} className="group mt-8 inline-flex items-center gap-1.5 text-[15px] font-medium underline-offset-4 hover:underline">
          {categoryPage.examplesLink} <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </Section>

      <SamplePlanTeaser tone="bg" />

      <Section tone="surface">
        <SectionHead title={categoryPricingTitle} />
        <div className="mt-12"><PricingCards source={`category-${c.id}`} category={c.id} /></div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <Card float={false} className="p-8 shadow-float">
            <Eyebrow>{categoryPage.fitLabel}</Eyebrow>
            <ul className="space-y-3 text-[15.5px]">{c.fit.map((x) => <li key={x} className="flex gap-3"><Check aria-hidden className="mt-1 h-4 w-4 shrink-0" />{x}</li>)}</ul>
            <Eyebrow className="mt-8">{categoryPage.measuresLabel}</Eyebrow>
            <ul className="space-y-2 text-[15px] text-lv-body">{c.measures.map((x) => <li key={x}>— {x}</li>)}</ul>
          </Card>
          <div className="rounded-card p-8 ring-1 ring-lv-line">
            <Eyebrow>{categoryPage.notFitLabel}</Eyebrow>
            <ul className="space-y-3 text-[15.5px] text-lv-body">{[...c.limits, ...GENERIC_NOT_FIT].map((x) => <li key={x} className="flex gap-3"><X aria-hidden className="mt-1 h-4 w-4 shrink-0" />{x}</li>)}</ul>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead title={categoryFaqTitle} />
          <Faq ids={c.faqIds} />
        </div>
      </Section>

      <ClosingCta source={`category-${c.id}-bottom`} title={c.closingH2} category={c.id} process={c.processKey} label={c.primaryCta} />
    </SiteLayout>
  );
}
