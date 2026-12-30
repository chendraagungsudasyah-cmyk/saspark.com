import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Clock, X } from 'lucide-react';
import { ARTICLES, type ArticleItem } from '../data/companyData';
import { ResilientImage } from './ResilientImage';

export function ArticlesSection() {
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

  const featuredArticle = ARTICLES[0];
  const sideArticles = ARTICLES.slice(1, 4);

  return (
    <section
      id="artikel"
      className="bg-band scroll-mt-20 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-primary">Wawasan &amp; Panduan</p>
            <h2 className="mt-1.5 font-display text-[clamp(1.85rem,3.4vw,2.55rem)] font-bold tracking-tight text-heading">
              Artikel Populer
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted sm:text-right">
            Panduan praktis seputar sistem cashless, keamanan ANPR, dan efisiensi
            operasional parkir modern.
          </p>
        </div>

        {/* Asymmetric Articles Bento Grid */}
        <div
          data-testid="sas-articles-layout"
          className="mt-7 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12"
        >
          {featuredArticle && (
            <article
              data-testid="featured-article-card"
              className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-card transition-colors hover:border-primary/45 lg:col-span-7"
            >
              <button
                type="button"
                onClick={(e) => openArticle(featuredArticle, e.currentTarget)}
                aria-label={`Baca artikel unggulan: ${featuredArticle.title}`}
                className="aspect-[16/10] w-full overflow-hidden bg-band text-left lg:aspect-auto lg:min-h-[300px] lg:flex-1"
              >
                <ResilientImage
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt}
                  width={1200}
                  height={750}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  fallbackLabel={featuredArticle.category}
                />
              </button>

              <div className="flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="flex flex-wrap items-center gap-x-2 text-xs text-muted">
                    <span className="font-semibold text-primary">
                      {featuredArticle.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={featuredArticle.isoDate}>{featuredArticle.date}</time>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {featuredArticle.readTime}
                    </span>
                  </p>
                  <h3 className="mt-2.5 font-display text-xl font-bold leading-snug tracking-tight text-heading transition-colors group-hover:text-primary sm:text-2xl">
                    {featuredArticle.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[15px]">
                    {featuredArticle.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-4">
                  <span className="text-xs font-medium text-muted">
                    Oleh <strong className="font-semibold text-heading">{featuredArticle.author}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={(e) => openArticle(featuredArticle, e.currentTarget)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
                  >
                    <span>Baca Artikel</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          )}

          <div
            data-testid="sas-articles-grid"
            className="flex flex-col gap-4 sm:gap-5 lg:col-span-5"
          >
            {sideArticles.map((article) => (
              <article
                key={article.id}
                className="group flex flex-1 flex-col overflow-hidden rounded-3xl border border-line bg-card transition-colors hover:border-primary/45 sm:flex-row"
              >
                <button
                  type="button"
                  onClick={(e) => openArticle(article, e.currentTarget)}
                  aria-label={`Baca artikel: ${article.title}`}
                  className="aspect-[16/10] w-full shrink-0 overflow-hidden bg-band text-left sm:aspect-auto sm:w-36"
                >
                  <ResilientImage
                    src={article.image}
                    alt={article.imageAlt}
                    width={640}
                    height={640}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    fallbackLabel={article.category}
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <p className="flex flex-wrap items-center gap-x-2 text-[11px] text-muted">
                      <span className="font-semibold text-primary">
                        {article.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={article.isoDate}>{article.date}</time>
                    </p>
                    <h3 className="mt-1.5 line-clamp-2 font-display text-sm font-bold leading-snug text-heading transition-colors group-hover:text-primary sm:text-[15px]">
                      {article.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                      {article.excerpt}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => openArticle(article, e.currentTarget)}
                    className="mt-2.5 inline-flex w-fit items-center gap-1 text-xs font-semibold text-primary transition-colors hover:text-primary-hover"
                  >
                    <span>Baca</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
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
            className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-2xl"
          >
            <div className="relative aspect-[16/9] shrink-0 overflow-hidden bg-band">
              <ResilientImage
                src={activeArticle.image}
                alt={activeArticle.imageAlt}
                width={1200}
                height={675}
                className="h-full w-full object-cover"
                fallbackLabel={activeArticle.category}
              />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeArticle}
                aria-label="Tutup artikel"
                className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-slate-950/75 text-white transition-colors hover:bg-slate-950"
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
                <time dateTime={activeArticle.isoDate}>{activeArticle.date}</time>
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
                  className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-primary-solid px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-solid-hover"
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
