import React from 'react';
import { ArrowUpRight, Calendar, Clock, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SiteLayout, Seo, Card, CtaLink, Eyebrow } from '@/components/site';
import SchemaMarkup, { nlDateToIso } from './SchemaMarkup';
import SocialShare from './SocialShare';
import ContentUpgrade from './ContentUpgrade';
import { useReveal } from '../hooks/useReveal';

export type BlogPostSection =
  | { type: 'paragraph'; content: React.ReactNode }
  | { type: 'heading'; level: 2 | 3; content: string }
  | { type: 'list'; items: React.ReactNode[]; ordered?: boolean }
  | { type: 'quote'; content: string; attribution?: string }
  | { type: 'callout'; title: string; content: React.ReactNode }
  | { type: 'stat-row'; stats: Array<{ value: string; label: string }> }
  | { type: 'table'; headers: string[]; rows: string[][] };

export type RelatedPost = {
  slug: string;
  title: string;
  category: string;
};

export type BlogCtaAction = {
  href: string;
  label: string;
};

export type BlogPostConfig = {
  slug: string;
  title: string;
  subtitle: string;
  category: 'Groothandel' | 'Maakindustrie' | 'Transport' | 'Algemeen';
  publishedAt: string; // "20 april 2026"
  readingMinutes: number;
  metaDescription: string;
  intro: React.ReactNode; // lede paragraph rendered in larger type
  sections: BlogPostSection[];
  keyTakeaways: string[];
  relatedPosts?: RelatedPost[];
  /** Legacy single-CTA (kept for backwards compatibility). Use ctas instead. */
  cta?: {
    heading: string;
    body: string;
    primaryHref: string;
    primaryLabel: string;
  };
  /**
   * Three-level CTAs at different commitment levels:
   * - cold: lowest commitment (e.g. download whitepaper)
   * - warm: medium commitment (e.g. plan gesprek)
   * - hot: highest commitment (e.g. start specific solution)
   */
  ctas?: {
    heading: string;
    body: string;
    cold?: BlogCtaAction;
    warm: BlogCtaAction;
    hot?: BlogCtaAction;
  };
};

/** Kleine sans-label (nieuwe stijl, spec 2026-11-04 §4): geen mono, geen hoofdletters. */
const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="mb-5 flex items-center gap-2 text-[13.5px] font-medium text-lv-muted">
    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-lv-ink" />
    {children}
  </p>
);

/**
 * Artikel-layout voor /inzichten (nieuwe stijl, Task 5). De inhoud van de artikelen blijft ongewijzigd;
 * alleen de vormgeving volgt de gedeelde componenten (SiteLayout, Card, CtaLink).
 */
