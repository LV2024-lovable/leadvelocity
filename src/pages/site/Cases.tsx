import { casePage as L } from "@/content/cases";
import { SiteLayout, Seo, Section, SectionHead, CaseList, ClosingCta } from "@/components/site";

/** /cases: alle gepubliceerde cases; klanten en eigen werk staan er met een eigen label. */
export default function Cases() {
  return (
    <SiteLayout>
      <Seo title={L.seoTitle} description={L.seoDescription} path="/cases" />
      <Section tone="surface" className="pt-14 md:pt-20">
        <SectionHead as="h1" eyebrow={L.eyebrow} title={L.h1} intro={L.intro} />
        <CaseList className="mt-10" />
      </Section>
      <ClosingCta source="cases" />
    </SiteLayout>
  );
}
