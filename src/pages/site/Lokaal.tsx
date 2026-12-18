import { localPage as p } from "@/content/local";
import { cases } from "@/content/cases";
import { home } from "@/content/pages";
import { localSchema } from "@/content/schema";
import { ctaLabels } from "@/content/site";
import { checkHref } from "@/lib/cta";
import { Seo } from "@/components/site/Seo";
import { Layout, PageHero, Button, Reveal, SectionHead, WorkCard, ChatFaq, ClosingBurst, TextLink } from "@/components/nx";

/** /ai-bureau-amsterdam: de enige vestigingspagina. Wie we zijn, waar we zitten, wat we bouwen en voor wie. */
export default function Lokaal() {
  const L = p.labels;
  const related = p.caseSlugs.map((c) => cases.find((x) => x.slug === c)).filter((c): c is NonNullable<typeof c> => !!c && c.published);
  return (
    <Layout>
      <Seo title={p.seoTitle} description={p.seoDescription} path={p.path} schema={localSchema(p.eyebrow, p.seoDescription, p.path)} />
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro}
        actions={<><Button to={checkHref({ source: "ai_bureau_amsterdam" })} ctaId="ai_bureau_amsterdam" variant="blue">{ctaLabels.primary}</Button><Button to="/cases" variant="light" arrow={false}>{L.allCases}</Button></>} />

      <section data-tone="light" className="nx-section">
        <div className="nx-gutter grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <Reveal><h2 className="nx-h2 max-w-[720px]">{p.whatTitle}</h2></Reveal>
            <Reveal delay={0.06}><p className="nx-lead mt-7 max-w-[680px] text-nx-body">{p.what}</p></Reveal>
          </div>
          <Reveal delay={0.08} className="rounded-tile bg-nx-grey p-[clamp(24px,2.6vw,36px)]">
            <p className="nx-label text-nx-orange">{L.facts}</p>
            <dl className="mt-5 divide-y divide-[var(--nx-line)]">
              {p.facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[110px_1fr] gap-4 py-3.5 text-[16px]">
                  <dt className="text-nx-body">{f.label}</dt><dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section data-tone="dark" className="nx-panel nx-dark nx-section">
        <div className="nx-gutter">
          <SectionHead dark eyebrow={L.build} title={p.buildTitle} intro={p.buildIntro} action={<TextLink dark to="/diensten">{L.allServices}</TextLink>} />
          <ul className="mt-12 grid gap-[10px] lg:grid-cols-3">
            {p.build.map((b, i) => (
              <Reveal as="li" key={b.title} delay={i * 0.06} className="rounded-tile bg-white/[0.06] p-7">
                <span className="nx-label text-nx-orange">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="nx-h4 mt-4">{b.title}</h3>
                <p className="mt-3 text-[15.5px] leading-[1.55] text-nx-on-dark">{b.body}</p>
                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  {b.links.map((l) => <li key={l.href}><TextLink dark to={l.href}>{l.label}</TextLink></li>)}
                </ul>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section data-tone="light" className="nx-section">
        <div className="nx-gutter">
          <SectionHead eyebrow={L.why} title={p.whyTitle} />
          <ul className="mt-12 grid gap-[10px] sm:grid-cols-2 xl:grid-cols-4">
            {p.why.map((w, i) => (
              <Reveal as="li" key={w.title} delay={i * 0.06} className="rounded-tile bg-nx-grey p-7">
                <h3 className="nx-h4">{w.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.55] text-nx-body">{w.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section data-tone="light" className="nx-panel nx-grey nx-section">
        <div className="nx-gutter">
          <SectionHead eyebrow={L.cases} title={p.casesTitle} intro={p.casesIntro} action={<TextLink to="/cases">{L.allCases}</TextLink>} />
          <div className="mt-12 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
            {related.map((c, i) => <Reveal key={c.slug} delay={i * 0.06}><WorkCard c={c} index={i} /></Reveal>)}
          </div>
        </div>
      </section>

      <section data-tone="light" className="nx-section">
        <div className="nx-gutter grid gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHead eyebrow={L.visit} title={p.visitTitle} />
          <Reveal>
            <p className="nx-lead text-nx-body">{p.visit}</p>
            <p className="mt-6"><TextLink to="/contact">{L.contact}</TextLink></p>
          </Reveal>
        </div>
      </section>

      <ChatFaq eyebrow={L.faq} title={L.faqTitle} ids={[]} extra={p.faqs} />
      <ClosingBurst title={p.closingTitle} body={home.closing.body} source="ai_bureau_amsterdam_closing" />
    </Layout>
  );
}
