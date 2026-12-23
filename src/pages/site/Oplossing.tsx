import { Link } from "react-router-dom";
import { crumbsFor } from "@/content/breadcrumbs";
import { ArrowUpRight } from "lucide-react";
import { solutions, solutionPath, solutionsPage, solutionServices } from "@/content/solutions";
import { services, servicePath, servicesPage } from "@/content/services";
import { cases } from "@/content/cases";
import { home } from "@/content/pages";
import { ctaLabels } from "@/content/site";
import { checkHref } from "@/lib/cta";
import { Seo } from "@/components/site/Seo";
import { Layout, PageHero, Button, Reveal, Scene, SectionHead, WorkCard, ClosingBurst, TextLink, solutionIcons } from "@/components/nx";

/** /oplossingen/<slug>: wat het is, voorbeelden, wat het systeem voorbereidt en wat het team beslist, echte cases. */
export default function Oplossing({ slug }: { slug: string }) {
  const s = solutions.find((x) => x.slug === slug)!;
  const related = s.caseSlugs.map((c) => cases.find((x) => x.slug === c)).filter((c): c is NonNullable<typeof c> => !!c && c.published);
  const others = solutions.filter((x) => x.id !== s.id);
  return (
    <Layout>
      <Seo title={s.seoTitle} description={s.seoDescription} path={solutionPath(s.slug)} crumb={s.name} />
      <PageHero
        crumbs={crumbsFor(solutionPath(s.slug), s.name) ?? undefined}
        eyebrow={`${solutionsPage.eyebrow} · ${s.index}`}
        title={s.h1}
        intro={s.intro}
        actions={
          <>
            <Button to={checkHref({ source: `oplossing_${s.id}` })} ctaId={`oplossing_${s.id}`} variant="blue">{ctaLabels.primary}</Button>
            {related.length > 0 && <Button to="#cases" variant="light" arrow={false}>{solutionsPage.casesTitle}</Button>}
          </>
        }
        aside={<p className="nx-h4 text-white/90">{s.name}</p>}
      />

      <section data-tone="light" className="nx-section">
        <div className="nx-gutter grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <Reveal className="aspect-[6/5] overflow-hidden rounded-tile lg:sticky lg:top-[110px] lg:self-start"><Scene id={s.visual} /></Reveal>
          <div>
            <SectionHead eyebrow={solutionsPage.examplesTitle} title={s.short} />
            <ol className="mt-10 border-t border-[var(--nx-line)]">
              {s.examples.map((e, i) => (
                <Reveal as="li" key={e} delay={i * 0.04} className="group flex gap-6 border-b border-[var(--nx-line)] py-5">
                  <span className="nx-label pt-1.5 text-nx-faint transition-colors group-hover:text-nx-orange">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[18px] tracking-[-0.02em] transition-transform duration-700 ease-nx group-hover:translate-x-1.5">{e}</span>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section data-tone="light" className="nx-gutter grid gap-[10px] md:grid-cols-2">
        <Reveal className="rounded-tile bg-nx-grey p-[clamp(28px,3vw,44px)]">
          <p className="nx-label text-nx-body">{solutionsPage.preparesLabel}</p>
          <p className="nx-h3 mt-6">{s.prepares}</p>
        </Reveal>
        <Reveal delay={0.08} className="rounded-tile bg-nx-ink p-[clamp(28px,3vw,44px)] text-white" data-tone="dark">
          <p className="nx-label text-white/60">{solutionsPage.decidesLabel}</p>
          <p className="nx-h3 mt-6">{s.decides}</p>
        </Reveal>
      </section>

      <section data-tone="light" className="nx-section">
        <div className="nx-gutter">
          <SectionHead eyebrow={solutionsPage.servicesTitle} title={s.name} action={<TextLink to="/diensten">{servicesPage.labels.allServices}</TextLink>} />
          <ul className="mt-12 grid gap-[10px] md:grid-cols-2 xl:grid-cols-3">
            {solutionServices[s.id].map((slug) => services.find((x) => x.slug === slug)!).map((sv, i) => (
              <Reveal as="li" key={sv.slug} delay={i * 0.06}>
                <Link to={servicePath(sv.slug)} className="group flex h-full flex-col rounded-tile bg-nx-grey p-7 transition-colors hover:bg-nx-ink hover:text-white">
                  <span className="nx-h4">{sv.name}</span>
                  <span className="mt-3 text-[15.5px] text-nx-body transition-colors group-hover:text-white/70">{sv.short}</span>
                  <ArrowUpRight aria-hidden className="mt-8 h-5 w-5" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="cases" data-tone="light" className="nx-section scroll-mt-24">
        <div className="nx-gutter">
          <SectionHead eyebrow={solutionsPage.casesTitle} title={related.length ? "Gebouwd en in gebruik." : "Een voorbeeld voor je werk."}
            intro={related.length ? undefined : solutionsPage.noCases}
            action={related.length ? <TextLink to="/cases">Alle cases</TextLink> : <TextLink to="/voorbeelden">{solutionsPage.examplesLink}</TextLink>} />
          {related.length > 0 && (
            <div className="mt-12 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
              {related.map((c, i) => <Reveal key={c.slug} delay={i * 0.06}><WorkCard c={c} index={i} /></Reveal>)}
            </div>
          )}
        </div>
      </section>

      <section data-tone="dark" className="nx-panel nx-dark nx-section">
        <div className="nx-gutter">
          <SectionHead dark eyebrow={solutionsPage.otherTitle} title="Of begin bij een ander proces." />
          <ul className="mt-12 grid gap-[10px] md:grid-cols-3">
            {others.map((o, i) => {
              const Icon = solutionIcons[o.id];
              return (
                <Reveal as="li" key={o.id} delay={i * 0.06}>
                  <Link to={solutionPath(o.slug)} className="group relative flex h-full flex-col overflow-hidden rounded-tile bg-white/[0.06] p-7">
                    <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-white transition-transform duration-1000 ease-nx group-hover:scale-y-100" />
                    <span className="relative flex h-11 w-11 items-center justify-center rounded-icon bg-white/10 text-nx-orange transition-colors duration-700 group-hover:bg-nx-grey"><Icon aria-hidden className="h-5 w-5" /></span>
                    <span className="nx-h4 relative mt-10 transition-colors duration-700 group-hover:text-nx-ink">{o.name}</span>
                    <span className="relative mt-3 text-[15px] text-nx-on-dark transition-colors duration-700 group-hover:text-nx-body">{o.short}</span>
                    <ArrowUpRight aria-hidden className="relative mt-8 h-5 w-5 transition-[transform,color] duration-700 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-nx-ink" />
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <ClosingBurst title={home.closing.h2} body={home.closing.body} source={`oplossing_${s.id}_closing`} />
    </Layout>
  );
}
