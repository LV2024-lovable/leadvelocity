import { useId, useState, type ReactNode } from "react";
import { Check, ChevronDown, Minus } from "lucide-react";
import { sampleAnalysis as S } from "@/content/sample-analysis";
import { cn } from "@/lib/utils";

const sectionLabelCls = "font-mono text-[10.5px] uppercase tracking-wider text-lv-muted";

function SectionLabel({ n, children }: { n: number; children: ReactNode }) {
  return <p className={sectionLabelCls}><span className="text-lv-faint">{String(n).padStart(2, "0")} · </span>{children}</p>;
}

/** Het label staat in de kop en blijft altijd zichtbaar, ook ingeklapt en op mobiel. Zelfde stijl als het demolabel. */
export function SampleAnalysisLabel() {
  return (
    <span data-sample-label className="inline-flex items-center gap-1.5 rounded-full bg-lv-paper px-2.5 py-1 font-mono text-[10.5px] text-lv-muted ring-1 ring-lv-line">
      <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-lv-lime ring-1 ring-black/10" />{S.label}
    </span>
  );
}

/**
 * Voorbeeldanalyse (C8, M7): een documentachtige kaart met fictieve gegevens.
 * Op mobiel staan proceskaart en nulmeting open en klapt de rest uit; vanaf md is alles zichtbaar.
 */
export function SampleAnalysis({ headingAs: H = "h2" }: { headingAs?: "h2" | "h3" }) {
  const [open, setOpen] = useState(false);
  const restId = `${useId()}-rest`;
  const rest = cn("grid gap-6 md:grid", !open && "hidden");

  return (
    <div>
      <H className="font-display text-[24px] font-medium tracking-[-0.015em] md:text-[28px]">{S.heading}</H>
      <p className="mt-2 max-w-2xl text-[15.5px] leading-relaxed text-lv-body">{S.intro}</p>

      <article data-sample-analysis aria-label={`${S.title} — ${S.label}`} className="mt-6 overflow-hidden rounded-[24px] bg-white ring-1 ring-lv-line shadow-[0_30px_80px_-50px_rgba(0,0,0,0.35)]">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-lv-line-soft bg-lv-raised px-5 py-3 md:px-7">
          <p className="font-display text-[16px] font-medium">{S.title}</p>
          <SampleAnalysisLabel />
        </header>

        <div className="px-5 py-6 md:px-7 md:py-7">
          <div className="flex flex-col gap-1 border-b border-lv-line-soft pb-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <p className="font-mono text-[11.5px] text-lv-muted">{S.company}</p>
            <p className="text-[14px] text-lv-body">{S.scope}</p>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-10">
            <section data-sample-section="process">
              <SectionLabel n={1}>{S.process.title}</SectionLabel>
              <ol data-sample-process className="mt-3 divide-y divide-lv-line-soft border-y border-lv-line-soft">
                {S.process.steps.map((s, i) => (
                  <li key={s.step} className="grid grid-cols-[1.75rem_1fr] gap-x-2 py-2.5 text-[14px] leading-snug sm:grid-cols-[1.75rem_1fr_auto] sm:items-baseline">
                    <span className="font-mono text-[11px] text-lv-faint">{i + 1}</span>
                    <span>{s.step}</span>
                    <span className="col-start-2 mt-1 w-fit rounded-full bg-lv-paper px-2 py-0.5 font-mono text-[10.5px] text-lv-body ring-1 ring-lv-line sm:col-start-3 sm:mt-0">
                      <span className="sr-only">{S.process.whoLabel}: </span>{s.who}
                    </span>
                  </li>
                ))}
              </ol>
            </section>

            <section data-sample-section="baseline">
              <SectionLabel n={2}>{S.baseline.title}</SectionLabel>
              <table data-sample-table className="mt-3 w-full border-y border-lv-line-soft text-left text-[14px]">
                <thead>
                  <tr className="border-b border-lv-line-soft">
                    {S.baseline.columns.map((c, i) => (
                      <th key={c} scope="col" className={cn("py-2 font-mono text-[10.5px] font-normal uppercase tracking-wider text-lv-muted", i === 1 && "text-right")}>{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-lv-line-soft">
                  {S.baseline.rows.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row" className="py-2.5 pr-4 font-normal leading-snug">{k}</th>
                      <td className="py-2.5 text-right font-mono text-[13px] text-lv-ink">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-[12.5px] leading-relaxed text-lv-muted">{S.baseline.note}</p>
            </section>
          </div>

          <button
            type="button" data-sample-toggle aria-expanded={open} aria-controls={restId} onClick={() => setOpen((o) => !o)}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-lv-card px-4 py-2.5 text-[14px] font-medium hover:bg-lv-card-hover md:hidden"
          >
            {open ? S.toggle.close : S.toggle.open}
            <ChevronDown aria-hidden className={cn("h-4 w-4 transition-transform motion-reduce:transition-none", open && "rotate-180")} />
          </button>

          <div id={restId} className={cn(rest, "mt-6 border-t border-lv-line-soft pt-6 md:mt-8 md:pt-8")}>
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
              <section data-sample-section="input">
                <SectionLabel n={3}>{S.inputCheck.title}</SectionLabel>
                <ul className="mt-3 space-y-2 text-[14px]">
                  {S.inputCheck.items.map((x) => <li key={x} className="flex gap-2"><Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-lv-muted" />{x}</li>)}
                </ul>
              </section>
              <section data-sample-section="businesscase">
                <SectionLabel n={4}>{S.businesscase.title}</SectionLabel>
                <p className="mt-3 rounded-xl border border-dashed border-lv-line px-4 py-3 text-[14px] leading-relaxed text-lv-body">{S.businesscase.body}</p>
              </section>
            </div>

            <section data-sample-section="automate" className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-lv-lime-soft p-4">
                <p className="font-mono text-[10.5px] uppercase tracking-wider text-lv-lime-ink">{S.automate.yes.title}</p>
                <ul className="mt-2 space-y-1.5 text-[14px]">
                  {S.automate.yes.items.map((x) => <li key={x} className="flex gap-2"><Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-lv-lime-ink" />{x}</li>)}
                </ul>
              </div>
              <div className="rounded-2xl bg-lv-paper p-4 ring-1 ring-lv-line-soft">
                <p className="font-mono text-[10.5px] uppercase tracking-wider text-lv-muted">{S.automate.no.title}</p>
                <ul className="mt-2 space-y-1.5 text-[14px]">
                  {S.automate.no.items.map((x) => <li key={x} className="flex gap-2"><Minus aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-lv-muted" />{x}</li>)}
                </ul>
              </div>
            </section>

            <section data-sample-section="acceptance">
              <SectionLabel n={5}>{S.acceptance.title}</SectionLabel>
              <ol className="mt-3 grid gap-2 text-[14px] sm:grid-cols-2">
                {S.acceptance.items.map((x, i) => (
                  <li key={x} className="flex gap-2.5 rounded-xl border border-lv-line-soft px-3 py-2.5 leading-snug">
                    <span className="font-mono text-[11px] leading-[1.6] text-lv-faint">{String.fromCharCode(65 + i)}</span>{x}
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>

        <footer className="flex flex-col gap-1 border-t border-lv-line-soft bg-lv-raised px-5 py-3 sm:flex-row sm:items-center sm:justify-between md:px-7">
          <p className="text-[14px] font-medium">{S.priceLine}</p>
          <p className="text-[12.5px] text-lv-muted">{S.footnote}</p>
        </footer>
      </article>
    </div>
  );
}
