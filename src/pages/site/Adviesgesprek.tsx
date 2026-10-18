import { Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowRight, Phone } from "lucide-react";
import { checkPage } from "@/content/pages";
import { contact } from "@/content/site";
import { sampleAnalysis } from "@/content/sample-analysis";
import { parseCheckContext } from "@/lib/cta";
import { SiteLayout, Seo, Section, SectionHead, CheckForm } from "@/components/site";

/** C8: compacte verwijzing naar de voorbeeldanalyse, geen volledig document. */
function SampleTeaser({ className }: { className: string }) {
  return (
    <p data-sample-teaser className={className}>
      <span className="font-medium text-lv-ink">{sampleAnalysis.teaser.title}.</span>{" "}
      <Link to={sampleAnalysis.teaser.href} className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-lv-ink">
        {sampleAnalysis.teaser.link}<ArrowRight aria-hidden className="h-3.5 w-3.5" />
      </Link>
    </p>
  );
}

export default function Adviesgesprek() {
  const ctx = parseCheckContext(useLocation().search);
  return (
    <SiteLayout>
      <Seo title={checkPage.seoTitle} description={checkPage.seoDescription} path="/adviesgesprek" />
      <Section className="pt-8 md:pt-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* Linkerkolom (C1, D9): op desktop sticky naast het formulier, op mobiel compact erboven. */}
          <div data-aside className="lg:sticky lg:top-24 lg:self-start">
            <SectionHead as="h1" eyebrow={checkPage.eyebrow} title={checkPage.h1} intro={checkPage.intro} />
            {/* Mobiel (D9): het formulier staat onder de stappen; deze link springt er direct heen. */}
            <a data-to-form href="#aanvraag" className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-medium text-lv-ink underline underline-offset-4 lg:hidden">
              {checkPage.toForm}<ArrowDown aria-hidden className="h-4 w-4" />
            </a>
            <div className="mt-6 max-w-xl md:mt-10">
              <h2 className="font-mono text-[11px] uppercase tracking-wider text-lv-muted">{checkPage.nextTitle}</h2>
              <ol data-next-steps className="mt-2 md:mt-3 md:divide-y md:divide-lv-line md:border-y md:border-lv-line">
                {checkPage.nextSteps.map((s, i) => (
                  <li key={s} className="flex gap-3 py-1 text-[13.5px] leading-snug text-lv-body md:gap-4 md:py-3.5 md:text-[15px] md:leading-relaxed">
                    <span className="font-mono text-[11.5px] leading-[1.75] text-lv-muted md:text-[12px] md:leading-[1.9]">{String(i + 1).padStart(2, "0")}</span>{s}
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-[14px] font-medium text-lv-ink md:mt-5 md:text-[15px]">{checkPage.founderLine}</p>
              <p className="mt-1 text-[14px] text-lv-body md:mt-1.5">
                {checkPage.phoneLabel}{" "}
                <a href={contact.phoneHref} className="inline-flex items-center gap-1.5 font-medium text-lv-ink underline underline-offset-4">
                  <Phone aria-hidden className="h-3.5 w-3.5" />{contact.phone}
                </a>
              </p>
              {/* Desktop: naast het formulier in de sticky kolom; op mobiel staat hij onder het formulier. */}
              <SampleTeaser className="mt-5 hidden text-[14px] text-lv-body lg:block" />
            </div>
            {contact.calendarUrl && (
              <a href={contact.calendarUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex rounded-[10px] bg-lv-card px-5 py-3 text-[15px] font-medium hover:bg-lv-card-hover">
                {checkPage.calendar} (Europe/Amsterdam)
              </a>
            )}
          </div>
          <div>
            <div id="aanvraag" className="scroll-mt-20 rounded-[24px] bg-lv-card p-6 sm:p-8">
              <h2 className="sr-only">{checkPage.formTitle}</h2>
              <CheckForm ctx={ctx} />
            </div>
            <SampleTeaser className="mt-6 text-[14px] text-lv-body lg:hidden" />
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
