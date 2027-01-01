import { Link } from "react-router-dom";
import { ArrowUpRight, Check, X } from "lucide-react";
import { branchById, branchPage as L, branches, branchPath } from "@/content/branches";
import { crumbsFor } from "@/content/breadcrumbs";
import { cases } from "@/content/cases";
import { home } from "@/content/pages";
import { packages } from "@/content/pricing";
import { branchSchema } from "@/content/schema";
import { services, servicePath } from "@/content/services";
import { ctaLabels } from "@/content/site";
import type { BranchId } from "@/content/types";
import { checkHref } from "@/lib/cta";
import { cn } from "@/lib/utils";
import { Seo } from "@/components/site/Seo";
import { Layout, PageHero, Button, Reveal, SectionHead, WorkCard, ChatFaq, ClosingBurst, TextLink } from "@/components/nx";
import { SolutionExplorer } from "@/components/branches/SolutionExplorer";

/**
 * Branchepagina (docs/branches/README.md): één sjabloon, de inhoud komt uit `branches`. Volgorde: hero → wat er speelt
 * en wat je herkent → toepassingen per onderdeel van het bedrijf → één uitgewerkt voorbeeld → aansluiting op systemen
 * en aanpak → waar we op letten → cases (als die er zijn) → eerste stap → vragen → verder kijken → slot.
 */
