import { veiligheidPage as V } from "@/content/pages";
import { SiteLayout, Seo, Section, SectionHead, Card, Reveal, Faq, ClosingCta } from "@/components/site";

/** /veiligheid: eigendom, gegevens en controle als één leesbaar document, daarna de vragen. */
export default function Veiligheid() {
  return (
    <SiteLayout>
      <Seo title={V.seoTitle} description={V.seoDescription} path="/veiligheid" />
      <Section tone="surface" className="pt-14 md:pt-20">
        <SectionHead as="h1" eyebrow={V.eyebrow} title={V.h1} intro={V.intro} />
        <Card float={false} className="mt-10 max-w-3xl divide-y divide-lv-line px-6 shadow-float sm:px-10">
          {V.sections.map((s) => (
            <section key={s.title} className="py-7">
              <h2 className="text-[20px] font-semibold tracking-[-0.025em]">{s.title}</h2>
              <p className="mt-2 text-[16px] leading-relaxed text-lv-body">{s.body}</p>
            </section>
          ))}
        </Card>
      </Section>
      <Section name="vragen">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <SectionHead title={V.faqTitle} className="lg:sticky lg:top-28 lg:self-start" />
          <Reveal><Faq ids={V.faqIds} /></Reveal>
        </div>
      </Section>
      <ClosingCta source="veiligheid" />
    </SiteLayout>
  );
}
