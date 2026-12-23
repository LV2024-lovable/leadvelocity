import { Link } from "react-router-dom";
import { crumbsFor } from "@/content/breadcrumbs";
import { ArrowUpRight } from "lucide-react";
import { articles, knowledgePage, knowledgePath, type Block } from "@/content/kennisbank";
import { articleSchema } from "@/content/schema";
import { home } from "@/content/pages";
import { checkHref } from "@/lib/cta";
import { Seo } from "@/components/site/Seo";
import { RichText } from "@/components/site/RichText";
import { Layout, PageHero, Button, Reveal, SectionHead, ChatFaq, ClosingBurst, TextLink } from "@/components/nx";

const fmt = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });
const headingId = (text: string) => text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case "h2": return <h2 id={headingId(b.text)} className="nx-h3 mt-14 scroll-mt-28 first:mt-0">{b.text}</h2>;
    case "h3": return <h3 className="nx-h4 mt-9">{b.text}</h3>;
    case "p": return <p className="mt-5 text-[17.5px] leading-[1.65] text-nx-body"><RichText text={b.text} /></p>;
    case "ul": return <ul className="mt-5 list-disc space-y-3 pl-5 text-[17.5px] leading-[1.6] text-nx-body marker:text-nx-orange">{b.items.map((i) => <li key={i}><RichText text={i} /></li>)}</ul>;
    case "ol": return <ol className="mt-5 list-decimal space-y-3 pl-5 text-[17.5px] leading-[1.6] text-nx-body marker:font-medium marker:text-nx-ink">{b.items.map((i) => <li key={i}><RichText text={i} /></li>)}</ol>;
    case "note": return (
      <aside className="mt-8 rounded-tile bg-nx-grey p-[clamp(22px,2.4vw,32px)]">
        <p className="nx-label text-nx-orange">{b.title}</p>
        <p className="mt-3 text-[17px] leading-[1.6]"><RichText text={b.text} /></p>
      </aside>
    );
    case "table": return (
      <div className="mt-7 overflow-x-auto rounded-tile ring-1 ring-[var(--nx-line)]" tabIndex={0} role="region" aria-label={b.caption}>
        <table className="w-full min-w-[560px] border-collapse text-left text-[15.5px] leading-[1.5]">
          <caption className="sr-only">{b.caption}</caption>
          <thead><tr className="bg-nx-grey">{b.head.map((h, i) => <th key={i} scope="col" className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
          <tbody>
            {b.rows.map((r, ri) => (
              <tr key={ri} className="border-t border-[var(--nx-line)] align-top">
                {r.map((c, ci) => ci === 0 ? <th key={ci} scope="row" className="px-4 py-3 font-medium">{c}</th> : <td key={ci} className="px-4 py-3 text-nx-body">{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}

/** /kennisbank/<slug>: kort antwoord, inhoudsopgave, tekst, vragen, verder lezen en een vervolgstap die bij de vraag past. */
export default function KennisbankArtikel({ slug }: { slug: string }) {
  const a = articles.find((x) => x.slug === slug)!;
  const p = knowledgePage;
  const L = p.labels;
  const cluster = p.clusters.find((c) => c.id === a.cluster)!;
  const cta = p.cta[a.cta];
  const source = `kennisbank_${a.slug.replace(/-/g, "_")}`.slice(0, 60);
  const ctaHref = a.cta === "gesprek" ? checkHref({ source }) : cta.href;
  const toc = a.blocks.filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2");
  return (
    <Layout>
      <Seo title={a.seoTitle} description={a.seoDescription} path={knowledgePath(a.slug)} schema={articleSchema(a)} crumb={a.title} />
      <PageHero compact crumbs={crumbsFor(knowledgePath(a.slug), a.title) ?? undefined} eyebrow={`${L.breadcrumb} · ${cluster.label}`} title={a.title}
        intro={<span className="nx-label text-white/60">{L.by} · {L.published} <time dateTime={a.published}>{fmt(a.published)}</time>{a.updated !== a.published && <> · {L.updated} <time dateTime={a.updated}>{fmt(a.updated)}</time></>}</span>} />

      <article data-tone="light" className="nx-section">
        <div className="nx-gutter grid gap-12 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-16">
          <nav aria-label={L.contents} className="lg:sticky lg:top-[120px] lg:self-start">
            <p className="nx-label text-nx-body"><Link to="/kennisbank" className="hover:text-nx-blue">{L.breadcrumb}</Link> / {cluster.label}</p>
            <p className="nx-label mt-8 text-nx-orange">{L.contents}</p>
            <ol className="mt-4 space-y-2.5 text-[15.5px]">
              {toc.map((h) => <li key={h.text}><a href={`#${headingId(h.text)}`} className="text-nx-body transition-colors hover:text-nx-ink">{h.text}</a></li>)}
            </ol>
          </nav>
          <div className="min-w-0 max-w-[760px]">
            <div className="rounded-tile bg-nx-ink p-[clamp(24px,2.8vw,40px)] text-white" data-tone="dark">
              <p className="nx-label text-nx-orange">{L.answer}</p>
              <p className="mt-4 text-[clamp(18px,1.5vw,21px)] leading-[1.5] tracking-[-0.01em]">{a.answer}</p>
            </div>
            <div className="mt-12">{a.blocks.map((b, i) => <BlockView key={i} b={b} />)}</div>

            <aside className="mt-14 rounded-tile bg-nx-grey p-[clamp(24px,2.8vw,40px)]">
              <h2 className="nx-h4">{cta.title}</h2>
              <p className="mt-3 max-w-[560px] text-[16.5px] leading-[1.55] text-nx-body">{cta.body}</p>
              <div className="mt-6"><Button to={ctaHref} ctaId={`${source}_cta`} variant="blue">{cta.button}</Button></div>
            </aside>

            {a.sources && a.sources.length > 0 && (
              <div className="mt-12">
                <h2 className="nx-label text-nx-body">{L.sources}</h2>
                <ul className="mt-3 space-y-2 text-[15px] text-nx-body">
                  {a.sources.map((s) => <li key={s.url}><a href={s.url} rel="noopener" target="_blank" className="underline underline-offset-4 hover:text-nx-ink">{s.label}</a></li>)}
                </ul>
              </div>
            )}
            <p className="mt-10 border-t border-[var(--nx-line)] pt-6 text-[14.5px] leading-[1.55] text-nx-body">{L.method}</p>
          </div>
        </div>
      </article>

      <ChatFaq eyebrow={L.faq} title={L.faqTitle} ids={[]} extra={a.faqs} />

      <section data-tone="light" className="nx-panel nx-grey nx-section">
        <div className="nx-gutter">
          <SectionHead eyebrow={L.related} title={L.relatedTitle} action={<TextLink to="/kennisbank">{L.all}</TextLink>} />
          <ul className="mt-12 grid gap-[10px] md:grid-cols-2 xl:grid-cols-3">
            {a.related.map((r, i) => (
              <Reveal as="li" key={r.href} delay={i * 0.05}>
                <Link to={r.href} className="group flex h-full items-start justify-between gap-5 rounded-tile bg-white p-7">
                  <span className="text-[17px] font-medium leading-[1.35] tracking-[-0.01em] transition-colors group-hover:text-nx-blue">{r.label}</span>
                  <ArrowUpRight aria-hidden className="mt-0.5 h-5 w-5 flex-none transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ClosingBurst title={home.closing.h2} body={home.closing.body} source={`${source}_closing`} />
    </Layout>
  );
}
