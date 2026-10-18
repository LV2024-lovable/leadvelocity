import { useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { ArrowRight, Check, X } from "lucide-react";
import { home, buildH2For } from "@/content/pages";
import { categories, categoryById } from "@/content/categories";
import { demoById, demos } from "@/content/demos";
import { faqById } from "@/content/faq";
import { ctaLabels } from "@/content/site";
import type { CategoryId } from "@/content/types";
import { checkHref, demoHref, parseCheckContext } from "@/lib/cta";
import {
  SiteLayout, Seo, Section, SectionHead, Reveal, CtaLink, DemoStepper, PricingCards, Faq, Eyebrow, SegmentPicker,
  ExposureArt, CATEGORY_TONE, Pill, NumberedTabs, MediaCard, PartnerTrack, ClosingCta, SituationList,
} from "@/components/site";

export default function Home() {
  const initial = parseCheckContext(useLocation().search).category;
  const [segment, setSegmentState] = useState<CategoryId | undefined>(initial);
  const [, setSearchParams] = useSearchParams();
  /** De keuze komt ook in de URL (?category=), zodat de vaste onderbalk op mobiel dezelfde context meestuurt. */
  const setSegment = (id: CategoryId) => {
    setSegmentState(id);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("category", id);
      return next;
    }, { replace: true, preventScrollReset: true });
  };
  const c = segment ? categoryById(segment) : undefined;

  const h1 = `${home.hero.h1Prefix} ${c?.audience ?? home.hero.audienceGeneric}.`;
  const sub = c?.sub ?? home.hero.sub;
  const situations = c?.situations ?? home.genericSituations;
  const demo = demoById(c?.demoId ?? "offerte-intake")!;
  const ctx = (source: string) => checkHref({ source, category: c?.id, process: c?.processKey });

  return (
    <SiteLayout>
      <Seo title={home.seoTitle} description={home.seoDescription} path="/" />

      {/* 1 — Hero, gecentreerd; compact zodat beeld en demokaart boven de vouw beginnen (D1) */}
      <section className="px-5 pt-8 sm:px-6 md:pt-10">
        <div className="mx-auto max-w-5xl text-center">
          <Pill>{home.hero.eyebrow}</Pill>
          <h1 className="mt-5 break-words text-balance font-display text-[clamp(2.3rem,6.4vw,4.8rem)] font-normal leading-[1.02] tracking-[-0.015em]" aria-live="polite">{h1}</h1>
          <p className="mx-auto mt-4 max-w-3xl text-[16.5px] leading-relaxed text-lv-body md:mt-5 md:text-[18px]">{sub}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:mt-7">
            <CtaLink to={ctx("home-hero")} ctaId="home-hero-check" trackParams={{ category: c?.id }}>{ctaLabels.primary}</CtaLink>
            <CtaLink to={demoHref(c?.demoId, "home-hero")} ctaId="home-hero-demo" variant="secondary">{home.hero.secondary}</CtaLink>
          </div>
          {/* C7: regel 1 de risico-omkering; regel 2 (vanaf sm, zonder gekozen doelgroep) voor wie. Het analysebedrag staat in Samenwerken en Prijzen. */}
          <p className="mx-auto mt-4 max-w-3xl text-[13px] leading-relaxed text-lv-muted">{ctaLabels.reassure}</p>
          {!c && <p className="mx-auto mt-1 hidden max-w-3xl text-[13px] leading-relaxed text-lv-muted sm:block">{home.hero.forWho}</p>}
          <div className="mt-6">
            <SegmentPicker value={segment} onChange={setSegment} label={home.hero.pickerLabel} align="center" inline />
          </div>
        </div>

        <ExposureArt tone="dusk" className="mx-auto mt-8 max-w-6xl">
          <div className="flex flex-col gap-4 p-3 sm:p-6 md:gap-6 md:p-8">
            <div className="flex justify-start">
              {c ? (
                <Link to={`/${c.id}`} className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-[12.5px] font-medium text-white ring-1 ring-white/15 backdrop-blur hover:bg-black/70 focus-visible:ring-2 focus-visible:ring-white">
                  {home.hero.moreAbout} {c.name.toLowerCase()} <ArrowRight aria-hidden className="h-3.5 w-3.5" />
                </Link>
              ) : <Pill tone="dark" dot>{home.hero.artTop}</Pill>}
            </div>
            <div className="mx-auto w-full max-w-xl">
              <DemoStepper key={demo.id} demo={demo} source="home-hero" compact />
            </div>
            <div className="flex justify-end"><Pill tone="dark">{home.hero.artBottom}</Pill></div>
          </div>
        </ExposureArt>
      </section>

      {/* 2 — Herkenbaar */}
      <Section story="herkenbaar">
        <SectionHead story="herkenbaar" align="center" title={home.recognize.h2} />
        <SituationList items={situations} className="mx-auto mt-10 max-w-4xl md:mt-12" />
        <p className="mx-auto mt-8 max-w-2xl text-center text-[15.5px] leading-relaxed text-lv-body">{home.recognize.costLine}</p>

        {/* Status quo (M2) en waarom nu (M3): binnen Herkenbaar, geen eigen verhaalstap */}
        <div data-alternatives className="mx-auto mt-16 max-w-5xl md:mt-20">
          <Reveal>
            <h3 className="text-balance text-center font-display text-[26px] font-normal leading-tight tracking-[-0.015em]">{home.alternatives.title}</h3>
          </Reveal>
          <ul className="mt-8 grid gap-3 md:grid-cols-3">
            {home.alternatives.items.map((x, i) => (
              <li key={x.faqId} className="h-full">
                <Reveal delay={i * 0.05} className="h-full rounded-[24px] bg-white p-7 ring-1 ring-lv-line">
                  <h4 className="font-display text-[19px] font-medium leading-snug tracking-[-0.015em]">{x.lead}</h4>
                  <p className="mt-3 text-[15px] leading-relaxed text-lv-body">{faqById(x.faqId).a}</p>
                </Reveal>
              </li>
            ))}
          </ul>
          {/* De UWV-bron gaat over de groothandel: alleen zonder gekozen doelgroep of bij groothandels. */}
          {(!c || c.id === "groothandels") && (
            <p data-why-now className="mx-auto mt-8 max-w-2xl text-center text-[14px] leading-relaxed text-lv-muted">
              {home.whyNow.text}{" "}
              <a href={home.whyNow.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-lv-ink">{home.whyNow.sourceLabel}</a>
            </p>
          )}
        </div>
      </Section>

      {/* 3 — Wat we bouwen */}
      <Section story="bouwen">
        <SectionHead story="bouwen" align="center" title={buildH2For(c?.audience)} intro={home.difference} />
        <div className="mt-12">
          <NumberedTabs value={segment} onChange={setSegment} />
        </div>
        <ul className="mx-auto mt-10 grid max-w-4xl gap-x-8 gap-y-3 text-[15px] text-lv-body sm:grid-cols-2">
          {home.fits.points.map((p) => <li key={p} className="flex gap-3"><Check aria-hidden className="mt-1 h-4 w-4 shrink-0" />{p}</li>)}
        </ul>
      </Section>

      {/* 4 — Voorbeelden */}
      <Section story="voorbeelden">
        <SectionHead story="voorbeelden" align="center" title={home.showcase.h2} intro={home.showcase.intro} />
        <ul className="mt-12 grid gap-3 md:grid-cols-2">
          {demos.map((d, i) => (
            <li key={d.id} className="h-full">
              <Reveal delay={i * 0.05} className="h-full">
                <MediaCard
                  tone={CATEGORY_TONE[d.categoryId]}
                  label={categoryById(d.categoryId)!.name}
                  title={d.title}
                  body={d.prepared.summary}
                  href={demoHref(d.id, "home-showcase")}
                  cta={home.showcase.cta}
                />
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex justify-center">
          <CtaLink to="/voorbeelden" ctaId="home-examples" variant="secondary" arrow>{home.showcase.allLink}</CtaLink>
        </div>
      </Section>

      {/* 5 — Samenwerken */}
      <Section story="samenwerken">
        <PartnerTrack source="home-partner" />
      </Section>

      {/* 6 — Prijzen, met voor wie dit werkt */}
      <Section story="prijzen" id="pakketten">
        <SectionHead story="prijzen" align="center" title={home.pricing.h2} />
        <div className="mt-12"><PricingCards source="home-packages" /></div>
        <div className="mt-8 flex justify-center">
          <Link to="/prijzen" className="inline-flex items-center gap-1.5 text-[15px] font-medium underline-offset-4 hover:underline">{home.pricing.link}<ArrowRight aria-hidden className="h-4 w-4" /></Link>
        </div>

        <h3 className="mt-20 text-balance text-center font-display text-[26px] font-normal leading-tight tracking-[-0.015em]">{home.qualifier.h2}</h3>
        <div className="mt-8 grid gap-3 md:grid-cols-2">
          <div className="rounded-[24px] bg-white p-8 ring-1 ring-lv-line">
            <Eyebrow>{home.qualifier.fitTitle}</Eyebrow>
            <ul className="space-y-3 text-[15.5px]">{home.qualifier.fit.map((x) => <li key={x} className="flex gap-3"><Check aria-hidden className="mt-1 h-4 w-4 shrink-0" />{x}</li>)}</ul>
          </div>
          <div className="rounded-[24px] border border-lv-line p-8">
            <Eyebrow>{home.qualifier.notFitTitle}</Eyebrow>
            <ul className="space-y-3 text-[15.5px] text-lv-body">{home.qualifier.notFit.map((x) => <li key={x} className="flex gap-3"><X aria-hidden className="mt-1 h-4 w-4 shrink-0" />{x}</li>)}</ul>
          </div>
        </div>
        <div className="mt-12 text-center">
          <p className="mx-auto max-w-3xl font-display text-[22px] font-normal leading-snug">{home.qualifier.doubt}</p>
          <CtaLink to={ctx("home-qualifier")} ctaId="home-qualifier-check" className="mt-6">{ctaLabels.primary}</CtaLink>
        </div>
      </Section>

      {/* 7 — Vragen */}
      <Section story="vragen">
        <SectionHead story="vragen" align="center" title={home.faqTitle} />
        <div className="mx-auto mt-12 max-w-3xl"><Faq ids={home.faqIds} /></div>
      </Section>

      {/* Slot */}
      <ClosingCta source="home-bottom" category={c?.id} process={c?.processKey}>
        <p className="mt-10 text-[14px] text-white/85">
          {home.aboutLine.text}{" "}
          <Link to="/over" className="whitespace-nowrap font-medium text-white underline underline-offset-4">{home.aboutLine.link}</Link>
        </p>
        <p className="mt-3 text-[14px] text-white/85">
          {home.closing.pickLabel}{" "}
          {categories.map((x, i) => (
            <span key={x.id}>
              <Link to={`/${x.id}`} className="underline underline-offset-4 hover:text-white">{x.heroNoun}</Link>{i < categories.length - 1 ? " · " : ""}
            </span>
          ))}
        </p>
      </ClosingCta>
    </SiteLayout>
  );
}
