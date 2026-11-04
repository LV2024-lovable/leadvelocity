import { useId, useState } from "react";
import { AlertCircle, Check, FileText, Inbox } from "lucide-react";
import type { Demo, NicheDemo } from "@/content/types";
import { DEMO_LABEL, DEMO_CLOSING, demoLabels } from "@/content/demos";
import { checkHref } from "@/lib/cta";
import { track } from "@/lib/track";
import { CtaLink } from "./CtaLink";
import { cn } from "@/lib/utils";

const TABS = demoLabels.tabs;
const NEXT_LABELS = demoLabels.next;

/**
 * Een voorbeeld in drie stappen (binnengekomen → voorbereid → volgende stap), als zwevend venster
 * in de stijl van de homepage: wit, zachte diepe schaduw, segmentknoppen in ink. Altijd gelabeld "Voorbeeld".
 * Een demo van een doelgroep- of campagnepagina (`categoryId`) geeft ook het proces mee aan het formulier.
 */
export function DemoStepper({ demo, source, compact = false }: { demo: Demo | NicheDemo; source: string; compact?: boolean }) {
  const [step, setStep] = useState(0);
  const go = (i: number) => { setStep(i); track("demo_step", { demo_id: demo.id, step: i + 1 }); };
  // useId: dezelfde demo kan twee keer op een pagina staan (doelgroep-hero en demosectie).
  const uid = useId();
  const tabId = (i: number) => `${uid}-${demo.id}-tab-${i}`;
  const panelId = `${uid}-${demo.id}-panel`;
  const process = "categoryId" in demo ? demo.id : undefined;

  return (
    <div data-demo-stepper={demo.id} className="overflow-hidden rounded-card bg-white shadow-float-lg ring-1 ring-black/[0.04]">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-3 pt-5 sm:px-6">
        <p className="text-[16px] font-semibold tracking-[-0.02em]">{demo.title}</p>
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[12.5px] font-medium text-lv-ink shadow-button-light ring-1 ring-black/[0.05]">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-lv-lime ring-1 ring-black/10" />
          <span data-demo-label>{DEMO_LABEL}</span>
        </span>
      </div>

      <div className="px-5 sm:px-6">
        <div role="tablist" aria-label={`${demo.title} ${demoLabels.tablistSuffix}`} className="flex gap-1 overflow-x-auto rounded-button bg-lv-surface p-1 ring-1 ring-lv-line [scrollbar-width:none]">
          {TABS.map((t, i) => (
            <button
              key={t} id={tabId(i)} role="tab" type="button" aria-selected={step === i} aria-controls={panelId}
              onClick={() => go(i)}
              className={cn(
                "flex flex-1 items-center justify-center gap-1.5 rounded-[9px] px-2 py-2 text-center text-[13px] leading-tight sm:px-2.5 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lv-ink focus-visible:ring-offset-1 motion-reduce:transition-none sm:text-[13.5px]",
                step === i ? "bg-lv-ink text-white shadow-button" : "text-lv-body hover:text-lv-ink",
              )}
            >
              <span aria-hidden className={cn("hidden text-[11px] sm:inline", step === i ? "text-white/60" : "text-lv-faint")}>{i + 1}</span>{t}
            </button>
          ))}
        </div>
      </div>

      <div id={panelId} role="tabpanel" aria-labelledby={tabId(step)} className={cn("px-5 py-5 sm:px-6", compact ? "min-h-[280px]" : "min-h-[320px]")}>
        {step === 0 && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-lv-surface p-4 ring-1 ring-black/[0.03]">
              <p className="flex items-center gap-2 text-[12.5px] text-lv-muted"><Inbox aria-hidden className="h-3.5 w-3.5" />{demo.input.channel}</p>
              <p className="mt-2 text-[14px] font-semibold">{demo.input.from}</p>
              <p className="text-[14px] text-lv-muted">{demo.input.subject}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-lv-body">{demo.input.body}</p>
            </div>
            <dl className="grid gap-2 sm:grid-cols-2">
              {demo.input.fields.map((f) => (
                <div key={f.label} className={cn("rounded-xl px-3 py-2", f.value ? "bg-white ring-1 ring-lv-line" : "border border-dashed border-lv-ink/35 bg-white")}>
                  <dt className="text-[12.5px] font-medium text-lv-muted">{f.label}</dt>
                  <dd className={cn("text-[14px]", !f.value && "flex items-center gap-1.5 font-medium text-lv-ink")}>
                    {!f.value && <AlertCircle aria-hidden className="h-3.5 w-3.5" />}
                    {f.value ?? demoLabels.missingValue}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
        {step === 1 && (
          <div className="space-y-4">
            <p className="flex items-start gap-2.5 text-[15.5px] leading-relaxed"><FileText aria-hidden className="mt-1 h-4 w-4 shrink-0" />{demo.prepared.summary}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-lv-surface p-4">
                <p className="text-[12.5px] font-medium text-lv-muted">{demoLabels.present}</p>
                <ul className="mt-2 space-y-2 text-[14px]">
                  {demo.prepared.present.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span aria-hidden className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-lv-ink"><Check className="h-2.5 w-2.5 text-white" strokeWidth={3} /></span>{x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-dashed border-lv-ink/35 p-4">
                <p className="text-[12.5px] font-medium text-lv-muted">{demoLabels.missing}</p>
                <ul className="mt-2 space-y-2 text-[14px]">
                  {demo.prepared.missing.map((x) => <li key={x} className="flex gap-2"><AlertCircle aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />{x}</li>)}
                </ul>
              </div>
            </div>
            {demo.prepared.source && <p className="text-[12.5px] text-lv-muted">{demoLabels.source} {demo.prepared.source}</p>}
          </div>
        )}
        {step === 2 && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-white p-4 shadow-float ring-1 ring-black/[0.04]">
              <p className="text-[12.5px] font-medium text-lv-muted">{demo.next.conceptTitle}</p>
              <p className="mt-2 text-[15px] leading-relaxed">{demo.next.concept}</p>
              <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-lv-surface px-3 py-1 text-[12.5px] text-lv-body ring-1 ring-lv-line">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-lv-ink" />{demoLabels.status} {demo.next.status}
              </p>
            </div>
            <p className="text-[14.5px] leading-relaxed text-lv-body"><span className="font-medium text-lv-ink">{demoLabels.teamDecides}</span>{demo.next.teamDecides}</p>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 border-t border-lv-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        {step < 2
          ? <button type="button" onClick={() => go(step + 1)} className="self-start rounded-button bg-lv-ink px-4 py-2.5 text-[14px] font-medium text-white shadow-button transition-[transform,background-color] hover:-translate-y-px hover:bg-black motion-reduce:transition-none motion-reduce:hover:translate-y-0">{NEXT_LABELS[step]}</button>
          : <p className="max-w-md text-[13px] text-lv-muted">{DEMO_CLOSING}</p>}
        {step === 2 && (
          <CtaLink to={checkHref({ source, demo: demo.id, process })} ctaId={`demo-${demo.id}`} trackParams={{ demo_id: demo.id }} variant="primary" className="shrink-0">
            {demoLabels.cta}
          </CtaLink>
        )}
      </div>
    </div>
  );
}
