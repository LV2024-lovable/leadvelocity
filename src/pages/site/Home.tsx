import { useLocation } from "react-router-dom";
import { home } from "@/content/pages";
import { ctaLabels } from "@/content/site";
import { cases } from "@/content/cases";
import { checkHref, parseCheckContext } from "@/lib/cta";
import { Seo } from "@/components/site/Seo";
import {
  Layout, HomeHero, TrustStrip, IntroGallery, SolutionsList, WorkRow, Steps, WhyList, Pricing, ChatFaq, ClosingBurst, Button,
} from "@/components/nx";

/**
 * Homepage (brief redesign 2026-12-10): hero, vertrouwen, intro, oplossingen, werk, aanpak, waarom, prijzen,
 * vragen, slot-CTA, footer. Alle tekst uit content/pages.ts (`home`).
 */
export default function Home() {
  // Oude links (bijv. /voor-wie?category=…) komen hier via een redirect binnen; de context gaat mee naar het formulier.
  const { category, process } = parseCheckContext(useLocation().search);
  const work = home.work.slugs.map((s) => cases.find((c) => c.slug === s)!).filter((c) => c?.published);
  return (
    <Layout>
      <Seo title={home.seoTitle} description={home.seoDescription} path="/" />
      <HomeHero
        eyebrow={home.hero.eyebrow}
        lines={home.hero.h1Lines}
        sub={home.hero.sub}
        aside={home.hero.aside}
        labels={["Voorwerk", "Controle", "Beheer"]}
        actions={
          <>
            <Button to={checkHref({ source: "home_hero", category, process })} ctaId="home_hero" variant="blue">{ctaLabels.primary}</Button>
            <Button to={home.hero.secondaryHref} variant="light" arrow={false}>{home.hero.secondary}</Button>
          </>
        }
      />
      <TrustStrip label={home.trust.label} />
      <IntroGallery eyebrow={home.intro.eyebrow} title={home.intro.h2} body={home.intro.body} points={home.intro.points} />
      <SolutionsList eyebrow={home.solutions.eyebrow} title={home.solutions.h2} intro={home.solutions.intro} linkLabel={home.solutions.link} allLabel={home.solutions.allLink} />
      <WorkRow eyebrow={home.work.eyebrow} title={home.work.h2} intro={home.work.intro} allLabel={home.work.allLink} items={work} />
      <Steps grey eyebrow={home.approach.eyebrow} title={home.approach.h2} intro={home.approach.intro} items={home.approach.items} link={{ label: home.approach.link, href: "/aanpak" }} />
      <WhyList eyebrow={home.whyLV.eyebrow} title={home.whyLV.h2} items={home.whyLV.items} />
      <Pricing eyebrow={home.pricing.eyebrow} title={home.pricing.h2} freeLine={home.pricing.freeLine} link={{ label: home.pricing.link, href: "/prijzen" }} />
      <ChatFaq eyebrow={home.faqEyebrow} title={home.faqTitle} ids={home.faqIds} />
      <ClosingBurst title={home.closing.h2} body={home.closing.body} source="home_closing" />
    </Layout>
  );
}
