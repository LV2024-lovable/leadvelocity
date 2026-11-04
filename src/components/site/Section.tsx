import React from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { Pill } from "./Pill";
import { storyLabels, type StoryStep } from "@/content/site";

export type SectionTone = "bg" | "surface" | "ink";

/**
 * Sectie met vast ritme: `py-16 md:py-24`; `size="lg"` (md:py-32) voor een ruimere band.
 * `tone`: wit (`bg`), zeer lichtgrijs (`surface`) of ink voor hard contrast.
 */
export function Section({ id, name, children, className, tone = "bg", story, size = "md" }: { id?: string; /** `data-section`: naam van de sectie (volgorde-tests). */ name?: string; children: React.ReactNode; className?: string; tone?: SectionTone; story?: StoryStep; size?: "md" | "lg" }) {
  return (
    <section
      id={id}
      data-section={name}
      data-story={story}
      className={cn(
        "px-5 py-16 sm:px-6",
        size === "lg" ? "md:py-32" : "md:py-24",
        tone === "surface" && "bg-lv-surface",
        tone === "ink" && "bg-lv-ink text-white",
        className,
      )}
    >
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

/** Klein label boven een kop: sans in muted (of ink), geen mono. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("mb-3 text-[13.5px] font-medium tracking-[-0.005em] text-lv-muted", className)}>{children}</p>;
}

/** `compact`: kleinere H1 voor een hero met twee kolommen. */
export function SectionHead({ eyebrow, story, title, intro, className, as: As = "h2", align = "left", compact = false }: { eyebrow?: string; story?: StoryStep; title: React.ReactNode; intro?: string; className?: string; as?: "h1" | "h2"; align?: "left" | "center"; compact?: boolean }) {
  const label = eyebrow ?? (story ? storyLabels[story] : undefined);
  return (
    <Reveal className={cn(align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl", className)}>
      {label && <Pill className="mb-5">{label}</Pill>}
      <As className={cn("break-words text-balance font-display font-medium tracking-[-0.03em]", As === "h1" ? (compact ? "text-[clamp(2.3rem,4.6vw,3.8rem)] leading-[1.03]" : "text-[clamp(2.4rem,6vw,4.4rem)] leading-[1.02]") : "text-[clamp(2rem,4.4vw,3.3rem)] leading-[1.05]")}>
        {title}
      </As>
      {intro && <p className={cn("mt-5 text-[17px] leading-relaxed text-lv-body", align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl")}>{intro}</p>}
    </Reveal>
  );
}
