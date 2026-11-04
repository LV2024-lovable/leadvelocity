import { privacy } from "@/content/privacy";
import { SiteLayout, Seo, Section, SectionHead, Card } from "@/components/site";

/** /privacy: bestaande tekst in de nieuwe stijl — kop op lichtgrijs, de secties als één leesbaar document. */
export default function Privacy() {
  return (
    <SiteLayout>
      <Seo title={privacy.seoTitle} description={privacy.seoDescription} path="/privacy" />
      <Section tone="surface" className="pt-14 md:pt-20">
        <SectionHead as="h1" title={privacy.h1} />
        <p className="mt-4 text-[14px] text-lv-muted">{privacy.lastUpdated}</p>
        <Card float={false} className="mt-10 max-w-3xl divide-y divide-lv-line px-6 shadow-float sm:px-10">
          {privacy.sections.map((s) => (
            <section key={s.title} className="py-7">
              <h2 className="text-[20px] font-semibold tracking-[-0.025em]">{s.title}</h2>
              <p className="mt-2 text-[16px] leading-relaxed text-lv-body">{s.body}</p>
            </section>
          ))}
        </Card>
      </Section>
    </SiteLayout>
  );
}
