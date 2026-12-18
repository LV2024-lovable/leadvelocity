import { useLocation } from "react-router-dom";
import { home } from "@/content/pages";
import { ctaLabels } from "@/content/site";
import { checkHref, parseCheckContext } from "@/lib/cta";
import { Seo } from "@/components/site/Seo";
import { cases } from "@/content/cases";
import {
  Layout, HomeHero, TrustStrip, Highlights, WhyChoose, WhyList, ProofBlock, Steps, WorkRow, ServicesGrid, ClosingBurst, Button,
} from "@/components/nx";

/**
 * Homepage in de volgorde van nexus-ai.nl (besluit Bart 2026-12-17): hero, namenstrook, vier korte kaarten, waarom wij,
 * één resultaat (Dome), zo werken we samen, resultaten (cases), wat we voor je doen (alle diensten), slot.
 * Alle tekst uit content/pages.ts (`home`) en content/services.ts.
 */
export default function Home() {
  // Oude links (bijv. /voor-wie?category=…) komen hier via een redirect binnen; de context gaat mee naar het formulier.
  const { category, process } = parseCheckContext(useLocation().search);
  return (
    <Layout>
      <Seo title={home.seoTitle} description={home.seoDescription} path="/" />
      <HomeHero
        eyebrow={home.hero.eyebrow}
        lines={home.hero.h1Lines}
        sub={home.hero.sub}
        aside={home.hero.aside}
        labels={home.hero.labels}
        note={home.hero.note}
        actions={
          <>
            <Button to={checkHref({ source: "home_hero", category, process })} ctaId="home_hero" variant="blue">{ctaLabels.primary}</Button>
            <Button to={home.hero.secondaryHref} ctaId="home_hero_case" variant="light" arrow={false}>{home.hero.secondary}</Button>
          </>
        }
      />
      <TrustStrip label={home.trust.label} />
      <Highlights />
      <WhyChoose />
      <ProofBlock />
      <Steps eyebrow={home.approach.eyebrow} title={home.approach.h2} intro={home.approach.intro} items={home.approach.items} link={{ label: home.approach.link, href: "/aanpak" }} />
      <WhyList eyebrow={home.whyLV.eyebrow} title={home.whyLV.h2} items={home.whyLV.items} />
      <WorkRow eyebrow={home.work.eyebrow} title={home.work.h2} intro={home.work.intro} allLabel={home.work.allLink}
        items={home.work.slugs.map((s) => cases.find((c) => c.slug === s && c.published)).filter((c): c is NonNullable<typeof c> => !!c)} />
      <ServicesGrid />
      <ClosingBurst title={home.closing.h2} body={home.closing.body} source="home_closing" />
    </Layout>
  );
}
