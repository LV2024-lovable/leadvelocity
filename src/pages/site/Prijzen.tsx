import { pricingSchema } from "@/content/schema";
import { Check, X } from "lucide-react";
import { prijzenPage as P } from "@/content/pages";
import { ctaLabels } from "@/content/site";
import { managementIncludes, scopeLine, extraWork } from "@/content/pricing";
import { checkHref } from "@/lib/cta";
import { SiteLayout, Seo, Section, SectionHead, Reveal, PricingCards, ScopeTable, Faq, ClosingCta, Card, CtaLink } from "@/components/site";

/**
 * /prijzen (spec 2026-11-04 §5): bovenaan de gratis-kaart naast de kop, daarna de pakketten en de vergelijking,
 * wat beheer inhoudt en de voorwaarden (ink), FAQ en het slotblok.
 */
export default function Prijzen() {
  return (
    <SiteLayout>
      <Seo title={P.seoTitle} description={P.seoDescription} path="/prijzen" schema={[pricingSchema]} />
      <Section className="pt-14 md:pt-20">
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <SectionHead as="h1" compact eyebrow={P.eyebrow} title={P.h1} intro={P.intro} />
          {/* Bovenaan (spec §3, §5): gesprek en plan zijn gratis, met een knop. Lime alleen als klein label. */}
          <Reveal>
            <Card data-free-card className="p-6 sm:p-7">
              <h2 className="flex items-center gap-3 text-[21px] font-semibold leading-snug tracking-[-0.025em]">
                <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-full bg-lv-lime ring-1 ring-black/10" />{P.freeCard.title}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-lv-body">{P.freeCard.body}</p>
              <p data-free-line className="mt-3 text-[15px] font-medium text-lv-ink">{P.freeLine}</p>
              <CtaLink to={checkHref({ source: "prijzen-gratis" })} ctaId="prijzen-gratis" className="mt-6">{ctaLabels.primary}</CtaLink>
            </Card>
          </Reveal>
        </div>
        <h2 className="sr-only">{P.packagesTitle}</h2>
        <Reveal className="mt-14 md:mt-16"><PricingCards source="prijzen" showIncludes /></Reveal>
        <p className="mt-6 text-[15px] font-medium">{scopeLine}</p>
        <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-lv-body">{P.notATool}</p>
      </Section>

      <Section tone="surface">
        <SectionHead title={P.matrixTitle} />
        <Reveal className="mt-10"><ScopeTable /></Reveal>
      </Section>

      {/* Inbegrepen en niet inbegrepen als kaarten, de voorwaarden als ink-paneel ernaast. */}
      <Section>
        <div className="grid gap-5 lg:grid-cols-[1fr_1fr_1.1fr]">
          <Reveal className="h-full">
            <Card className="h-full p-7">
              <h2 className="text-[20px] font-semibold tracking-[-0.025em]">{P.managementTitle}</h2>
              <ul className="mt-5 space-y-3 text-[15px]">{managementIncludes.map((x) => <li key={x} className="flex gap-3"><Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />{x}</li>)}</ul>
            </Card>
          </Reveal>
          <Reveal delay={0.06} className="h-full">
            <Card className="h-full p-7">
              <h2 className="text-[20px] font-semibold tracking-[-0.025em]">{P.extraTitle}</h2>
              <p className="mt-5 flex gap-3 text-[15px] leading-relaxed text-lv-body"><X aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-lv-ink" />{extraWork}</p>
            </Card>
          </Reveal>
          <Reveal delay={0.12} className="h-full">
            <div data-terms className="h-full rounded-card bg-lv-ink p-7 text-white shadow-float-lg">
              <h2 className="text-[20px] font-semibold tracking-[-0.025em]">{P.termsTitle}</h2>
              <p className="mt-1 text-[14px] text-white/70">{P.termsIntro}</p>
              <ul className="mt-5 space-y-3 text-[15px]">
                {P.terms.map((x) => (
                  <li key={x} className="flex gap-3"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lv-lime" />{x}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="faq" name="vragen" tone="surface">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <SectionHead eyebrow={P.faqEyebrow} title={P.faqTitle} className="lg:sticky lg:top-28 lg:self-start" />
          <Reveal><Faq ids={P.faqIds} /></Reveal>
        </div>
      </Section>

      <ClosingCta source="prijzen-bottom" />
    </SiteLayout>
  );
}
