import { Linkedin, Mail, Phone } from "lucide-react";
import { home, over } from "@/content/pages";
import { contact } from "@/content/site";
import { Seo } from "@/components/site/Seo";
import { Layout, PageHero, Reveal, SectionHead, SplitHeading, Tag, ClosingBurst, IntroGallery } from "@/components/nx";

/** /over: oprichtersverhaal, missie, team (alleen voornamen, geen foto's), vaardigheden en werkprincipes. */
export default function Over() {
  return (
    <Layout>
      <Seo title={over.seoTitle} description={over.seoDescription} path="/over" />
      <PageHero eyebrow={over.eyebrow} title={over.h1} intro={over.founder}
        actions={
          <>
            <a className="nx-btn" data-variant="light" href={`mailto:${contact.email}`}><Mail aria-hidden className="h-4 w-4" />{contact.email}</a>
            <a className="nx-btn" data-variant="outline-dark" href={contact.phoneHref}><Phone aria-hidden className="h-4 w-4" />{contact.phone}</a>
            <a className="nx-btn" data-variant="outline-dark" href={contact.linkedin} rel="noopener noreferrer" target="_blank"><Linkedin aria-hidden className="h-4 w-4" />{over.linkedinLabel}</a>
          </>
        } />

      <section data-tone="light" className="nx-section">
        <div className="nx-gutter">
          <Reveal><Tag>Missie</Tag></Reveal>
          <SplitHeading as="p" text={over.mission} className="nx-h2 mt-6 max-w-[22ch]" />
        </div>
      </section>

      <section data-tone="dark" className="nx-panel nx-dark nx-section">
        <div className="nx-gutter">
          <SectionHead dark eyebrow={over.teamTitle} title="Eén team, van gesprek tot beheer." intro={over.teamIntro} />
          <ul className="mt-14 border-t border-white/[0.12]">
            {over.team.map((t, i) => (
              <Reveal as="li" key={t.name} delay={i * 0.06} className="group flex items-baseline justify-between gap-6 border-b border-white/[0.12] py-[clamp(22px,2.6vw,38px)]">
                <span className="nx-display transition-transform duration-700 ease-nx md:group-hover:translate-x-3">{t.name}</span>
                <span className="nx-label text-white/60">{t.role}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section data-tone="light" className="nx-section">
        <div className="nx-gutter grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHead eyebrow="Vaardigheden" title={over.skillsTitle} />
            <ul className="mt-10 grid gap-[10px] sm:grid-cols-2">
              {over.skills.map((s, i) => <Reveal as="li" key={s} delay={i * 0.05} className="rounded-tile bg-nx-grey p-6 text-[17px] tracking-[-0.02em]">{s}</Reveal>)}
            </ul>
          </div>
          <div>
            <SectionHead eyebrow="Werkwijze" title={over.principlesTitle} />
            <ol className="mt-10 border-t border-[var(--nx-line)]">
              {over.principles.map((p, i) => (
                <Reveal as="li" key={p} delay={i * 0.04} className="flex gap-6 border-b border-[var(--nx-line)] py-5">
                  <span className="nx-label pt-1.5 text-nx-faint">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[17px] tracking-[-0.01em]">{p}</span>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <IntroGallery eyebrow="Ons werk" title="Wat we bouwden, voor klanten en voor onszelf." body={home.work.intro} points={[]} />
      <ClosingBurst title={home.closing.h2} body={home.closing.body} source="over_closing" />
    </Layout>
  );
}
