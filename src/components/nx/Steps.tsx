import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/useInView";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";
import { TextLink } from "./Button";

/**
 * Aanpak in vier stappen, in de vorm van "by the numbers" uit de referentie: grote cijfers die als een teller
 * oprollen, een gestippelde lijn die intekent (1.4s) en de stap eronder. Gratis stappen krijgen een label.
 */
export function Steps({ eyebrow, title, intro, items, link, freeCount = 2, grey }: {
  eyebrow?: string; title: string; intro?: string; items: { title: string; body: string }[]; link?: { label: string; href: string }; freeCount?: number; grey?: boolean;
}) {
  const { ref } = useInView<HTMLOListElement>({ threshold: 0.2 });
  return (
    <section data-tone="light" className={cn("nx-section", grey && "nx-panel nx-grey")}>
      <div className="nx-gutter">
        <SectionHead eyebrow={eyebrow} title={title} intro={intro} action={link && <TextLink to={link.href}>{link.label}</TextLink>} />
        <ol ref={ref} className="nx-steps mt-[clamp(56px,6vw,96px)] grid gap-x-[10px] gap-y-14 md:grid-cols-2 xl:grid-cols-4">
          {items.map((s, i) => (
            <li key={s.title} className="relative">
              <div className="flex items-end justify-between">
                <span className="nx-display nx-odo tabular-nums" aria-hidden>
                  <span className="nx-odo-col"><span style={{ ["--n" as string]: 0 }}>0<br />1<br />2<br />3<br />4<br />0</span></span>
                  <span className="nx-odo-col"><span style={{ ["--n" as string]: i + 1, ["--i" as string]: i }}>0<br />1<br />2<br />3<br />4<br />5</span></span>
                </span>
                {i < freeCount && <span className="nx-label mb-3 rounded-full bg-nx-blue px-2.5 py-1.5 text-white">Gratis</span>}
              </div>
              <svg className="nx-dash mt-6 h-px w-full overflow-visible" aria-hidden style={{ ["--i" as string]: i }}><line x1="0" y1="0.5" x2="100%" y2="0.5" stroke="currentColor" strokeDasharray="4 6" /></svg>
              <Reveal delay={0.2 + i * 0.08}>
                <h3 className="nx-h4 mt-6"><span className="sr-only">Stap {i + 1}: </span>{s.title}</h3>
                <p className="mt-3 max-w-[340px] text-[16px] text-nx-body">{s.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/**
 * Onderscheid als redactionele lijst: genummerde rijen met titel links en uitleg rechts. Bij hover schuift de titel
 * op en groeit een oranje pijl in, zoals in de dienstenlijst. Geen raster van zes kaarten.
 */
export function WhyList({ eyebrow, title, items }: { eyebrow: string; title: string; items: { title: string; body: string }[] }) {
  return (
    <section data-tone="light" className="nx-section">
      <div className="nx-gutter grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-20">
        <div className="lg:sticky lg:top-[120px] lg:self-start">
          <SectionHead eyebrow={eyebrow} title={title} />
        </div>
        <ul className="border-t border-[var(--nx-line)]">
          {items.map((it, i) => (
            <Reveal as="li" key={it.title} delay={0.04 * i} className="group border-b border-[var(--nx-line)]">
              <div className="grid gap-3 py-8 md:grid-cols-[48px_minmax(0,1fr)_minmax(0,1fr)] md:gap-8">
                <span className="nx-label pt-2 text-nx-faint transition-colors duration-500 group-hover:text-nx-orange">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="nx-h4 transition-transform duration-700 ease-nx md:group-hover:translate-x-2">{it.title}</h3>
                <p className="text-[16px] text-nx-body">{it.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
