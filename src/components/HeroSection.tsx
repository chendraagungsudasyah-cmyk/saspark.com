import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, FileText, Pause, Play } from 'lucide-react';
import { HERO_SLIDES, type HeroSlide } from '../data/companyData';
import { buildWhatsAppUrl } from '../utils/parkingCalculator';
import { ResilientImage } from './ResilientImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  onScheduleDemo?: () => void;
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
        className={`h-full w-full object-cover object-[70%_center] ${motionClass}`}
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
        className="h-full w-full object-cover object-[70%_center]"
        fallbackLabel={slide.title}
        priority={isActive}
      />
    </div>
  );
}

export function HeroSection({ onScheduleDemo }: HeroSectionProps) {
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
  const whatsappUrl = buildWhatsAppUrl(
    'Halo Tim B2B PT Sejahtera Aman Sejati, saya ingin berdiskusi mengenai pengelolaan operasional parkir, estimasi efisiensi biaya, serta jadwal survei lokasi gratis untuk properti kami.',
  );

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
      className="relative flex min-h-[min(100svh,820px)] scroll-mt-20 flex-col justify-between overflow-hidden bg-[#001C3E] text-white"
    >
      {/* Full-Bleed Photographic Carousel Background — right side left open & vivid */}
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

        {/* Editorial left-heavy BRI Navy scrim keeping the right half of the photo clear */}
        <div className="pointer-events-none absolute inset-0 z-[25] bg-[linear-gradient(to_right,rgba(0,21,48,0.96)_0%,rgba(0,28,62,0.88)_36%,rgba(0,38,84,0.4)_62%,rgba(0,28,62,0.06)_100%)]" />
        <div className="pointer-events-none absolute inset-0 z-[25] bg-gradient-to-t from-[#001733]/70 via-transparent to-[#001733]/48" />
        <div className="pointer-events-none absolute inset-0 z-[25] bg-[#001733]/35 md:hidden" />
      </div>

      {/* Main Editorial Left-Aligned Content Stack */}
      <div className="relative z-30 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-8 pt-28 sm:px-8 sm:pt-32 lg:pb-12 lg:pt-36">
        <div className="w-full max-w-[650px]">
          <p className="mb-3.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#8DC9FF] sm:text-[13px]">
            Mitra Pengelolaan Operasional untuk Gedung &amp; Kawasan Komersial
          </p>

          <h1 className="text-balance font-display text-[clamp(1.95rem,3.6vw,3.05rem)] font-bold leading-[1.09] tracking-[-0.025em] text-white">
            Tingkatkan Pendapatan &amp; Efisiensi Parkir dengan SLA Terukur.
          </h1>

          <p className="mt-4 max-w-[600px] text-pretty text-[15px] leading-relaxed text-blue-50/90 sm:text-[16.5px]">
            Pengelolaan parkir otomatis berbasis IoT &amp; cloud untuk kantor, mal,
            rumah sakit, dan kawasan komersial di seluruh kota besar Indonesia.
          </p>

          {/* Dual CTA: High-contrast WhatsApp B2B + Minta Proposal */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] shrink-0 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-[#25D366] px-6 py-3.5 text-sm font-extrabold text-[#001C3E] transition-colors hover:bg-[#1EC05A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:text-[15px]"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#001C3E]" />
              <span>Chat WhatsApp Tim B2B</span>
            </a>

            <button
              type="button"
              onClick={onScheduleDemo}
              className="inline-flex min-h-[52px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/45 bg-[#001733]/75 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-white/75 hover:bg-[#001733]/92 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8DC9FF] sm:text-[15px]"
            >
              <FileText className="h-4.5 w-4.5 shrink-0 text-[#F58220]" aria-hidden="true" />
              <span>Minta Proposal</span>
            </button>
          </div>

          {/* 3-Point Micro-Proof */}
          <ul
            aria-label="Keunggulan layanan"
            className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[11.5px] font-medium text-blue-100/90 sm:gap-x-2.5 sm:text-sm"
          >
            <li className="whitespace-nowrap">Survei Lokasi Gratis</li>
            <li className="inline-flex items-center gap-2 whitespace-nowrap sm:gap-2.5">
              <span aria-hidden="true" className="text-[#F58220]">•</span>
              <span>SLA Terukur</span>
            </li>
            <li className="inline-flex items-center gap-2 whitespace-nowrap sm:gap-2.5">
              <span aria-hidden="true" className="text-[#F58220]">•</span>
              <span>Laporan Transparan</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Minimal Bottom-Left Carousel Controls */}
      <div className="relative z-30 mx-auto w-full max-w-7xl px-5 pb-24 sm:px-8 sm:pb-8">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Gambar sebelumnya"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-[#8DC9FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8DC9FF]"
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
                    className="flex min-h-[30px] cursor-pointer items-center px-1"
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
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-[#8DC9FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8DC9FF]"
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
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-[#8DC9FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8DC9FF]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="text-xs font-medium text-sky-100/85">
            <span className="font-semibold text-[#8DC9FF]">{activeSlide.tabLabel}</span>
            <span aria-hidden="true"> · </span>
            <span>{activeSlide.title}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
