import { Check, UserCheck } from "lucide-react";
import { humanControl } from "@/content/pages";

/**
 * Wat het systeem voorbereidt en wat het team beslist, als zwevende kaarten (spec 2026-11-04 §4).
 * "Je team beslist" staat op ink, met een lime stip als accent.
 */
export function HumanControl({ title, body, prepared, decides }: { title: string; body: string; prepared?: string[]; decides?: string }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div>
        <h2 className="text-balance font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-[1.06] tracking-[-0.03em]">{title}</h2>
        <p className="mt-4 text-[16px] leading-relaxed text-lv-body">{body}</p>
      </div>
      <div className="grid gap-4">
        {prepared && (
          <div className="rounded-card bg-white p-7 shadow-float ring-1 ring-black/[0.04]">
            <p className="text-[13px] font-medium text-lv-muted">{humanControl.preparedLabel}</p>
            <ul className="mt-3 space-y-2 text-[15px]">{prepared.map((p) => <li key={p} className="flex gap-2"><Check aria-hidden className="mt-1 h-4 w-4 shrink-0" />{p}</li>)}</ul>
          </div>
        )}
        {decides && (
          <div className="rounded-card bg-lv-ink p-7 text-white shadow-float">
            <p className="flex items-center gap-2 text-[13px] font-medium text-white/75"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-lv-lime" />{humanControl.decidesLabel}</p>
            <p className="mt-3 flex gap-2 text-[15px]"><UserCheck aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />{decides}</p>
          </div>
        )}
      </div>
    </div>
  );
}
