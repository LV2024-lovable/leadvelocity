import { Link, useLocation } from "react-router-dom";
import { useRef } from "react";
import { ArrowRight, Check, FileSpreadsheet, Keyboard, MessagesSquare, PhoneCall } from "lucide-react";
import { home, type BuildTileId, type RecognizeIcon } from "@/content/pages";
import { ctaLabels } from "@/content/site";
import { checkHref, parseCheckContext } from "@/lib/cta";
import { cn } from "@/lib/utils";
import {
  SiteLayout, Seo, Section, SectionHead, Reveal, CtaLink, Card, ObjectSlot, PointerFloat, SamplePlan, PricingCards, Faq, ClosingCta, CaseList } from "@/components/site";
import { useScrollSteps } from "@/hooks/useScrollSteps";
import { casePage } from "@/content/cases";

/** Iconen bij de herkenbare taken (`home.recognize.items[].icon`). */
const RECOGNIZE_ICONS: Record<RecognizeIcon, typeof Keyboard> = { typen: Keyboard, bellen: PhoneCall, excel: FileSpreadsheet, vragen: MessagesSquare };

/** Bento (lg: 3 kolommen): breed – hoog – klein – klein – breed – slotkaart. */
const BENTO_LAYOUT: Record<BuildTileId, { tile: string; wide: boolean }> = {
  offerte: { tile: "md:col-span-2", wide: true },
  klantvraag: { tile: "lg:row-span-2", wide: false },
  opvolging: { tile: "", wide: false },
  rapportage: { tile: "", wide: false },
  planning: { tile: "lg:col-span-2", wide: true },
};

