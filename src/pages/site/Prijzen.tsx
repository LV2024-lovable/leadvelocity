import { Check } from "lucide-react";
import { home, prijzenPage } from "@/content/pages";
import { extraWork, formatEuro, managementIncludes, packages, scopeLine, scopeTableLabels } from "@/content/pricing";
import { Seo } from "@/components/site/Seo";
import { Layout, PageHero, Reveal, SectionHead, Pricing, ChatFaq, ClosingBurst } from "@/components/nx";
import { cn } from "@/lib/utils";

/** /prijzen: gratis start, pakketten (schakelaar), vergelijking, wat beheer inhoudt, voorwaarden, vragen. */
export default function Prijzen() {
  const p = prijzenPage;
  return (
    <Layout>
      <Seo title={p.seoTitle} description={p.seoDescription} path="/prijzen" />
      <PageHero compact eyebrow={p.eyebrow} title={p.h1} intro={p.intro}
        aside={
          <div className="rounded-tile bg-white/[0.07] p-6 ring-1 ring-white/10">
            <p className="nx-label text-nx-orange">Gratis</p>
            <p className="nx-h4 mt-4">{p.freeCard.title}</p>
            <p className="mt-3 text-[15px] text-white/70">{p.freeCard.body}</p>
          </div>
        } />
      <div className="mt-2" />
      <Pricing eyebrow={p.packagesTitle} title="Kies een start die past." freeLine={p.freeLine} />

      <section data-tone="light" className="nx-section">
        <div className="nx-gutter">
          <SectionHead eyebrow="Vergelijken" title={p.matrixTitle} intro={p.notATool} />
          <Reveal className="mt-12 overflow-x-auto rounded-tile bg-nx-grey">
            <table className="w-full min-w-[860px] border-collapse text-left text-[15px]">
              <caption className="sr-only">{scopeTableLabels.region}</caption>
              <thead>
                <tr>
                  <th scope="col" className="p-5"><span className="sr-only">Onderdeel</span></th>
                  {packages.map((pk) => <th key={pk.id} scope="col" className={cn("p-5 text-[18px] font-medium tracking-[-0.03em]", pk.badge && "bg-nx-ink text-white")}>{pk.name}{pk.badge && <span className="nx-label ml-2 rounded-full bg-nx-orange px-2 py-1 align-middle text-[10px]">{pk.badge}</span>}</th>)}
                </tr>
              </thead>
              <tbody>
                <Row label={scopeTableLabels.setup} cells={packages.map((pk) => formatEuro(pk.setupFrom))} strong />
                <Row label={scopeTableLabels.monthly} cells={packages.map((pk) => formatEuro(pk.monthlyFrom))} strong />
                <Row label={scopeTableLabels.changes} cells={packages.map((pk) => (pk.changeHoursPerMonth ? `${String(pk.changeHoursPerMonth).replace(".", ",")} ${scopeTableLabels.hours}` : scopeTableLabels.changesInProposal))} />
                <Row label={scopeTableLabels.includes} cells={packages.map((pk) => pk.includes.join(" · "))} />
                <Row label={scopeTableLabels.notIncluded} cells={packages.map((pk) => pk.notIncluded.join(" · "))} muted />
              </tbody>
            </table>
          </Reveal>
          <Reveal><p className="mt-6 text-[15px] text-nx-body">{scopeLine} {extraWork}</p></Reveal>
        </div>
      </section>

      <section data-tone="light" className="nx-gutter grid gap-[10px] lg:grid-cols-2">
        <Reveal className="rounded-tile bg-nx-grey p-[clamp(28px,3vw,44px)]">
          <p className="nx-label text-nx-body">{p.managementTitle}</p>
          <ul className="mt-6 space-y-3">
            {managementIncludes.map((m) => <li key={m} className="flex gap-3 text-[16px]"><span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-nx-blue text-white"><Check aria-hidden className="h-3 w-3" strokeWidth={3} /></span>{m}</li>)}
          </ul>
        </Reveal>
        <Reveal delay={0.08} className="rounded-tile bg-nx-ink p-[clamp(28px,3vw,44px)] text-white" data-tone="dark">
          <p className="nx-label text-white/60">{p.termsTitle}</p>
          <p className="mt-3 text-[15px] text-white/60">{p.termsIntro}</p>
          <ul className="mt-6 space-y-3">
            {p.terms.map((t, i) => <li key={t} className="flex gap-4 text-[16px]"><span className="nx-label pt-1 text-white/40">{String(i + 1).padStart(2, "0")}</span>{t}</li>)}
          </ul>
        </Reveal>
      </section>

      <ChatFaq eyebrow={p.faqEyebrow} title={p.faqTitle} ids={p.faqIds} />
      <ClosingBurst title={home.closing.h2} body={home.closing.body} source="prijzen_closing" />
    </Layout>
  );
}

function Row({ label, cells, strong, muted }: { label: string; cells: string[]; strong?: boolean; muted?: boolean }) {
  return (
    <tr className="border-t border-[var(--nx-line)]">
      <th scope="row" className="nx-label w-[180px] p-5 align-top font-normal text-nx-body">{label}</th>
      {cells.map((c, i) => (
        <td key={i} className={cn("p-5 align-top", packages[i].badge && "bg-nx-ink text-white", strong && "text-[24px] font-medium tracking-[-0.04em]", muted && !packages[i].badge && "text-nx-faint", muted && packages[i].badge && "text-white/55")}>{c}</td>
      ))}
    </tr>
  );
}
