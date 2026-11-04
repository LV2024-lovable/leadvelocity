import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, Clock } from 'lucide-react';
import { SiteLayout, Seo, Section, SectionHead, Eyebrow, Card } from '@/components/site';
import { cn } from '@/lib/utils';
import { archivedRoutes, hubArticleRoute } from '@/content/site';
import { inzichtenPage } from '@/content/pages';
import { posts as allPosts, PostIndexEntry } from '../data/blogPosts';
import NewsletterSignup from '../components/NewsletterSignup';

const ALL = inzichtenPage.allLabel;
type Category = typeof ALL | PostIndexEntry['category'];

/** Gearchiveerde artikelen (M9) blijven bereikbaar via hun eigen URL, maar staan niet in de lijst; alleen `hubArticleRoute` staat er nog. */
const posts = allPosts.filter((p) => {
  const route = `/inzichten/${p.slug}`;
  return route === hubArticleRoute || !archivedRoutes.includes(route);
});
const postCategories = [...new Set(posts.map((p) => p.category))];
const categories: Category[] = [ALL, ...postCategories];

/** /inzichten (noindex, buiten menu en footer) in de nieuwe stijl. */
const Inzichten = () => {
  const [activeCategory, setActiveCategory] = useState<Category>(ALL);

  const featured = posts.find((p) => p.featured && activeCategory === ALL) ||
    posts.filter((p) => p.featured && p.category === activeCategory)[0];

  const filtered = activeCategory === ALL
    ? posts
    : posts.filter((p) => p.category === activeCategory);

  const otherPosts = filtered.filter((p) => p.slug !== featured?.slug);

  return (
    <SiteLayout>
      <Seo title={inzichtenPage.seoTitle} description={inzichtenPage.seoDescription} path="/inzichten" />

      {/* HERO */}
      <Section className="pb-8 pt-12 md:pb-10 md:pt-20">
        <SectionHead as="h1" eyebrow={inzichtenPage.eyebrow} title={inzichtenPage.h1} intro={inzichtenPage.intro} />
      </Section>

      {/* CATEGORY FILTER — alleen als er meer dan één categorie in de lijst staat */}
      {postCategories.length > 1 && (
        <div className="px-5 pb-4 sm:px-6">
          <div className="mx-auto flex max-w-6xl flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  'rounded-full px-4 py-2 text-[14px] font-medium transition-colors',
                  activeCategory === cat ? 'bg-lv-ink text-white shadow-button' : 'bg-white text-lv-ink shadow-button-light ring-1 ring-black/[0.06] hover:bg-lv-surface',
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* FEATURED */}
      {featured && (
        <section className="px-5 pb-10 pt-4 sm:px-6 md:pb-14">
          <div className="mx-auto max-w-6xl">
            <Link to={`/inzichten/${featured.slug}`} className="group block rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lv-ink">
              <Card data-post-card className="p-7 sm:p-10 md:p-14">
                <div className="mb-6 flex flex-wrap items-center gap-3 text-[13.5px] font-medium text-lv-muted">
                  <span className="inline-flex items-center gap-2 rounded-full bg-lv-lime px-3 py-1 text-[12.5px] text-lv-ink">{inzichtenPage.featuredLabel}</span>
                  <span>{featured.category}</span>
                  <span aria-hidden className="text-lv-line">/</span>
                  <span className="flex items-center gap-1.5"><Clock aria-hidden className="h-3.5 w-3.5" />{featured.readingMinutes} {inzichtenPage.minutes}</span>
                </div>
                <h2 className="max-w-4xl text-balance font-display text-[clamp(1.8rem,3.8vw,2.8rem)] font-medium leading-[1.06] tracking-[-0.03em] text-lv-ink">
                  {featured.title}
                </h2>
                <p className="mt-5 max-w-3xl text-[17px] leading-relaxed text-lv-body">
                  {featured.subtitle}
                </p>
                <span className="mt-7 inline-flex items-center gap-2 text-[15px] font-medium text-lv-ink underline-offset-4 group-hover:underline">
                  {inzichtenPage.readMore}
                  <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Card>
            </Link>
          </div>
        </section>
      )}

      {/* ALL POSTS — niet tonen als het uitgelichte artikel het enige is */}
      {(otherPosts.length > 0 || !featured) && (
        <section className="px-5 pb-16 pt-4 sm:px-6 md:pb-24">
          <div className="mx-auto max-w-6xl">
            <Eyebrow>{activeCategory === ALL ? inzichtenPage.allPostsLabel : inzichtenPage.categoryPostsLabel(activeCategory)}</Eyebrow>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {otherPosts.map((post) => (
                <Link key={post.slug} to={`/inzichten/${post.slug}`} className="group block h-full rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lv-ink">
                  <Card data-post-card className="flex h-full flex-col p-6 md:p-7">
                    <div className="mb-4 flex items-center gap-3 text-[13px] font-medium text-lv-muted">
                      <span>{post.category}</span>
                      <span aria-hidden className="text-lv-line">/</span>
                      <span className="flex items-center gap-1.5"><Clock aria-hidden className="h-3 w-3" />{post.readingMinutes} {inzichtenPage.minutes}</span>
                    </div>
                    <h3 className="mb-3 text-[20px] font-semibold leading-tight tracking-[-0.02em] text-lv-ink">
                      {post.title}
                    </h3>
                    <p className="mb-5 flex-1 text-[15.5px] leading-relaxed text-lv-body">
                      {post.subtitle}
                    </p>
                    <div className="flex items-center justify-between border-t border-lv-line pt-4 text-[13px] text-lv-muted">
                      <span className="flex items-center gap-1.5"><Calendar aria-hidden className="h-3 w-3" />{post.publishedAt}</span>
                      <ArrowUpRight aria-hidden className="h-4 w-4 transition-colors group-hover:text-lv-ink" />
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
            {otherPosts.length === 0 && (
              <p className="py-12 text-center text-lv-body">{inzichtenPage.empty}</p>
            )}
          </div>
        </section>
      )}

      {/* NEWSLETTER CTA */}
      <Section tone="surface">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-medium leading-[1.06] tracking-[-0.03em] text-lv-ink">
            {inzichtenPage.newsletterTitle}
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-lv-body">
            {inzichtenPage.newsletterBody}
          </p>
          <div className="mx-auto mt-8 max-w-lg">
            <NewsletterSignup sourceHint="Inzichten-hub newsletter CTA" />
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
};

export default Inzichten;
