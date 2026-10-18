import { Link } from "react-router-dom";
import { ArrowRight, Check, X } from "lucide-react";
import type { CategoryId } from "@/content/types";
import { categoryById, GENERIC_NOT_FIT } from "@/content/categories";
import { demoById } from "@/content/demos";
import { home, buildH2For, categoryHero, categoryPricingTitle, categoryFaqTitle, categoryPage } from "@/content/pages";
import { sampleAnalysis } from "@/content/sample-analysis";
import { solutionProcessLink, ctaLabels } from "@/content/site";
import { checkHref, demoHref } from "@/lib/cta";
import {
  SiteLayout, Seo, Section, SectionHead, Reveal, CtaLink, DemoStepper, PricingCards, Faq, Eyebrow,
  ExposureArt, CATEGORY_TONE, Pill, PartnerTrack, ClosingCta, SituationList,
} from "@/components/site";

export default function CategoryPage({ id }: { id: CategoryId }) {
  const c = categoryById(id)!;
  const demo = demoById(c.demoId)!;
  const checkCtx = { category: c.id, process: c.processKey } as const;

  return (
    <SiteLayout>
      <Seo title={c.seoTitle} description={c.seoDescription} path={`/${c.id}`} />

      {/* Hero in twee kolommen: tekst links, de demo van deze doelgroep in de eigen tint rechts (D2) */}
      <Section className="pt-10 md:pt-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div>
            <Pill className="mb-5">{categoryHero(c.audience)}</Pill>
            <SectionHead as="h1" compact title={c.h1} intro={c.sub} />
            <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
              <CtaLink to={checkHref({ ...checkCtx, source: `category-${c.id}` })} ctaId={`category-${c.id}-check`} trackParams={{ category: c.id, process: c.processKey }}>{c.primaryCta}</CtaLink>
              <CtaLink to={demoHref(c.demoId, `category-${c.id}`)} ctaId={`category-${c.id}-demo`} variant="secondary">{categoryPage.allExamples}</CtaLink>
            </Reveal>
            <p className="mt-4 text-[13px] leading-relaxed text-lv-muted">{ctaLabels.reassure}</p>
            <p className="mt-5 font-mono text-[12px] text-lv-muted">{categoryPage.subsegmentsLabel} {c.subsegments.join(" · ")}</p>
          </div>
          <ExposureArt tone={CATEGORY_TONE[c.id]} className="min-h-[440px] lg:min-h-[520px]">
            <div className="flex min-h-[440px] items-center justify-center p-3 sm:p-6 lg:min-h-[520px] lg:p-8">
              <div className="w-full max-w-xl">
                <DemoStepper demo={demo} source={`category-${c.id}-hero`} compact />
              </div>
            </div>
          </ExposureArt>
        </div>
      </Section>

      <Section story="herkenbaar">
        <SectionHead story="herkenbaar" title={home.recognize.h2} />
        <SituationList items={c.situations} className="mt-10 md:mt-12" />
      </Section>

      <Section story="bouwen" tone="raised">
        <SectionHead story="bouwen" title={buildH2For(c.audience)} />
        <ul className="mt-10 grid gap-3 md:grid-cols-2">
          {c.solutions.map((s) => (
            <li key={s.title} data-solution-card className="flex h-full flex-col rounded-[24px] bg-white p-7 ring-1 ring-lv-line">
              <h3 className="font-display text-[22px] font-medium leading-tight tracking-[-0.015em]">{s.title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-lv-body">{s.line}</p>
              <p className="mt-4 text-[13.5px] text-lv-muted">{categoryPage.decidesLabel} {s.decides.charAt(0).toLowerCase() + s.decides.slice(1)}</p>
              <Link to={`/oplossingen/${s.processId}`} className="group mt-auto inline-flex items-center gap-1.5 pt-6 text-[14px] font-medium underline-offset-4 hover:underline">
                {solutionProcessLink} <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Voorbeelden: de volledige demo staat al in de hero. Hier de stappen als strook en de voorbeeldanalyse. */}
      <Section story="voorbeelden" id="demo">
        <SectionHead story="voorbeelden" title={categoryPage.flowTitle} intro={categoryPage.flowIntro} />
        <div className="mt-10 grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
          <ol data-example-flow aria-label={categoryPage.flowLabel} className="grid content-start gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {c.exampleFlow.map((s, i) => (
              <li key={s} className="flex items-baseline gap-3 rounded-[16px] bg-lv-card px-4 py-3.5 text-[15px] leading-snug">
                <span className="font-mono text-[11.5px] text-lv-muted">{String(i + 1).padStart(2, "0")}</span>{s}
              </li>
            ))}
          </ol>
          <div data-sample-teaser className="flex flex-col rounded-[24px] bg-white p-7 ring-1 ring-lv-line">
            <h3 className="font-display text-[22px] font-medium leading-tight tracking-[-0.015em]">{sampleAnalysis.teaser.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-lv-body">{sampleAnalysis.intro}</p>
            <Link to={sampleAnalysis.teaser.href} className="group mt-auto inline-flex items-center gap-1.5 pt-6 text-[14.5px] font-medium underline underline-offset-4">
              {sampleAnalysis.teaser.link} <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
        <Link data-examples-link to={demoHref(c.demoId, `category-${c.id}-examples`)} className="group mt-8 inline-flex items-center gap-1.5 text-[15px] font-medium underline-offset-4 hover:underline">
          {categoryPage.examplesLink} <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </Section>

      <Section story="samenwerken">
        <PartnerTrack source={`category-${c.id}`} align="left" showCta={false} />
      </Section>

      <Section story="prijzen" tone="raised">
        <SectionHead story="prijzen" title={categoryPricingTitle} />
        <div className="mt-12"><PricingCards source={`category-${c.id}`} /></div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <div className="rounded-[24px] bg-white p-8 ring-1 ring-lv-line">
            <Eyebrow>{categoryPage.fitLabel}</Eyebrow>
            <ul className="space-y-3 text-[15.5px]">{c.fit.map((x) => <li key={x} className="flex gap-3"><Check aria-hidden className="mt-1 h-4 w-4 shrink-0" />{x}</li>)}</ul>
            <Eyebrow className="mt-8">{categoryPage.measuresLabel}</Eyebrow>
            <ul className="space-y-2 text-[15px] text-lv-body">{c.measures.map((x) => <li key={x}>— {x}</li>)}</ul>
          </div>
          <div className="rounded-3xl border border-lv-line p-8">
            <Eyebrow>{categoryPage.notFitLabel}</Eyebrow>
            <ul className="space-y-3 text-[15.5px] text-lv-body">{[...c.limits, ...GENERIC_NOT_FIT].map((x) => <li key={x} className="flex gap-3"><X aria-hidden className="mt-1 h-4 w-4 shrink-0" />{x}</li>)}</ul>
          </div>
        </div>
      </Section>

      <Section story="vragen">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead story="vragen" title={categoryFaqTitle} />
          <Faq ids={c.faqIds} />
        </div>
      </Section>

      <ClosingCta tone={CATEGORY_TONE[c.id]} source={`category-${c.id}-bottom`} title={c.closingH2} category={c.id} process={c.processKey} label={c.primaryCta} />
    </SiteLayout>
  );
}
