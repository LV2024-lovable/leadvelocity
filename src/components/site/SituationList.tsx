import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

/** "Herken je dit?" als redactionele lijst (D4a): genummerde regels tussen haarlijnen, zonder kaarten. */
export function SituationList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ol data-situations className={cn("divide-y divide-lv-line border-y border-lv-line", className)}>
      {items.map((s, i) => (
        <li key={s}>
          <Reveal delay={i * 0.05} className="grid gap-2 py-6 md:grid-cols-[80px_1fr] md:gap-0 md:py-7">
            <span aria-hidden className="pt-1.5 font-mono text-[12px] text-lv-muted md:pt-3">{String(i + 1).padStart(2, "0")}</span>
            <p className="text-balance font-display text-[24px] font-normal leading-[1.2] tracking-[-0.015em] md:text-[28px]">{s}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
