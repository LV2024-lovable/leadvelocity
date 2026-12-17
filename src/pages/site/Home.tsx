import { useLocation } from "react-router-dom";
import { home } from "@/content/pages";
import { ctaLabels } from "@/content/site";
import { checkHref, parseCheckContext } from "@/lib/cta";
import { Seo } from "@/components/site/Seo";
import {
  Layout, HomeHero, ServicesGrid, ProofBlock, WorkDemo, WhyList, Ventures, Steps, Offer, ChatFaq, ClosingBurst, Button,
} from "@/components/nx";

/**
 * Homepage als reeks kopersvragen (besluit 2026-12-17): wat bouwen jullie (diensten), hebben jullie het gedaan (Dome),
 * waarom jullie (controle), hoe ziet het eruit (demo), hoe werken we samen (aanpak), eigen platformen, wat kost het,
 * vragen, slot. Alle tekst uit content/pages.ts (`home`) en content/services.ts.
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
      <ServicesGrid />
      <ProofBlock />
      <WhyList eyebrow={home.whyLV.eyebrow} title={home.whyLV.h2} items={home.whyLV.items} />
      <WorkDemo />
      <Steps eyebrow={home.approach.eyebrow} title={home.approach.h2} intro={home.approach.intro} items={home.approach.items} link={{ label: home.approach.link, href: "/aanpak" }} />
      <Ventures />
      <Offer />
      <ChatFaq eyebrow={home.faqEyebrow} title={home.faqTitle} ids={home.faqIds} />
      <ClosingBurst title={home.closing.h2} body={home.closing.body} source="home_closing" />
    </Layout>
  );
}
