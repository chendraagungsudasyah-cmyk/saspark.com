import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { HERO_SLIDES, NOTE_STATEMENT, type HeroSlide } from '../data/companyData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onConsult: () => void;
}

const AUTO_ADVANCE_MS = 6500;
const SWIPE_THRESHOLD_PX = 42;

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
        className={`h-full w-full object-cover object-center filter brightness-[0.74] contrast-105 ${motionClass}`}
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
        className="h-full w-full object-cover object-center filter brightness-[0.74] contrast-105"
        fallbackLabel={slide.title}
        priority
      />
    </div>
  );
}

export function HeroSection({ onConsult }: HeroSectionProps) {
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

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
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

  return (
    <>
      <section
        id="beranda"
        role="region"
        aria-roledescription="carousel"
        aria-label="Fullscreen Immersive Media Showcases PT Sejahtera Aman Sejati"
        className="relative flex min-h-[calc(100svh-64px)] lg:min-h-[calc(100svh-70px)] touch-pan-y flex-col justify-between overflow-hidden bg-slate-950 text-white scroll-mt-20 select-none sm:select-auto"
        onMouseEnter={() => setIsHoverPaused(true)}
        onMouseLeave={() => setIsHoverPaused(false)}
        onFocus={() => setIsHoverPaused(true)}
        onBlur={() => setIsHoverPaused(false)}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Fullscreen Background Immersive Media Layers (Images & Video) */}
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
          {/* Multi-layer immersive gradient overlays for maximum legibility across devices */}
          <div className="pointer-events-none absolute inset-0 z-[25] bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-slate-950/45" />
          <div className="pointer-events-none absolute inset-0 z-[25] bg-gradient-to-r from-slate-950/75 via-slate-950/35 to-slate-950/70" />
        </div>

        {/* Center Main Content (Headline & CTA) */}
        <div className="relative z-30 mx-auto my-auto max-w-4xl px-5 py-12 text-center sm:px-8 sm:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300 drop-shadow-sm sm:text-xs">
            Smart Mobility &amp; Security
          </p>

          <h1 className="mt-2.5 font-display text-[clamp(2rem,4.8vw,3.75rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white drop-shadow-md sm:mt-3">
            Solusi Parkir Cerdas,{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-sky-300 bg-clip-text text-transparent">
              Aman &amp; Transparan
            </span>{' '}
            untuk Properti Modern
          </h1>

          <p className="mx-auto mt-3.5 max-w-[64ch] text-pretty text-[15px] leading-relaxed text-slate-100 drop-shadow sm:mt-4 sm:text-lg">
            Tingkatkan efisiensi operasional dan akurasi pendapatan parkir melalui integrasi gerbang otomatis ANPR, pembayaran cashless QRIS, serta dashboard pemantauan real-time.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-3.5">
            <button
              type="button"
              onClick={onConsult}
              className="inline-flex min-h-[48px] w-full max-w-[290px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-cyan-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-xl shadow-cyan-500/20 transition-all duration-200 hover:bg-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 sm:w-auto sm:max-w-none sm:px-7"
            >
              Konsultasi &amp; Jadwalkan Demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#layanan"
              className="inline-flex min-h-[48px] w-full max-w-[290px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-md transition-all duration-200 hover:border-cyan-400 hover:bg-white/20 sm:w-auto sm:max-w-none sm:px-7"
            >
              Jelajahi Fitur Unggulan
            </a>
          </div>
        </div>

        {/* Minimal Unboxed Responsive Slide Indicators & Controls */}
        <div className="relative z-30 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 pl-5 pr-20 pb-5 sm:justify-center sm:gap-5 sm:px-8 sm:pb-8">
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
                  className="group flex min-h-[44px] items-center px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                >
                  <span
                    className={`relative block h-1.5 overflow-hidden rounded-full transition-[width,background-color] duration-500 ease-out ${
                      isActive
                        ? 'w-9 bg-white/25 sm:w-12'
                        : 'w-4 bg-white/40 group-hover:bg-white/75 sm:w-5'
                    }`}
                  >
                    {isActive && (
                      <span
                        key={`progress-${slide.id}-${activeIndex}`}
                        style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
                        className="animate-hero-progress block h-full w-full rounded-full bg-cyan-400"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Gambar sebelumnya"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white/80 transition-colors duration-200 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setIsUserPaused((prev) => !prev)}
              aria-label={isUserPaused ? 'Putar slide otomatis' : 'Jeda slide otomatis'}
              aria-pressed={isUserPaused}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white/80 transition-colors duration-200 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              {isUserPaused ? (
                <Play className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Gambar berikutnya"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white/80 transition-colors duration-200 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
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
