import { useId, useState } from "react";
import { ArrowDown, Minus, Plus } from "lucide-react";
import { nicheLabels as L, type Niche, type UseCase } from "@/content/niches";
import { cn } from "@/lib/utils";
import { Reveal, SectionHead } from "@/components/nx";

/**
 * Zeven toepassingen (brief §5.4): probleem → oplossing → wat het team beslist. Uitklappen voor stappen, wat er nodig
 * is, meetpunten en grenzen. "Check of dit bij je past" vult het proces in de check in.
 */
export function UseCaseGrid({ niche, highlight, onCheck }: { niche: Niche; highlight?: string; onCheck: (useCaseId: string) => void }) {
  const ordered = [niche.useCases.find((u) => u.id === niche.heroUseCaseId)!, ...niche.useCases.filter((u) => u.id !== niche.heroUseCaseId)];
  return (
    <section id="toepassingen" data-tone="light" className="nx-section scroll-mt-24">
      <div className="nx-gutter">
        <SectionHead eyebrow={L.useCasesEyebrow} title={L.useCasesTitle} intro={L.useCasesIntro} />
        <ul className="mt-12 grid gap-[10px] md:grid-cols-2 xl:grid-cols-3">
          {ordered.map((uc, i) => (
            <Reveal as="li" key={uc.id} delay={Math.min(i, 5) * 0.04} className="h-full">
              <UseCaseCard uc={uc} index={i} highlighted={uc.id === highlight} onCheck={onCheck} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function UseCaseCard({ uc, index, highlighted, onCheck }: { uc: UseCase; index: number; highlighted: boolean; onCheck: (id: string) => void }) {
  const [open, setOpen] = useState(highlighted);
  const id = useId();
  return (
    <article id={`toepassing-${uc.id}`} data-usecase={uc.id} className={cn("flex h-full scroll-mt-28 flex-col rounded-tile bg-nx-grey p-[clamp(24px,2.4vw,32px)]", highlighted && "ring-2 ring-nx-blue")}>
      <p className="nx-label text-nx-orange">{String(index + 1).padStart(2, "0")}</p>
      <h3 className="nx-h4 mt-3">{uc.title}</h3>
      <dl className="mt-5 space-y-3 text-[15.5px] leading-[1.55]">
        <div><dt className="font-medium">{L.useCaseProblem}</dt><dd className="text-nx-body">{uc.problem}</dd></div>
        <div><dt className="font-medium">{L.useCaseSolution}</dt><dd className="text-nx-body">{uc.mechanism}</dd></div>
        <div><dt className="font-medium">{L.useCaseDecides}</dt><dd className="text-nx-body">{uc.humanDecision}</dd></div>
      </dl>

      <div id={`${id}-more`} role="region" aria-labelledby={`${id}-toggle`} hidden={!open} className="mt-5 space-y-4 border-t border-[var(--nx-line)] pt-5 text-[15px] leading-[1.55]">
        <div>
          <p className="font-medium">{L.useCaseSteps}</p>
          <ol className="mt-2 space-y-1.5">{uc.steps.map((s, k) => <li key={s} className="flex gap-2.5 text-nx-body"><span className="nx-label mt-0.5 text-nx-ink">{k + 1}</span>{s}</li>)}</ol>
        </div>
        <div><p className="font-medium">{L.useCaseOutcome}</p><p className="text-nx-body">{uc.outcome}</p></div>
        <div><p className="font-medium">{L.useCaseInputs}</p><ul className="mt-1 list-disc pl-5 text-nx-body">{uc.requiredInputs.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div><p className="font-medium">{L.useCaseMetrics}</p><p className="text-nx-body">{uc.metrics.join(" · ")}</p></div>
        <div><p className="font-medium">{L.useCaseGuardrails}</p><ul className="mt-1 list-disc pl-5 text-nx-body">{uc.guardrails.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
        <button id={`${id}-toggle`} type="button" aria-expanded={open} aria-controls={`${id}-more`} onClick={() => setOpen(!open)} className="nx-btn" data-variant="outline" data-size="sm">
          {open ? <Minus aria-hidden className="h-4 w-4" /> : <Plus aria-hidden className="h-4 w-4" />}{open ? L.lessDetails : L.moreDetails}
        </button>
        <button type="button" onClick={() => onCheck(uc.id)} className="nx-btn" data-variant="light" data-size="sm">
          {L.useCaseCheck}<ArrowDown aria-hidden className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
