import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { services, servicePath, servicesPage } from "@/content/services";
import { home } from "@/content/pages";
import { ctaLabels } from "@/content/site";
import { checkHref } from "@/lib/cta";
import { Seo } from "@/components/site/Seo";
import { Layout, PageHero, Button, Reveal, ClosingBurst } from "@/components/nx";
import { cn } from "@/lib/utils";

/** /diensten: alle dienstpagina's, gegroepeerd naar de twee pijlers plus de basis. */
export default function Diensten() {
  const p = servicesPage;
  return (
    <Layout>
      <Seo title={p.seoTitle} description={p.seoDescription} path="/diensten" />
      <PageHero compact eyebrow={p.eyebrow} title={p.h1} intro={p.intro}
        actions={<Button to={checkHref({ source: "diensten_hero" })} ctaId="diensten_hero" variant="blue">{ctaLabels.primary}</Button>} />
      {p.groups.map((g, gi) => (
        <section key={g.id} data-tone="light" className={cn("nx-section", gi > 0 && "border-t border-[var(--nx-line)]")} aria-labelledby={`dienstgroep-${g.id}`}>
          <div className="nx-gutter grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <Reveal>
              <p className="nx-label text-nx-orange">{String(gi + 1).padStart(2, "0")}</p>
              <h2 id={`dienstgroep-${g.id}`} className="nx-h2 mt-4">{g.label}</h2>
              <p className="nx-lead mt-5 max-w-[440px] text-nx-body">{g.intro}</p>
            </Reveal>
            <ul className="border-t border-[var(--nx-line)]">
              {services.filter((s) => s.group === g.id).map((s, i) => (
                <Reveal as="li" key={s.slug} delay={i * 0.05} className="border-b border-[var(--nx-line)]">
                  <Link to={servicePath(s.slug)} className="group flex items-start justify-between gap-6 py-6">
                    <span>
                      <span className="nx-h4 block transition-colors group-hover:text-nx-blue">{s.name}</span>
                      <span className="mt-2 block text-[16px] text-nx-body">{s.short}</span>
                    </span>
                    <ArrowUpRight aria-hidden className="mt-1 h-5 w-5 flex-none transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <ClosingBurst title={home.closing.h2} body={home.closing.body} source="diensten_closing" />
    </Layout>
  );
}
