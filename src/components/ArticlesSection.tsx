import { useEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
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

  const openNextArticle = () => {
    if (!activeArticle) return;
    const currentIndex = ARTICLES.findIndex((item) => item.id === activeArticle.id);
    const nextArticle = ARTICLES[(currentIndex + 1) % ARTICLES.length];
    setActiveArticle(nextArticle);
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

  const displayedArticles = ARTICLES.slice(0, 3);
  const nextArticleLabel = activeArticle
    ? ARTICLES[(ARTICLES.findIndex((item) => item.id === activeArticle.id) + 1) % ARTICLES.length]
        ?.category
    : '';

  return (
    <section
      id="artikel"
      aria-label="Artikel dan wawasan manajemen parkir"
      className="scroll-mt-20 bg-[#001124] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered Header */}
        <header className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-[clamp(2rem,3.8vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white">
            Tips &amp; Artikel Terbaru
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#A8C0DB] sm:text-base">
            Panduan praktis seputar sistem parkir cashless, keamanan ANPR, dan
            efisiensi operasional properti modern.
          </p>
        </header>

        {/* 3-Column Editorial Card Grid */}
        <div
          data-testid="sas-articles-layout"
          className="mt-12 sm:mt-16"
        >
          <div
            data-testid="sas-articles-grid"
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7"
          >
            {displayedArticles.map((article) => (
              <article
                key={article.id}
                data-testid={
                  article.id === displayedArticles[0]?.id
                    ? 'featured-article-card'
                    : undefined
                }
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#12355E] bg-[#071F3D] transition-colors duration-200 hover:border-[#1E528E] hover:bg-[#0A274B]"
              >
                <button
                  type="button"
                  onClick={(e) => openArticle(article, e.currentTarget)}
                  aria-label={`Baca artikel: ${article.title}`}
                  className="flex h-full w-full cursor-pointer flex-col p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#4DA8FF] sm:p-5"
                >
                  {/* Inset Rounded Thumbnail */}
                  <div className="aspect-[16/10] w-full shrink-0 overflow-hidden rounded-lg bg-[#001733]">
                    <ResilientImage
                      src={article.image}
                      alt={article.imageAlt}
                      width={800}
                      height={500}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      fallbackLabel={article.category}
                    />
                  </div>

                  {/* Date */}
                  <time
                    dateTime={article.isoDate}
                    className="mt-6 block text-[11px] font-semibold uppercase tracking-[0.11em] text-[#8DA9C7] tabular-nums"
                  >
                    {article.date}
                  </time>

                  {/* Headline */}
                  <h3 className="mt-3.5 line-clamp-3 font-display text-[19px] font-bold leading-[1.35] tracking-[-0.015em] text-white transition-colors duration-200 group-hover:text-[#8DC9FF] sm:text-[20px]">
                    {article.title}
                  </h3>

                  {/* Bottom Unboxed Category */}
                  <span className="mt-auto block pt-10 text-[13px] font-medium text-[#8DA9C7] sm:pt-12">
                    {article.category}
                  </span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          data-testid="article-reader-dialog"
          onClick={closeArticle}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#000B18]/80 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-2xl"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeArticle}
              aria-label="Tutup artikel"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#001733]/85 text-white backdrop-blur-xs transition-colors hover:bg-[#001733]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="overflow-y-auto">
              <div className="aspect-[16/9] max-h-72 w-full overflow-hidden bg-[#001733]">
                <ResilientImage
                  src={activeArticle.image}
                  alt={activeArticle.imageAlt}
                  width={1200}
                  height={675}
                  className="h-full w-full object-cover"
                  fallbackLabel={activeArticle.category}
                />
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs text-muted">
                  <span className="font-semibold text-primary">
                    {activeArticle.category}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <time dateTime={activeArticle.isoDate} className="tabular-nums">
                    {activeArticle.date}
                  </time>
                  <span aria-hidden="true"> · </span>
                  <span>{activeArticle.readTime}</span>
                </p>

                <h3
                  id="article-modal-title"
                  className="mt-2.5 font-display text-2xl font-bold leading-snug tracking-tight text-heading"
                >
                  {activeArticle.title}
                </h3>

                <p className="mt-1.5 text-xs font-medium text-primary">
                  Oleh {activeArticle.author}
                </p>

                <div className="mt-6 space-y-4 text-sm leading-relaxed text-default sm:text-[15px]">
                  {activeArticle.content.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                  <button
                    type="button"
                    onClick={openNextArticle}
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
                  >
                    <span>Artikel berikutnya ({nextArticleLabel})</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={closeArticle}
                    className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-lg bg-[#0076C8] px-6 py-2 text-sm font-bold text-white transition-colors hover:bg-[#00529C]"
                  >
                    Tutup Artikel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
