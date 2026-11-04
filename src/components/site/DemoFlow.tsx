import { AlertCircle, ArrowRight, Check, Inbox } from "lucide-react";
import type { Demo } from "@/content/types";
import { DEMO_LABEL, demoLabels } from "@/content/demos";
import { checkHref } from "@/lib/cta";
import { CtaLink } from "./CtaLink";
import { cn } from "@/lib/utils";

const [IN, PREPARED, DECIDES] = demoLabels.flow;

/** Label boven een stap. */
function StepLabel({ n, children, dark = false }: { n: number; children: string; dark?: boolean }) {
  return (
    <p className={cn("flex items-center gap-2.5 text-[14px] font-semibold tracking-[-0.01em]", dark && "text-white")}>
      <span aria-hidden className={cn("flex h-6 w-6 items-center justify-center rounded-full text-[12px]", dark ? "bg-lv-lime text-lv-ink" : "bg-lv-ink text-white")}>{n}</span>
      {children}
    </p>
  );
}

function Arrow() {
  return (
    <span aria-hidden className="flex items-center justify-center text-lv-faint">
      <ArrowRight className="h-5 w-5 rotate-90 lg:rotate-0" />
    </span>
  );
}

/** Een voorbeeld als drie stappen naast elkaar, alles direct zichtbaar: binnengekomen → voorbereid → wat het team beslist. */
export function DemoFlow({ demo, source }: { demo: Demo; source: string }) {
  return (
    <div data-demo-flow={demo.id}>
      <ol className="grid gap-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:gap-3">
        <li className="flex flex-col gap-4 rounded-card bg-white p-5 shadow-float ring-1 ring-black/[0.04] sm:p-6">
          <StepLabel n={1}>{IN}</StepLabel>
          <div>
            <p className="flex items-center gap-2 text-[13px] text-lv-muted"><Inbox aria-hidden className="h-3.5 w-3.5 shrink-0" />{demo.input.channel}</p>
            <p className="mt-3 text-[15.5px] font-semibold tracking-[-0.01em]">{demo.input.subject}</p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-lv-body">{demo.input.body}</p>
          </div>
        </li>
        <Arrow />
        <li className="flex flex-col gap-4 rounded-card bg-white p-5 shadow-float ring-1 ring-black/[0.04] sm:p-6">
          <StepLabel n={2}>{PREPARED}</StepLabel>
          <ul className="space-y-2.5 text-[15px] leading-snug">
            {demo.prepared.present.map((x) => (
              <li key={x} className="flex gap-2.5">
                <span aria-hidden className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-lv-ink"><Check className="h-2.5 w-2.5 text-white" strokeWidth={3} /></span>
                {x}
              </li>
            ))}
          </ul>
          <ul className="mt-auto space-y-2">
            {demo.prepared.missing.map((x) => (
              <li key={x} className="flex gap-2 rounded-xl bg-lv-lime px-3 py-2.5 text-[14.5px] font-medium leading-snug text-lv-ink">
                <AlertCircle aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
                <span><span className="font-semibold">{demoLabels.missing}:</span> {x}</span>
              </li>
            ))}
          </ul>
        </li>
        <Arrow />
        <li className="flex flex-col gap-4 rounded-card bg-lv-ink p-5 text-white shadow-float sm:p-6">
          <StepLabel n={3} dark>{DECIDES}</StepLabel>
          <p className="text-[15.5px] font-medium leading-snug">{demo.next.teamDecides}</p>
          <div className="mt-auto rounded-xl bg-white/10 p-3.5">
            <p className="text-[13px] text-white/70">{demo.next.conceptTitle}</p>
            <p className="mt-1 text-[14.5px] leading-relaxed text-white/90">{demo.next.concept}</p>
          </div>
        </li>
      </ol>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-[13px] font-medium text-lv-muted">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-lv-lime ring-1 ring-black/10" />
          <span data-demo-label>{DEMO_LABEL}</span>
        </span>
        <CtaLink to={checkHref({ source, demo: demo.id })} ctaId={`demo-${demo.id}`} trackParams={{ demo_id: demo.id }} variant="text">{demoLabels.cta}</CtaLink>
      </div>
    </div>
  );
}
