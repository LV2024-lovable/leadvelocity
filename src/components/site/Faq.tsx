import { Helmet } from "react-helmet-async";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqById } from "@/content/faq";
import type { FaqId } from "@/content/types";

/** `extra`: vragen die maar op één pagina staan (branchepagina's); die komen vóór de algemene `ids`. */
export function Faq({ ids, extra = [] }: { ids: readonly FaqId[]; extra?: readonly { q: string; a: string }[] }) {
  const items = [...extra, ...ids.map(faqById)];
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
    <Helmet><script type="application/ld+json">{JSON.stringify(schema)}</script></Helmet>
    <Accordion type="single" collapsible className="w-full">
      {items.map((f) => (
        <AccordionItem key={f.q} value={f.q} className="border-b border-lv-line">
          <AccordionTrigger className="py-5 text-left font-display text-[20px] font-normal tracking-[-0.03em] hover:no-underline">{f.q}</AccordionTrigger>
          <AccordionContent className="pb-5 text-[15.5px] leading-relaxed text-lv-body">{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
    </>
  );
}
