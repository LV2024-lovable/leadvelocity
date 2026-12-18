import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Phone } from "lucide-react";
import { bedanktPage } from "@/content/pages";
import { contact } from "@/content/site";
import { casePath, publishedCases } from "@/content/cases";
import { demoHref, type CheckContext } from "@/lib/cta";
import { track } from "@/lib/track";
import { Seo } from "@/components/site/Seo";
import { Layout, PageHero, Button, Reveal } from "@/components/nx";
import { PlanDoc } from "@/components/nx/PlanDoc";

/** /bedankt: bevestiging, direct een moment kiezen in de agenda, wat handig is om klaar te hebben, het voorbeeldplan en één klantcase. Geen termijn. */
export default function Bedankt() {
  const study = publishedCases.find((c) => c.slug === bedanktPage.caseSlug);
  const demo = (useLocation().state as { demo?: CheckContext["demo"] } | null)?.demo;
  return (
    <Layout>
      <Seo title={bedanktPage.seoTitle} path="/bedankt" noindex />
      <PageHero compact eyebrow="Aanvraag ontvangen" title={bedanktPage.h1} intro={bedanktPage.body}
        actions={
          <>
            {contact.calendarUrl
              ? <Button to={contact.calendarUrl} ctaId="agenda_bedankt" variant="blue" newTab>{bedanktPage.calendarCta}</Button>
              : <Button to={demoHref(demo, "bedankt")} ctaId="bedankt-demo" variant="light">{bedanktPage.cta}</Button>}
            <a href={contact.phoneHref} className="nx-btn" data-variant="outline-dark"><Phone aria-hidden className="h-4 w-4" />{contact.phone}</a>
          </>
        } />
      <section data-tone="light" className="nx-section">
        <div className="nx-gutter grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal className="rounded-tile bg-nx-grey p-8">
              <p className="nx-label text-nx-body">Alvast handig</p>
              <p className="nx-h4 mt-5 leading-[1.35]">{bedanktPage.prepare}</p>
            </Reveal>
            <Reveal delay={0.06} className="mt-[10px] rounded-tile bg-nx-ink p-8 text-white" data-tone="dark">
              <h2 className="nx-h4">{bedanktPage.planTitle}</h2>
              <p className="mt-3 text-[16px] text-white/70">{bedanktPage.planBody}</p>
              <Link to="/aanpak#plan" className="nx-link mt-6 text-white">{bedanktPage.planLink}<ArrowUpRight aria-hidden className="h-4 w-4" /></Link>
            </Reveal>
            {study && (
              <Reveal delay={0.12} className="mt-[10px] rounded-tile bg-nx-grey p-8">
                <p className="nx-label text-nx-body">{bedanktPage.caseLabel} · {study.client}</p>
                <h2 className="nx-h4 mt-5 leading-[1.35]">{study.summary}</h2>
                <Link to={casePath(study.slug)} onClick={() => track("cta_click", { cta_id: "case_bedankt" })} className="nx-link mt-6">{bedanktPage.caseLink}<ArrowUpRight aria-hidden className="h-4 w-4" /></Link>
              </Reveal>
            )}
          </div>
          <Reveal delay={0.1}><PlanDoc /></Reveal>
        </div>
      </section>
    </Layout>
  );
}
