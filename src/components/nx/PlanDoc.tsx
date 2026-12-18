import { samplePlan } from "@/content/sample-plan";
import { aanpakPage } from "@/content/pages";
import { LogoMark } from "./Logo";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

/** Sectie "Wat staat er in het plan": links de onderdelen, rechts het voorbeeldplan. Op /aanpak en /strategiegesprek. */
export function PlanSection() {
  const p = aanpakPage;
  return (
    <section id="plan" data-tone="light" className="nx-panel nx-grey nx-section scroll-mt-20">
      <div className="nx-gutter grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <SectionHead eyebrow="Het plan" title={p.planTitle} intro={p.planIntro} className="lg:flex-col lg:items-start lg:gap-8" />
          <ul className="mt-10 space-y-[10px]">
            {p.planPoints.map((pt, i) => (
              <Reveal as="li" key={pt.title} delay={i * 0.05} className="rounded-tile bg-white p-6">
                <p className="nx-h4">{pt.title}</p>
                <p className="mt-2 text-[16px] text-nx-body">{pt.body}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal><p className="mt-6 text-[15px] text-nx-body">{p.planNote}</p></Reveal>
        </div>
        <Reveal delay={0.1} className="lg:sticky lg:top-[110px] lg:self-start"><PlanDoc /></Reveal>
      </div>
    </section>
  );
}

/** Het voorbeeld van een kort plan, als document op een kaart. Altijd gelabeld "Voorbeeld". */
export function PlanDoc() {
  return (
    <div className="rounded-tile bg-white p-[clamp(24px,3vw,40px)] shadow-[0_40px_80px_-40px_rgba(14,14,14,0.35)] ring-1 ring-black/[0.05]">
      <div className="flex items-center justify-between gap-4">
        <span className="flex items-center gap-2.5 text-[15px] font-medium [--logo-cut:#fff]"><LogoMark className="h-5 w-5" />{samplePlan.title}</span>
        <span className="nx-label rounded-full bg-nx-orange px-2.5 py-1.5 text-white">{samplePlan.label}</span>
      </div>
      <p className="mt-2 text-[14px] text-nx-body">{samplePlan.company}</p>
      <div className="mt-8 hidden grid-cols-2 gap-6 border-b border-[var(--nx-line)] pb-3 md:grid">
        <span className="nx-label text-nx-body">{samplePlan.columns.werk}</span>
        <span className="nx-label text-nx-body">{samplePlan.columns.aanpak}</span>
      </div>
      <ul>
        {samplePlan.items.map((it) => (
          <li key={it.werk} className="grid gap-2 border-b border-[var(--nx-line)] py-5 md:grid-cols-2 md:gap-6">
            <p className="text-[16px] font-medium tracking-[-0.01em]">
              {it.eerst && <span className="nx-label mr-2 rounded-full bg-nx-blue px-2 py-1 align-middle text-[10px] text-white">{samplePlan.firstLabel}</span>}
              {it.werk}
            </p>
            <p className="text-[15px] text-nx-body">{it.aanpak}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6 rounded-[14px] bg-nx-grey p-5">
        <p className="nx-label text-nx-body">{samplePlan.nextStepLabel}</p>
        <p className="mt-3 text-[16px]">{samplePlan.nextStep}</p>
      </div>
      <p className="mt-4 text-[13px] text-nx-faint">{samplePlan.footnote}</p>
    </div>
  );
}
