import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Clock, X } from 'lucide-react';
import {
  ARTICLES,
  type ArticleCategory,
  type ArticleItem,
} from '../data/companyData';
import { ResilientImage } from './ResilientImage';

const CATEGORIES: ArticleCategory[] = ['Semua', 'Teknologi', 'Keamanan', 'Operasional'];

export function ArticlesSection() {
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory>('Semua');
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const openArticle = (article: ArticleItem, trigger?: HTMLElement | null) => {
    lastTriggerRef.current = trigger ?? (document.activeElement as HTMLElement | null);
    setActiveArticle(article);
  };

  const closeArticle = () => {
    setActiveArticle(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  };

  const visibleArticles =
    selectedCategory === 'Semua'
      ? ARTICLES
      : ARTICLES.filter((item) => item.category === selectedCategory);

  const showFeaturedLayout =
    visibleArticles.length === 1 || selectedCategory === 'Semua';
  const featuredArticle = showFeaturedLayout ? visibleArticles[0] : null;
  const secondaryArticles = showFeaturedLayout
    ? visibleArticles.slice(1)
    : visibleArticles;

  useEffect(() => {
    if (!activeArticle) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeArticle();
    };
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeArticle]);

  return (
    <section
      id="artikel"
      className="bg-abstract-page scroll-mt-20 border-t border-line py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Artikel &amp; Wawasan
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(1.85rem,3.4vw,2.65rem)] font-bold leading-tight tracking-tight text-heading">
            Panduan &amp; Inovasi Manajemen Parkir Modern
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-pretty text-base leading-relaxed text-muted">
            Insight praktis seputar sistem cashless, keamanan ANPR, dan efisiensi
            operasional bagi pemilik maupun pengelola properti.
          </p>
        </div>

        <div className="mt-9 flex justify-center overflow-x-auto pb-1">
          <div
            role="tablist"
            aria-label="Filter artikel berdasarkan topik"
            className="inline-flex min-w-max items-center gap-1 rounded-xl border border-line bg-card p-1.5"
          >
            {CATEGORIES.map((category) => {
              const isSelected = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    isSelected
                      ? 'bg-primary-solid text-white shadow-sm'
                      : 'text-default hover:bg-band hover:text-heading'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 space-y-8" data-testid="sas-articles-layout">
          {featuredArticle && (
            <article
              data-testid="featured-article-card"
              className="group grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-line bg-card shadow-md shadow-slate-900/5 transition-colors hover:border-primary/60 dark:shadow-black/30 lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={(e) => openArticle(featuredArticle, e.currentTarget)}
                aria-label={`Baca artikel unggulan: ${featuredArticle.title}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-band text-left lg:col-span-7 lg:aspect-auto lg:h-full lg:min-h-[340px] lg:max-h-[400px]"
              >
                <ResilientImage
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  fallbackLabel={featuredArticle.category}
                />
              </button>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Artikel Pilihan
                  </p>

                  <p className="mt-3 flex flex-wrap items-center gap-x-2 text-xs text-muted">
                    <span className="font-semibold text-primary">
                      {featuredArticle.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <time>{featuredArticle.date}</time>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {featuredArticle.readTime}
                    </span>
                  </p>

                  <h3 className="mt-3 font-display text-2xl font-bold leading-snug tracking-tight text-heading transition-colors group-hover:text-primary sm:text-[1.7rem]">
                    {featuredArticle.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                    {featuredArticle.excerpt}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                  <span className="text-xs font-medium text-muted">
                    Oleh <strong className="font-semibold text-heading">{featuredArticle.author}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={(e) => openArticle(featuredArticle, e.currentTarget)}
                    className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary-solid px-5 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-solid-hover"
                  >
                    Baca Artikel
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          )}

          {secondaryArticles.length > 0 && (
            <div
              data-testid="sas-articles-grid"
              className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${
                secondaryArticles.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
              }`}
            >
              {secondaryArticles.map((article) => (
                <article
                  key={article.id}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={(e) => openArticle(article, e.currentTarget)}
                    aria-label={`Baca artikel: ${article.title}`}
                    className="aspect-[16/10] w-full overflow-hidden bg-band text-left"
                  >
                    <ResilientImage
                      src={article.image}
                      alt={article.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      fallbackLabel={article.category}
                    />
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <p className="flex flex-wrap items-center gap-x-2 text-xs text-muted">
                        <span className="font-semibold text-primary">
                          {article.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <time>{article.date}</time>
                      </p>
                      <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-heading transition-colors group-hover:text-primary">
                        {article.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-line/70 pt-3.5">
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {article.readTime}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => openArticle(article, e.currentTarget)}
                        className="inline-flex min-h-[36px] shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-1.5 text-xs font-semibold text-primary transition-colors hover:text-primary-hover"
                      >
                        Baca
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          data-testid="article-reader-dialog"
          onClick={closeArticle}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-2xl"
          >
            <div className="relative aspect-[16/9] shrink-0 overflow-hidden bg-band">
              <ResilientImage
                src={activeArticle.image}
                alt={activeArticle.imageAlt}
                className="h-full w-full object-cover"
                fallbackLabel={activeArticle.category}
              />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeArticle}
                aria-label="Tutup artikel"
                className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-slate-950/75 text-white transition-colors hover:bg-slate-950"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 sm:p-8">
              <p className="text-xs text-muted">
                <span className="font-semibold text-primary">
                  {activeArticle.category}
                </span>
                <span aria-hidden="true"> · </span>
                <span>{activeArticle.date}</span>
                <span aria-hidden="true"> · </span>
                <span>{activeArticle.readTime}</span>
              </p>

              <h3
                id="article-modal-title"
                className="mt-2.5 font-display text-2xl font-bold leading-snug tracking-tight text-heading"
              >
                {activeArticle.title}
              </h3>

              <p className="mt-1.5 text-xs font-medium text-accent">
                Oleh {activeArticle.author}
              </p>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-default sm:text-[15px]">
                {activeArticle.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 border-t border-line pt-5 text-right">
                <button
                  type="button"
                  onClick={closeArticle}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-primary-solid px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-solid-hover"
                >
                  Tutup Artikel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
