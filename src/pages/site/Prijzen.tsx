import { Check } from "lucide-react";
import { prijzenPage } from "@/content/pages";
import { managementIncludes, scopeLine, extraWork } from "@/content/pricing";
import { SiteLayout, Seo, Section, SectionHead, Reveal, PricingCards, ScopeTable, Faq, Eyebrow, ClosingCta, Card } from "@/components/site";

export default function Prijzen() {
  return (
    <SiteLayout>
      <Seo title={prijzenPage.seoTitle} description={prijzenPage.seoDescription} path="/prijzen" />
      <Section className="pt-14 md:pt-20">
        <SectionHead as="h1" eyebrow={prijzenPage.eyebrow} title={prijzenPage.h1} intro={prijzenPage.intro} />
        {/* Bovenaan (spec §5): gesprek en plan zijn gratis. Lime alleen als stip. */}
        <p data-free-line className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-[15px] font-medium text-lv-ink shadow-float ring-1 ring-black/[0.04]">
          <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-lv-lime ring-1 ring-black/10" />{prijzenPage.freeLine}
        </p>
        <h2 className="sr-only">{prijzenPage.packagesTitle}</h2>
        <div className="mt-12"><PricingCards source="prijzen" showIncludes /></div>
        <p className="mt-6 text-[15px] font-medium">{scopeLine}</p>
        <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-lv-body">{prijzenPage.notATool}</p>
      </Section>

      <Section tone="surface">
        <SectionHead title={prijzenPage.matrixTitle} />
        <div className="mt-10"><ScopeTable /></div>
      </Section>

      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal className="h-full"><Card className="h-full p-8">
            <Eyebrow>{prijzenPage.managementTitle}</Eyebrow>
            <ul className="space-y-3 text-[15.5px]">{managementIncludes.map((x) => <li key={x} className="flex gap-3"><Check aria-hidden className="mt-1 h-4 w-4 shrink-0" />{x}</li>)}</ul>
          </Card></Reveal>
          <Reveal delay={0.06} className="h-full"><div className="h-full rounded-card border border-lv-line p-8">
            <Eyebrow>{prijzenPage.extraTitle}</Eyebrow>
            <p className="text-[15.5px] leading-relaxed text-lv-body">{extraWork}</p>
          </div></Reveal>
        </div>
      </Section>

      <Section tone="surface">
        <SectionHead title={prijzenPage.termsTitle} />
        <ul className="mt-8 space-y-3 text-[15.5px]">{prijzenPage.terms.map((x) => <li key={x} className="flex gap-3"><Check aria-hidden className="mt-1 h-4 w-4 shrink-0" />{x}</li>)}</ul>
      </Section>

      <Section id="faq">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead eyebrow={prijzenPage.faqEyebrow} title={prijzenPage.faqTitle} />
          <Faq ids={prijzenPage.faqIds} />
        </div>
      </Section>

      <ClosingCta source="prijzen-bottom" />
    </SiteLayout>
  );
}
