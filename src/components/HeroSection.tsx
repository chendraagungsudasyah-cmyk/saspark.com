import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Headphones,
  Pause,
  Play,
  ScanLine,
} from 'lucide-react';
import { ACHIEVEMENT_STATS, HERO_SLIDES, type HeroSlide } from '../data/companyData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onConsult: () => void;
}

const AUTO_ADVANCE_MS = 6500;
const SWIPE_THRESHOLD_PX = 42;

const BENTO_CAPABILITIES = [
  {
    icon: ScanLine,
    title: 'Gerbang Otomatis ANPR',
    description:
      'Deteksi plat nomor otomatis berkecepatan tinggi untuk akses masuk-keluar tertib.',
  },
  {
    icon: CreditCard,
    title: 'Pembayaran Cashless QRIS',
    description:
      'Integrasi QRIS dinamis, e-wallet, dan uang elektronik multi-bank dalam satu terminal.',
  },
  {
    icon: BarChart3,
    title: 'Dashboard Real-Time',
    description:
      'Pantau okupansi, arus kendaraan, dan laporan keuangan transparan kapan saja.',
  },
  {
    icon: Headphones,
    title: 'Pemeliharaan 24/7',
    description:
      'Tim teknisi siaga dan perawatan berkala untuk menjaga kelancaran operasional.',
  },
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
        className={`h-full w-full object-cover object-center brightness-[0.6] contrast-105 ${motionClass}`}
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
        className="h-full w-full object-cover object-center brightness-[0.6] contrast-105"
        fallbackLabel={slide.title}
        priority={isActive}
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

  const primaryStat = ACHIEVEMENT_STATS[0];
  const secondaryStats = ACHIEVEMENT_STATS.slice(1, 3);
  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="beranda"
      aria-label="Solusi Parkir Pintar PT Sejahtera Aman Sejati"
      className="bg-band scroll-mt-20 pb-6 pt-5 sm:pb-8 sm:pt-7"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Main Asymmetric Hero Bento Matrix */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {/* Primary Hero Visual Carousel Tile (8 cols × 2 rows) */}
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Galeri solusi parkir pintar"
            onMouseEnter={() => setIsHoverPaused(true)}
            onMouseLeave={() => setIsHoverPaused(false)}
            onFocus={() => setIsHoverPaused(true)}
            onBlur={() => setIsHoverPaused(false)}
            onKeyDown={handleKeyDown}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative flex min-h-[460px] touch-pan-y flex-col justify-between overflow-hidden rounded-3xl border border-line bg-slate-950 p-6 text-white select-none sm:min-h-[500px] sm:p-10 sm:select-auto lg:col-span-8 lg:row-span-2 lg:min-h-[530px] lg:p-11"
          >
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
              <div className="pointer-events-none absolute inset-0 z-[25] bg-gradient-to-t from-slate-950/92 via-[#061224]/70 to-slate-950/55" />
            </div>

            {/* Top Kicker Row (clean unboxed text) */}
            <div className="relative z-30 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-cyan-200">
              <span>PT Sejahtera Aman Sejati · Smart Mobility &amp; Security</span>
              <span className="font-mono text-slate-300 tabular-nums">
                {activeSlide.index} / {String(totalSlides).padStart(2, '0')}
              </span>
            </div>

            {/* Bottom Headline, Value Prop & CTA */}
            <div className="relative z-30 max-w-2xl pt-12">
              <h1 className="text-balance font-display text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
                Smart Mobility &amp; Security Services
              </h1>

              <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-slate-200 sm:text-base">
                Solusi manajemen parkir otomatis, pembayaran cashless QRIS, dan sistem
                pemantauan cloud real-time untuk lingkungan properti yang aman, tertib,
                dan transparan.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onConsult}
                  className="group inline-flex min-h-[48px] items-center gap-3 rounded-full bg-cyan-400 py-2 pl-6 pr-2 text-sm font-bold text-slate-950 transition-colors hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                >
                  <span>Mulai Sekarang</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-950 text-white transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>

                <a
                  href="#layanan"
                  className="inline-flex min-h-[48px] items-center text-sm font-semibold text-white/90 underline-offset-4 transition-colors hover:text-cyan-300 hover:underline"
                >
                  Jelajahi Layanan
                </a>
              </div>

              {/* Compact Carousel Controls */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
                <p className="text-xs font-medium text-slate-200 sm:text-[13px]">
                  <span className="font-semibold text-cyan-300">{activeSlide.tabLabel}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="text-slate-300">{activeSlide.title}</span>
                </p>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goToPrev}
                    aria-label="Gambar sebelumnya"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-cyan-300"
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
                          className="flex min-h-[32px] items-center px-1"
                        >
                          <span
                            className={`relative block h-1.5 overflow-hidden rounded-full transition-[width,background-color] duration-500 ${
                              isActive ? 'w-7 bg-white/30' : 'w-2.5 bg-white/40 hover:bg-white/70'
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

                  <button
                    type="button"
                    onClick={() => setIsUserPaused((prev) => !prev)}
                    aria-label={isUserPaused ? 'Putar slide otomatis' : 'Jeda slide otomatis'}
                    aria-pressed={isUserPaused}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-cyan-300"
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
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-cyan-300"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Top Stat Bento Tile — Deep Navy */}
          <dl className="contents">
            <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-sas-slate-navy/60 bg-gradient-to-br from-[#07152B] via-[#0B1E3B] to-[#112C54] p-7 text-white lg:col-span-4 lg:p-8">
              <div
                aria-hidden="true"
                className="bg-navy-grid pointer-events-none absolute inset-0 opacity-60"
              />
              <div className="relative">
                <p className="text-xs font-medium text-cyan-300">Jangkauan Nasional</p>
                <dd className="mt-4 font-display text-[clamp(2.75rem,4vw,3.75rem)] font-bold leading-none tracking-tight text-white tabular-nums">
                  {primaryStat.value}
                </dd>
                <dt className="mt-3 font-display text-base font-semibold text-white">
                  {primaryStat.label}
                </dt>
              </div>
              <p className="relative mt-6 border-t border-white/15 pt-4 text-xs leading-relaxed text-slate-300">
                {primaryStat.detail}
              </p>
            </div>

            {/* Right Bottom Dual Metric Bento Tile — Corporate Blue */}
            <div className="flex flex-col justify-between rounded-3xl border border-primary/40 bg-gradient-to-br from-[#0253A5] via-[#0362BF] to-[#02488F] p-7 text-white lg:col-span-4 lg:p-8">
              <div className="grid grid-cols-1 gap-5 divide-y divide-white/20 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                {secondaryStats.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={idx === 1 ? 'pt-5 sm:pl-5 sm:pt-0' : ''}
                  >
                    <dd className="font-display text-2xl font-bold leading-tight tracking-tight text-white tabular-nums sm:text-[1.75rem]">
                      {stat.value}
                    </dd>
                    <dt className="mt-1.5 text-xs font-medium leading-snug text-sky-100">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/20 pt-4">
                <span className="text-xs font-medium text-sky-100">
                  Dukungan Teknis 24/7
                </span>
                <a
                  href="#estimasi-roi"
                  className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-bold text-white transition-colors hover:text-cyan-200"
                >
                  Hitung ROI
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </dl>
        </div>

        {/* Bottom 4-Tile Bento Capability Row */}
        <div
          aria-label="Pilar layanan utama"
          className="mt-4 grid grid-cols-1 gap-4 sm:mt-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
        >
          {BENTO_CAPABILITIES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-3xl border border-line bg-card p-5 transition-colors hover:border-primary/40 sm:p-6"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-display text-sm font-bold leading-snug text-heading sm:text-[15px]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
