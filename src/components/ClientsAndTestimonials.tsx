import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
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

const PORTFOLIO_LOGOS = [
  {
    id: 'bank-rakyat-indonesia',
    name: 'Bank Rakyat Indonesia',
    legalName: 'PT Bank Rakyat Indonesia (Persero) Tbk',
    sector: 'Perbankan & Keuangan',
    logo: '/assets/partners/bri.svg',
    logoAlt: 'Logo Bank Rakyat Indonesia (BRI)',
    imgClass: 'max-h-14 sm:max-h-16 max-w-[210px]',
  },
  {
    id: 'dana-pensiun-bri',
    name: 'Dana Pensiun Bank Rakyat Indonesia',
    legalName: 'Dana Pensiun Bank Rakyat Indonesia',
    sector: 'Pengelolaan Dana Pensiun',
    logo: '/assets/partners/dapen-bri.svg',
    logoAlt: 'Logo Dana Pensiun Bank Rakyat Indonesia (Dapen BRI)',
    imgClass: 'max-h-12 sm:max-h-14 max-w-[250px]',
  },
  {
    id: 'bringin-karya-sejahtera',
    name: 'Bringin Karya Sejahtera',
    legalName: 'PT Bringin Karya Sejahtera',
    sector: 'Property & Facility Management',
    logo: '/assets/partners/bks.png',
    logoAlt: 'Logo PT Bringin Karya Sejahtera (BKS)',
    imgClass: 'max-h-28 sm:max-h-[124px] max-w-[225px]',
  },
];

