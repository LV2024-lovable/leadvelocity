import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { casePage, casePath, cases, publishedCases } from "@/content/cases";
import { home } from "@/content/pages";
import { ctaLabels } from "@/content/site";
import { checkHref } from "@/lib/cta";
import { Seo } from "@/components/site/Seo";
import { Layout, Button, Reveal, SplitHeading, Tag, Scene, ClosingBurst, type SceneId } from "@/components/nx";

/** /cases/<slug>: kop, groot beeld, kerngegevens, uitdaging, wat we bouwden, wat het team beslist, volgende case. */
export default function CasePage({ slug }: { slug: string }) {
  const c = cases.find((x) => x.slug === slug)!;
  const list = publishedCases;
  const next = list[(list.findIndex((x) => x.slug === c.slug) + 1) % list.length];
  const metrics = c.metrics.filter((m) => m.value);
  const facts: { label: string; value: string }[] = [
    { label: "Soort", value: c.kind === "Klant" ? "Klantcase" : c.kind },
    { label: "Sector", value: c.sector },
    ...(c.period ? [{ label: "Periode", value: c.period }] : []),
    ...metrics.map((m) => ({ label: m.label, value: m.value! })),
  ];
  return (
    <Layout>
      <Seo title={c.seoTitle} description={c.seoDescription} path={casePath(c.slug)} noindex={!c.published} />
      <section data-tone="dark" className="nx-panel nx-dark relative isolate">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_70%_at_85%_10%,rgba(58,122,242,0.22),transparent_70%)]" />
        <div className="nx-gutter relative pb-[clamp(40px,5vw,64px)] pt-[150px]">
          <Reveal><Link to="/cases" className="nx-label inline-flex items-center gap-2 text-white/60 hover:text-white"><ArrowLeft aria-hidden className="h-3.5 w-3.5" />{casePage.backLink}</Link></Reveal>
          <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[980px]">
              <Reveal><Tag tone="light">{c.client} · {c.kind}</Tag></Reveal>
              <SplitHeading as="h1" text={c.title} className="nx-h1 mt-7" delay={0.1} />
            </div>
            <Reveal delay={0.4} className="lg:max-w-[420px]"><p className="nx-lead text-white/75">{c.intro}</p></Reveal>
          </div>
        </div>
      </section>

      <Reveal className="mx-2 mt-2 aspect-[16/8] overflow-hidden rounded-panel max-md:aspect-[6/5]"><Scene id={c.slug as SceneId} /></Reveal>

      <section data-tone="light" className="nx-section">
        <div className="nx-gutter">
          <dl className="grid grid-cols-2 gap-[10px] md:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
            {facts.map((f, i) => (
              <Reveal key={f.label} delay={i * 0.05} className="rounded-tile bg-nx-grey p-6">
                <dt className="nx-label text-nx-body">{f.label}</dt>
                <dd className="nx-h4 mt-4">{f.value}</dd>
              </Reveal>
            ))}
          </dl>

          <div className="mt-[clamp(64px,7vw,112px)] grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <div className="lg:sticky lg:top-[120px] lg:self-start">
              <Reveal><Tag>{casePage.challengeTitle}</Tag></Reveal>
              <Reveal delay={0.05}><p className="nx-h4 mt-6 leading-[1.35]">{c.challenge}</p></Reveal>
            </div>
            <div>
              <Reveal><Tag>{casePage.builtTitle}</Tag></Reveal>
              <ol className="mt-6 border-t border-[var(--nx-line)]">
                {c.built.map((b, i) => (
                  <Reveal as="li" key={b} delay={i * 0.04} className="flex gap-6 border-b border-[var(--nx-line)] py-5">
                    <span className="nx-label pt-1.5 text-nx-faint">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[18px] tracking-[-0.02em]">{b}</span>
                  </Reveal>
                ))}
              </ol>
              {c.teamDecides && (
                <Reveal className="mt-10 rounded-tile bg-nx-ink p-8 text-white" data-tone="dark">
                  <p className="nx-label text-white/60">{casePage.decidesTitle}</p>
                  <p className="nx-h4 mt-5 leading-[1.35]">{c.teamDecides}</p>
                </Reveal>
              )}
              {c.result && (
                <Reveal className="mt-10">
                  <Tag>{casePage.resultTitle}</Tag>
                  <p className="nx-lead mt-5 text-nx-body">{c.result}</p>
                </Reveal>
              )}
              <Reveal className="mt-10 flex flex-wrap gap-2.5">
                <Button to={checkHref({ source: `case_${c.slug}` })} ctaId={`case_${c.slug}`} variant="blue">{ctaLabels.primary}</Button>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section data-tone="light" className="nx-gutter">
        <Link to={casePath(next.slug)} className="group grid items-center gap-8 border-t border-[var(--nx-line)] pt-10 md:grid-cols-[1fr_auto]">
          <div>
            <p className="nx-label text-nx-body">Volgende case</p>
            <p className="nx-h2 mt-4 transition-colors duration-500 group-hover:text-nx-blue">{next.client}</p>
            <p className="mt-3 text-[17px] text-nx-body">{next.summary}</p>
          </div>
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-nx-ink text-white transition-transform duration-700 ease-nx group-hover:rotate-45"><ArrowUpRight aria-hidden className="h-6 w-6" /></span>
        </Link>
      </section>

      <ClosingBurst title={home.closing.h2} body={home.closing.body} source={`case_${c.slug}_closing`} />
    </Layout>
  );
}
