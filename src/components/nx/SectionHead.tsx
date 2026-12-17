import React from "react";
import { cn } from "@/lib/utils";
import { Reveal, SplitHeading, Tag } from "./Reveal";

/**
 * Sectiekop uit de referentie: links label + kop (max 760px), rechts een grijze alinea (max 440px) met link,
 * onderaan uitgelijnd. Op mobiel onder elkaar.
 */
export function SectionHead({ eyebrow, title, intro, action, dark, as = "h2", className, id }: {
  eyebrow?: string;
  title: string;
  intro?: React.ReactNode;
  action?: React.ReactNode;
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
  id?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16", className)}>
      <div className="max-w-[760px]">
        {eyebrow && <Reveal><Tag tone={dark ? "glass" : undefined}>{eyebrow}</Tag></Reveal>}
        <SplitHeading as={as} id={id} text={title} className={cn(as === "h1" ? "nx-h1" : "nx-h2", eyebrow && "mt-6")} />
      </div>
      {(intro || action) && (
        <Reveal delay={0.1} className="max-w-[440px] lg:pb-2">
          {intro && <p className={cn("nx-lead", dark ? "text-nx-on-dark" : "text-nx-body")}>{intro}</p>}
          {action && <div className={cn(intro && "mt-5")}>{action}</div>}
        </Reveal>
      )}
    </div>
  );
}
