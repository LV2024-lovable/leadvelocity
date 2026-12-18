import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { articles, knowledgePage, knowledgePath } from "@/content/kennisbank";
import { knowledgeIndexSchema } from "@/content/schema";
import { home } from "@/content/pages";
import { Seo } from "@/components/site/Seo";
import { Layout, PageHero, Button, Reveal, ClosingBurst } from "@/components/nx";
import { cn } from "@/lib/utils";

const fmt = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });

/** /kennisbank: alle artikelen per onderwerp. Nieuwe artikelen komen uit content/kennisbank.ts. */
export default function Kennisbank() {
  const p = knowledgePage;
  const clusters = p.clusters.filter((c) => articles.some((a) => a.cluster === c.id));
  return (
    <Layout>
      <Seo title={p.seoTitle} description={p.seoDescription} path="/kennisbank" schema={knowledgeIndexSchema} />
      <PageHero compact eyebrow={p.eyebrow} title={p.title} intro={p.intro}
        actions={<Button to={p.cta.calculator.href} ctaId="kennisbank_hero_calculator" variant="blue">{p.cta.calculator.button}</Button>} />
      {clusters.map((c, ci) => (
        <section key={c.id} data-tone="light" className={cn("nx-section", ci > 0 && "border-t border-[var(--nx-line)]")} aria-labelledby={`cluster-${c.id}`}>
          <div className="nx-gutter grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <Reveal>
              <p className="nx-label text-nx-orange">{String(ci + 1).padStart(2, "0")}</p>
              <h2 id={`cluster-${c.id}`} className="nx-h2 mt-4">{c.label}</h2>
            </Reveal>
            <ul className="border-t border-[var(--nx-line)]">
              {articles.filter((a) => a.cluster === c.id).map((a, i) => (
                <Reveal as="li" key={a.slug} delay={i * 0.05} className="border-b border-[var(--nx-line)]">
                  <Link to={knowledgePath(a.slug)} className="group flex items-start justify-between gap-6 py-6">
                    <span>
                      <span className="nx-h4 block transition-colors group-hover:text-nx-blue">{a.title}</span>
                      <span className="mt-2 block text-[16px] text-nx-body">{a.teaser}</span>
                      <span className="nx-label mt-3 block text-nx-body">{p.labels.updated} {fmt(a.updated)}</span>
                    </span>
                    <ArrowUpRight aria-hidden className="mt-1 h-5 w-5 flex-none transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <ClosingBurst title={home.closing.h2} body={home.closing.body} source="kennisbank_closing" />
    </Layout>
  );
}