export default function Home() {
  // Oude links (bijv. /voor-wie?category=…) komen hier via een redirect binnen; de context gaat mee naar het formulier.
  const { category, process } = parseCheckContext(useLocation().search);
  const hero = useRef<HTMLElement>(null);
  const steps = useRef<HTMLOListElement>(null);
  const stepProgress = useScrollSteps(steps);
  const stepsReached = Math.floor(stepProgress * home.steps.items.length);
  return (
    <SiteLayout>
      <Seo title={home.seoTitle} description={home.seoDescription} path="/" />

      {/* 1 — Hero: kop links, het hero-object rechts. Korte CSS-opkomst in plaats van Reveal: werkt ook voordat de JS draait. */}
      <section ref={hero} data-section="hero" className="overflow-hidden bg-lv-surface px-5 sm:px-6">
        <div className="mx-auto grid max-w-6xl items-center gap-x-12 gap-y-8 pb-14 pt-8 sm:pt-12 md:pb-24 lg:grid-cols-[1.08fr_1fr] lg:pt-16">
          <div>
            <h1 className="text-balance text-[clamp(2.45rem,5.4vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.035em] motion-safe:animate-rise">{home.hero.h1}</h1>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-lv-body [animation-delay:70ms] motion-safe:animate-rise sm:text-[18px]">{home.hero.sub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 [animation-delay:140ms] motion-safe:animate-rise">
              <CtaLink to={checkHref({ source: "home-hero", category, process })} ctaId="home-hero">{ctaLabels.primary}</CtaLink>
              <CtaLink to="#werkwijze" ctaId="home-hero-steps" variant="text" arrow={false}>{home.hero.secondary}</CtaLink>
            </div>
            <p className="mt-4 text-[13.5px] text-lv-muted [animation-delay:200ms] motion-safe:animate-rise">{ctaLabels.micro}</p>
          </div>
          <PointerFloat areaRef={hero} className="mx-auto w-full max-w-[360px] [animation-delay:120ms] motion-safe:animate-rise sm:max-w-[480px] lg:max-w-[560px]">
            <ObjectSlot id="hero" priority />
          </PointerFloat>
        </div>
      </section>

      {/* Echt werk direct onder de hero: eerst bewijzen, dan uitleggen. */}
      <Section name="werk">
        <SectionHead title={home.work.h2} intro={home.work.intro} />
        <CaseList className="mt-8" />
        <Reveal className="mt-6">
          <CtaLink to="/cases" ctaId="home-cases" variant="text">{casePage.allLink}</CtaLink>
        </Reveal>
      </Section>

      {/* 2 — Herken je dit?: kop links, vier zwevende kaartjes verspringend rechts */}
      <Section name="herken">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHead title={home.recognize.h2} intro={home.recognize.intro} className="lg:sticky lg:top-28 lg:self-start" />
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {home.recognize.items.map((item, i) => {
              const Icon = RECOGNIZE_ICONS[item.icon];
              return (
                <li key={item.text} className={cn(i % 2 === 1 && "sm:translate-y-8")}>
                  <Reveal delay={i * 0.06}>
                    <Card className="flex h-full items-start gap-4 p-5 sm:flex-col sm:p-6">
                      <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-lv-surface shadow-[inset_0_1px_2px_rgba(17,20,20,0.08)]">
                        <Icon className="h-5 w-5 text-lv-ink" strokeWidth={1.75} />
                      </span>
                      <p className="text-[17px] font-medium leading-snug tracking-[-0.015em] sm:text-[19px]">{item.text}</p>
                    </Card>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      {/* 3 — Zo werkt het: brede lichtgrijze band met vier tastbare stappen */}
      <Section id="werkwijze" name="werkwijze" tone="surface" size="lg" className="scroll-mt-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHead title={home.steps.h2} />
          <Reveal><p className="max-w-sm text-[17px] leading-relaxed text-lv-body">{home.steps.intro}</p></Reveal>
        </div>
        {/* Loopt mee met het scrollen; op smalle schermen doen alleen de cijfers dat. */}
        <div aria-hidden data-step-track className="mt-12 hidden h-1 overflow-hidden rounded-full bg-lv-ink/10 lg:block">
          <div className="h-full rounded-full bg-lv-lime transition-[width] duration-200 ease-out motion-reduce:transition-none" style={{ width: `${stepProgress * 100}%` }} />
        </div>
        <ol ref={steps} className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-5 lg:grid-cols-4">
          {home.steps.items.map((s, i) => (
            <li key={s.title} data-step={i + 1}>
              <Reveal delay={i * 0.07} className="h-full">
                <Card className="flex h-full flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span aria-hidden data-step-badge className={cn("flex h-10 w-10 items-center justify-center rounded-full text-[15px] font-semibold shadow-button transition-colors duration-300 motion-reduce:transition-none", i < stepsReached ? "bg-lv-lime text-lv-ink" : "bg-lv-ink text-white")}>{i + 1}</span>
                    {s.free && <span data-free className="rounded-full bg-lv-lime px-3 py-1 text-[13px] font-medium text-lv-ink">{home.steps.freeLabel}</span>}
                  </div>
                  <h3 className="mt-8 text-[22px] font-semibold tracking-[-0.025em]">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-lv-body">{s.body}</p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* 4 — Het plan: uitleg met kleiobject links, het voorbeeldplan als document rechts */}
      <Section name="plan">
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHead title={home.plan.h2} intro={home.plan.intro} />
            <Reveal>
              <ul className="mt-7 space-y-3">
                {home.plan.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[15.5px] text-lv-ink">
                    <span aria-hidden className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lv-ink"><Check className="h-3 w-3 text-white" strokeWidth={3} /></span>
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
            <ObjectSlot id="plan" className="mt-8 hidden max-w-[300px] lg:block" />
          </div>
          <Reveal><SamplePlan /></Reveal>
        </div>
      </Section>

      {/* 5 — Wat we bouwen: asymmetrische bento met een kleiobject per oplossing */}
      <Section name="bouwen" tone="surface">
        <SectionHead title={home.build.h2} intro={home.build.intro} />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {home.build.tiles.map((t, i) => {
            const layout = BENTO_LAYOUT[t.id];
            return (
              <Reveal key={t.id} delay={(i % 3) * 0.06} className={layout.tile}>
                <Card data-bento-tile={t.id} className={cn("flex h-full flex-col gap-5 p-6 sm:p-7", layout.wide && "sm:flex-row sm:items-center")}>
                  <ObjectSlot id={t.id} className={cn("max-w-[112px] sm:max-w-[150px]", layout.wide ? "sm:order-2 sm:max-w-[190px] sm:shrink-0" : t.id === "klantvraag" && "lg:my-auto lg:max-w-[230px] lg:self-center")} />
                  <div className={cn(layout.wide && "sm:flex-1")}>
                    <h3 className="text-[21px] font-semibold tracking-[-0.025em]">{t.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-lv-body">{t.body}</p>
                    <Link to={`/voorbeelden#${t.id}`} className="group mt-4 inline-flex items-center gap-1.5 text-[14.5px] font-medium text-lv-ink underline-offset-4 hover:underline">
                      {home.build.tileLink}<span className="sr-only">: {t.title}</span>
                      <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                    </Link>
                  </div>
                </Card>
              </Reveal>
            );
          })}
          <Reveal delay={0.12} className="md:col-span-2 lg:col-span-1">
            <div className="flex h-full flex-col justify-between gap-6 rounded-card bg-lv-ink p-6 text-white shadow-float sm:p-7">
              <div>
                <h3 className="text-[21px] font-semibold tracking-[-0.025em]">{home.build.otherTitle}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/75">{home.build.otherBody}</p>
              </div>
              <CtaLink to={checkHref({ source: "home-build", category, process })} ctaId="home-build" variant="lime" className="self-start">{ctaLabels.primary}</CtaLink>
            </div>
          </Reveal>
        </div>
        <Reveal className="mt-8">
          <CtaLink to="/voorbeelden" ctaId="home-build-all" variant="secondary">{home.showcase.allLink}</CtaLink>
        </Reveal>
      </Section>

      {/* 6 — Waarom wij: smaller ink-paneel op wit, als contrast in het ritme */}
      <section data-section="waarom" className="px-4 py-16 sm:px-6 md:py-24">
        <Reveal className="mx-auto max-w-5xl">
          <div className="rounded-[32px] bg-lv-ink px-6 py-12 text-white shadow-float-lg sm:px-10 md:px-14 md:py-16">
            <h2 className="max-w-xl text-balance text-[clamp(2rem,4.4vw,3.3rem)] font-medium leading-[1.05] tracking-[-0.03em]">{home.why.h2}</h2>
            <ul className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
              {home.why.points.map((p) => (
                <li key={p.title} className="border-t border-white/15 pt-6">
                  <h3 className="flex items-center gap-3 text-[19px] font-semibold tracking-[-0.02em]">
                    <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-lv-lime" />
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/75">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* 7 — Prijzen: compact, met bovenaan dat gesprek en plan gratis zijn */}
      <Section name="prijzen" className="pt-4 md:pt-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHead title={home.pricing.h2} />
          <Reveal>
            <p data-free-line className="inline-flex items-center rounded-full bg-white px-4 py-2 text-[15px] font-medium text-lv-ink shadow-button-light ring-1 ring-black/[0.05]">
              {home.pricing.freeLine}
            </p>
          </Reveal>
        </div>
        <Reveal className="mt-10"><PricingCards source="home-pricing" category={category} /></Reveal>
        <Reveal className="mt-6">
          <CtaLink to="/prijzen" ctaId="home-pricing-all" variant="text">{home.pricing.link}</CtaLink>
        </Reveal>
      </Section>

      {/* 8 — Vragen: smal, kop links */}
      <Section name="vragen" tone="surface">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <SectionHead title={home.faqTitle} className="lg:sticky lg:top-28 lg:self-start" />
          <Reveal><Faq ids={home.faqIds} /></Reveal>
        </div>
      </Section>

      <ClosingCta source="home-closing" category={category} process={process} />
    </SiteLayout>
  );
}
