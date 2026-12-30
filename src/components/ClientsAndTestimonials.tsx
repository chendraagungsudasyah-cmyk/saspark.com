import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  CLIENT_PARTNERS,
  MEDIA_ASSETS,
  TESTIMONIALS,
} from '../data/companyData';
import { ResilientImage } from './ResilientImage';

const PORTFOLIO_SHOWCASE = [
  {
    id: 'terminal-angkasa',
    title: 'Terminal Parkir Angkasa',
    category: 'Bandara & Publik · 1.800 Slot',
    result: 'Monitoring okupansi dan audit cloud 24/7 aktif di seluruh jalur keluar-masuk.',
    image: MEDIA_ASSETS.hardwareAnpr,
    imageAlt: 'Perangkat palang otomatis dan kamera ANPR di Terminal Parkir Angkasa Surabaya',
    featured: true,
  },
  {
    id: 'sentral-plaza',
    title: 'Sentral Plaza Jakarta',
    category: 'Mal & Ritel · 1.250 Slot',
    result: 'Waktu keluar berkurang 44% dengan QRIS & ANPR',
    image: MEDIA_ASSETS.cashlessTap,
    imageAlt: 'Implementasi gerbang parkir cashless QRIS di Sentral Plaza Jakarta',
    featured: false,
  },
  {
    id: 'menara-nusantara',
    title: 'Menara Nusantara Tower',
    category: 'Perkantoran · 840 Slot',
    result: '93% transaksi member beralih ke pembayaran nontunai',
    image: MEDIA_ASSETS.portfolioTower,
    imageAlt: 'Area parkir gedung perkantoran modern Menara Nusantara Tower',
    featured: false,
  },
];

const RELIABILITY_HIGHLIGHTS = [
  { value: '99,8%', label: 'Uptime Cloud SLA' },
  { value: 'H+1', label: 'Settlement Terverifikasi' },
  { value: '24/7', label: 'Respons Teknis Lapangan' },
];

interface PortfolioAndQuoteSectionProps {
  onRequestCaseStudy?: (projectTitle: string) => void;
}

