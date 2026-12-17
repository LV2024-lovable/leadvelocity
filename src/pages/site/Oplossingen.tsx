import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { solutions, solutionPath, solutionsPage } from "@/content/solutions";
import { home } from "@/content/pages";
import { ctaLabels } from "@/content/site";
import { checkHref } from "@/lib/cta";
import { Seo } from "@/components/site/Seo";
import { Layout, PageHero, Button, Reveal, Scene, Steps, ClosingBurst, ViewCursorTarget } from "@/components/nx";
import { cn } from "@/lib/utils";

/** /oplossingen: de vier oplossingen als grote, afwisselende rijen (beeld en tekst), daarna de aanpak. */
export default function Oplossingen() {
  return (
    <Layout>
      <Seo title={solutionsPage.seoTitle} description={solutionsPage.seoDescription} path="/oplossingen" />
      <PageHero
        eyebrow={solutionsPage.eyebrow}
        title={solutionsPage.h1}
        intro={solutionsPage.intro}
        actions={<Button to={checkHref({ source: "oplossingen_hero" })} ctaId="oplossingen_hero" variant="blue">{ctaLabels.primary}</Button>}
      />
      <section data-tone="light" className="nx-section">
        <div className="nx-gutter space-y-[clamp(72px,8vw,128px)]">
          {solutions.map((s, i) => (
            <article key={s.id} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className={cn(i % 2 === 1 && "lg:order-2")}>
                <ViewCursorTarget label="Bekijk oplossing">
                  <Link to={solutionPath(s.slug)} className="group block aspect-[6/5] overflow-hidden rounded-tile" aria-label={s.name}>
                    <div className="h-full w-full transition-transform duration-1100 ease-expo group-hover:scale-[1.04]"><Scene id={s.visual} /></div>
                  </Link>
                </ViewCursorTarget>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="nx-label text-nx-orange">[{s.index}]</p>
                <h2 className="nx-h2 mt-5"><Link to={solutionPath(s.slug)} className="hover:text-nx-blue">{s.name}</Link></h2>
                <p className="nx-lead mt-6 max-w-[520px] text-nx-body">{s.intro}</p>
                <ul className="mt-8 max-w-[520px] divide-y divide-[var(--nx-line)] border-y border-[var(--nx-line)]">
                  {s.examples.slice(0, 4).map((e) => <li key={e} className="py-3 text-[16px]">{e}</li>)}
                </ul>
                <Link to={solutionPath(s.slug)} className="nx-link mt-8">{solutionsPage.more} {s.name}<ArrowUpRight aria-hidden className="h-4 w-4" /></Link>
              </Reveal>
            </article>
          ))}
        </div>
      </section>
      <Steps grey eyebrow={home.approach.eyebrow} title={home.approach.h2} intro={home.approach.intro} items={home.approach.items} link={{ label: home.approach.link, href: "/aanpak" }} />
      <ClosingBurst title={home.closing.h2} body={home.closing.body} source="oplossingen_closing" />
    </Layout>
  );
}
