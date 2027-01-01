import { Link } from "react-router-dom";
import { crumbsFor } from "@/content/breadcrumbs";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import { services, servicePath, servicesPage } from "@/content/services";
import { cases } from "@/content/cases";
import { branchesForService, branchPage, branchPath } from "@/content/branches";
import { home } from "@/content/pages";
import { ctaLabels } from "@/content/site";
import { checkHref } from "@/lib/cta";
import { Seo } from "@/components/site/Seo";
import { serviceSchema } from "@/content/schema";
import { Layout, PageHero, Button, Reveal, SectionHead, Steps, WorkCard, ChatFaq, ClosingBurst, TextLink } from "@/components/nx";

/**
 * /diensten/<slug>: vaste opbouw per dienst (besluit 2026-12-17). Wat is het → wat levert het op → hoe werkt het →
 * oud tegenover nieuw → voor wie en wat bij je team blijft → cases → vragen → verwante diensten → afsluiter.
 * Geen prijzen op deze pagina's; alleen een verwijzing naar /prijzen.
 */
export default function Dienst({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug)!;
  const L = servicesPage.labels;
  const related = s.caseSlugs.map((c) => cases.find((x) => x.slug === c)).filter((c): c is NonNullable<typeof c> => !!c && c.published);
  const siblings = services.filter((x) => x.slug !== s.slug && x.group === s.group).concat(services.filter((x) => x.slug !== s.slug && x.group !== s.group)).slice(0, 3);
  const inBranches = branchesForService(s.slug);
  const source = `dienst_${s.slug.replace(/-/g, "_")}`;

  return (
    <Layout>
      <Seo title={s.seoTitle} description={s.seoDescription} path={servicePath(s.slug)} schema={serviceSchema(s)} crumb={s.name} />
      <PageHero
        crumbs={crumbsFor(servicePath(s.slug), s.name) ?? undefined}
        eyebrow={servicesPage.eyebrow}
        title={s.h1}
        intro={s.intro}
        actions={
          <>
            <Button to={checkHref({ source })} ctaId={source} variant="blue">{ctaLabels.primary}</Button>
            <Button to="#hoe-het-werkt" variant="light" arrow={false}>{L.steps}</Button>
          </>
        }
      />

      {/* Wat is het? */}
      <section data-tone="light" className="nx-section">
        <div className="nx-gutter grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <Reveal><h2 className="nx-h2 max-w-[720px]">{s.whatTitle}</h2></Reveal>
            <Reveal delay={0.06}><p className="nx-lead mt-7 max-w-[680px] text-nx-body">{s.what}</p></Reveal>
          </div>
          <div className="grid content-start gap-[10px]">
            {s.highlights.map((h, i) => (
              <Reveal key={h.title} delay={0.08 + i * 0.06} className="rounded-tile bg-nx-grey p-[clamp(24px,2.6vw,36px)]">
                <h3 className="nx-h4">{h.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.55] text-nx-body">{h.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Wat levert het op */}
      <section data-tone="dark" className="nx-panel nx-dark nx-section">
        <div className="nx-gutter">
          <SectionHead dark eyebrow={L.benefits} title={s.benefitsTitle} />
          <ul className="mt-12 grid gap-[10px] sm:grid-cols-2 xl:grid-cols-4">
            {s.benefits.map((b, i) => (
              <Reveal as="li" key={b.title} delay={i * 0.06} className="rounded-tile bg-white/[0.06] p-7">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-nx-blue text-white"><Check aria-hidden className="h-4 w-4" strokeWidth={3} /></span>
                <h3 className="nx-h4 mt-8">{b.title}</h3>
                <p className="mt-3 text-[15.5px] leading-[1.55] text-nx-on-dark">{b.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Hoe werkt het */}
      <div id="hoe-het-werkt" className="scroll-mt-24">
        <Steps eyebrow={L.steps} title={s.stepsTitle} items={s.steps} freeCount={0} />
      </div>

      {/* Oud tegenover nieuw */}
      <section data-tone="light" className="nx-gutter">
        <SectionHead eyebrow={L.compare} title={s.compare.title} />
        <div className="mt-12 grid gap-[10px] md:grid-cols-2">
          <Reveal className="rounded-tile bg-nx-grey p-[clamp(28px,3vw,44px)]">
            <p className="nx-label text-nx-body">{s.compare.oldLabel}</p>
            <ul className="mt-6 space-y-4">
              {s.compare.old.map((o) => <li key={o} className="flex gap-3 text-[17px] text-nx-body"><Minus aria-hidden className="mt-1 h-4 w-4 flex-none text-nx-faint" />{o}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="rounded-tile bg-nx-ink p-[clamp(28px,3vw,44px)] text-white" data-tone="dark">
            <p className="nx-label text-nx-orange">{s.compare.newLabel}</p>
            <ul className="mt-6 space-y-4">
              {s.compare.new.map((o) => <li key={o} className="flex gap-3 text-[17px]"><Check aria-hidden className="mt-1 h-4 w-4 flex-none text-nx-blue" strokeWidth={3} />{o}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Voor wie + wat bij je team blijft */}
      <section data-tone="light" className="nx-section">
        <div className="nx-gutter grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHead eyebrow={L.forWho} title={L.forWhoTitle} />
            <ul className="mt-10 divide-y divide-[var(--nx-line)] border-y border-[var(--nx-line)]">
              {s.forWho.map((f) => <Reveal as="li" key={f} className="py-4 text-[17px]">{f}</Reveal>)}
            </ul>
          </div>
          <div>
            <SectionHead eyebrow={L.keeps} title={L.keepsTitle} />
            <ul className="mt-10 divide-y divide-[var(--nx-line)] border-y border-[var(--nx-line)]">
              {s.keeps.map((k) => <Reveal as="li" key={k} className="py-4 text-[17px]">{k}</Reveal>)}
            </ul>
            <Reveal><p className="mt-8 text-[15px] text-nx-body">{L.price} <TextLink to="/prijzen">{L.priceLink}</TextLink></p></Reveal>
          </div>
        </div>
      </section>

      {/* Aansluiten op bestaande systemen + verder lezen (optioneel per dienst) */}
      {(s.integrations || s.readMore) && (
        <section data-tone="light" className="nx-gutter pb-[var(--nx-section)]">
          <div className="grid gap-[10px] md:grid-cols-2">
            {s.integrations && (
              <Reveal className="rounded-tile bg-nx-grey p-[clamp(28px,3vw,44px)]">
                <p className="nx-label text-nx-orange">{L.integrations}</p>
                <h2 className="nx-h4 mt-4">{L.integrationsTitle}</h2>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.integrations.map((it) => <li key={it} className="rounded-full bg-white px-4 py-2 text-[15px]">{it}</li>)}
                </ul>
              </Reveal>
            )}
            {s.readMore && (
              <Reveal delay={0.06} className="rounded-tile bg-nx-grey p-[clamp(28px,3vw,44px)]">
                <p className="nx-label text-nx-orange">{L.readMore}</p>
                <ul className="mt-5 divide-y divide-[var(--nx-line)]">
                  {s.readMore.map((r) => <li key={r.href} className="py-3.5"><TextLink to={r.href}>{r.label}</TextLink></li>)}
                </ul>
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* Dezelfde dienst, uitgewerkt per branche (volgt vanzelf uit `service` in branches.ts) */}
      {inBranches.length > 0 && (
        <section data-tone="light" className="nx-gutter pb-[var(--nx-section)]">
          <Reveal className="rounded-tile bg-nx-grey p-[clamp(28px,3vw,44px)]">
            <p className="nx-label text-nx-orange">{branchPage.serviceBacklinks}</p>
            <ul data-service-branches className="mt-5 flex flex-wrap gap-2">
              {inBranches.map((b) => <li key={b.id}><Link to={branchPath(b.id)} className="inline-flex min-h-[44px] items-center rounded-full bg-white px-4 text-[15px] hover:bg-[#e9e9e9]">{b.name}</Link></li>)}
            </ul>
          </Reveal>
        </section>
      )}

      {/* Cases */}
      <section id="cases" data-tone="light" className="nx-panel nx-grey nx-section scroll-mt-24">
        <div className="nx-gutter">
          <SectionHead eyebrow={L.cases} title={related.length ? L.casesTitle : L.noCasesTitle}
            intro={related.length ? undefined : L.noCases}
            action={<TextLink to={related.length ? "/cases" : "/voorbeelden"}>{related.length ? L.allCases : L.examplesLink}</TextLink>} />
          {related.length > 0 && (
            <div className="mt-12 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
              {related.map((c, i) => <Reveal key={c.slug} delay={i * 0.06}><WorkCard c={c} index={i} /></Reveal>)}
            </div>
          )}
        </div>
      </section>

      <ChatFaq eyebrow={L.faq} title={L.faqTitle(s.name)} ids={[]} extra={s.faqs} />

      {/* Verwante diensten */}
      <section data-tone="dark" className="nx-panel nx-dark nx-section">
        <div className="nx-gutter">
          <SectionHead dark eyebrow={L.related} title={L.relatedTitle} action={<TextLink to="/diensten" dark>{L.allServices}</TextLink>} />
          <ul className="mt-12 grid gap-[10px] md:grid-cols-3">
            {siblings.map((o, i) => (
              <Reveal as="li" key={o.slug} delay={i * 0.06}>
                <Link to={servicePath(o.slug)} className="group relative flex h-full flex-col overflow-hidden rounded-tile bg-white/[0.06] p-7">
                  <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-white transition-transform duration-1000 ease-nx group-hover:scale-y-100" />
                  <span className="nx-h4 relative transition-colors duration-700 group-hover:text-nx-ink">{o.name}</span>
                  <span className="relative mt-3 text-[15px] text-nx-on-dark transition-colors duration-700 group-hover:text-nx-body">{o.short}</span>
                  <ArrowUpRight aria-hidden className="relative mt-8 h-5 w-5 transition-[transform,color] duration-700 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-nx-ink" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ClosingBurst title={s.closingTitle} body={home.closing.body} source={`${source}_closing`} />
    </Layout>
  );
}
