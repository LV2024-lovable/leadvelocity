import { useEffect, useId, useRef, useState } from "react";
import { ArrowDown, Minus, Plus } from "lucide-react";
import { nicheLabels as L, type Niche, type UseCase } from "@/content/niches";
import { cn } from "@/lib/utils";
import { SectionHead } from "@/components/nx";
import { useInView } from "@/hooks/useInView";

/**
 * Zeven toepassingen (brief §5.4): probleem → oplossing → wat het team beslist. Uitklappen voor stappen, wat er nodig
 * is, meetpunten en grenzen. "Check of dit bij je past" vult het proces in de check in.
 *
 * Mobiel: een veegbare rij (scroll-snap) met een teller, zodat zeven kaarten de pagina niet oprekken. Vanaf md een raster.
 * Elke kaart draait eenmalig om zodra hij in beeld komt (donkere achterkant met nummer en titel → de tekst). De tekst
 * staat altijd in de HTML; zonder JS of bij "minder beweging" (geen html.nx-js) is er geen achterkant en geen draai.
 */
export function UseCaseGrid({ niche, highlight, onCheck }: { niche: Niche; highlight?: string; onCheck: (useCaseId: string) => void }) {
  const ordered = [niche.useCases.find((u) => u.id === niche.heroUseCaseId)!, ...niche.useCases.filter((u) => u.id !== niche.heroUseCaseId)];
  const rowRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const row = rowRef.current;
    const first = row?.firstElementChild as HTMLElement | null;
    if (!row || !first) return;
    const step = first.offsetWidth + 10;
    setActive(Math.min(ordered.length - 1, Math.round(row.scrollLeft / step)));
  };

  // Gemarkeerde kaart (?usecase=…) op mobiel in beeld schuiven.
  useEffect(() => {
    if (!highlight) return;
    const row = rowRef.current;
    const el = row?.querySelector<HTMLElement>(`[data-usecase="${highlight}"]`)?.closest("li");
    if (row && el && row.scrollWidth > row.clientWidth) row.scrollLeft = el.offsetLeft - row.offsetLeft;
  }, [highlight]);

  return (
    <section id="toepassingen" data-tone="light" className="nx-section scroll-mt-24">
      <div className="nx-gutter">
        <SectionHead eyebrow={L.useCasesEyebrow} title={L.useCasesTitle} intro={L.useCasesIntro} />
      </div>
      <ul
        ref={rowRef}
        onScroll={onScroll}
        aria-label={L.useCasesTitle}
        className="mt-10 flex snap-x snap-mandatory gap-[10px] overflow-x-auto scroll-px-[var(--nx-gutter)] px-[var(--nx-gutter)] pb-1 [scrollbar-width:none] md:mt-12 md:grid md:snap-none md:grid-cols-2 md:overflow-visible xl:grid-cols-3 [&::-webkit-scrollbar]:hidden"
      >
        {ordered.map((uc, i) => (
          <TurnCard key={uc.id} delay={(i % 3) * 0.08}>
            <UseCaseCard uc={uc} index={i} highlighted={uc.id === highlight} onCheck={onCheck} />
          </TurnCard>
        ))}
      </ul>
      <div className="nx-gutter mt-4 flex items-center justify-between md:hidden" aria-hidden>
        <p className="nx-label text-nx-ink">{String(active + 1).padStart(2, "0")} / {String(ordered.length).padStart(2, "0")}</p>
        <div className="flex gap-1.5">
          {ordered.map((u, i) => <span key={u.id} className={cn("h-1.5 rounded-full transition-all duration-300", i === active ? "w-5 bg-nx-ink" : "w-1.5 bg-[var(--nx-line)]")} />)}
        </div>
        <p className="nx-label text-nx-body">{L.useCasesSwipe}</p>
      </div>
    </section>
  );
}

/** Kaart die eenmalig omdraait als hij voor een derde in beeld is (ook horizontaal in de veegrij). */
function TurnCard({ delay, children }: { delay: number; children: React.ReactElement<{ uc: UseCase; index: number }> }) {
  const { ref } = useInView<HTMLLIElement>({ threshold: 0.35, rootMargin: "0px" });
  const { uc, index } = children.props;
  return (
    <li ref={ref} className="nx-turn w-[86%] flex-none snap-start md:w-auto" style={{ ["--d" as string]: `${delay}s` }}>
      <div className="nx-turn-inner relative h-full">
        <div aria-hidden className="nx-turn-cover absolute inset-0 flex-col justify-between rounded-tile bg-nx-ink p-[clamp(24px,2.4vw,32px)] text-white">
          <p className="nx-label text-nx-orange">{String(index + 1).padStart(2, "0")}</p>
          <p className="nx-h4">{uc.title}</p>
        </div>
        {children}
      </div>
    </li>
  );
}

function UseCaseCard({ uc, index, highlighted, onCheck }: { uc: UseCase; index: number; highlighted: boolean; onCheck: (id: string) => void }) {
  const [open, setOpen] = useState(highlighted);
  const id = useId();
  return (
    <article id={`toepassing-${uc.id}`} data-usecase={uc.id} className={cn("nx-turn-face flex h-full scroll-mt-28 flex-col rounded-tile bg-nx-grey p-[clamp(24px,2.4vw,32px)]", highlighted && "ring-2 ring-nx-blue")}>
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