const BlogPost: React.FC<{ config: BlogPostConfig }> = ({ config }) => {
  const heroRef = useReveal();
  const bodyRef = useReveal(0.1);
  const takeawayRef = useReveal(0.15);
  const ctaRef = useReveal(0.1);

  return (
    <SiteLayout>
      <Seo title={`${config.title} — Lead Velocity`} description={config.metaDescription} path={window.location.pathname} />
      <SchemaMarkup
        schema={{
          type: 'Article',
          title: config.title,
          description: config.metaDescription,
          datePublished: nlDateToIso(config.publishedAt),
          slug: config.slug,
          category: config.category,
          readingMinutes: config.readingMinutes,
        }}
      />

      <article>
        {/* HERO */}
        <section className="px-5 sm:px-6">
          <div ref={heroRef} className="reveal mx-auto max-w-3xl pb-10 pt-12 md:pb-14 md:pt-20">
            {/* Breadcrumb */}
            <div className="mb-7 flex items-center gap-2.5 text-[13.5px]">
              <Link to="/inzichten" className="font-medium text-lv-muted underline-offset-4 hover:text-lv-ink hover:underline">
                Inzichten
              </Link>
              <span aria-hidden className="text-lv-line">/</span>
              <span className="font-medium text-lv-ink">{config.category}</span>
            </div>

            <h1 className="text-balance font-display text-[clamp(2.1rem,5vw,3.6rem)] font-medium leading-[1.05] tracking-[-0.03em] text-lv-ink">
              {config.title}
            </h1>

            <p className="mt-5 text-[18px] leading-relaxed text-lv-body md:text-[19px]">
              {config.subtitle}
            </p>

            {/* Meta row */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-lv-line pt-6 text-[14px] text-lv-muted md:gap-6">
              <div className="flex flex-wrap items-center gap-4 md:gap-6">
                <span className="flex items-center gap-2"><Calendar aria-hidden className="h-4 w-4" />{config.publishedAt}</span>
                <span className="flex items-center gap-2"><Clock aria-hidden className="h-4 w-4" />{config.readingMinutes} min leestijd</span>
                <span className="flex items-center gap-2"><Tag aria-hidden className="h-4 w-4" />{config.category}</span>
              </div>
              <SocialShare title={config.title} variant="compact" />
            </div>
          </div>
        </section>

        {/* INTRO LEDE */}
        <section className="px-5 sm:px-6">
          <div className="mx-auto max-w-3xl rounded-card bg-lv-surface p-6 text-[18px] leading-relaxed text-lv-ink sm:p-8 md:text-[19px]">
            {config.intro}
          </div>
        </section>

        {/* BODY */}
        <section ref={bodyRef} className="reveal px-5 py-14 sm:px-6 md:py-20">
          <div className="mx-auto max-w-3xl space-y-7">
            {config.sections.map((section, i) => {
              if (section.type === 'heading' && section.level === 2) {
                return (
                  <h2 key={i} className="mb-1 mt-10 text-balance font-display text-[clamp(1.6rem,3vw,2.1rem)] font-semibold leading-tight tracking-[-0.025em] text-lv-ink md:mt-14">
                    {section.content}
                  </h2>
                );
              }
              if (section.type === 'heading' && section.level === 3) {
                return (
                  <h3 key={i} className="mb-1 mt-6 text-[21px] font-semibold leading-tight tracking-[-0.02em] text-lv-ink md:text-[23px]">
                    {section.content}
                  </h3>
                );
              }
              if (section.type === 'paragraph') {
                return (
                  <p key={i} className="text-[16.5px] leading-relaxed text-lv-body md:text-[17.5px]">
                    {section.content}
                  </p>
                );
              }
              if (section.type === 'list') {
                const ListTag = section.ordered ? 'ol' : 'ul';
                return (
                  <ListTag
                    key={i}
                    className={`${section.ordered ? 'list-decimal' : 'list-disc'} space-y-2 pl-6 text-[16.5px] leading-relaxed text-lv-body marker:text-lv-muted md:text-[17.5px]`}
                  >
                    {section.items.map((item, j) => (
                      <li key={j} className="pl-2">
                        {item}
                      </li>
                    ))}
                  </ListTag>
                );
              }
              if (section.type === 'quote') {
                return (
                  <blockquote key={i} className="border-l-2 border-lv-ink py-2 pl-5 md:pl-6">
                    <p className="text-[18px] leading-relaxed text-lv-ink md:text-[20px]">
                      "{section.content}"
                    </p>
                    {section.attribution && (
                      <p className="mt-2 text-[14px] text-lv-muted">
                        — {section.attribution}
                      </p>
                    )}
                  </blockquote>
                );
              }
              if (section.type === 'callout') {
                return (
                  <Card key={i} float={false} className="my-2 p-6 shadow-float md:p-8">
                    <p className="mb-3 flex items-center gap-2 text-[13.5px] font-medium text-lv-muted">
                      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-lv-lime ring-1 ring-black/10" />
                      {section.title}
                    </p>
                    <div className="text-[16.5px] leading-relaxed text-lv-ink md:text-[17.5px]">
                      {section.content}
                    </div>
                  </Card>
                );
              }
              if (section.type === 'stat-row') {
                return (
                  <div key={i} className="my-2 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {section.stats.map((stat) => (
                      <div key={stat.label} className="rounded-[20px] bg-lv-surface p-5">
                        <div className="mb-1.5 text-[clamp(1.6rem,3vw,2rem)] font-semibold leading-none tracking-[-0.03em] text-lv-ink">
                          {stat.value}
                        </div>
                        <div className="text-[14px] leading-snug text-lv-body">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                );
              }
              if (section.type === 'table') {
                return (
                  <div key={i} className="my-2 overflow-x-auto rounded-[20px] ring-1 ring-lv-line">
                    <table className="w-full text-left text-[14px] md:text-[15px]">
                      <thead className="bg-lv-surface">
                        <tr>
                          {section.headers.map((h, hi) => (
                            <th key={hi} className="px-4 py-3 font-semibold text-lv-ink">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.rows.map((row, ri) => (
                          <tr key={ri} className="border-t border-lv-line">
                            {row.map((cell, ci) => (
                              <td key={ci} className="px-4 py-3 text-lv-body">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }
              return null;
            })}
          </div>
        </section>

        {/* CONTENT UPGRADE — between body and takeaways */}
        <section className="px-5 pb-10 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <ContentUpgrade assetType="tips_tricks" source={`blog:${config.slug}`} />
          </div>
        </section>

        {/* KEY TAKEAWAYS */}
        <section ref={takeawayRef} className="reveal bg-lv-surface px-5 py-14 sm:px-6 md:py-16">
          <div className="mx-auto max-w-3xl">
            <Label>Kernpunten</Label>
            <ul className="space-y-3">
              {config.keyTakeaways.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span aria-hidden className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-lv-ink text-[13px] font-semibold text-white">
                    {i + 1}
                  </span>
                  <span className="text-[16.5px] leading-relaxed text-lv-ink md:text-[17.5px]">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SHARE (between takeaways and CTA) */}
        <section className="px-5 py-10 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <SocialShare title={config.title} />
          </div>
        </section>

        {/* CTA — three-level (or legacy single) */}
        {(config.ctas || config.cta) && (
          <section ref={ctaRef} className="reveal px-4 pb-14 sm:px-6 md:pb-20">
            <div className="mx-auto max-w-5xl rounded-[32px] bg-lv-ink px-6 py-16 text-center text-white shadow-float-lg sm:px-10 md:py-20">
              <h2 className="mx-auto max-w-3xl text-balance font-display text-[clamp(1.8rem,3.8vw,2.8rem)] font-medium leading-[1.06] tracking-[-0.03em]">
                {config.ctas?.heading ?? config.cta?.heading}
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-white/80">
                {config.ctas?.body ?? config.cta?.body}
              </p>

              {config.ctas ? (
                <div className="mt-9 flex flex-col items-center gap-4">
                  {/* Three-level CTA layout */}
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {config.ctas.hot && (
                      <CtaLink to={config.ctas.hot.href} ctaId={`blog-${config.slug}-hot`} variant="lime">
                        {config.ctas.hot.label}
                      </CtaLink>
                    )}
                    <CtaLink to={config.ctas.warm.href} ctaId={`blog-${config.slug}-warm`} variant="secondary">
                      {config.ctas.warm.label}
                    </CtaLink>
                    {config.ctas.cold && (
                      <a href={config.ctas.cold.href} className="inline-flex items-center gap-1.5 text-[15px] font-medium text-white underline-offset-4 hover:underline">
                        {config.ctas.cold.label}
                        <ArrowUpRight aria-hidden className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <p className="mt-1 text-[13px] text-white/70">
                    Kies wat bij jouw situatie past — geen verplichting
                  </p>
                </div>
              ) : (
                <CtaLink to={config.cta!.primaryHref} ctaId={`blog-${config.slug}-primary`} variant="lime" className="mt-9">
                  {config.cta!.primaryLabel}
                </CtaLink>
              )}
            </div>
          </section>
        )}

        {/* RELATED */}
        {config.relatedPosts && config.relatedPosts.length > 0 && (
          <section className="bg-lv-surface px-5 py-14 sm:px-6 md:py-16">
            <div className="mx-auto max-w-5xl">
              <Eyebrow>Ook interessant</Eyebrow>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {config.relatedPosts.map((p) => (
                  <Link key={p.slug} to={`/inzichten/${p.slug}`} className="group block h-full rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lv-ink">
                    <Card className="h-full p-6">
                      <p className="mb-3 text-[13px] font-medium text-lv-muted">{p.category}</p>
                      <h3 className="text-[18px] font-semibold leading-tight tracking-[-0.02em] text-lv-ink">
                        {p.title}
                      </h3>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </article>
    </SiteLayout>
  );
};

export default BlogPost;
