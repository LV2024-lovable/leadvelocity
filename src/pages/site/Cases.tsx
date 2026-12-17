import { casePage, publishedCases } from "@/content/cases";
import { home } from "@/content/pages";
import { Seo } from "@/components/site/Seo";
import { Layout, PageHero, Reveal, SectionHead, WorkCard, ClosingBurst } from "@/components/nx";

/** /cases: klantwerk en eigen platformen apart, zodat eigen producten nooit als klantcase lezen. */
export default function Cases() {
  const clients = publishedCases.filter((c) => c.kind === "Klant");
  const own = publishedCases.filter((c) => c.kind !== "Klant");
  return (
    <Layout>
      <Seo title={casePage.seoTitle} description={casePage.seoDescription} path="/cases" />
      <PageHero compact eyebrow={casePage.eyebrow} title={casePage.h1} intro={casePage.intro} />
      {[{ title: casePage.overviewTitle, items: clients, eyebrow: "Klantwerk" }, { title: casePage.ownTitle, items: own, eyebrow: "Eigen werk" }].map((g) => (
        <section key={g.title} data-tone="light" className="nx-section">
          <div className="nx-gutter">
            <SectionHead eyebrow={g.eyebrow} title={g.title} />
            <div className="mt-12 grid gap-x-[22px] gap-y-14 md:grid-cols-2">
              {g.items.map((c, i) => <Reveal key={c.slug} delay={(i % 2) * 0.08}><WorkCard c={c} index={i} /></Reveal>)}
            </div>
          </div>
        </section>
      ))}
      <ClosingBurst title={home.closing.h2} body={home.closing.body} source="cases_closing" />
    </Layout>
  );
}
