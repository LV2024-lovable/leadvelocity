import { Link } from "react-router-dom";
import { ArrowUpRight, Check, Download, FileText, Inbox, ListChecks, Minus, UserRound } from "lucide-react";
import { collaborationSteps, freeOffer, guidePath, nicheLabels as L, OFFER_VERSION, pilotOffer, type Niche } from "@/content/niches";
import { showPilot } from "@/lib/niches/offer";
import { track } from "@/lib/track";
import { Button, Reveal, SectionHead, SplitHeading, Tag, TextLink } from "@/components/nx";

/** Hero op een donker paneel met een mini-preview van de demo (brief §5.1). */
export function NicheHero({ niche, onCheck, onDemo }: { niche: Niche; onCheck: () => void; onDemo: () => void }) {
  const icons = [Inbox, ListChecks, UserRound];
  return (
    <section data-tone="dark" className="nx-hero nx-panel nx-dark relative isolate min-h-[clamp(560px,82svh,800px)]">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_70%_at_85%_25%,rgba(58,122,242,0.22),transparent_70%)]" />
      <div className="nx-gutter relative flex h-full min-h-[inherit] flex-col justify-end gap-12 pb-[clamp(40px,5vw,64px)] pt-[150px] lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[860px]">
          <Reveal><Tag tone="light">{niche.hero.eyebrow}</Tag></Reveal>
          <SplitHeading as="h1" text={niche.hero.title} className="nx-h1 mt-7 [hyphens:auto] [overflow-wrap:anywhere] sm:[hyphens:manual] lg:text-[clamp(48px,5vw,80px)]" delay={0.1} />
          <Reveal delay={0.4}><p className="nx-lead mt-7 max-w-[620px] text-white/75">{niche.hero.subtitle}</p></Reveal>
          <Reveal delay={0.5}>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button variant="blue" onClick={onCheck} ctaId={`niche_${niche.slug}_hero`} trackParams={{ niche_slug: niche.slug, offer_version: OFFER_VERSION }}>{L.heroPrimary}</Button>
              <button type="button" onClick={onDemo} className="nx-link nx-hit text-[16px] text-white">{L.heroSecondary}</button>
            </div>
            {showPilot(niche) && <p className="mt-5 max-w-[560px] text-[14.5px] leading-[1.5] text-white/70">{pilotOffer.heroLine}</p>}
          </Reveal>
        </div>
        <Reveal delay={0.55} className="w-full lg:max-w-[360px]">
          <p className="nx-label mb-3 text-white/55">{L.heroPreviewLabel}</p>
          <ol className="space-y-2">
            {niche.hero.preview.map((p, i) => {
              const Icon = icons[i] ?? Check;
              return (
                <li key={p} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-[15px] text-white/85 backdrop-blur-md">
                  <Icon aria-hidden className={i === niche.hero.preview.length - 1 ? "h-4 w-4 text-nx-orange" : "h-4 w-4 text-nx-blue"} />{p}
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

export function Recognition({ niche }: { niche: Niche }) {
  return (
    <section data-tone="light" className="nx-section">
      <div className="nx-gutter">
        <SectionHead eyebrow={niche.name} title={L.recognitionTitle} />
        <ul className="mt-12 grid gap-[10px] md:grid-cols-3">
          {niche.recognition.slice(0, 3).map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 0.06} className="rounded-tile bg-nx-grey p-[clamp(24px,2.6vw,36px)]">
              <h3 className="nx-h4">{r.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.55] text-nx-body">{r.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Aanbod (brief §5.5): het gratis deel altijd; het pilotaanbod alleen met vlag, met betaald beheer ernaast. */
export function OfferSection({ niche, onCheck }: { niche: Niche; onCheck: () => void }) {
  const pilot = showPilot(niche);
  return (
    <section id="aanbod" data-tone="light" className="nx-section scroll-mt-24">
      <div className="nx-gutter grid gap-[10px] lg:grid-cols-2">
        <Reveal className="rounded-tile bg-nx-grey p-[clamp(28px,3vw,44px)]">
          <Tag>{L.offerEyebrow}</Tag>
          <h2 className="nx-h3 mt-6">{freeOffer.title}</h2>
          <p className="mt-5 text-[16.5px] leading-[1.6] text-nx-body">{freeOffer.body}</p>
          <ul className="mt-6 space-y-2.5">{freeOffer.items.map((x) => <li key={x} className="flex gap-2.5 text-[16px]"><Check aria-hidden className="mt-1 h-4 w-4 flex-none text-nx-blue" strokeWidth={3} />{x}</li>)}</ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button variant="blue" onClick={onCheck} ctaId={`niche_${niche.slug}_offer`} trackParams={{ niche_slug: niche.slug, offer_version: OFFER_VERSION }}>{L.offerCta}</Button>
            <TextLink to="/prijzen">{freeOffer.pricingLink}</TextLink>
          </div>
        </Reveal>
        {pilot ? (
          <Reveal delay={0.06} className="rounded-tile bg-nx-ink p-[clamp(28px,3vw,44px)] text-white" data-tone="dark" data-pilot-offer>
            <p className="nx-label inline-flex rounded-full bg-nx-orange px-2.5 py-1.5 text-white">{pilotOffer.previewNotice}</p>
            <h2 className="nx-h3 mt-6">{pilotOffer.title}</h2>
            <p className="mt-5 text-[16.5px] leading-[1.6] text-nx-on-dark">{pilotOffer.body}</p>
            <p className="mt-4 text-[16px] leading-[1.6] text-white">{niche.pilotScope}</p>
            <ul className="mt-6 space-y-2.5">{pilotOffer.notIncluded.map((x) => <li key={x} className="flex gap-2.5 text-[15.5px] text-nx-on-dark"><Minus aria-hidden className="mt-1 h-4 w-4 flex-none" />{x}</li>)}</ul>
          </Reveal>
        ) : (
          <Reveal delay={0.06} className="rounded-tile bg-nx-ink p-[clamp(28px,3vw,44px)] text-white" data-tone="dark">
            <p className="nx-label text-nx-orange">{niche.name}</p>
            <h2 className="nx-h3 mt-6">{L.startTitle}</h2>
            <p className="mt-5 text-[16.5px] leading-[1.6] text-nx-on-dark">{niche.useCases.find((u) => u.id === niche.heroUseCaseId)!.outcome}</p>
            <p className="mt-4 text-[16px] leading-[1.6] text-white">{L.noChanges}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/** Branchegids (brief §5.7, §9): direct downloaden, zonder gegevens. */
export function GuideSection({ niche, onMail }: { niche: Niche; onMail: () => void }) {
  const href = guidePath(niche);
  return (
    <section id="gids" data-tone="light" className="nx-panel nx-grey nx-section scroll-mt-24">
      <div className="nx-gutter grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div>
          <Reveal><Tag>{L.guideEyebrow}</Tag></Reveal>
          <SplitHeading text={niche.guide.title} className="nx-h3 mt-6 max-w-[760px]" />
          <Reveal delay={0.08}><p className="nx-lead mt-6 max-w-[640px] text-nx-body">{niche.guide.intro}</p></Reveal>
          <Reveal delay={0.12}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={href} download onClick={() => track("guide_download", { niche_slug: niche.slug, offer_version: OFFER_VERSION })} className="nx-btn" data-variant="blue"><Download aria-hidden className="h-4 w-4" />{L.guideDownload}</a>
              <button type="button" onClick={onMail} className="nx-link nx-hit text-[16px]">{L.guideMail}</button>
            </div>
            <p className="mt-4 text-[14px] text-nx-body">{L.guideNote}</p>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <div aria-hidden className="mx-auto aspect-[210/297] w-full max-w-[320px] rotate-[-2deg] rounded-[14px] bg-nx-night p-7 text-white shadow-[0_40px_80px_-50px_rgba(14,14,14,.6)]">
            <FileText className="h-6 w-6 text-nx-orange" />
            <p className="nx-label mt-6 text-white/55">{L.guideCoverLabel}</p>
            <p className="mt-3 text-[21px] font-medium leading-[1.15] tracking-[-0.03em]">{niche.guide.title.split(" — ")[0]}</p>
            <ul className="mt-6 space-y-1.5 text-[12px] text-white/60">{niche.useCases.map((u) => <li key={u.id}>— {u.title}</li>)}</ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Breedte: drie toepassingen buiten de zeven processen, met een link naar de dienstpagina. */
export function Beyond({ niche }: { niche: Niche }) {
  return (
    <section data-tone="light" className="nx-section">
      <div className="nx-gutter">
        <SectionHead eyebrow={L.beyondEyebrow} title={L.beyondTitle} intro={L.beyondIntro} action={<TextLink to="/diensten">{L.beyondAll}</TextLink>} />
        <ul data-niche-beyond className="mt-10 grid gap-[10px] md:grid-cols-3">
          {niche.beyond.map((b, i) => (
            <Reveal as="li" key={b.service} delay={i * 0.05}>
              <Link to={`/diensten/${b.service}`} className="group flex h-full flex-col rounded-tile bg-nx-grey p-7 transition-colors hover:bg-[#ebebeb]">
                <h3 className="nx-h4">{b.title}</h3>
                <p className="mt-3 text-[15.5px] leading-[1.55] text-nx-body">{b.body}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-7 text-[15px] font-medium">{L.beyondLink}<ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" /></span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Collaboration() {
  return (
    <section data-tone="light" className="nx-section">
      <div className="nx-gutter">
        <SectionHead eyebrow={L.howEyebrow} title={L.howTitle} intro={L.noChanges} />
        {/* Mobiel een compacte tijdlijn met een lijn die meeloopt; vanaf sm kaarten in een raster. */}
        <ol className="mt-10 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-[10px] xl:grid-cols-3">
          {collaborationSteps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={Math.min(i, 5) * 0.05} className="relative pb-8 pl-14 last:pb-0 sm:rounded-tile sm:p-7 sm:ring-1 sm:ring-[var(--nx-line)]">
              {i < collaborationSteps.length - 1 && <span aria-hidden className="nx-tl-line absolute bottom-0 left-[17px] top-10 w-px bg-[var(--nx-line)] sm:hidden" />}
              <p className="nx-label absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full bg-nx-grey text-nx-orange sm:static sm:block sm:h-auto sm:w-auto sm:bg-transparent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="nx-h4 pt-1 sm:mt-4 sm:pt-0">{s.title}</h3>
              <p className="mt-2 text-[15.5px] leading-[1.55] text-nx-body sm:mt-2.5">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
