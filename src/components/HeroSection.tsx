import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES, type HeroSlide } from '../data/companyData';
import { HeroQuickForm } from './HeroQuickForm';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  selectedProperty?: string;
}

const AUTO_ADVANCE_MS = 6500;
const SWIPE_THRESHOLD_PX = 42;

const HERO_BENEFITS = [
  'Sistem Cashless & Manless',
  'Transparansi Pendapatan 100%',
  'Pemeliharaan & Operasional 24/7',
];

interface HeroMediaLayerProps {
  slide: HeroSlide;
  isVisible: boolean;
  isActive: boolean;
  isPaused: boolean;
}

function HeroMediaLayer({
  slide,
  isVisible,
  isActive,
  isPaused,
}: HeroMediaLayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive && !isPaused) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Fallback silently to poster image if autoplay is restricted
        });
      }
    } else {
      video.pause();
    }
  }, [isActive, isPaused]);

  const motionClass = isActive ? 'animate-hero-ken-burns' : '';

  if (slide.videoSrc && !videoFailed) {
    return (
      <video
        ref={videoRef}
        src={slide.videoSrc}
        poster={slide.image}
        muted
        loop
        playsInline
        preload={isVisible ? 'auto' : 'metadata'}
        onError={() => setVideoFailed(true)}
        style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
        className={`h-full w-full object-cover object-center ${motionClass}`}
      />
    );
  }

  return (
    <div
      style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
      className={`h-full w-full ${motionClass}`}
    >
      <ResilientImage
        src={slide.image}
        alt={slide.alt}
        width={1600}
        height={900}
        fetchPriority={isActive ? 'high' : 'auto'}
        className="h-full w-full object-cover object-center"
        fallbackLabel={slide.title}
        priority={isActive}
      />
    </div>
  );
}

export function HeroSection({ selectedProperty }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const totalSlides = HERO_SLIDES.length;
  const isPaused = isHoverPaused || isUserPaused;

  const selectSlide = useCallback(
    (nextIndex: number) => {
      setActiveIndex((current) => {
        const normalized = ((nextIndex % totalSlides) + totalSlides) % totalSlides;
        if (normalized === current) return current;
        setPrevIndex(current);
        return normalized;
      });
    },
    [totalSlides],
  );

  const goToNext = useCallback(() => {
    selectSlide(activeIndex + 1);
  }, [activeIndex, selectSlide]);

  const goToPrev = useCallback(() => {
    selectSlide(activeIndex - 1);
  }, [activeIndex, selectSlide]);

  useEffect(() => {
    if (isPaused) return;
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setTimeout(() => {
      selectSlide(activeIndex + 1);
    }, AUTO_ADVANCE_MS);

    return () => window.clearTimeout(timer);
  }, [isPaused, activeIndex, selectSlide]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToPrev();
    }
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
  };

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="beranda"
      role="region"
      aria-roledescription="carousel"
      aria-label="Solusi Parkir Otomatis & Konsultasi Gratis"
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      onFocus={() => setIsHoverPaused(true)}
      onBlur={() => setIsHoverPaused(false)}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex min-h-[min(100svh,880px)] scroll-mt-20 items-center overflow-hidden bg-[#001C3E] pb-16 pt-24 text-white sm:pb-20 sm:pt-28 lg:py-28"
    >
      {/* Full-Width Photographic Carousel Background with Fade-Out/Reveal Transitions */}
      <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          const isPrev = idx === prevIndex && !isActive;
          const isVisible = isActive || isPrev;

          let layerClass = 'z-0 opacity-0 pointer-events-none';
          if (isActive) {
            layerClass =
              prevIndex !== null
                ? 'z-20 animate-hero-reveal'
                : 'z-20 opacity-100';
          } else if (isPrev) {
            layerClass = 'z-10 animate-hero-fade-out pointer-events-none';
          }

          return (
            <div
              key={slide.id}
              className={`absolute inset-0 overflow-hidden ${layerClass}`}
            >
              <HeroMediaLayer
                slide={slide}
                isVisible={isVisible}
                isActive={isActive}
                isPaused={isPaused}
              />
            </div>
          );
        })}
        {/* Cinematic BRI Royal Blue Scrim — balances vivid photography & AA+ text contrast */}
        <div className="pointer-events-none absolute inset-0 z-[25] bg-gradient-to-r from-[#001836]/90 via-[#00346E]/60 to-[#001C3E]/38" />
        <div className="pointer-events-none absolute inset-0 z-[25] bg-gradient-to-t from-[#001733]/88 via-transparent to-[#001733]/48" />
      </div>

      <div className="relative z-30 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7-col Lead Hook, Value Proposition & 3 Checkmarks */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold text-[#FFAF66] sm:text-sm">
              PT Sejahtera Aman Sejati · Manajemen Parkir B2B
            </p>

            <h1 className="mt-3 text-balance font-display text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white">
              Optimalkan Pendapatan &amp; Keamanan Parkir Properti Anda
            </h1>

            <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-slate-200 sm:text-base">
              Sistem Manajemen Parkir Otomatis Berbasis IoT &amp; Cloud untuk Mall,
              Rumah Sakit, Kantor, dan Kawasan Komersial. Gratis Survei Lokasi &amp;
              Studi Kelayakan.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm font-medium text-white sm:text-[15px]">
              {HERO_BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-center gap-2.5">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#4DA8FF]/25 text-[#8DC9FF]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            {/* Subtle Carousel Controls matching our preserved hero transition requirement */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/15 pt-4">
              <p className="text-xs font-medium text-sky-100/90">
                <span className="font-semibold text-[#8DC9FF]">{activeSlide.tabLabel}</span>
                <span aria-hidden="true"> · </span>
                <span>{activeSlide.title}</span>
              </p>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={goToPrev}
                  aria-label="Gambar sebelumnya"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-[#8DC9FF]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>

                <div
                  role="tablist"
                  aria-label="Indikator gambar hero"
                  className="flex items-center gap-1"
                >
                  {HERO_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Tampilkan slide ${idx + 1}: ${slide.title}`}
                        onClick={() => selectSlide(idx)}
                        className="flex min-h-[30px] items-center px-1"
                      >
                        <span
                          className={`relative block h-1.5 overflow-hidden rounded-full transition-[width,background-color] duration-500 ${
                            isActive ? 'w-6 bg-white/30' : 'w-2 bg-white/40 hover:bg-white/70'
                          }`}
                        >
                          {isActive && (
                            <span
                              key={`progress-${slide.id}-${activeIndex}`}
                              style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
                              className="animate-hero-progress block h-full w-full rounded-full bg-[#F58220]"
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setIsUserPaused((prev) => !prev)}
                  aria-label={isUserPaused ? 'Putar slide otomatis' : 'Jeda slide otomatis'}
                  aria-pressed={isUserPaused}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-[#8DC9FF]"
                >
                  {isUserPaused ? (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Gambar berikutnya"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-[#8DC9FF]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right 5-col Floating White Lead Form Card */}
          <div className="lg:col-span-5 lg:pl-6">
            <HeroQuickForm selectedProperty={selectedProperty} />
          </div>
        </div>
      </div>
    </section>
  );
}
