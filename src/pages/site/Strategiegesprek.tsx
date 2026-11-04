import { Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowRight, FileText, Phone } from "lucide-react";
import { checkPage } from "@/content/pages";
import { contact } from "@/content/site";
import { parseCheckContext, STRATEGY_PATH } from "@/lib/cta";
import { SiteLayout, Seo, Section, SectionHead, CheckForm, Card } from "@/components/site";

/** Formulier voor het gratis strategiegesprek + kort plan (spec 2026-11-04 §7). */
export default function Strategiegesprek() {
  const ctx = parseCheckContext(useLocation().search);
  return (
    <SiteLayout>
      <Seo title={checkPage.seoTitle} description={checkPage.seoDescription} path={STRATEGY_PATH} />
      <Section className="pt-8 md:pt-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* Linkerkolom: op desktop sticky naast het formulier, op mobiel compact erboven. */}
          <div data-aside className="lg:sticky lg:top-24 lg:self-start">
            <SectionHead as="h1" eyebrow={checkPage.eyebrow} title={checkPage.h1} intro={checkPage.intro} />
            {/* Mobiel: het formulier staat onder de stappen; deze link springt er direct heen. */}
            <a data-to-form href="#aanvraag" className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-medium text-lv-ink underline underline-offset-4 lg:hidden">
              {checkPage.toForm}<ArrowDown aria-hidden className="h-4 w-4" />
            </a>
            <div className="mt-6 max-w-xl md:mt-10">
              <h2 className="text-[14px] font-semibold tracking-[-0.01em] text-lv-ink">{checkPage.nextTitle}</h2>
              <ol data-next-steps className="mt-2 md:mt-3 md:divide-y md:divide-lv-line md:border-y md:border-lv-line">
                {checkPage.nextSteps.map((s, i) => (
                  <li key={s} className="flex gap-3 py-1 text-[13.5px] leading-snug text-lv-body md:gap-4 md:py-3.5 md:text-[15px] md:leading-relaxed">
                    <span aria-hidden className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lv-surface text-[11.5px] font-medium text-lv-ink ring-1 ring-lv-line md:mt-1">{i + 1}</span>{s}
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
              <Link to="/aanpak#plan" className="group mt-3 inline-flex items-center gap-1.5 text-[14px] font-medium text-lv-ink underline-offset-4 hover:underline md:mt-4 md:text-[15px]">
                <FileText aria-hidden className="h-4 w-4" />{checkPage.samplePlanLink}
                <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
              </Link>
            </div>
            {contact.calendarUrl && (
              <a href={contact.calendarUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex rounded-button bg-white px-5 py-3 text-[15px] font-medium shadow-button-light ring-1 ring-black/[0.06] hover:bg-lv-surface">
                {checkPage.calendar} (Europe/Amsterdam)
              </a>
            )}
          </div>
          <div>
            <Card id="aanvraag" float={false} className="scroll-mt-20 p-6 shadow-float sm:p-8">
              <h2 className="sr-only">{checkPage.formTitle}</h2>
              <CheckForm ctx={ctx} />
            </Card>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
