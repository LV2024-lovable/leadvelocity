import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { nicheBySlug, nicheLabels as L, nichePath, OFFER_VERSION, sharedFaq } from "@/content/niches";
import { home } from "@/content/pages";
import { parseUseCaseParam, nicheSource } from "@/lib/niches/attribution";
import { scrollToTarget } from "@/hooks/useSmoothScroll";
import { track } from "@/lib/track";
import { Seo } from "@/components/site/Seo";
import { Layout, ChatFaq, ClosingBurst } from "@/components/nx";
import { WorkflowDemo } from "@/components/niches/WorkflowDemo";
import { UseCaseGrid } from "@/components/niches/UseCaseGrid";
import { NicheCheck } from "@/components/niches/NicheCheck";
import { Beyond, Collaboration, GuideSection, NicheHero, OfferSection, Recognition } from "@/components/niches/NicheSections";
import { showPilot } from "@/lib/niches/offer";

/**
 * /automatisering/<slug> (build brief §5): één sjabloon voor elke niche, inhoud uit src/content/niches/<slug>.ts.
 * Volgorde: hero → herkenning → demo → zeven toepassingen → aanbod → check → gids → samenwerking → vragen → slot.
 * Noindex tot Bart de niche vrijgeeft (`indexable`).
 */
export default function NichePage({ slug }: { slug: string }) {
  const niche = nicheBySlug(slug)!;
  const { search } = useLocation();
  const [selected, setSelected] = useState<string | undefined>(() => parseUseCaseParam(niche, search));
  const [nonce, setNonce] = useState(0);
  const viewed = useRef(false);

  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    track("niche_view", { niche_slug: niche.slug, usecase_id: selected, offer_version: OFFER_VERSION });
  }, [niche.slug, selected]);

  const go = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) scrollToTarget(el);
  }, []);

  const checkFor = useCallback((useCaseId?: string) => {
    if (useCaseId) { setSelected(useCaseId); setNonce((n) => n + 1); }
    go("check");
  }, [go]);

  const source = nicheSource(niche.slug);

  return (
    <Layout>
      <Seo title={niche.seo.title} description={niche.seo.description} path={nichePath(niche.slug)} noindex={!niche.indexable} />
      <NicheHero niche={niche} onCheck={() => checkFor()} onDemo={() => go("demo")} />
      <Recognition niche={niche} />
      <WorkflowDemo niche={niche} onFitClick={() => checkFor(niche.demo.useCaseId)} />
      <UseCaseGrid niche={niche} highlight={selected} onCheck={checkFor} />
      <Beyond niche={niche} />
      <OfferSection niche={niche} onCheck={() => checkFor()} />
      <NicheCheck niche={niche} preselect={selected} preselectNonce={nonce} />
      <GuideSection niche={niche} onMail={() => checkFor()} />
      <Collaboration />
      <ChatFaq eyebrow={L.faqEyebrow} title={L.faqTitle} ids={[]} extra={[...niche.faq, ...sharedFaq({ pilot: showPilot(niche) })]} />
      <ClosingBurst title={niche.closingTitle} body={home.closing.body} source={`${source}_closing`} />
    </Layout>
  );
}
