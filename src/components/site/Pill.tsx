import React from "react";
import { cn } from "@/lib/utils";

/** Kleine zwevende pil (wit met zachte schaduw); `dark` voor gebruik op een donker vlak. */
export function Pill({ children, tone = "light", dot = false, className }: { children: React.ReactNode; tone?: "light" | "dark"; dot?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-[12.5px] font-medium",
        tone === "light" ? "bg-white text-lv-ink shadow-button-light ring-1 ring-black/[0.05]" : "bg-black/60 text-white ring-1 ring-white/15 backdrop-blur",
        className,
      )}
    >
      {dot && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-lv-lime" />}
      {children}
    </span>
  );
}
