import { useId } from "react";
import { categories } from "@/content/categories";
import type { CategoryId } from "@/content/types";
import { cn } from "@/lib/utils";

/** Keuzeknoppen voor het segment; de bezoeker bepaalt, niets wisselt vanzelf. */
/** `inline`: vanaf sm staat het label naast de knoppen (compacte hero, D1). */
export function SegmentPicker({ value, onChange, label, align = "left", inline = false }: { value?: CategoryId; onChange: (id: CategoryId) => void; label: string; align?: "left" | "center"; inline?: boolean }) {
  const labelId = useId();
  return (
    <div data-segment-picker role="group" aria-labelledby={labelId} className={cn(inline && "sm:flex sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-2", inline && align === "center" && "sm:justify-center")}>
      <p id={labelId} className={cn("mb-3 text-[14px] font-medium text-lv-body", align === "center" && "text-center", inline && "sm:mb-0")}>{label}</p>
      <div className={cn("flex flex-wrap gap-2", align === "center" && "justify-center")}>
        {categories.map((c) => {
          const active = c.id === value;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(c.id)}
              className={cn(
                "rounded-[10px] px-4 py-2 text-[14.5px] font-medium capitalize transition-colors",
                active ? "bg-lv-ink text-white" : "bg-lv-card text-lv-ink hover:bg-lv-card-hover",
              )}
            >
              {c.heroNoun}
            </button>
          );
        })}
      </div>
    </div>
  );
}
