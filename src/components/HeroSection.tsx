import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { HERO_SLIDES, NOTE_STATEMENT } from '../data/companyData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onConsult: () => void;
}

const AUTO_ADVANCE_MS = 6000;

export function HeroSection({ onConsult }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);

  const totalSlides = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];
  const isPaused = isHoverPaused || isUserPaused;

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  useEffect(() => {
    if (isPaused) return;
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides, activeIndex]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToPrev();
    }
  };

  return (
    <>
      <section
        id="beranda"
        className="relative scroll-mt-20 overflow-hidden bg-page pt-7 pb-10 sm:pt-8 sm:pb-12 lg:pt-6 lg:pb-12"
      >
        <div
          aria-hidden="true"
          className="bg-arch-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_95%_85%_at_50%_30%,#000_55%,transparent_100%)]"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Smart Mobility &amp; Security
            </p>

            <h1 className="mt-2.5 font-display text-[clamp(2rem,4.1vw,3.2rem)] font-extrabold leading-[1.09] tracking-[-0.03em] text-heading">
              Solusi Parkir Cerdas,{' '}
              <span className="text-primary">Aman &amp; Transparan</span>{' '}
              untuk Properti Modern
            </h1>

            <p className="mx-auto mt-3 max-w-[60ch] text-pretty text-[15px] leading-relaxed text-muted sm:text-base">
              Tingkatkan efisiensi operasional dan akurasi pendapatan parkir melalui
              integrasi gerbang otomatis ANPR, pembayaran cashless QRIS, serta dashboard
              pemantauan real-time.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onConsult}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary-solid px-6 py-2 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-primary-solid-hover focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Konsultasi Gratis
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#layanan"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-line bg-card px-6 py-2 text-sm font-semibold text-heading shadow-xs transition-colors duration-150 hover:border-primary/50 hover:bg-band"
              >
                Lihat Fitur
              </a>
            </div>
          </div>

          <div
            className="mx-auto mt-6 max-w-4xl sm:mt-6"
            role="region"
            aria-roledescription="carousel"
            aria-label="Galeri solusi parkir PT Sejahtera Aman Sejati"
            onMouseEnter={() => setIsHoverPaused(true)}
            onMouseLeave={() => setIsHoverPaused(false)}
            onFocus={() => setIsHoverPaused(true)}
            onBlur={() => setIsHoverPaused(false)}
            onKeyDown={handleKeyDown}
          >
            <div className="rounded-2xl border border-line bg-card p-1.5 shadow-2xl shadow-slate-900/10 dark:shadow-black/50 sm:p-2">
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-band sm:aspect-[2.25/1]">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={slide.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:transition-none ${
                        isActive ? 'z-10 opacity-100' : 'z-0 opacity-0 pointer-events-none'
                      }`}
                    >
                      <ResilientImage
                        src={slide.image}
                        alt={slide.alt}
                        className="h-full w-full object-cover object-center"
                        fallbackLabel={slide.title}
                        priority={idx === 0}
                      />
                    </div>
                  );
                })}

                <button
                  type="button"
                  onClick={goToPrev}
                  aria-label="Gambar sebelumnya"
                  className="absolute top-1/2 left-3 z-30 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg border border-white/25 bg-[#07152B]/70 text-white backdrop-blur-sm transition-colors hover:border-sky-300/80 hover:bg-[#07152B]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 sm:left-4 sm:h-10 sm:w-10"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Gambar berikutnya"
                  className="absolute top-1/2 right-3 z-30 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg border border-white/25 bg-[#07152B]/70 text-white backdrop-blur-sm transition-colors hover:border-sky-300/80 hover:bg-[#07152B]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 sm:right-4 sm:h-10 sm:w-10"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 z-30 rounded-md border border-white/20 bg-[#07152B]/75 px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-white backdrop-blur-sm sm:top-4 sm:right-4"
                >
                  {activeSlide.index} / 0{totalSlides}
                </div>
              </div>

              <div className="flex flex-col gap-3 px-2 pt-3 pb-1.5 sm:flex-row sm:items-center sm:justify-between sm:px-3">
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold leading-snug text-heading sm:text-[15px]">
                    {activeSlide.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-muted sm:text-[13px]">
                    {activeSlide.caption}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsUserPaused((prev) => !prev)}
                  aria-label={isUserPaused ? 'Putar slide otomatis' : 'Jeda slide otomatis'}
                  aria-pressed={isUserPaused}
                  className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 self-start rounded-lg border border-line bg-band/70 px-3.5 text-xs font-semibold text-heading transition-colors hover:border-primary/50 hover:text-primary sm:self-auto"
                >
                  {isUserPaused ? (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      Putar
                    </>
                  ) : (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      Jeda
                    </>
                  )}
                </button>
              </div>

              <div
                role="tablist"
                aria-label="Pilih tampilan solusi parkir"
                className="mt-1.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={`flex min-h-[42px] items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors sm:px-3.5 sm:text-[13px] ${
                        isActive
                          ? 'border-primary/60 bg-primary/10 text-heading'
                          : 'border-transparent bg-band/70 text-muted hover:border-line hover:text-heading'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs font-bold ${
                          isActive ? 'text-primary' : 'text-muted'
                        }`}
                      >
                        {slide.index}
                      </span>
                      <span className="truncate">{slide.tabLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Filosofi layanan"
        className="border-y border-line bg-band py-4"
      >
        <div className="mx-auto flex max-w-5xl items-start justify-center gap-2.5 px-5 text-center text-sm text-default sm:items-center sm:px-8">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary sm:mt-0" aria-hidden="true" />
          <p className="leading-snug">
            <span className="font-bold text-heading">{NOTE_STATEMENT.label}</span>{' '}
            <span className="text-muted">{NOTE_STATEMENT.text}</span>
          </p>
        </div>
      </section>
    </>
  );
}