const PAYMENT_PARTNERS = [
  {
    id: 'brizzi',
    name: 'BRIZZI',
    logo: '/assets/payments/brizzi.svg',
    logoAlt: 'Logo BRIZZI',
    imgClass: 'w-[88%] max-h-10',
  },
  {
    id: 'emoney',
    name: 'e-Money',
    logo: '/assets/payments/emoney.svg',
    logoAlt: 'Logo Mandiri e-Money',
    imgClass: 'w-[90%] max-h-10',
  },
  {
    id: 'tapcash',
    name: 'TapCash',
    logo: '/assets/payments/tapcash.svg',
    logoAlt: 'Logo BNI TapCash',
    imgClass: 'w-[90%] max-h-9',
  },
  {
    id: 'flazz',
    name: 'Flazz',
    logo: '/assets/payments/flazz.svg',
    logoAlt: 'Logo BCA Flazz',
    imgClass: 'max-h-[70px] max-w-[84%]',
  },
  {
    id: 'qris',
    name: 'QRIS',
    logo: '/assets/payments/qris.svg',
    logoAlt: 'Logo QRIS',
    imgClass: 'w-[82%] max-h-11',
  },
  {
    id: 'gopay',
    name: 'GoPay',
    logo: '/assets/payments/gopay.svg',
    logoAlt: 'Logo GoPay',
    imgClass: 'w-[86%] max-h-10',
  },
  {
    id: 'shopeepay',
    name: 'ShopeePay',
    logo: '/assets/payments/shopeepay.svg',
    logoAlt: 'Logo ShopeePay',
    imgClass: 'w-[86%] max-h-14',
  },
  {
    id: 'linkaja',
    name: 'LinkAja',
    logo: '/assets/payments/linkaja.svg',
    logoAlt: 'Logo LinkAja',
    imgClass: 'max-h-16 max-w-[74%]',
  },
  {
    id: 'ovo',
    name: 'OVO',
    logo: '/assets/payments/ovo.svg',
    logoAlt: 'Logo OVO',
    imgClass: 'w-[80%] max-h-10',
  },
  {
    id: 'dana',
    name: 'DANA',
    logo: '/assets/payments/dana.svg',
    logoAlt: 'Logo DANA',
    imgClass: 'w-[86%] max-h-11',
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

  const partnerTrackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const syncPartnerScroll = useCallback(() => {
    const el = partnerTrackRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    const el = partnerTrackRef.current;
    if (!el) return;
    el.scrollLeft = 0;
    syncPartnerScroll();
    const ro = new ResizeObserver(syncPartnerScroll);
    ro.observe(el);
    window.addEventListener('resize', syncPartnerScroll);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', syncPartnerScroll);
    };
  }, [syncPartnerScroll]);

  const handleSlidePartners = (direction: 'prev' | 'next') => {
    const el = partnerTrackRef.current;
    if (!el) return;
    const step = Math.max(200, Math.round(el.clientWidth * 0.65));
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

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
      <div className="bg-page py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-primary">
                Portofolio &amp; Klien
              </p>
              <h2 className="mt-1.5 font-display text-[clamp(1.65rem,3vw,2.35rem)] font-extrabold tracking-tight text-heading">
                Dipercaya Institusi &amp; Perusahaan
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-[15px]">
                Mitra strategis yang telah mempercayakan solusi pengelolaan dan teknologi parkir
                modern bersama PT Sejahtera Aman Sejati.
              </p>
            </div>
            {onRequestCaseStudy ? (
              <button
                type="button"
                onClick={() => onRequestCaseStudy('Studi Kasus & Proposal Serupa')}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-line bg-card px-5 py-2 text-sm font-bold text-heading transition-colors hover:border-primary hover:text-primary"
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

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
            {PORTFOLIO_LOGOS.map((company) => (
              <article
                key={company.id}
                data-testid={`portfolio-logo-${company.id}`}
                className="group flex flex-col items-center rounded-2xl border border-line bg-card p-6 text-center shadow-[0_14px_34px_-26px_rgba(0,42,92,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00529C]/45 hover:shadow-[0_18px_40px_-24px_rgba(0,82,156,0.22)] dark:border-[#134478] dark:hover:border-[#4DA8FF]/55 sm:p-7"
              >
                <div className="flex h-36 w-full items-center justify-center rounded-xl bg-white px-5 py-3 shadow-[inset_0_0_0_1px_rgba(0,82,156,0.08)] sm:h-40">
                  <img
                    src={company.logo}
                    alt={company.logoAlt}
                    loading="lazy"
                    className={`h-auto w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] ${company.imgClass}`}
                  />
                </div>
                <h3 className="mt-5 font-display text-base font-extrabold leading-snug text-heading sm:text-[17px]">
                  {company.legalName}
                </h3>
                <p className="mt-1 text-xs font-medium text-muted">{company.sector}</p>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Payment Partner square logo carousel starting from BRIZZI */}
      <div
        id="payment-partner"
        aria-label="Payment Partner"
        className="border-t border-line/70 bg-band py-12 sm:py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-primary">
                Ekosistem Transaksi
              </p>
              <h2 className="mt-1.5 font-display text-[clamp(1.45rem,2.6vw,2rem)] font-extrabold tracking-tight text-heading">
                Payment Partner
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-[15px]">
                Mendukung kartu uang elektronik, QRIS, dan dompet digital populer untuk pembayaran
                parkir nontunai yang cepat dan aman.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleSlidePartners('prev')}
                disabled={!canScrollPrev}
                aria-label="Geser logo payment partner ke kiri"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line bg-card text-heading shadow-[0_6px_16px_-10px_rgba(0,42,92,0.28)] transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line disabled:hover:text-heading dark:border-[#134478]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleSlidePartners('next')}
                disabled={!canScrollNext}
                aria-label="Geser logo payment partner ke kanan"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line bg-card text-heading shadow-[0_6px_16px_-10px_rgba(0,42,92,0.28)] transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line disabled:hover:text-heading dark:border-[#134478]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={partnerTrackRef}
            onScroll={syncPartnerScroll}
            data-testid="payment-partner-track"
            className="mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {PAYMENT_PARTNERS.map((partner) => (
              <div
                key={partner.id}
                data-testid={`payment-logo-${partner.id}`}
                className="group flex aspect-square w-[152px] shrink-0 snap-start flex-col items-center justify-between rounded-2xl border border-line bg-white p-4 text-center shadow-[0_12px_28px_-24px_rgba(0,42,92,0.26)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00529C]/45 hover:shadow-[0_16px_34px_-22px_rgba(0,82,156,0.26)] dark:border-[#134478] dark:hover:border-[#4DA8FF]/55 sm:w-[172px] sm:p-5 lg:w-[189px]"
              >
                <div className="flex flex-1 w-full items-center justify-center">
                  <img
                    src={partner.logo}
                    alt={partner.logoAlt}
                    loading="lazy"
                    className={`h-auto object-contain transition-transform duration-300 group-hover:scale-[1.04] ${partner.imgClass}`}
                  />
                </div>
                <span className="mt-2 text-[11px] font-bold tracking-[0.02em] text-[#002A5C]/80">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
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
