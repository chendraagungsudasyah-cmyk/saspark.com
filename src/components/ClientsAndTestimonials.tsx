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

export function PortfolioAndQuoteSection() {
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
      className="bg-band scroll-mt-20 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-primary">Portofolio &amp; Bukti Nyata</p>
            <h2 className="mt-1.5 font-display text-[clamp(1.85rem,3.4vw,2.55rem)] font-bold tracking-tight text-heading">
              Portofolio Terbaik Kami
            </h2>
          </div>
          <a
            href="#kontak"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-line bg-card px-5 py-2 text-sm font-semibold text-heading transition-colors hover:border-primary hover:text-primary"
          >
            <span>Konsultasi Proyek</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Asymmetric Portfolio Bento Grid (1 tall 6x2 + 2 stacked 6x1) */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {PORTFOLIO_SHOWCASE.map((project) => (
            <article
              key={project.id}
              className={`group relative overflow-hidden rounded-3xl border border-line bg-slate-900 ${
                project.featured
                  ? 'min-h-[340px] lg:col-span-6 lg:row-span-2 lg:min-h-[480px]'
                  : 'min-h-[230px] lg:col-span-6'
              }`}
            >
              <ResilientImage
                src={project.image}
                alt={project.imageAlt}
                width={1200}
                height={project.featured ? 960 : 620}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                fallbackLabel={project.title}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/50 via-45% to-transparent"
              />
              <div className="relative flex h-full flex-col justify-end p-6 sm:p-7">
                <div className="flex items-end justify-between gap-4">
                  <div className="max-w-md">
                    <p className="text-xs font-medium text-cyan-300">
                      {project.category}
                    </p>
                    <h3
                      className={`mt-1 font-display font-bold leading-snug text-white ${
                        project.featured ? 'text-2xl sm:text-[1.75rem]' : 'text-lg sm:text-xl'
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
                      {project.result}
                    </p>
                  </div>
                  <a
                    href="#kontak"
                    aria-label={`Diskusikan proyek serupa ${project.title}`}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/45 bg-slate-950/40 text-white transition-colors group-hover:border-white group-hover:bg-white group-hover:text-slate-950"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Testimonial Quote (8 cols) + Reliability Bento Tile (4 cols) */}
        <div
          aria-label="Testimoni dan komitmen kemitraan"
          className="mt-4 grid grid-cols-1 gap-4 sm:mt-5 sm:gap-5 lg:grid-cols-12"
        >
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-sas-slate-navy/60 bg-gradient-to-br from-[#061224] via-[#0B1E3B] to-[#0E2B52] p-6 text-white sm:p-8 lg:col-span-8 lg:p-10">
            <div
              aria-hidden="true"
              className="bg-navy-grid pointer-events-none absolute inset-0 opacity-45"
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
                <p className="text-xs font-medium text-cyan-300">
                  Testimoni Mitra · {currentQuote.sector} · {currentQuote.city}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevQuote}
                  aria-label="Testimoni sebelumnya"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition-colors hover:border-cyan-300 hover:text-cyan-300"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNextQuote}
                  aria-label="Testimoni berikutnya"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition-colors hover:border-cyan-300 hover:text-cyan-300"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="ml-1 font-mono text-xs text-slate-300 tabular-nums">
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
                <p className="text-xs text-slate-300 sm:text-sm">
                  {currentQuote.role} · {currentQuote.organization}
                </p>
              </div>
              <p className="text-xs font-semibold text-cyan-300 sm:text-sm">
                {currentQuote.outcome}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-cyan-200/80 bg-gradient-to-br from-[#A6E9FF] via-[#7DD8FA] to-[#56C2F0] p-6 text-[#07152B] sm:p-8 lg:col-span-4">
            <div>
              <p className="text-xs font-bold text-[#053564]">Standar Keandalan</p>
              <h3 className="mt-2 font-display text-xl font-extrabold leading-snug text-[#07152B] sm:text-2xl">
                Dirancang untuk Operasional Tanpa Henti
              </h3>
            </div>

            <dl className="mt-6 divide-y divide-[#07152B]/15 border-t border-[#07152B]/15">
              {RELIABILITY_HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-3 py-3.5"
                >
                  <dt className="text-xs font-semibold text-[#0C2A4A] sm:text-sm">
                    {item.label}
                  </dt>
                  <dd className="font-display text-xl font-extrabold text-[#07152B] tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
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
      className="bg-band scroll-mt-20 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="rounded-3xl border border-line bg-card p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-primary">
                Dipercaya Berbagai Pengelola Properti
              </p>
              <h2 className="mt-1 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-tight text-heading">
                Klien &amp; Mitra Kami.
              </h2>
            </div>
            <p className="font-mono text-xs text-muted tabular-nums">
              {CLIENT_PARTNERS.length} mitra unggulan ditampilkan
            </p>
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
