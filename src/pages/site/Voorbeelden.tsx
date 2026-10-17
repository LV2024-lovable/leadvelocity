import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { demos } from "@/content/demos";
import { categoryById } from "@/content/categories";
import { audienceLink, voorbeeldenPage } from "@/content/pages";
import type { DemoId } from "@/content/types";
import { SiteLayout, Seo, Section, SectionHead, DemoStepper, Reveal, ClosingCta, ExposureArt, CATEGORY_TONE } from "@/components/site";
import { track } from "@/lib/track";

export default function Voorbeelden() {
  const [params] = useSearchParams();
  const requested = params.get("demo") as DemoId | null;
  const ordered = requested && demos.some((d) => d.id === requested)
    ? [demos.find((d) => d.id === requested)!, ...demos.filter((d) => d.id !== requested)]
    : demos;

  useEffect(() => { if (requested) track("demo_open", { demo_id: requested }); }, [requested]);

  return (
    <SiteLayout>
      <Seo title={voorbeeldenPage.seoTitle} description={voorbeeldenPage.seoDescription} path="/voorbeelden" />
      <Section className="pb-0 pt-10 md:pb-0 md:pt-14">
        <SectionHead as="h1" eyebrow={voorbeeldenPage.eyebrow} title={voorbeeldenPage.h1} intro={voorbeeldenPage.intro} />
      </Section>

      {/* Wrapper zodat de springbalk plakt zolang de demo's in beeld zijn. */}
      <div className="pb-16 md:pb-24">
        {/* Springbalk naar de vier doelgroepen (D10), onder de header. Vaste volgorde, ook als ?demo= de lijst herschikt. */}
        <nav data-jump-bar aria-label={voorbeeldenPage.jumpLabel} className="sticky top-[65px] z-30 mt-8 bg-lv-paper/90 px-5 py-3 backdrop-blur-xl sm:px-6 md:mt-10">
          <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto [scrollbar-width:none]">
            {demos.map((d) => (
              <li key={d.id} className="shrink-0">
                <a href={`#${d.id}`} className="inline-flex items-center rounded-full bg-lv-card px-3.5 py-1.5 text-[13.5px] font-medium text-lv-ink transition-colors hover:bg-lv-card-hover">
                  {categoryById(d.categoryId)!.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="px-5 sm:px-6">
          <div className="mx-auto mt-8 max-w-6xl space-y-16 md:mt-10 md:space-y-24">
            {ordered.map((d) => {
              const c = categoryById(d.categoryId)!;
              return (
                <Reveal key={d.id}>
                  <div id={d.id} className="grid scroll-mt-36 gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
                    <div className="lg:sticky lg:top-[152px] lg:self-start">
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-lv-muted">{c.name}</p>
                      <h2 className="mt-2 font-display text-[28px] font-normal tracking-[-0.015em]">{d.title}</h2>
                      <p className="mt-3 text-[15.5px] leading-relaxed text-lv-body">{d.prepared.summary}</p>
                      <Link to={`/${d.categoryId}`} className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium underline-offset-4 hover:underline">
                        {audienceLink(c.audience)} <ArrowRight aria-hidden className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                    <ExposureArt tone={CATEGORY_TONE[d.categoryId]}>
                      <div className="p-3 sm:p-4 md:p-8">
                        <DemoStepper demo={d} source="voorbeelden" />
                      </div>
                    </ExposureArt>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      <ClosingCta source="voorbeelden-bottom" />
    </SiteLayout>
  );
}
