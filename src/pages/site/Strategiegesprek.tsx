import { useLocation } from "react-router-dom";
import { ArrowDown, Phone } from "lucide-react";
import { checkPage } from "@/content/pages";
import { contact } from "@/content/site";
import { parseCheckContext, STRATEGY_PATH } from "@/lib/cta";
import { Seo } from "@/components/site/Seo";
import { track } from "@/lib/track";
import { CheckForm } from "@/components/site/CheckForm";
import { Layout, Reveal, SplitHeading, Tag } from "@/components/nx";
import { PlanSection } from "@/components/nx/PlanDoc";

/** Formulier voor het gratis strategiegesprek + kort plan: links het donkere paneel met wat er gebeurt, rechts het formulier, daaronder wat er in het plan staat. */
export default function Strategiegesprek() {
  const ctx = parseCheckContext(useLocation().search);
  return (
    <Layout>
      <Seo title={checkPage.seoTitle} description={checkPage.seoDescription} path={STRATEGY_PATH} />
      <section data-tone="dark" className="nx-panel nx-dark relative isolate overflow-clip">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_15%_0%,rgba(58,122,242,0.25),transparent_70%)]" />
        <div className="nx-gutter relative grid gap-12 pb-[clamp(48px,6vw,96px)] pt-[140px] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="lg:sticky lg:top-[120px] lg:self-start">
            <Reveal><Tag tone="light">{checkPage.eyebrow}</Tag></Reveal>
            <SplitHeading as="h1" text={checkPage.h1} className="nx-h2 mt-7" delay={0.1} />
            <Reveal delay={0.3}><p className="nx-lead mt-6 max-w-[560px] text-white/75">{checkPage.intro}</p></Reveal>
            <a href="#aanvraag" className="nx-link mt-6 text-white lg:hidden">{checkPage.toForm}<ArrowDown aria-hidden className="h-4 w-4" /></a>
            <Reveal delay={0.4} className="mt-10">
              <h2 className="nx-label text-white/60">{checkPage.nextTitle}</h2>
              <ol className="mt-4 border-t border-white/[0.12]">
                {checkPage.nextSteps.map((s, i) => (
                  <li key={s} className="flex gap-5 border-b border-white/[0.12] py-4 text-[16px] text-white/85">
                    <span className="nx-label pt-1 text-nx-orange">{String(i + 1).padStart(2, "0")}</span>{s}
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-[16px] font-medium">{checkPage.founderLine}</p>
              <p className="mt-2 text-[15px] text-white/70">{checkPage.phoneLabel} <a href={contact.phoneHref} className="inline-flex items-center gap-1.5 font-medium text-white underline underline-offset-4"><Phone aria-hidden className="h-3.5 w-3.5" />{contact.phone}</a></p>
              {contact.calendarUrl && (
                <p className="mt-2 text-[15px] text-white/70">{checkPage.calendarLine} <a href={contact.calendarUrl} target="_blank" rel="noopener" onClick={() => track("cta_click", { cta_id: "agenda_strategiegesprek" })} className="font-medium text-white underline underline-offset-4">{checkPage.calendarLink}</a></p>
              )}
              <a href="#plan" onClick={() => track("cta_click", { cta_id: "plan_strategiegesprek" })} className="nx-link mt-5 text-white">{checkPage.samplePlanLink}<ArrowDown aria-hidden className="h-4 w-4" /></a>
            </Reveal>
          </div>
          <div id="aanvraag" data-tone="light" className="scroll-mt-28 rounded-tile bg-white p-[clamp(22px,2.6vw,40px)] text-nx-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)]">
            <h2 className="nx-h4">{checkPage.formTitle}</h2>
            <div className="mt-6"><CheckForm ctx={ctx} /></div>
          </div>
        </div>
      </section>
      <PlanSection />
    </Layout>
  );
}
