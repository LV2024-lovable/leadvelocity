import { Check } from "lucide-react";
import { home, prijzenPage } from "@/content/pages";
import { extraWork, managementIncludes } from "@/content/pricing";
import { Seo } from "@/components/site/Seo";
import { Layout, PageHero, Reveal, SectionHead, Offer, ChatFaq, ClosingBurst, TextLink } from "@/components/nx";

/** /prijzen: gratis start, twee vormen met vanaf-anker, wat de prijs bepaalt, beheer, voorwaarden, vragen. */
export default function Prijzen() {
  const p = prijzenPage;
  return (
    <Layout>
      <Seo title={p.seoTitle} description={p.seoDescription} path="/prijzen" />
      <PageHero compact eyebrow={p.eyebrow} title={p.h1} intro={p.intro}
        aside={
          <div className="rounded-tile bg-white/[0.07] p-6 ring-1 ring-white/10">
            <p className="nx-label text-nx-orange">Gratis</p>
            <p className="nx-h4 mt-4">{p.freeCard.title}</p>
            <p className="mt-3 text-[15px] text-white/70">{p.freeCard.body}</p>
          </div>
        } />
      <div className="mt-2" />
      <Offer source="prijzen" link={false} />

      <section data-tone="light" className="nx-section">
        <div className="nx-gutter">
          <SectionHead eyebrow="Opbouw" title={p.driversTitle} intro={p.driversIntro} />
          <div className="mt-12 grid gap-[10px] md:grid-cols-2">
            {p.drivers.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.06} className="rounded-tile bg-nx-grey p-[clamp(24px,3vw,40px)]">
                <p className="nx-label text-nx-orange">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="nx-h4 mt-4">{d.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.55] text-nx-body">{d.body}</p>
              </Reveal>
            ))}
          </div>
          <Reveal><p className="mt-6 max-w-[820px] text-[15px] text-nx-body">{p.notATool} {extraWork}</p></Reveal>
          <Reveal><p className="mt-6 flex flex-wrap gap-x-8 gap-y-3">{p.moreLinks.map((l) => <TextLink key={l.href} to={l.href}>{l.label}</TextLink>)}</p></Reveal>
        </div>
      </section>

      <section data-tone="light" className="nx-gutter grid gap-[10px] lg:grid-cols-2">
        <Reveal className="rounded-tile bg-nx-grey p-[clamp(28px,3vw,44px)]">
          <p className="nx-label text-nx-body">{p.managementTitle}</p>
          <ul className="mt-6 space-y-3">
            {managementIncludes.map((m) => <li key={m} className="flex gap-3 text-[16px]"><span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-nx-blue text-white"><Check aria-hidden className="h-3 w-3" strokeWidth={3} /></span>{m}</li>)}
          </ul>
        </Reveal>
        <Reveal delay={0.08} className="rounded-tile bg-nx-ink p-[clamp(28px,3vw,44px)] text-white" data-tone="dark">
          <p className="nx-label text-white/60">{p.termsTitle}</p>
          <p className="mt-3 text-[15px] text-white/60">{p.termsIntro}</p>
          <ul className="mt-6 space-y-3">
            {p.terms.map((t, i) => <li key={t} className="flex gap-4 text-[16px]"><span className="nx-label pt-1 text-white/40">{String(i + 1).padStart(2, "0")}</span>{t}</li>)}
          </ul>
        </Reveal>
      </section>

      <ChatFaq eyebrow={p.faqEyebrow} title={p.faqTitle} ids={p.faqIds} />
      <ClosingBurst title={home.closing.h2} body={home.closing.body} source="prijzen_closing" />
    </Layout>
  );
}
