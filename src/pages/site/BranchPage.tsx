import { Link } from "react-router-dom";
import { ArrowRight, Check, X } from "lucide-react";
import { branchById, branchPage as L, branches, branchPath } from "@/content/branches";
import { DEMO_CLOSING, DEMO_LABEL } from "@/content/demos";
import { home } from "@/content/pages";
import { packages } from "@/content/pricing";
import { branchSchema } from "@/content/schema";
import { ctaLabels } from "@/content/site";
import type { BranchId } from "@/content/types";
import { checkHref, demoHref } from "@/lib/cta";
import { cn } from "@/lib/utils";
import { SiteLayout, Seo, Section, SectionHead, Reveal, CtaLink, Faq, Eyebrow, Card, ClosingCta } from "@/components/site";

/**
 * Branchepagina (spec 2026-11-04-branchepaginas): één sjabloon, de inhoud komt uit `branches`. Volgorde: wat speelt
 * er, wat herken je, wat bouwen we, een uitgewerkt voorbeeld, hoe we het bouwen, waar we op letten, vragen.
 */
export default function BranchPage({ id }: { id: BranchId }) {
  const b = branchById(id)!;
  const source = `branche-${b.id}`;
  const ctx = { category: b.categoryId, process: b.process };
  const pkg = packages.find((p) => p.id === b.firstStep.packageId)!;
  const others = branches.filter((x) => x.id !== b.id);

  return (
    <SiteLayout>
      <Seo title={b.seoTitle} description={b.seoDescription} path={branchPath(b.id)} noindex={!b.indexable} schema={branchSchema(b)} crumb={b.name} />

      <Section tone="surface" className="pb-12 pt-10 md:pb-16 md:pt-14">
        <Link to="/voorbeelden" className="text-[14px] font-medium text-lv-muted underline-offset-4 hover:underline">{L.backLink}</Link>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <Eyebrow>{b.name}</Eyebrow>
            <SectionHead as="h1" compact title={b.h1} intro={b.sub} />
            <Reveal delay={0.1} className="mt-8">
              <CtaLink to={checkHref({ ...ctx, source })} ctaId={`${source}-hero`}>{ctaLabels.primary}</CtaLink>
            </Reveal>
            <p className="mt-4 text-[13px] leading-relaxed text-lv-muted">{ctaLabels.reassure}</p>
          </div>
          <Reveal delay={0.1}>
            <div data-branch-context className="rounded-[32px] bg-lv-ink p-7 text-white shadow-float-lg sm:p-9">
              <h2 className="text-[21px] font-medium leading-tight tracking-[-0.025em]">{b.context.title}</h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-white/75">{b.context.body}</p>
              <p className="mt-5 text-[13px] leading-relaxed text-white/60">{b.subsegments.join(" · ")}</p>
            </div>
          </Reveal>
        </div>
      </Section>

      <div>
        <nav data-jump-bar aria-label={L.jumpLabel} className="sticky top-[61px] z-30 border-b border-lv-line bg-white/85 px-5 py-3 backdrop-blur-xl sm:px-6">
          <div className="relative mx-auto max-w-6xl">
            <ul className="flex gap-2 overflow-x-auto pr-10 [scrollbar-width:none] sm:pr-0">
              {Object.entries(L.jump).map(([anchor, label]) => (
                <li key={anchor} className="shrink-0">
                  <a href={`#${anchor}`} className="inline-flex items-center rounded-full bg-white px-3.5 py-1.5 text-[14px] font-medium text-lv-ink shadow-button-light ring-1 ring-black/[0.05] transition-colors hover:bg-lv-surface">{label}</a>
                </li>
              ))}
            </ul>
            <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-white/0 sm:hidden" />
          </div>
        </nav>

        <Section id="herkenbaar" name="herkenbaar" className="scroll-mt-28">
          <SectionHead title={L.painsTitle} />
          <ul className="mt-10 grid gap-4 md:mt-12 md:grid-cols-2 lg:grid-cols-3">
            {b.pains.map((p, i) => (
              <li key={p.title} className="h-full">
                <Reveal delay={i * 0.04} className="h-full">
                  <Card className="h-full p-6 sm:p-7">
                    <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.02em]">{p.title}</h3>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-lv-body">{p.body}</p>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="oplossingen" name="oplossingen" tone="surface" className="scroll-mt-28">
          <SectionHead title={L.solutionsTitle} intro={L.solutionsIntro} />
          <ol className="mt-10 space-y-4 md:mt-12">
            {b.solutions.map((s, i) => (
              <li key={s.id} id={s.id} data-branch-solution className="scroll-mt-36">
                <Reveal>
                  <Card float={false} className="grid gap-6 p-6 shadow-float sm:p-8 lg:grid-cols-[1fr_1fr] lg:gap-10">
                    <div>
                      <p className="text-[14px] font-medium text-lv-muted">{String(i + 1).padStart(2, "0")}</p>
                      <h3 className="mt-1 text-[24px] font-semibold leading-tight tracking-[-0.025em]">{s.title}</h3>
                      <p className="mt-4 text-[15.5px] leading-relaxed text-lv-body"><span className="font-medium text-lv-ink">{L.problemLabel}: </span>{s.problem}</p>
                      <p className="mt-3 text-[15.5px] leading-relaxed text-lv-body"><span className="font-medium text-lv-ink">{L.buildLabel}: </span>{s.build}</p>
                    </div>
                    <dl className="space-y-4 rounded-[20px] bg-lv-surface p-5 text-[14.5px] leading-relaxed sm:p-6">
                      <div><dt className="font-medium">{L.sourcesLabel}</dt><dd className="mt-1 text-lv-body">{s.sources.join(" · ")}</dd></div>
                      <div><dt className="font-medium">{L.decidesLabel}</dt><dd className="mt-1 text-lv-body">{s.decides}</dd></div>
                      <div><dt className="font-medium">{L.measuresLabel}</dt><dd className="mt-1 text-lv-body">{s.measures.join(" · ")}</dd></div>
                      <div><dt className="font-medium">{L.packagesLabel}</dt><dd className="mt-1 text-lv-body">{s.packageIds.map((id) => packages.find((p) => p.id === id)!.name).join(" of ")}</dd></div>
                    </dl>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="voorbeeld" name="voorbeeld" className="scroll-mt-28">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div className="lg:sticky lg:top-40 lg:self-start">
            <SectionHead eyebrow={DEMO_LABEL} title={b.example.title} intro={b.example.intro} />
            <p className="mt-6 text-[13.5px] leading-relaxed text-lv-muted">{DEMO_CLOSING}</p>
            {b.relatedDemo && (
              <Link to={demoHref(b.relatedDemo, source)} className="group mt-5 inline-flex items-center gap-1.5 text-[15px] font-medium underline-offset-4 hover:underline">
                {home.showcase.allLink} <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>
          <ol data-branch-example>
            {b.example.steps.map((s, i) => (
              <li key={s.title} className="relative flex gap-5 pb-8 last:pb-0">
                {i < b.example.steps.length - 1 && <span aria-hidden className="absolute bottom-0 left-[15px] top-9 w-px bg-lv-line" />}
                <span aria-hidden className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold", s.actor === "team" ? "bg-lv-lime text-lv-ink" : "bg-lv-surface text-lv-ink ring-1 ring-black/[0.05]")}>{i + 1}</span>
                <div>
                  <p className="text-[13.5px] font-medium text-lv-muted">{L.actorLabels[s.actor]}</p>
                  <h3 className="mt-0.5 text-[19px] font-semibold tracking-[-0.02em]">{s.title}</h3>
                  <p className="mt-1.5 text-[15.5px] leading-relaxed text-lv-body">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          </div>
        </Section>

        <Section id="bouwen" name="bouwen" tone="surface" className="scroll-mt-28">
          <SectionHead title={L.buildTitle} intro={L.buildIntro} />
          <ol data-branch-layers className="mt-10 grid gap-3 md:mt-12 md:grid-cols-2 lg:grid-cols-4">
            {b.build.layers.map((l, i) => (
              <li key={l.title} className="rounded-[20px] bg-white p-6 shadow-button-light ring-1 ring-black/[0.04]">
                <p className="text-[12.5px] font-medium text-lv-muted">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-[19px] font-semibold tracking-[-0.02em]">{l.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-lv-body">{l.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="text-[21px] font-semibold tracking-[-0.025em]">{b.build.systems.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {b.build.systems.items.map((s) => <li key={s} className="rounded-full bg-white px-3.5 py-1.5 text-[14px] ring-1 ring-black/[0.06]">{s}</li>)}
              </ul>
              <p className="mt-4 text-[14px] leading-relaxed text-lv-muted">{b.build.systems.note}</p>
            </div>
            <div>
              <h3 className="text-[21px] font-semibold tracking-[-0.025em]">{L.phasesTitle}</h3>
              <ol className="mt-4 space-y-3">
                {b.build.phases.map((p) => (
                  <li key={p.title} className="text-[15.5px] leading-relaxed text-lv-body"><span className="font-medium text-lv-ink">{p.title}: </span>{p.body}</li>
                ))}
              </ol>
            </div>
          </div>
        </Section>

        <Section id="aanpak" name="aanpak" className="scroll-mt-28">
          <SectionHead title={L.practicesTitle} intro={L.practicesIntro} />
          <ul data-branch-practices className="mt-10 grid gap-x-10 gap-y-7 md:mt-12 md:grid-cols-2">
            {b.practices.map((p) => (
              <li key={p.title} className="flex gap-3">
                <Check aria-hidden className="mt-1 h-5 w-5 shrink-0" />
                <div>
                  <h3 className="text-[18px] font-semibold tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-1.5 text-[15.5px] leading-relaxed text-lv-body">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-12 rounded-card p-7 ring-1 ring-lv-line sm:p-8">
            <h3 className="text-[19px] font-semibold tracking-[-0.02em]">{L.notDoingTitle}</h3>
            <ul className="mt-4 grid gap-3 text-[15.5px] text-lv-body md:grid-cols-3">
              {b.notDoing.map((x) => <li key={x} className="flex gap-2.5"><X aria-hidden className="mt-1 h-4 w-4 shrink-0" />{x}</li>)}
            </ul>
          </div>
        </Section>

        <section data-section="eerste-stap" className="px-4 py-6 sm:px-6 md:py-10">
          <Reveal className="mx-auto max-w-5xl">
            <div className="flex flex-col gap-8 rounded-[32px] bg-lv-ink px-6 py-10 text-white shadow-float-lg sm:px-10 md:flex-row md:items-center md:justify-between md:px-14 md:py-12">
              <div className="max-w-xl">
                <h2 className="text-balance text-[clamp(1.6rem,3.2vw,2.4rem)] font-medium leading-[1.08] tracking-[-0.03em]">{b.firstStep.title}</h2>
                <p className="mt-3 text-[16px] leading-relaxed text-white/75">{b.firstStep.body}</p>
                <p className="mt-3 text-[14px] text-white/60">{L.packagePrefix} {pkg.name}. <Link to="/prijzen" className="underline underline-offset-4">{L.pricingLink}</Link></p>
              </div>
              <CtaLink to={checkHref({ ...ctx, source: `${source}-eerste-stap` })} ctaId={`${source}-eerste-stap`} variant="lime" className="shrink-0 self-start md:self-center">{ctaLabels.primary}</CtaLink>
            </div>
          </Reveal>
        </section>

        <Section id="vragen" name="vragen" className="scroll-mt-28">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHead title={L.faqTitle} />
            <Faq extra={b.faqs} ids={b.faqIds} />
          </div>
          {b.sources.length > 0 && (
            <div data-branch-sources className="mt-14 border-t border-lv-line pt-6">
              <h2 className="text-[14px] font-medium">{L.sourcesTitle}</h2>
              <ul className="mt-2 space-y-1 text-[13.5px] text-lv-muted">
                {b.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{s.label}</a></li>)}
              </ul>
            </div>
          )}
          {others.length > 0 && (
            <div className="mt-10">
              <h2 className="text-[14px] font-medium">{L.otherTitle}</h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {others.map((o) => <li key={o.id}><Link to={branchPath(o.id)} className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-[14px] font-medium ring-1 ring-black/[0.06] hover:bg-lv-surface">{o.name}</Link></li>)}
              </ul>
            </div>
          )}
        </Section>
      </div>

      <ClosingCta source={`${source}-bottom`} title={b.closingH2} category={b.categoryId} process={b.process} />
    </SiteLayout>
  );
}
