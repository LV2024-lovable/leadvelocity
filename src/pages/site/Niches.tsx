import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { enabledNiches, indexableNicheRoutes, NICHE_BASE_PATH, nicheLabels as L, nichePath } from "@/content/niches";
import { Seo } from "@/components/site/Seo";
import { Layout, PageHero, Reveal } from "@/components/nx";

/** /automatisering: overzicht van de nichepagina's (brief §4). Noindex zolang geen enkele niche is vrijgegeven. */
export default function Niches() {
  return (
    <Layout>
      <Seo title={`${L.overviewSeoTitle} | Lead Velocity`} description={L.overviewSeoDescription} path={NICHE_BASE_PATH} noindex={indexableNicheRoutes.length === 0} />
      <PageHero compact eyebrow={L.overviewEyebrow} title={L.overviewTitle} intro={L.overviewIntro} />
      <section data-tone="light" className="nx-section">
        <ul className="nx-gutter grid gap-[10px] md:grid-cols-2 xl:grid-cols-3">
          {enabledNiches.map((n, i) => (
            <Reveal as="li" key={n.slug} delay={Math.min(i, 5) * 0.05}>
              <Link to={nichePath(n.slug)} className="group flex h-full flex-col rounded-tile bg-nx-grey p-7 transition-colors hover:bg-[#ebebeb]">
                <p className="nx-label text-nx-orange">{n.name}</p>
                <h2 className="nx-h4 mt-4">{n.hero.title}</h2>
                <p className="mt-3 text-[15.5px] leading-[1.55] text-nx-body">{n.microSegment}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-[15px] font-medium">{L.overviewCard}<ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
    </Layout>
  );
}
