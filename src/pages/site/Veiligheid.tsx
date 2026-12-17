import { home, veiligheidPage } from "@/content/pages";
import { Seo } from "@/components/site/Seo";
import { Layout, PageHero, Reveal, ChatFaq, ClosingBurst } from "@/components/nx";

/** /veiligheid: alleen wat we waar kunnen maken; ook wat we niet hebben. */
export default function Veiligheid() {
  const p = veiligheidPage;
  return (
    <Layout>
      <Seo title={p.seoTitle} description={p.seoDescription} path="/veiligheid" />
      <PageHero compact eyebrow={p.eyebrow} title={p.h1} intro={p.intro} />
      <section data-tone="light" className="nx-section">
        <ol className="nx-gutter grid gap-[10px] md:grid-cols-2 xl:grid-cols-3">
          {p.sections.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 3) * 0.06} className={i === p.sections.length - 1 ? "rounded-tile bg-nx-ink p-8 text-white" : "rounded-tile bg-nx-grey p-8"}>
              <span className={i === p.sections.length - 1 ? "nx-label text-white/50" : "nx-label text-nx-faint"}>{String(i + 1).padStart(2, "0")}</span>
              <h2 className="nx-h4 mt-8">{s.title}</h2>
              <p className={i === p.sections.length - 1 ? "mt-3 text-[16px] text-white/75" : "mt-3 text-[16px] text-nx-body"}>{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>
      <ChatFaq eyebrow="Vragen" title={p.faqTitle} ids={p.faqIds} />
      <ClosingBurst title={home.closing.h2} body={home.closing.body} source="veiligheid_closing" />
    </Layout>
  );
}
