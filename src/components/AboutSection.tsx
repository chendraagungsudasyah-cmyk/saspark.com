import { useState, type ReactNode } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Target,
} from 'lucide-react';
import {
  ACHIEVEMENT_STATS,
  CONTACT_INFO,
  CORE_VALUES,
  FAQ_ITEMS,
  MEDIA_ASSETS,
  NOTE_STATEMENT,
  TEAM_CARDS,
} from '../data/companyData';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onWatchShowcase?: () => void;
}

interface ImmersiveSplitCardProps {
  id: string;
  imageSide: 'left' | 'right';
  image: string;
  imageAlt: string;
  imagePosition?: string;
  imageFallback: string;
  imageCaptionLabel: string;
  imageCaptionTitle: string;
  softEdge?: boolean;
  fullBleed?: boolean;
  children: ReactNode;
}

function ImmersiveSplitCard({
  id,
  imageSide,
  image,
  imageAlt,
  imagePosition = 'object-center',
  imageFallback,
  imageCaptionLabel,
  imageCaptionTitle,
  softEdge = false,
  fullBleed = false,
  children,
}: ImmersiveSplitCardProps) {
  const isImageLeft = imageSide === 'left';

  const articleClasses = fullBleed
    ? 'group w-full scroll-mt-24 overflow-hidden border-b border-line bg-card text-default first:border-t'
    : 'group scroll-mt-24 overflow-hidden rounded-3xl border border-line bg-card text-default shadow-[0_18px_45px_-26px_rgba(0,42,92,0.16)] dark:shadow-[0_22px_50px_-26px_rgba(0,12,28,0.6)]';

  const imageMinHeight = fullBleed
    ? 'lg:min-h-[540px] xl:min-h-[580px]'
    : 'lg:min-h-[470px]';

  const textContainerClasses = fullBleed
    ? isImageLeft
      ? 'lg:order-2 lg:mr-auto lg:w-full lg:max-w-[640px] lg:py-16 lg:pl-12 lg:pr-8 xl:py-20 xl:pl-16'
      : 'lg:order-1 lg:ml-auto lg:w-full lg:max-w-[640px] lg:py-16 lg:pl-8 lg:pr-12 xl:py-20 xl:pr-16'
    : isImageLeft
      ? 'lg:order-2 lg:px-11 lg:py-12 xl:px-14'
      : 'lg:order-1 lg:px-11 lg:py-12 xl:px-14';

  return (
    <article
      id={id}
      data-testid={`about-card-${id}`}
      className={articleClasses}
    >
      <div className="grid grid-cols-1 items-stretch lg:grid-cols-2">
        {/* 50% Gradient Image Column */}
        <div
          className={`relative order-1 aspect-[16/10] w-full overflow-hidden bg-band sm:aspect-[16/9] lg:aspect-auto ${imageMinHeight} ${
            isImageLeft ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <ResilientImage
            src={image}
            alt={imageAlt}
            width={fullBleed ? 1600 : 1200}
            height={fullBleed ? 1100 : 900}
            className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${imagePosition}`}
            fallbackLabel={imageFallback}
          />

          {/* Bottom caption scrim sits UNDER the directional fade so the text seam stays pure light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-28 bg-gradient-to-t from-[#00142E]/78 via-[#001C3E]/30 to-transparent lg:block"
          />

          {/* Mobile bottom-to-top fade directly into card surface */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white via-white/40 via-28% to-transparent dark:from-[#042D58] dark:via-[#042D58]/40 lg:hidden"
          />

          {/* Desktop directional seam gradient fading smoothly from photo into bright card surface */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 hidden lg:block ${
              isImageLeft
                ? softEdge
                  ? 'bg-gradient-to-l from-white via-white/55 via-22% to-transparent dark:from-[#042D58] dark:via-[#042D58]/55'
                  : 'bg-gradient-to-l from-white via-white/75 via-30% to-transparent dark:from-[#042D58] dark:via-[#042D58]/75'
                : softEdge
                  ? 'bg-gradient-to-r from-white via-white/55 via-22% to-transparent dark:from-[#042D58] dark:via-[#042D58]/55'
                  : 'bg-gradient-to-r from-white via-white/75 via-30% to-transparent dark:from-[#042D58] dark:via-[#042D58]/75'
            }`}
          />

          <div
            className={`pointer-events-none absolute inset-x-0 bottom-0 hidden lg:block ${
              fullBleed ? 'p-7 xl:p-9' : 'p-6'
            } ${isImageLeft ? 'text-left' : 'text-right'}`}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#DCEEFF] drop-shadow-xs">
              {imageCaptionLabel}
            </p>
            <p className="mt-0.5 font-display text-sm font-bold leading-snug text-white drop-shadow-sm sm:text-base">
              {imageCaptionTitle}
            </p>
          </div>
        </div>

        {/* 50% Text Column */}
        <div
          className={`relative z-10 order-2 flex flex-col justify-center bg-card px-5 pb-10 pt-4 sm:px-8 sm:pb-12 sm:pt-5 ${textContainerClasses}`}
        >
          {children}
        </div>
      </div>
    </article>
  );
}

export function AboutSection({ onWatchShowcase }: AboutSectionProps) {
  const [activeTeamIndex, setActiveTeamIndex] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const activeTeam = TEAM_CARDS[activeTeamIndex] ?? TEAM_CARDS[0];

  const stepTeam = (direction: -1 | 1) => {
    setActiveTeamIndex((prev) => (prev + direction + TEAM_CARDS.length) % TEAM_CARDS.length);
  };

  return (
    <section
      id="tentang"
      aria-label="Tentang PT Sejahtera Aman Sejati"
      className="bg-band scroll-mt-20 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
            Tentang Kami
          </p>
          <h2 className="mt-2 text-balance font-display text-[clamp(1.85rem,3.3vw,2.75rem)] font-bold leading-[1.15] tracking-tight text-heading">
            Mengenal PT Sejahtera Aman Sejati
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">
            Seluruh profil perusahaan, visi &amp; misi, nilai utama, jajaran pimpinan,
            hingga pertanyaan umum dikemas ringkas dalam tampilan interaktif.
          </p>
        </header>
      </div>

      {/* 01–04: Seamless Full-Page Edge-to-Edge 50% / 50% Split Bands */}
      <div className="mt-10 sm:mt-12">
        {/* 01. Profil Perusahaan (Text Left | Gradient Image Right) */}
        <ImmersiveSplitCard
          id="profil-perusahaan"
          imageSide="right"
          fullBleed
          image={MEDIA_ASSETS.portfolioTower}
          imageAlt="Kompleks gedung perkantoran dan pusat perbelanjaan dengan manajemen parkir pintar"
          imageFallback="Profil PT Sejahtera Aman Sejati"
          imageCaptionLabel="Infrastruktur Terpadu"
          imageCaptionTitle="Perkantoran · Mal · Rumah Sakit · Bandara"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
            01 · Profil Perusahaan
          </p>
          <h3 className="mt-2.5 text-balance font-display text-[clamp(1.65rem,2.9vw,2.45rem)] font-bold leading-[1.16] tracking-tight text-heading">
            Solusi Parkir Digital untuk Properti Anda
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15.5px]">
            PT Sejahtera Aman Sejati menghadirkan sistem manajemen dan teknologi
            aplikasi parkir modern untuk menciptakan arus kendaraan yang tertib,
            pembayaran nontunai cepat, serta transparansi laporan keuangan di
            seluruh kota besar Indonesia.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:gap-x-10">
            {ACHIEVEMENT_STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="text-xs font-medium text-muted">{stat.label}</dt>
                <dd className="mt-1 font-display text-2xl font-extrabold text-primary tabular-nums sm:text-[1.7rem]">
                  {stat.value}
                </dd>
                <p className="mt-0.5 text-xs text-muted">{stat.detail}</p>
              </div>
            ))}
          </dl>

          <p className="mt-7 border-t border-line pt-4 text-xs leading-relaxed text-muted">
            Kantor pusat: {CONTACT_INFO.address} · {CONTACT_INFO.hours}
          </p>
        </ImmersiveSplitCard>

        {/* 02. Visi & Misi (Gradient Image Left | Text Right) */}
        <ImmersiveSplitCard
          id="visi-misi"
          imageSide="left"
          fullBleed
          image={MEDIA_ASSETS.dashboardOps}
          imageAlt="Ruang kendali operasional sistem parkir digital PT Sejahtera Aman Sejati"
          imageFallback="Ruang Kendali Operasional"
          imageCaptionLabel="Command Center · 24/7"
          imageCaptionTitle="Monitoring Okupansi & Audit Transaksi Terpusat"
        >
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
              02 · Visi &amp; Misi
            </p>
            <h3 className="mt-2.5 text-balance font-display text-[clamp(1.5rem,2.6vw,2.15rem)] font-bold leading-[1.18] tracking-tight text-heading">
              Arah Strategis &amp; Komitmen Layanan
            </h3>

            <div className="mt-6 space-y-5 border-t border-line pt-6">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h4 className="font-display text-base font-bold text-heading">Visi</h4>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    Menjadi pemimpin solusi mobilitas dan manajemen parkir digital paling
                    tepercaya melalui inovasi aplikasi yang aman, efisien, dan
                    berkelanjutan.
                  </p>
                </div>
              </div>

              <div className="border-t border-line pt-5">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F58220]/15 text-[#C95E00] dark:bg-[#F58220]/20 dark:text-[#FFAF66]">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h4 className="font-display text-base font-bold text-heading">Misi</h4>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      Menghadirkan sistem parkir tanpa celah kebocoran, mempercepat layanan
                      nontunai, serta menyediakan pemantauan dan laporan keuangan real-time
                      bagi setiap mitra.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-muted sm:text-[13px]">
              <strong className="font-semibold text-heading">{NOTE_STATEMENT.label}</strong>{' '}
              {NOTE_STATEMENT.text}
            </p>
          </ImmersiveSplitCard>

          {/* 03. Core Values (Text Left | Gradient Image Right) */}
          <ImmersiveSplitCard
            id="core-values"
            imageSide="right"
            fullBleed
            image={MEDIA_ASSETS.mobileAppDashboard}
            imageAlt="Aplikasi parkir pintar berdampingan dengan dashboard pengelola real-time"
            imageFallback="Nilai Utama Perusahaan"
            imageCaptionLabel="Ekosistem Digital"
            imageCaptionTitle="Transparansi, Kecepatan & Keandalan Layanan"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
              03 · Core Values
            </p>
            <h3 className="mt-2.5 text-balance font-display text-[clamp(1.5rem,2.6vw,2.15rem)] font-bold leading-[1.18] tracking-tight text-heading">
              Nilai Utama dalam Setiap Operasional
            </h3>

            <dl className="mt-7 grid grid-cols-1 gap-x-7 gap-y-6 border-t border-line pt-6 sm:grid-cols-2">
              {CORE_VALUES.map((item) => (
                <div key={item.id}>
                  <dt className="flex items-baseline gap-2.5 font-display text-[15px] font-bold text-heading">
                    <span className="font-mono text-xs font-semibold text-[#C95E00] tabular-nums dark:text-[#FFAF66]">
                      {item.index}
                    </span>
                    <span>{item.title}</span>
                  </dt>
                  <dd className="mt-1.5 text-xs leading-relaxed text-muted sm:text-[13.5px]">
                    {item.description}
                  </dd>
                </div>
              ))}
            </dl>

            {onWatchShowcase && (
              <div className="mt-7 border-t border-line pt-5">
                <button
                  type="button"
                  onClick={onWatchShowcase}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
                >
                  <span>Uji simulasi ROI &amp; efisiensi sistem</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </ImmersiveSplitCard>

          {/* 04. Direksi & Jajaran Pimpinan (Gradient Image Left | Text Right) */}
          <ImmersiveSplitCard
            id="direksi"
            imageSide="left"
            fullBleed
            image={activeTeam.image}
            imageAlt={activeTeam.imageAlt}
            imagePosition="object-top"
            imageFallback={activeTeam.title}
            imageCaptionLabel={activeTeam.kicker}
            imageCaptionTitle={`${activeTeam.title} · ${activeTeam.subtitle}`}
            softEdge
          >
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                04 · Direksi &amp; Tim
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepTeam(-1)}
                  aria-label="Tampilkan tim sebelumnya"
                  data-testid="team-scroll-left"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-band text-heading transition-colors hover:border-primary hover:text-primary"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepTeam(1)}
                  aria-label="Tampilkan tim berikutnya"
                  data-testid="team-scroll-right"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-band text-heading transition-colors hover:border-primary hover:text-primary"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-4" data-testid={`team-card-${activeTeam.id}`}>
              <h3 className="text-balance font-display text-[clamp(1.6rem,2.7vw,2.25rem)] font-bold leading-[1.15] tracking-tight text-heading">
                {activeTeam.title}
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-[#C95E00] dark:text-[#FFAF66]">
                {activeTeam.kicker} · {activeTeam.subtitle}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                {activeTeam.description}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Pilih jajaran tim PT Sejahtera Aman Sejati"
              data-testid="team-cards-track"
              className="mt-7 grid grid-cols-2 gap-2 border-t border-line pt-6"
            >
              {TEAM_CARDS.map((card, index) => {
                const isSelected = index === activeTeamIndex;
                return (
                  <button
                    key={card.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTeamIndex(index)}
                    className={`min-h-[44px] cursor-pointer rounded-xl border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary ${
                      isSelected
                        ? 'border-primary bg-primary/10 text-heading'
                        : 'border-line bg-band/55 text-default hover:border-primary/45 hover:bg-band hover:text-heading'
                    }`}
                  >
                    <span className="block font-display text-sm font-bold leading-tight">
                      {card.title}
                    </span>
                    <span className="mt-0.5 block truncate text-[11px] text-muted">
                      {card.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </ImmersiveSplitCard>
      </div>

      {/* 05. FAQ remains in centered rounded split card */}
      <div className="mx-auto mt-12 max-w-7xl px-5 sm:mt-16 sm:px-8">
        <ImmersiveSplitCard
          id="faq"
          imageSide="right"
          image={MEDIA_ASSETS.hardwareAnpr}
          imageAlt="Barrier gate otomatis dengan kamera pembaca plat nomor ANPR"
          imageFallback="Dukungan & Pertanyaan Umum"
          imageCaptionLabel="Dukungan Teknis 24/7"
          imageCaptionTitle="Implementasi Cepat & SLA Terukur"
        >
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
              05 · FAQ
            </p>
            <h3 className="mt-2.5 text-balance font-display text-[clamp(1.5rem,2.6vw,2.15rem)] font-bold leading-[1.18] tracking-tight text-heading">
              Ada pertanyaan? Kami siap{' '}
              <span className="italic text-[#0076C8] dark:text-[#4DA8FF]">membantu!</span>
            </h3>

            <div className="mt-6 divide-y divide-line border-y border-line">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-panel`}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="flex min-h-[54px] w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                    >
                      <span className="font-sans text-[13.5px] font-medium leading-snug text-heading sm:text-[14.5px]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-primary transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#C95E00] dark:text-[#FFAF66]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`${item.id}-panel`}
                        className="pb-4 pr-6 text-xs leading-relaxed text-muted sm:text-[13.5px]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6">
              <a
                href="#form-penawaran"
                className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
              >
                <span>Masih ada pertanyaan? Konsultasi gratis</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
        </ImmersiveSplitCard>
      </div>
    </section>
  );
}