export default function BranchPage({ id }: { id: BranchId }) {
  const b = branchById(id)!;
  const source = `branche-${b.id}`;
  const ctx = { category: b.categoryId, process: b.process };
  const pkg = packages.find((p) => p.id === b.firstStep.packageId)!;
  const others = branches.filter((x) => x.id !== b.id && (x.indexable || !b.indexable));
  const related = (b.caseSlugs ?? []).map((s) => cases.find((c) => c.slug === s)).filter((c): c is NonNullable<typeof c> => !!c && c.published);
  const linked = [...new Set(b.solutions.map((s) => s.service).filter((s): s is string => !!s))].map((slug) => services.find((x) => x.slug === slug)!);

  return (
    <Layout>
      <Seo title={b.seoTitle} description={b.seoDescription} path={branchPath(b.id)} noindex={!b.indexable} schema={branchSchema(b)} crumb={b.name} />
      <PageHero
        crumbs={crumbsFor(branchPath(b.id), b.name) ?? undefined}
        eyebrow={b.name}
        title={b.h1}
        intro={b.sub}
        actions={
          <>
            <Button to={checkHref({ ...ctx, source })} ctaId={`${source}-hero`} variant="blue">{ctaLabels.primary}</Button>
            <Button to="#toepassingen" variant="light" arrow={false}>{L.heroSecondary}</Button>
          </>
        }
      />

      {/* Wat er speelt + wat je herkent */}
      <section id="herkenbaar" data-tone="light" className="nx-section scroll-mt-24">
        <div className="nx-gutter grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div data-branch-context className="lg:sticky lg:top-[120px] lg:self-start">
            <SectionHead eyebrow={L.contextEyebrow} title={b.context.title} />
            <Reveal delay={0.06}><p className="nx-lead mt-7 max-w-[560px] text-nx-body">{b.context.body}</p></Reveal>
            <Reveal delay={0.1}>
              <ul className="mt-7 flex flex-wrap gap-2">
                {b.subsegments.map((s) => <li key={s} className="rounded-full bg-nx-grey px-3.5 py-1.5 text-[14px] text-nx-body">{s}</li>)}
              </ul>
            </Reveal>
          </div>
          <div>
            <Reveal><h2 className="nx-h4">{L.painsTitle}</h2></Reveal>
            <ul className="mt-6 divide-y divide-[var(--nx-line)] border-y border-[var(--nx-line)]">
              {b.pains.map((p, i) => (
                <Reveal as="li" key={p.title} delay={Math.min(i, 5) * 0.04} className="grid gap-2 py-6 sm:grid-cols-[auto_1fr] sm:gap-6">
                  <span aria-hidden className="nx-label pt-1 text-nx-orange">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-[19px] font-medium leading-snug tracking-[-0.02em]">{p.title}</h3>
                    <p className="mt-2 text-[16px] leading-[1.55] text-nx-body">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Toepassingen, te filteren per onderdeel van het bedrijf */}
      <section id="toepassingen" data-tone="light" className="nx-panel nx-grey nx-section scroll-mt-24">
        <div className="nx-gutter">
          <SectionHead eyebrow={L.solutionsEyebrow} title={L.solutionsTitle} intro={L.solutionsIntro} />
          <div className="mt-12"><SolutionExplorer branch={b} source={source} /></div>
        </div>
      </section>

      {/* Eén uitgewerkt voorbeeld: wat het systeem doet en wat het team beslist */}
      <section id="voorbeeld" data-tone="dark" className="nx-panel nx-dark nx-section mt-[10px] scroll-mt-24">
        <div className="nx-gutter grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="lg:sticky lg:top-[120px] lg:self-start">
            <SectionHead dark eyebrow={L.exampleEyebrow} title={b.example.title} />
            <Reveal delay={0.06}><p className="nx-lead mt-7 max-w-[480px] text-nx-on-dark">{b.example.intro}</p></Reveal>
            <Reveal delay={0.1}><p className="mt-6 max-w-[480px] text-[14px] leading-[1.55] text-white/50">{L.exampleNote}</p></Reveal>
          </div>
          <ol data-branch-example>
            {b.example.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={Math.min(i, 5) * 0.05} className="relative flex gap-5 pb-9 last:pb-0">
                {i < b.example.steps.length - 1 && <span aria-hidden className="absolute bottom-0 left-[17px] top-11 w-px bg-white/15" />}
                <span aria-hidden className={cn("flex h-9 w-9 flex-none items-center justify-center rounded-full text-[13px] font-medium", s.actor === "team" ? "bg-nx-blue text-white" : "bg-white/10 text-white")}>{i + 1}</span>
                <div>
                  <p className={cn("nx-label", s.actor === "team" ? "text-nx-blue" : "text-white/50")}>{L.actorLabels[s.actor]}</p>
                  <h3 className="nx-h4 mt-2">{s.title}</h3>
                  <p className="mt-2 max-w-[560px] text-[16px] leading-[1.55] text-nx-on-dark">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Aansluiting op systemen + van gesprek tot beheer */}
      <section id="aanpak" data-tone="light" className="nx-section scroll-mt-24">
        <div className="nx-gutter">
          <SectionHead eyebrow={L.buildEyebrow} title={L.buildTitle} intro={L.buildIntro} action={<TextLink to="/aanpak">{L.approachLink}</TextLink>} />
          <div className="mt-12 grid gap-[10px] lg:grid-cols-2">
            <Reveal className="rounded-tile bg-nx-grey p-[clamp(28px,3vw,44px)]">
              <h3 className="nx-h4">{b.build.systems.title}</h3>
              <ul className="mt-6 flex flex-wrap gap-2">
                {b.build.systems.items.map((s) => <li key={s} className="rounded-full bg-white px-4 py-2 text-[15px]">{s}</li>)}
              </ul>
              <p className="mt-6 text-[14.5px] leading-[1.55] text-nx-body">{b.build.systems.note}</p>
            </Reveal>
            <Reveal delay={0.06} className="rounded-tile bg-nx-grey p-[clamp(28px,3vw,44px)]">
              <h3 className="nx-h4">{L.phasesTitle}</h3>
              <ol className="mt-5 divide-y divide-[var(--nx-line)]">
                {b.build.phases.map((p, i) => (
                  <li key={p.title} className="grid grid-cols-[auto_1fr] gap-4 py-3.5 text-[15.5px] leading-[1.55]">
                    <span aria-hidden className="nx-label pt-1 text-nx-orange">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-nx-body"><span className="font-medium text-nx-ink">{p.title}. </span>{p.body}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <div className="mt-[clamp(56px,6vw,96px)] grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div>
              <SectionHead eyebrow={L.practicesEyebrow} title={L.practicesTitle} />
              <Reveal delay={0.06}><p className="nx-lead mt-7 max-w-[440px] text-nx-body">{L.practicesIntro}</p></Reveal>
            </div>
            <div>
              <ul data-branch-practices className="divide-y divide-[var(--nx-line)] border-y border-[var(--nx-line)]">
                {b.practices.map((p) => (
                  <Reveal as="li" key={p.title} className="flex gap-4 py-5">
                    <Check aria-hidden className="mt-1 h-5 w-5 flex-none text-nx-blue" strokeWidth={2.5} />
                    <div>
                      <h3 className="text-[18px] font-medium leading-snug tracking-[-0.02em]">{p.title}</h3>
                      <p className="mt-1.5 text-[16px] leading-[1.55] text-nx-body">{p.body}</p>
                    </div>
                  </Reveal>
                ))}
              </ul>
              <Reveal className="mt-8 rounded-tile bg-nx-grey p-7">
                <h3 className="text-[17px] font-medium">{L.notDoingTitle}</h3>
                <ul className="mt-4 space-y-2.5 text-[15.5px] text-nx-body">
                  {b.notDoing.map((x) => <li key={x} className="flex gap-2.5"><X aria-hidden className="mt-1 h-4 w-4 flex-none" />{x}</li>)}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Cases met dezelfde techniek, alleen als ze er zijn */}
      {related.length > 0 && (
        <section id="cases" data-tone="light" className="nx-panel nx-grey nx-section scroll-mt-24">
          <div className="nx-gutter">
            <SectionHead eyebrow={L.casesEyebrow} title={L.casesTitle} intro={L.casesIntro} action={<TextLink to="/cases">{L.allCases}</TextLink>} />
            <div className="mt-12 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
              {related.map((c, i) => <Reveal key={c.slug} delay={i * 0.06}><WorkCard c={c} index={i} /></Reveal>)}
            </div>
          </div>
        </section>
      )}

      {/* Eerste stap */}
      <section data-section="eerste-stap" data-tone="dark" className={cn("nx-panel nx-dark", related.length > 0 && "mt-[10px]")}>
        <div className="nx-gutter flex flex-col gap-10 py-[clamp(48px,6vw,88px)] lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-[720px]">
            <Reveal><p className="nx-label text-nx-orange">{L.firstStepEyebrow}</p></Reveal>
            <Reveal delay={0.05}><h2 className="nx-h3 mt-5">{b.firstStep.title}</h2></Reveal>
            <Reveal delay={0.1}><p className="nx-lead mt-5 text-nx-on-dark">{b.firstStep.body}</p></Reveal>
            <Reveal delay={0.12}><p className="mt-5 text-[15px] text-white/60">{L.packagePrefix} {pkg.name}. <Link to="/prijzen" className="text-white underline underline-offset-4">{L.pricingLink}</Link></p></Reveal>
          </div>
          <Reveal delay={0.15} className="flex-none">
            <Button to={checkHref({ ...ctx, source: `${source}-eerste-stap` })} ctaId={`${source}-eerste-stap`} variant="blue">{ctaLabels.primary}</Button>
            <p className="mt-4 max-w-[300px] text-[13.5px] leading-[1.5] text-white/55">{ctaLabels.micro}</p>
          </Reveal>
        </div>
      </section>

      <ChatFaq eyebrow={L.faqEyebrow} title={L.faqTitle} ids={b.faqIds} extra={b.faqs} />

      {/* Verder kijken: diensten achter de toepassingen, andere branches, bronnen */}
      <section data-tone="light" className="nx-gutter pb-[var(--nx-section)]">
        <div className="grid gap-[10px] md:grid-cols-2">
          {linked.length > 0 && (
            <Reveal className="rounded-tile bg-nx-grey p-[clamp(28px,3vw,44px)]">
              <p className="nx-label text-nx-orange">{L.relatedEyebrow}</p>
              <h2 className="nx-h4 mt-4">{L.servicesTitle}</h2>
              <ul data-branch-services className="mt-5 divide-y divide-[var(--nx-line)]">
                {linked.map((s) => (
                  <li key={s.slug}>
                    <Link to={servicePath(s.slug)} className="group flex min-h-[48px] items-center justify-between gap-4 py-3 text-[16px]">
                      {s.name}<ArrowUpRight aria-hidden className="h-4 w-4 flex-none text-nx-faint transition-colors group-hover:text-nx-ink" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
          <Reveal delay={0.06} className="rounded-tile bg-nx-grey p-[clamp(28px,3vw,44px)]">
            <p className="nx-label text-nx-orange">{L.relatedEyebrow}</p>
            <h2 className="nx-h4 mt-4">{L.otherTitle}</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {others.map((o) => <li key={o.id}><Link to={branchPath(o.id)} className="inline-flex min-h-[44px] items-center rounded-full bg-white px-4 text-[15px] hover:bg-[#e9e9e9]">{o.name}</Link></li>)}
            </ul>
            <p className="mt-6"><TextLink to="/voorbeelden#branches">{L.backLink}</TextLink></p>
            {b.sources.length > 0 && (
              <div data-branch-sources className="mt-8 border-t border-[var(--nx-line)] pt-5">
                <h3 className="text-[14px] font-medium">{L.sourcesTitle}</h3>
                <ul className="mt-2 space-y-1 text-[14px] text-nx-body">
                  {b.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{s.label}</a></li>)}
                </ul>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      <ClosingBurst title={b.closingH2} body={home.closing.body} source={`${source}-bottom`} />
    </Layout>
  );
}
