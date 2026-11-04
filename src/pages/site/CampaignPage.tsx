import { Check } from "lucide-react";
import type { CampaignId } from "@/content/types";
import { campaignById, campaignCopy } from "@/content/campaigns";
import { categoryById } from "@/content/categories";
import { nicheDemoById } from "@/content/demos";
import { standardPackages, formatEuro, scopeLine, costMicrocopy } from "@/content/pricing";
import { ctaLabels } from "@/content/site";
import { checkHref } from "@/lib/cta";
import {
  Seo, Section, SectionHead, Reveal, CtaLink, DemoStepper, HumanControl, Faq, Eyebrow, Card, Pill,
  CampaignHeader, CampaignFooter, useScrollTopAndUtm, ClosingCta, SamplePlanTeaser,
} from "@/components/site";

/**
 * Campagnepagina (noindex via `nicheRoutes`): eigen smalle header, bestaande inhoud in de nieuwe stijl,
 * daarna het voorbeeldplan en het slotblok. Elke knop geeft `campaign` mee aan het formulier.
 */
export default function CampaignPage({ id }: { id: CampaignId }) {
  useScrollTopAndUtm();
  const c = campaignById(id)!;
  const cat = categoryById(c.categoryId)!;
  const demo = nicheDemoById(c.demoId)!;
  const href = (src: string) => checkHref({ source: src, category: c.categoryId, process: c.id, campaign: c.id });
  const from = standardPackages[0];

  return (
    <div className="min-h-screen bg-lv-bg text-lv-ink">
      <Seo title={c.seoTitle} description={c.seoDescription} path={`/campagnes/${c.id}`} noindex />
      <CampaignHeader ctaHref={href(`campaign-${c.id}-header`)} ctaLabel={ctaLabels.short} ctaId={`campaign-${c.id}-header`} />
      <main id="main">
        <Section className="pt-14 md:pt-20">
          <Eyebrow>{cat.name}</Eyebrow>
          <SectionHead as="h1" title={c.h1} intro={c.sub} />
          <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
            <CtaLink to={href(`campaign-${c.id}-hero`)} ctaId={`campaign-${c.id}-hero`} trackParams={{ campaign_id: c.id }}>{ctaLabels.primary}</CtaLink>
            <CtaLink to="#demo" ctaId={`campaign-${c.id}-demo`} variant="secondary">{campaignCopy.demoLabel}</CtaLink>
          </Reveal>
          <p className="mt-4 text-[13px] text-lv-muted">{c.ctaMicro}</p>
          <div data-example-flow className="mt-12 flex flex-wrap content-center items-center justify-center gap-2.5 rounded-[32px] bg-lv-surface p-6 sm:p-10">
            {cat.exampleFlow.map((s) => <Pill key={s} dot>{s}</Pill>)}
          </div>
        </Section>

        <Section tone="surface">
          <SectionHead title={c.message} />
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {c.tasks.map((t) => (
              <li key={t} className="h-full">
                <Card className="flex h-full gap-3 p-6 text-[15.5px]"><Check aria-hidden className="mt-1 h-4 w-4 shrink-0" />{t}</Card>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="demo">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHead eyebrow={campaignCopy.demoEyebrow} title={demo.title} intro={demo.prepared.summary} />
            <DemoStepper demo={demo} source={`campaign-${c.id}`} />
          </div>
        </Section>

        <Section tone="surface">
          <HumanControl title={campaignCopy.humanTitle} body={cat.teamDecides} prepared={c.tasks} decides={[cat.teamDecides, ...cat.limits].join(" ")} />
        </Section>

        <Section>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHead title={campaignCopy.howTitle} intro={campaignCopy.howIntro} />
            <div>
              <ol data-campaign-steps className="space-y-3">
                {campaignCopy.howSteps.map((s, i) => (
                  <li key={s}>
                    <Card float={false} className="flex gap-4 p-5 text-[15.5px] leading-relaxed text-lv-body shadow-button-light">
                      <span aria-hidden className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lv-ink text-[13px] font-semibold text-white">{i + 1}</span>{s}
                    </Card>
                  </li>
                ))}
              </ol>
              <CtaLink to={href(`campaign-${c.id}-how`)} ctaId={`campaign-${c.id}-how`} trackParams={{ campaign_id: c.id }} className="mt-8">{ctaLabels.primary}</CtaLink>
              <p className="mt-4 text-[13px] text-lv-muted">{c.ctaMicro}</p>
            </div>
          </div>
        </Section>

        <SamplePlanTeaser tone="bg" />

        <Section>
          <SectionHead title={campaignCopy.priceTitle} intro={scopeLine} />
          <p className="mt-6 text-[22px] font-semibold tracking-[-0.025em]">{campaignCopy.priceLine(formatEuro(from.setupFrom), formatEuro(from.monthlyFrom))}</p>
          <p className="mt-3 text-[14px] text-lv-muted">{costMicrocopy}</p>
        </Section>

        <Section tone="surface">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHead eyebrow={campaignCopy.faqEyebrow} title={campaignCopy.faqTitle} />
            <Faq ids={c.faqIds} />
          </div>
        </Section>

        <ClosingCta source={`campaign-${c.id}-bottom`} category={c.categoryId} process={c.id} campaign={c.id} />
      </main>
      <CampaignFooter />
    </div>
  );
}
