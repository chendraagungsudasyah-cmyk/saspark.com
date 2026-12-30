import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Play,
  Target,
  Users,
} from 'lucide-react';
import {
  MEDIA_ASSETS,
  TEAM_CARDS,
  type AboutSubSection,
} from '../data/companyData';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  activeTab: AboutSubSection;
  onTabChange: (tab: AboutSubSection) => void;
  onWatchShowcase?: () => void;
}

const ABOUT_TABS: { id: AboutSubSection; label: string }[] = [
  { id: 'visi-misi', label: 'Visi & Misi' },
  { id: 'team-kami', label: 'Team Kami' },
];

export function AboutSection({
  activeTab,
  onTabChange,
  onWatchShowcase,
}: AboutSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    isDragging: boolean;
    startX: number;
    scrollLeft: number;
  }>({ isDragging: false, startX: 0, scrollLeft: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const { scrollLeft, scrollWidth, clientWidth } = track;
    setCanScrollLeft(scrollLeft > 8);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 8);

    const cards = Array.from(track.children) as HTMLElement[];
    if (cards.length === 0) return;

    let nearestIndex = 0;
    let minDistance = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft - scrollLeft);
      if (distance < minDistance) {
        minDistance = distance;
        nearestIndex = index;
      }
    });
    setActiveCardIndex(nearestIndex);
  }, []);

  useEffect(() => {
    if (activeTab !== 'team-kami') return;
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [activeTab, updateScrollState]);

  const scrollToCard = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const bounded = Math.max(0, Math.min(index, TEAM_CARDS.length - 1));
    const card = track.children[bounded] as HTMLElement | undefined;
    if (!card) return;
    track.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
  };

  const handleStep = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.children[0] as HTMLElement | undefined;
    const stepDistance = firstCard ? firstCard.offsetWidth + 20 : track.clientWidth * 0.6;
    track.scrollBy({ left: direction * stepDistance, behavior: 'smooth' });
  };

  const handleMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    dragStateRef.current = {
      isDragging: true,
      startX: event.pageX - track.offsetLeft,
      scrollLeft: track.scrollLeft,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !dragStateRef.current.isDragging) return;
    event.preventDefault();
    const x = event.pageX - track.offsetLeft;
    const delta = x - dragStateRef.current.startX;
    track.scrollLeft = dragStateRef.current.scrollLeft - delta;
  };

  const stopDragging = () => {
    if (!dragStateRef.current.isDragging) return;
    dragStateRef.current.isDragging = false;
    setIsDragging(false);
  };

  return (
    <section
      id="tentang"
      className="bg-band scroll-mt-20 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* About Bento Grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {/* Narrative & Tabs Tile (7 cols) */}
          <div className="flex flex-col justify-between rounded-3xl border border-line bg-card p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs font-semibold text-primary">Tentang Kami</p>
                <div
                  role="tablist"
                  aria-label="Sub menu Tentang Kami"
                  className="inline-flex items-center gap-1 rounded-xl border border-line bg-band p-1"
                >
                  {ABOUT_TABS.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        id={`tab-${tab.id}`}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-controls={`panel-${tab.id}`}
                        onClick={() => onTabChange(tab.id)}
                        className={`inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                          isActive
                            ? 'bg-primary-solid text-white shadow-xs'
                            : 'text-default hover:text-primary'
                        }`}
                      >
                        {tab.id === 'visi-misi' ? (
                          <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        )}
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <h2 className="mt-5 text-balance font-display text-[clamp(1.75rem,3.2vw,2.55rem)] font-bold leading-[1.12] tracking-tight text-heading">
                Solusi Parkir Digital untuk Properti Anda
              </h2>
              <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">
                PT Sejahtera Aman Sejati menghadirkan sistem manajemen dan teknologi
                aplikasi parkir modern untuk menciptakan arus kendaraan yang tertib,
                pembayaran nontunai yang cepat, serta transparansi laporan keuangan bagi
                perkantoran, mal, rumah sakit, dan kawasan komersial di Indonesia.
              </p>
            </div>

            {/* Visi & Misi Content inside tile (clean hairline dividers, SEO crawlable) */}
            <div
              id="panel-visi-misi"
              role="tabpanel"
              aria-labelledby="tab-visi-misi"
              hidden={activeTab !== 'visi-misi'}
              className="mt-8 border-t border-line pt-6"
            >
              <div
                id="visi-misi"
                className="scroll-mt-24 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8"
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold text-heading sm:text-base">
                      Visi
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                      Menjadi pemimpin solusi mobilitas dan manajemen parkir digital paling
                      tepercaya melalui inovasi aplikasi yang aman, efisien, dan
                      berkelanjutan.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Target className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold text-heading sm:text-base">
                      Misi
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                      Menghadirkan sistem parkir tanpa celah kebocoran, mempercepat layanan
                      nontunai, serta menyediakan pemantauan dan laporan keuangan real-time
                      bagi setiap mitra.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {activeTab !== 'visi-misi' && (
              <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-5 text-xs text-muted sm:text-sm">
                <span>Menampilkan jajaran Direksi, Komisaris, Team Jakarta &amp; Team Surabaya di bawah.</span>
                <a
                  href="#team-kami"
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-primary hover:underline"
                >
                  Lihat Kartu
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          {/* Operations Command Photo Bento Tile (5 cols) */}
          <div className="group relative min-h-[300px] overflow-hidden rounded-3xl border border-line bg-slate-900 lg:col-span-5">
            <ResilientImage
              src={MEDIA_ASSETS.dashboardOps}
              alt="Ruang kendali operasional sistem parkir digital PT Sejahtera Aman Sejati"
              width={960}
              height={1200}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              fallbackLabel="Ruang Kendali Operasional"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#001733]/92 via-[#00224A]/30 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
              <p className="text-xs font-medium text-[#8DC9FF]">Command Center · 24/7</p>
              <p className="mt-1 font-display text-lg font-bold leading-snug text-white">
                Monitoring Okupansi &amp; Audit Transaksi Terpusat
              </p>
            </div>
          </div>

          {/* Interactive Dark Showcase Tile (5 cols) */}
          <button
            type="button"
            onClick={onWatchShowcase}
            aria-label="Lihat simulasi ROI dan demo sistem parkir"
            className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl border border-[#134478]/70 bg-[#001C3E] p-6 text-left text-white sm:p-8 lg:col-span-5"
          >
            <ResilientImage
              src={MEDIA_ASSETS.mobileAppDashboard}
              alt=""
              width={1024}
              height={768}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              fallbackLabel="Sekilas Sistem Kami"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#001733]/90 via-[#002D62]/75 to-[#00529C]/65"
            />
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#8DC9FF]">Sekilas Sistem Kami</p>
                <h3 className="mt-2 font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                  Teknologi Parkir untuk Properti Modern
                </h3>
              </div>
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F58220] text-[#001C3E] transition-transform duration-200 group-hover:scale-110">
                <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
              </span>
            </div>
            <p className="relative mt-6 text-xs leading-relaxed text-blue-100/90 sm:text-sm">
              Uji simulasi potensi pemulihan pendapatan dan penghematan waktu gerbang
              sesuai kapasitas slot gedung Anda.
            </p>
          </button>

          {/* Wide Architectural Property Photo Bento Tile (7 cols) */}
          <div className="group relative min-h-[260px] overflow-hidden rounded-3xl border border-line bg-[#001C3E] lg:col-span-7">
            <ResilientImage
              src={MEDIA_ASSETS.portfolioTower}
              alt="Kompleks gedung perkantoran dan pusat perbelanjaan dengan manajemen parkir pintar"
              width={1280}
              height={760}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              fallbackLabel="Portofolio Gedung SAS"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#001733]/92 via-[#00224A]/30 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-6 sm:p-7">
              <div>
                <p className="text-xs font-medium text-[#8DC9FF]">
                  Perkantoran · Mal · Apartemen · Rumah Sakit
                </p>
                <p className="mt-1 font-display text-lg font-bold leading-snug text-white sm:text-xl">
                  Integrasi Multi-Sektor yang Fleksibel &amp; Andal
                </p>
              </div>
              <a
                href="#portofolio"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 bg-[#001733]/45 text-white transition-colors hover:bg-white hover:text-[#001C3E]"
                aria-label="Lihat portofolio kami"
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Team Kami 4-Card Swipeable Bento Carousel (stays in DOM for SEO crawlability) */}
        <div
          id="panel-team-kami"
          role="tabpanel"
          aria-labelledby="tab-team-kami"
          hidden={activeTab !== 'team-kami'}
          className="mt-5 rounded-3xl border border-line bg-card p-6 sm:p-8"
        >
          <div id="team-kami" className="scroll-mt-24">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-heading">
                  Struktur Pimpinan &amp; Tim Operasional
                </h3>
                <p className="mt-1 text-xs text-muted sm:text-sm">
                  Geser kartu ke kanan atau kiri untuk melihat Direksi, Komisaris, Team Jakarta &amp; Team Surabaya.
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  disabled={!canScrollLeft}
                  aria-label="Geser kartu tim ke kiri"
                  data-testid="team-scroll-left"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-band text-heading transition-colors hover:border-primary/50 hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  disabled={!canScrollRight}
                  aria-label="Geser kartu tim ke kanan"
                  data-testid="team-scroll-right"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-band text-heading transition-colors hover:border-primary/50 hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              ref={trackRef}
              role="region"
              aria-label="Daftar kartu tim PT Sejahtera Aman Sejati"
              data-testid="team-cards-track"
              onScroll={updateScrollState}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={stopDragging}
              onMouseLeave={stopDragging}
              className={`flex gap-5 overflow-x-auto pb-2 select-none touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
                isDragging
                  ? 'cursor-grabbing'
                  : 'cursor-grab snap-x snap-mandatory scroll-smooth'
              }`}
            >
              {TEAM_CARDS.map((card) => (
                <article
                  key={card.id}
                  data-testid={`team-card-${card.id}`}
                  className="flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-line bg-band/40 sm:w-[calc(52%-10px)] lg:w-[calc(46%-10px)]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-band">
                    <ResilientImage
                      src={card.image}
                      alt={card.imageAlt}
                      width={1200}
                      height={900}
                      draggable={false}
                      className="pointer-events-none h-full w-full object-cover object-top"
                      fallbackLabel={card.title}
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between border-t border-line p-5 sm:p-6">
                    <div>
                      <p className="text-xs font-semibold text-primary">
                        {card.kicker}
                      </p>
                      <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-xl font-bold tracking-tight text-heading">
                          {card.title}
                        </h4>
                        <span className="text-xs font-medium text-muted">
                          {card.subtitle}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-default">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div
              role="tablist"
              aria-label="Navigasi kartu tim"
              className="mt-5 flex items-center justify-center gap-2"
            >
              {TEAM_CARDS.map((card, index) => {
                const isActive = activeCardIndex === index;
                return (
                  <button
                    key={card.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Tampilkan kartu ${card.title}`}
                    onClick={() => scrollToCard(index)}
                    className={`h-2 rounded-full transition-all duration-200 ${
                      isActive
                        ? 'w-7 bg-primary-solid'
                        : 'w-2.5 bg-line hover:bg-primary/50'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
