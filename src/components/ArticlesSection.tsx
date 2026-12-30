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
      aria-label="Artikel dan wawasan manajemen parkir"
      className="scroll-mt-20 bg-[#001733]"
    >
      <div className="bg-page py-12 sm:py-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <div>
            <p className="text-xs font-bold text-primary">Wawasan &amp; Panduan</p>
            <h2 className="mt-1.5 font-display text-[clamp(1.65rem,3vw,2.35rem)] font-extrabold tracking-tight text-heading">
              Artikel Populer
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted sm:text-right">
            Panduan praktis seputar sistem cashless, keamanan ANPR, dan efisiensi
            operasional parkir modern.
          </p>
        </div>
      </div>

      {/* Full-bleed edge-to-edge immersive articles photo mosaic */}
      <div
        data-testid="sas-articles-layout"
        className="grid grid-cols-1 gap-px bg-[#001733] lg:grid-cols-12"
      >
        {featuredArticle && (
          <article
            data-testid="featured-article-card"
            className="group relative min-h-[420px] overflow-hidden bg-[#001C3E] lg:col-span-7 lg:min-h-[560px]"
          >
            <ResilientImage
              src={featuredArticle.image}
              alt={featuredArticle.imageAlt}
              width={1200}
              height={750}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              fallbackLabel={featuredArticle.category}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#00142E]/95 via-[#00224A]/60 via-45% to-[#001733]/15"
            />
            <button
              type="button"
              onClick={(e) => openArticle(featuredArticle, e.currentTarget)}
              aria-label={`Baca artikel unggulan: ${featuredArticle.title}`}
              className="relative flex h-full w-full flex-col justify-end p-6 text-left focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#F58220] sm:p-9 lg:p-11"
            >
              <p className="flex flex-wrap items-center gap-x-2 text-xs text-blue-100/90">
                <span className="font-bold text-[#8DC9FF]">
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
              <h3 className="mt-2.5 max-w-2xl font-display text-2xl font-extrabold leading-snug tracking-tight text-white sm:text-3xl">
                {featuredArticle.title}
              </h3>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-blue-100/90">
                {featuredArticle.excerpt}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#FFAF66] transition-transform duration-200 group-hover:translate-x-1">
                <span>Baca Artikel</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </article>
        )}

        <div
          data-testid="sas-articles-grid"
          className="grid grid-cols-1 gap-px bg-[#001733] lg:col-span-5"
        >
          {sideArticles.map((article) => (
            <article
              key={article.id}
              className="group relative min-h-[195px] overflow-hidden bg-[#001C3E] lg:min-h-0"
            >
              <ResilientImage
                src={article.image}
                alt={article.imageAlt}
                width={800}
                height={500}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                fallbackLabel={article.category}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#00142E]/94 via-[#00224A]/78 to-[#00224A]/45"
              />
              <button
                type="button"
                onClick={(e) => openArticle(article, e.currentTarget)}
                aria-label={`Baca artikel: ${article.title}`}
                className="relative flex h-full w-full flex-col justify-end p-5 text-left focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#F58220] sm:p-6"
              >
                <p className="flex flex-wrap items-center gap-x-2 text-xs text-blue-100/85">
                  <span className="font-bold text-[#8DC9FF]">
                    {article.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={article.isoDate}>{article.date}</time>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </p>
                <h3 className="mt-1.5 line-clamp-2 font-display text-base font-extrabold leading-snug text-white sm:text-lg">
                  {article.title}
                </h3>
                <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-[#FFAF66] transition-transform duration-200 group-hover:translate-x-1">
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>

      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          data-testid="article-reader-dialog"
          onClick={closeArticle}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#00122A]/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-2xl"
          >
            <div className="relative aspect-[16/9] shrink-0 overflow-hidden bg-[#001C3E]">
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
                className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#001733]/80 text-white transition-colors hover:bg-[#001733]"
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

              <p className="mt-1.5 text-xs font-medium text-primary">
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
                  className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#F58220] px-6 py-2 text-sm font-bold text-[#001C3E] transition-colors hover:bg-[#E07010]"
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
