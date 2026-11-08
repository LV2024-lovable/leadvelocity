import { Check, Linkedin, Mail, Phone } from "lucide-react";
import { casePage } from "@/content/cases";
import { over } from "@/content/pages";
import { contact } from "@/content/site";
import { SiteLayout, Seo, Section, SectionHead, Reveal, Card, ClosingCta, CaseList } from "@/components/site";

/** /over: bestaande teksten in de nieuwe stijl. Ritme: wit (kop) → ink (missie) → wit (team) → lichtgrijs (kaarten) → slotblok. */
export default function Over() {
  return (
    <SiteLayout>
      <Seo title={over.seoTitle} description={over.seoDescription} path="/over" />
      <Section className="pb-12 pt-14 md:pb-16 md:pt-20">
        <SectionHead as="h1" eyebrow={over.eyebrow} title={over.h1} intro={over.founder} />
        <Reveal>
          <ul className="mt-8 flex flex-wrap gap-3 text-[15px]">
            <li><a className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-medium shadow-button-light ring-1 ring-black/[0.05] hover:bg-lv-surface" href={`mailto:${contact.email}`}><Mail aria-hidden className="h-4 w-4" />{contact.email}</a></li>
            <li><a className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-medium shadow-button-light ring-1 ring-black/[0.05] hover:bg-lv-surface" href={contact.phoneHref}><Phone aria-hidden className="h-4 w-4" />{contact.phone}</a></li>
            <li><a className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-medium shadow-button-light ring-1 ring-black/[0.05] hover:bg-lv-surface" href={contact.linkedin} rel="noopener noreferrer" target="_blank"><Linkedin aria-hidden className="h-4 w-4" />{over.linkedinLabel}</a></li>
          </ul>
        </Reveal>
      </Section>

      {/* Missie als smaller ink-paneel: contrast in het ritme. */}
      <section className="px-4 pb-16 sm:px-6 md:pb-24">
        <Reveal className="mx-auto max-w-5xl">
          <blockquote className="rounded-[32px] bg-lv-ink px-6 py-12 text-white shadow-float-lg sm:px-10 md:px-14 md:py-16">
            <span aria-hidden className="block h-2.5 w-2.5 rounded-full bg-lv-lime" />
            <p className="mt-6 text-balance text-[clamp(1.4rem,2.8vw,2.1rem)] font-medium leading-[1.2] tracking-[-0.025em]">{over.mission}</p>
          </blockquote>
        </Reveal>
      </section>

      {/* Team (besluit Bart 2026-11-08): alleen voornamen en rol, geen foto's of links. */}
      <Section>
        <SectionHead title={over.teamTitle} intro={over.teamIntro} />
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {over.team.map((p, i) => (
            <li key={p.name}>
              <Reveal delay={i * 0.06} className="h-full">
                <Card className="h-full p-6 sm:p-7">
                  <span aria-hidden className="block h-2.5 w-2.5 rounded-full bg-lv-lime ring-1 ring-black/10" />
                  <p className="mt-5 text-[22px] font-semibold tracking-[-0.025em] text-lv-ink">{p.name}</p>
                  <p className="mt-1 text-[15px] text-lv-muted">{p.role}</p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="surface">
        <div className="grid gap-5 md:grid-cols-2">
          {[{ title: over.skillsTitle, items: over.skills }, { title: over.principlesTitle, items: over.principles }].map((col, i) => (
            <Reveal key={col.title} delay={i * 0.06} className="h-full">
              <Card className="h-full p-7 sm:p-8">
                <h2 className="text-[22px] font-semibold tracking-[-0.025em]">{col.title}</h2>
                <ul className="mt-5 space-y-3 text-[15.5px]">
                  {col.items.map((x) => (
                    <li key={x} className="flex gap-3">
                      <span aria-hidden className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lv-ink"><Check className="h-3 w-3 text-white" strokeWidth={3} /></span>{x}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section name="werk">
        <SectionHead title={casePage.h1} intro={casePage.intro} />
        <CaseList className="mt-8" />
      </Section>

      <ClosingCta source="over" />
    </SiteLayout>
  );
}
