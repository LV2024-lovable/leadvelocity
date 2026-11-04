import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { home, partnership, samenwerken } from "@/content/pages";
import { cn } from "@/lib/utils";
import { SiteLayout, Seo, Section, SectionHead, PartnerTrack, Faq, ClosingCta, Card } from "@/components/site";

const groupTitleCls = "text-[14px] font-semibold tracking-[-0.01em] text-lv-ink";
/** Stip op de tijdlijn; lime als klein accent. */
const dotCls = "absolute -left-[4.5px] top-[2.6rem] h-2 w-2 rounded-full bg-lv-lime ring-1 ring-black/10";

/** Tijdelijk de inhoud van de oude pagina Samenwerken in de nieuwe stijl; Task 4 herschrijft hem. */
export default function Aanpak() {
  return (
    <SiteLayout>
      <Seo title={samenwerken.seoTitle} description={samenwerken.seoDescription} path="/aanpak" />
      <Section className="pb-12 pt-14 md:pb-12 md:pt-20">
        <SectionHead as="h1" eyebrow={samenwerken.eyebrow} title={samenwerken.h1} intro={samenwerken.intro} />
      </Section>
      <Section className="pt-0 md:pt-0">
        {/* Kopstructuur: H1 → (verborgen) H2 → H3 per fase; PartnerTrack zelf heeft hier geen kop (D8). */}
        <h2 className="sr-only">{samenwerken.phasesTitle}</h2>
        <PartnerTrack source="samenwerken" showCta={false} showLabel={false} hideHead align="left" />
      </Section>
      {/* Tijdlijn van alle stappen (D4b): één rail met een stip per stap; een groepskop alleen bij fasen met meer dan één stap (D8). */}
      <Section tone="surface">
        <div data-timeline className="border-l border-lv-line">
          {partnership.phases.map((ph, pi) => {
            const steps = samenwerken.phaseSteps[pi];
            if (steps.length === 0) return null;
            return (
              <div key={ph.title}>
                {steps.length > 1 && <h2 className={cn(groupTitleCls, "pl-8 pt-10 md:pl-10")}>{ph.title}</h2>}
                <ol>
                  {steps.map((si) => {
                    const s = samenwerken.steps[si];
                    return (
                      <li key={s.title} data-step className="relative grid gap-5 border-b border-lv-line py-8 pl-8 md:grid-cols-[12rem_1fr_1fr_1fr] md:pl-10">
                        <span aria-hidden className={dotCls} />
                        <div>
                          <span className="text-[12px] text-lv-muted">{String(si + 1).padStart(2, "0")}</span>
                          <h3 className="mt-1 font-display text-[24px] font-medium tracking-[-0.03em]">{s.title}</h3>
                        </div>
                        {(["output", "client", "decision"] as const).map((k) => (
                          <div key={k}>
                            <p className="text-[12.5px] font-medium text-lv-muted">{samenwerken.stepLabels[k]}</p>
                            <p className="mt-1.5 text-[15px] leading-relaxed text-lv-body">{s[k]}</p>
                          </div>
                        ))}
                      </li>
                    );
                  })}
                </ol>
              </div>
            );
          })}
          <div className="relative pb-2 pl-8 pt-8 md:pl-10">
            <span aria-hidden className={dotCls} />
            <h2 className="font-display text-[24px] font-medium tracking-[-0.03em]">{samenwerken.expandTitle}</h2>
            <p className="mt-3 max-w-2xl text-[16.5px] leading-relaxed text-lv-body">{samenwerken.expandBody}</p>
            <Link to="/prijzen" className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-medium underline-offset-4 hover:underline">
              {home.pricing.link}
              <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>
      <Section>
        <Card className="p-8">
          <p className="font-display text-[22px] font-medium leading-tight">{samenwerken.needTitle}</p>
          <ul className="mt-5 space-y-3 text-[15.5px]">
            {samenwerken.need.map((n) => <li key={n} className="flex gap-3"><Check aria-hidden className="mt-1 h-4 w-4 shrink-0" />{n}</li>)}
          </ul>
        </Card>
      </Section>
      <Section className="pt-0 md:pt-0">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead title={home.faqTitle} />
          <Faq ids={samenwerken.faqIds} />
        </div>
      </Section>

      <ClosingCta source="aanpak" />
    </SiteLayout>
  );
}