export function PortfolioAndQuoteSection({
  onRequestCaseStudy,
}: PortfolioAndQuoteSectionProps) {
  const [activeQuoteIdx, setActiveQuoteIdx] = useState(0);
  const currentQuote = TESTIMONIALS[activeQuoteIdx] ?? TESTIMONIALS[0];

  const handlePrevQuote = () => {
    setActiveQuoteIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNextQuote = () => {
    setActiveQuoteIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="portofolio"
      className="scroll-mt-20 bg-[#001733]"
    >
      <div className="bg-page py-12 sm:py-14">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4 px-5 sm:px-8">
          <div>
            <p className="text-xs font-bold text-primary">Portofolio &amp; Bukti Nyata</p>
            <h2 className="mt-1.5 font-display text-[clamp(1.65rem,3vw,2.35rem)] font-extrabold tracking-tight text-heading">
              Bukti Hasil di Berbagai Properti
            </h2>
          </div>
          {onRequestCaseStudy ? (
            <button
              type="button"
              onClick={() => onRequestCaseStudy('Studi Kasus & Proposal Serupa')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-line bg-card px-5 py-2 text-sm font-bold text-heading transition-colors hover:border-primary hover:text-primary"
            >
              <span>Minta Proposal Serupa</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <a
              href="#form-penawaran"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-line bg-card px-5 py-2 text-sm font-bold text-heading transition-colors hover:border-primary hover:text-primary"
            >
              <span>Minta Proposal Serupa</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Full-bleed edge-to-edge asymmetric photographic portfolio gallery */}
      <div className="grid grid-cols-1 gap-px bg-[#001733] lg:grid-cols-12">
        {PORTFOLIO_SHOWCASE.map((project) => (
          <article
            key={project.id}
            className={`group relative overflow-hidden bg-[#001C3E] ${
              project.featured
                ? 'min-h-[380px] lg:col-span-6 lg:row-span-2 lg:min-h-[560px]'
                : 'min-h-[260px] lg:col-span-6 lg:min-h-[280px]'
            }`}
          >
            <ResilientImage
              src={project.image}
              alt={project.imageAlt}
              width={1200}
              height={project.featured ? 960 : 620}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              fallbackLabel={project.title}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#00142E]/95 via-[#00224A]/50 via-45% to-transparent"
            />
            <div className="relative flex h-full flex-col justify-end p-6 sm:p-8 lg:p-9">
              <div className="flex items-end justify-between gap-4">
                <div className="max-w-md">
                  <p className="text-xs font-semibold text-[#8DC9FF]">
                    {project.category}
                  </p>
                  <h3
                    className={`mt-1 font-display font-extrabold leading-snug text-white ${
                      project.featured ? 'text-2xl sm:text-[1.9rem]' : 'text-xl sm:text-2xl'
                    }`}
                  >
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-blue-100/90 sm:text-sm">
                    {project.result}
                  </p>
                </div>
                {onRequestCaseStudy ? (
                  <button
                    type="button"
                    onClick={() => onRequestCaseStudy(project.title)}
                    aria-label={`Minta proposal serupa ${project.title}`}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/45 bg-[#001733]/50 text-white backdrop-blur-xs transition-colors group-hover:border-[#F58220] group-hover:bg-[#F58220] group-hover:text-[#001C3E]"
                  >
                    <ArrowUpRight className="h-4.5 w-4.5" aria-hidden="true" />
                  </button>
                ) : (
                  <a
                    href="#form-penawaran"
                    aria-label={`Diskusikan proyek serupa ${project.title}`}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/45 bg-[#001733]/50 text-white backdrop-blur-xs transition-colors group-hover:border-[#F58220] group-hover:bg-[#F58220] group-hover:text-[#001C3E]"
                  >
                    <ArrowUpRight className="h-4.5 w-4.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Full-bleed photo-backed testimonial split + luminous BRI reliability strip */}
      <div
        aria-label="Testimoni dan komitmen kemitraan"
        className="grid grid-cols-1 gap-px bg-[#001733] lg:grid-cols-12"
      >
        <div className="relative flex flex-col justify-between overflow-hidden bg-[#001C3E] p-7 text-white sm:p-10 lg:col-span-8 lg:p-14">
          <ResilientImage
            src={MEDIA_ASSETS.dashboardOps}
            alt=""
            width={1200}
            height={800}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
            fallbackLabel="Operasional Cloud SAS"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#001733]/92 via-[#002D62]/85 to-[#00529C]/78"
          />
            <div className="relative flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/saspark-mark.png"
                  alt="Logo PT Sejahtera Aman Sejati"
                  width={36}
                  height={36}
                  className="h-9 w-9 shrink-0 object-contain"
                />
                <p className="text-xs font-medium text-[#8DC9FF]">
                  Testimoni Mitra · {currentQuote.sector} · {currentQuote.city}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevQuote}
                  aria-label="Testimoni sebelumnya"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition-colors hover:border-[#8DC9FF] hover:text-[#8DC9FF]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNextQuote}
                  aria-label="Testimoni berikutnya"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition-colors hover:border-[#8DC9FF] hover:text-[#8DC9FF]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="ml-1 font-mono text-xs text-blue-100/80 tabular-nums">
                  {String(activeQuoteIdx + 1).padStart(2, '0')} /{' '}
                  {String(TESTIMONIALS.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            <blockquote className="relative mt-6 font-display text-lg font-medium leading-relaxed text-white sm:text-xl lg:text-[1.45rem]">
              “{currentQuote.quote}”
            </blockquote>

            <div className="relative mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
              <div>
                <p className="font-display text-sm font-bold text-white sm:text-base">
                  {currentQuote.authorName}
                </p>
                <p className="text-xs text-blue-100/85 sm:text-sm">
                  {currentQuote.role} · {currentQuote.organization}
                </p>
              </div>
              <p className="text-xs font-semibold text-[#8DC9FF] sm:text-sm">
                {currentQuote.outcome}
              </p>
            </div>
        </div>

        <div className="flex flex-col justify-between bg-gradient-to-br from-[#D9EDFF] via-[#B8DDFF] to-[#8DC9FF] p-7 text-[#002247] sm:p-10 lg:col-span-4 lg:p-12">
          <div>
            <p className="text-xs font-bold text-[#003E78]">Standar Keandalan</p>
            <h3 className="mt-2 font-display text-xl font-extrabold leading-snug text-[#001C3E] sm:text-2xl">
              Dirancang untuk Operasional Tanpa Henti
            </h3>
          </div>

          <dl className="mt-8 divide-y divide-[#002247]/15 border-t border-[#002247]/15">
            {RELIABILITY_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="flex items-baseline justify-between gap-3 py-4"
              >
                <dt className="text-xs font-semibold text-[#003166] sm:text-sm">
                  {item.label}
                </dt>
                <dd className="font-display text-xl font-extrabold text-[#001C3E] tabular-nums">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function ClientCloudSection() {
  return (
    <section
      id="klien"
      aria-label="Klien dan mitra PT Sejahtera Aman Sejati"
      className="bg-band scroll-mt-20 py-5 sm:py-7"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-primary">
                Dipercaya Pengelola Properti Nasional
              </p>
              <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-heading sm:text-2xl">
                Mitra Aktif Kami di Seluruh Indonesia
              </h2>
            </div>
            <a
              href="#portofolio"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-primary hover:underline sm:text-sm"
            >
              <span>Lihat Hasil &amp; Testimoni</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CLIENT_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="flex items-center gap-3 rounded-2xl border border-line bg-band/60 px-4 py-3.5 transition-colors hover:border-primary/45 hover:bg-card"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-heading">
                    {partner.name}
                  </p>
                  <p className="truncate text-xs text-muted">
                    {partner.city} · {partner.capacity}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
