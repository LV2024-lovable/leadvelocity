import React, { useEffect, useRef, useState } from "react";
import { objectSlots, type ObjectSlotId } from "@/content/objects";
import { objectFallbacks } from "./objects";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

/**
 * Vaste plek voor een 3D-beeld (spec 2026-11-04 §8b). Toont `objectSlots[id].image` als die er is en laadt;
 * anders het CSS/SVG-object. De beeldverhouding ligt vast, dus de layout verspringt niet bij wisselen.
 * `priority` (boven de vouw): geen Reveal-fade, dus direct zichtbaar bij de eerste paint, en de afbeelding
 * laadt eager met hoge prioriteit.
 */
export function ObjectSlot({ id, className, priority = false }: { id: ObjectSlotId; className?: string; priority?: boolean }) {
  const slot = objectSlots[id];
  const image = devTestImage(id) ?? slot.image;
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setFailed(false);
    // Een fout die al vóór het koppelen van onError optrad, telt ook.
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, [image]);

  const Fallback = objectFallbacks[slot.fallback];
  const slotEl = (
    <div data-object-slot={id} className="relative w-full" style={{ aspectRatio: `${slot.width} / ${slot.height}` }}>
      {image && !failed ? (
        <img
          ref={imgRef}
          src={image}
          alt={slot.alt}
          width={slot.width}
          height={slot.height}
          loading={priority ? "eager" : "lazy"}
          {...(priority ? HIGH_PRIORITY : {})}
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-contain mix-blend-multiply"
        />
      ) : (
        <div role="img" aria-label={slot.alt} className="absolute inset-0">
          <Fallback />
        </div>
      )}
    </div>
  );
  return priority
    ? <div className={cn("w-full", className)}>{slotEl}</div>
    : <Reveal className={cn("w-full", className)}>{slotEl}</Reveal>;
}

/** React 18 kent `fetchPriority` nog niet als DOM-prop; het attribuut in kleine letters komt wel door. */
const HIGH_PRIORITY = { fetchpriority: "high" } as unknown as React.ImgHTMLAttributes<HTMLImageElement>;

/** Alleen in DEV: `?objtest=broken` wijst elk slot naar een (niet-bestaande) afbeelding, voor de funneltest. */
function devTestImage(id: ObjectSlotId): string | null {
  if (!import.meta.env.DEV || typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get("objtest") === "broken" ? `/objects/${id}.webp` : null;
}
