import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { casePage as L, cases } from "@/content/cases";
import { caseSchema } from "@/content/schema";
import NotFound from "@/pages/NotFound";
import { SiteLayout, Seo, Section, SectionHead, Reveal, Card, ClosingCta } from "@/components/site";

/** Casepagina: cijfers bovenaan, daarna uitdaging, wat we bouwden, wat het team beslist en het resultaat. */
export default function CasePage({ slug }: { slug: string }) {
  const c = cases.find((x) => x.slug === slug);
  if (!c || (!c.published && !import.meta.env.DEV)) return <NotFound />;

  return (
    <SiteLayout>
      <Seo title={c.seoTitle} description={c.seoDescription} path={`/cases/${c.slug}`} schema={caseSchema(c)} />

      <Section tone="surface" className="pb-12 pt-14 md:pb-16 md:pt-20">
        <Link to="/cases" className="text-[14px] font-medium text-lv-muted underline-offset-4 hover:underline">{L.backLink}</Link>
        <SectionHead as="h1" className="mt-6" eyebrow={`${c.kind} · ${c.client} · ${c.sector}`} title={c.title} intro={c.intro} />
        {c.metrics.length > 0 && <dl className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-2">
          {c.metrics.map((m) => (
            <Card key={m.label} float={false} className="flex flex-col-reverse p-6 shadow-float">
              <dt className="mt-2 text-[15px] text-lv-body">{m.label}</dt>
              <dd className="text-[clamp(2.2rem,4vw,3rem)] font-medium leading-none tracking-[-0.03em]">{m.value ?? "[X]"}</dd>
            </Card>
          ))}
        </dl>}
        {c.period && <p className="mt-4 text-[14px] text-lv-muted">{L.periodLabel} {c.period}</p>}
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="text-[26px] font-semibold tracking-[-0.03em]">{L.challengeTitle}</h2>
            <p className="mt-3 text-[16.5px] leading-relaxed text-lv-body">{c.challenge}</p>
            {c.teamDecides && (
              <>
                <h2 className="mt-10 text-[26px] font-semibold tracking-[-0.03em]">{L.decidesTitle}</h2>
                <p className="mt-3 text-[16.5px] leading-relaxed text-lv-body">{c.teamDecides}</p>
              </>
            )}
          </Reveal>
          <Reveal delay={0.04}>
            <Card float={false} className="p-6 shadow-float sm:p-8">
              <h2 className="text-[26px] font-semibold tracking-[-0.03em]">{L.builtTitle}</h2>
              <ul className="mt-5 space-y-3">
                {c.built.map((x) => (
                  <li key={x} className="flex gap-3 text-[15.5px] leading-snug text-lv-body">
                    <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-lv-ink" />{x}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </Section>

      {(c.result || c.quote) && (
        <Section tone="surface">
          {c.result && (
            <>
              <h2 className="text-[26px] font-semibold tracking-[-0.03em]">{L.resultTitle}</h2>
              <p className="mt-3 max-w-2xl text-[16.5px] leading-relaxed text-lv-body">{c.result}</p>
            </>
          )}
          {c.quote && (
            <blockquote className="mt-8 max-w-2xl">
              <p className="text-[22px] font-medium leading-snug tracking-[-0.02em]">“{c.quote.text}”</p>
              <footer className="mt-3 text-[14px] text-lv-muted">{c.quote.name}, {c.quote.role}</footer>
            </blockquote>
          )}
        </Section>
      )}

      <ClosingCta source={`case-${c.slug}`} />
    </SiteLayout>
  );
}
