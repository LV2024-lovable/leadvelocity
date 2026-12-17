import React from "react";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/useInView";

type Tag = "div" | "section" | "p" | "ul" | "li" | "span" | "article" | "header" | "figure";

/** Blok dat 40px omhoog komt en invaagt (1.1s, expo-uit) zodra het 92% van het scherm bereikt; eenmalig. */
export function Reveal({ as = "div", delay = 0, margin = "0px 0px -8% 0px", className, children, style, ...rest }: {
  as?: Tag; delay?: number; /** rootMargin; "0px" voor elementen onderaan de eerste viewport. */ margin?: string; className?: string; children: React.ReactNode; style?: React.CSSProperties;
} & React.HTMLAttributes<HTMLElement>) {
  const { ref } = useInView<HTMLElement>({ rootMargin: margin, threshold: 0 });
  const Comp = as as React.ElementType;
  return (
    <Comp ref={ref} className={cn("nx-reveal", className)} style={{ ...style, ["--d" as string]: `${delay}s` }} {...rest}>
      {children}
    </Comp>
  );
}

/**
 * Kop die per woord uit een masker omhoog schuift (1.1s, .035s per woord), zodra hij 88% van het scherm bereikt.
 * `lines`: vaste regelafbreking (bijv. de hero); anders breekt de browser zelf af.
 */
export function SplitHeading({ as = "h2", text, lines, className, delay = 0, id }: {
  as?: "h1" | "h2" | "h3" | "p";
  text?: string;
  lines?: string[];
  className?: string;
  delay?: number;
  id?: string;
}) {
  const { ref } = useInView<HTMLHeadingElement>({ rootMargin: "0px 0px -12% 0px", threshold: 0 });
  const Comp = as as React.ElementType;
  const rows = lines ?? [text ?? ""];
  let i = 0;
  return (
    <Comp ref={ref} id={id} className={cn("nx-words", className)} style={{ ["--d" as string]: `${delay}s` }} aria-label={rows.join(" ")}>
      {rows.map((row, r) => (
        <span key={r} aria-hidden className={lines ? "block" : undefined}>
          {row.split(" ").map((w, k, arr) => [
            <span key={`w${k}`} className="nx-w"><span style={{ ["--i" as string]: i++ }}>{w}</span></span>,
            k < arr.length - 1 ? " " : null,
          ])}
          {!lines && r < rows.length - 1 ? " " : null}
        </span>
      ))}
    </Comp>
  );
}

/** Label-pil met oranje vierkantje. */
export function Tag({ children, tone, className }: { children: React.ReactNode; tone?: "light" | "glass"; className?: string }) {
  return <span className={cn("nx-tag nx-label", className)} data-tone={tone}>{children}</span>;
}
