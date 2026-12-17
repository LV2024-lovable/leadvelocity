import { privacy } from "@/content/privacy";
import { Seo } from "@/components/site/Seo";
import { Layout, PageHero, Reveal } from "@/components/nx";

/** /privacy: bestaande tekst als leesbaar document met inhoudsopgave. */
export default function Privacy() {
  const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <Layout>
      <Seo title={privacy.seoTitle} description={privacy.seoDescription} path="/privacy" />
      <PageHero compact eyebrow="Juridisch" title={privacy.h1} intro={privacy.lastUpdated} />
      <section data-tone="light" className="nx-section">
        <div className="nx-gutter grid gap-12 lg:grid-cols-[280px_minmax(0,760px)] lg:gap-20">
          <nav aria-label="Inhoud" className="lg:sticky lg:top-[120px] lg:self-start">
            <p className="nx-label text-nx-body">Inhoud</p>
            <ol className="mt-5 space-y-2.5 text-[15px]">
              {privacy.sections.map((s) => <li key={s.title}><a href={`#${slug(s.title)}`} className="text-nx-body transition-colors hover:text-nx-ink">{s.title}</a></li>)}
            </ol>
          </nav>
          <div className="divide-y divide-[var(--nx-line)] border-y border-[var(--nx-line)]">
            {privacy.sections.map((s) => (
              <Reveal as="section" key={s.title} id={slug(s.title)} className="scroll-mt-28 py-8">
                <h2 className="nx-h4">{s.title}</h2>
                <p className="mt-3 text-[17px] leading-[1.65] text-nx-body">{s.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
