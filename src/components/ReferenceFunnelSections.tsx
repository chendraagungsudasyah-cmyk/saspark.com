import { useState, type KeyboardEvent } from 'react';
import {
  ArrowRight,
  Building,
  Building2,
  CalendarClock,
  Check,
  CloudCog,
  Hospital,
  Landmark,
  MonitorSmartphone,
  PackageCheck,
  PieChart,
  QrCode,
  Repeat,
  TrendingUp,
} from 'lucide-react';
import { MAIN_SOLUTIONS, MEDIA_ASSETS } from '../data/companyData';
import { smoothScrollToElement } from '../utils/smoothScroll';
import { ResilientImage } from './ResilientImage';

const TRUST_MARKERS = [
  { icon: Building2, label: 'Sentral Plaza', city: 'Jakarta' },
  { icon: Hospital, label: 'RS Medika Sejahtera', city: 'Bandung' },
  { icon: Landmark, label: 'Menara Nusantara', city: 'Jakarta Pusat' },
  { icon: Building, label: 'Terminal Angkasa', city: 'Surabaya' },
];

export function TrustLogoStrip() {
  return (
    <section
      aria-label="Kepercayaan mitra di seluruh Indonesia"
      className="border-y border-white/10 bg-[#001733] py-7 text-white sm:py-8"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
          <p className="shrink-0 text-center font-display text-sm font-bold text-[#8DC9FF] lg:text-left">
            Dipercaya di 180+ Lokasi di Indonesia
          </p>

          <div className="grid w-full grid-cols-2 items-center gap-5 sm:grid-cols-4 lg:w-auto lg:gap-9">
            {TRUST_MARKERS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-center gap-2.5 lg:justify-start"
                >
                  <Icon className="h-4.5 w-4.5 shrink-0 text-[#8DC9FF]/85" aria-hidden="true" />
                  <p className="truncate text-xs font-semibold text-white/90 sm:text-[13px]">
                    {item.label}
                    <span className="hidden text-blue-200/70 xl:inline"> · {item.city}</span>
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

interface PropertySegmentsSectionProps {
  onSelectProperty: (propertyType: string) => void;
}

interface ServiceStep {
  id: string;
  title: string;
  duration: string;
  description: string;
}

interface ServiceTrack {
  id:
    | 'transportation'
    | 'healthcare'
    | 'retail-centers'
    | 'hotels'
    | 'event'
    | 'education'
    | 'real-estate';
  tabLabel: string;
  headline: string;
  subtitle: string;
  presetLabel: string;
  steps: ServiceStep[];
}

const SERVICE_TRACKS: ServiceTrack[] = [
  {
    id: 'transportation',
    tabLabel: 'Transportation',
    headline: 'Arus kendaraan lancar di hub transportasi',
    subtitle:
      'Sistem parkir berkecepatan tinggi untuk bandara, stasiun, pelabuhan, dan terminal dengan transaksi nontunai instan serta monitoring okupansi 24/7.',
    presetLabel: 'Transportation (Bandara / Stasiun / Terminal)',
    steps: [
      {
        id: 'audit-jalur',
        title: 'Audit Jalur',
        duration: '1–2 minggu',
        description:
          'Pemetaan volume trafik harian, titik bottleneck gerbang drop-off/pick-up, serta kapasitas kantong parkir untuk merancang alur keluar-masuk tanpa antrean panjang.',
      },
      {
        id: 'instalasi',
        title: 'Instalasi High-Speed',
        duration: '3–5 minggu',
        description:
          'Pemasangan barrier gate kecepatan tinggi IP65, kamera ANPR ganda, integrasi kartu e-money/QRIS multi-bank, dan sensor deteksi slot zona publik.',
      },
      {
        id: 'integrasi',
        title: 'Uji Beban Puncak',
        duration: '1 minggu',
        description:
          'Simulasi jam sibuk kedatangan dan keberangkatan, pengujian mode offline cadangan, serta verifikasi settlement otomatis H+1 bersama tim finance.',
      },
      {
        id: 'operasi',
        title: 'Command Center 24/7',
        duration: 'Berkelanjutan',
        description:
          'Dukungan teknisi siaga 24 jam, pemantauan uptime cloud SLA 99,8%, dan laporan audit pendapatan transparan lintas shift setiap hari.',
      },
    ],
  },
  {
    id: 'healthcare',
    tabLabel: 'Healthcare',
    headline: 'Akses parkir tertib & ramah pasien',
    subtitle:
      'Pengelolaan parkir rumah sakit dan klinik dengan prioritas jalur darurat ambulans, validasi tarif pasien, serta transaksi cashless cepat tanpa antre.',
    presetLabel: 'Healthcare (Rumah Sakit / Klinik)',
    steps: [
      {
        id: 'survei-rs',
        title: 'Pemetaan Zona',
        duration: '1 minggu',
        description:
          'Analisis akses khusus IGD, ambulans, dokter, karyawan, dan pengunjung agar arus darurat tetap bebas hambatan di setiap jam operasional.',
      },
      {
        id: 'implementasi',
        title: 'Instalasi & Validasi',
        duration: '2–4 minggu',
        description:
          'Pemasangan gerbang otomatis, kamera ANPR, serta fitur validasi diskon atau gratis parkir untuk pasien rawat jalan maupun rujukan melalui aplikasi.',
      },
      {
        id: 'pelatihan',
        title: 'Pelatihan Tim',
        duration: '1 minggu',
        description:
          'Uji coba skenario darurat, rekonsiliasi pembayaran digital, dan pendampingan petugas lapangan agar layanan tetap sigap dan humanis.',
      },
      {
        id: 'sla-rs',
        title: 'Pemantauan 24/7',
        duration: 'Berkelanjutan',
        description:
          'Monitoring perangkat real-time, perawatan preventif rutin tanpa mengganggu kenyamanan pasien, serta pelaporan transparan bagi manajemen RS.',
      },
    ],
  },
  {
    id: 'retail-centers',
    tabLabel: 'Retail Centers',
    headline: 'Pengalaman parkir cepat untuk pengunjung mal',
    subtitle:
      'Tingkatkan kenyamanan belanja dan perputaran kendaraan di mal serta pusat ritel melalui QRIS dinamis, panduan slot kosong, dan pencegahan kebocoran kas.',
    presetLabel: 'Retail Centers (Mal / Pusat Perbelanjaan)',
    steps: [
      {
        id: 'audit-ritel',
        title: 'Survei Trafik',
        duration: '1 minggu',
        description:
          'Evaluasi puncak kunjungan akhir pekan, waktu transaksi rata-rata gerbang keluar, dan potensi kebocoran pendapatan pada sistem manual sebelumnya.',
      },
      {
        id: 'setup-cashless',
        title: 'Cashless & ANPR',
        duration: '2–4 minggu',
        description:
          'Instalasi pembayaran QRIS, e-wallet, kartu uang elektronik, serta kamera pencocokan plat nomor guna memangkas antrean keluar hingga 40%.',
      },
      {
        id: 'integrasi-promo',
        title: 'Promo & Member',
        duration: '1 minggu',
        description:
          'Integrasi skema parkir member tenant, validasi struk belanja, dan verifikasi laporan keuangan otomatis sebelum operasional penuh.',
      },
      {
        id: 'optimasi',
        title: 'Audit & Optimasi',
        duration: 'Berkelanjutan',
        description:
          'Dashboard okupansi real-time, settlement bank H+1 terverifikasi, dan dukungan teknisi lapangan 24/7 termasuk saat peak season & hari libur.',
      },
    ],
  },
  {
    id: 'hotels',
    tabLabel: 'Hotels',
    headline: 'Layanan parkir eksklusif & terintegrasi tamu',
    subtitle:
      'Wujudkan kesan pertama yang rapi bagi tamu hotel dengan integrasi validasi check-in, manajemen valet digital, serta pengamanan kendaraan berbasis ANPR.',
    presetLabel: 'Hotels (Hotel / Resort / Hospitality)',
    steps: [
      {
        id: 'kajian-hotel',
        title: 'Kajian Layanan',
        duration: '1 minggu',
        description:
          'Pemetaan area drop-off lobi, kuota tamu menginap, peserta banquet, serta area valet agar estetika dan kenyamanan hotel tetap terjaga.',
      },
      {
        id: 'setup-tamu',
        title: 'Sistem Tamu & Valet',
        duration: '2–3 minggu',
        description:
          'Penerapan tiket digital, pencatatan plat nomor otomatis, serta integrasi akses parkir gratis atau tarif khusus langsung dari meja resepsionis.',
      },
      {
        id: 'uji-layanan',
        title: 'Uji Coba Halus',
        duration: '1 minggu',
        description:
          'Simulasi check-in massal dan acara ballroom, pelatihan standar layanan ramah bagi staf parkir, serta verifikasi laporan audit harian.',
      },
      {
        id: 'support-hotel',
        title: 'Dukungan 24/7',
        duration: 'Berkelanjutan',
        description:
          'Pemeliharaan perangkat berkala secara senyap, monitoring keamanan kendaraan nonstop, dan rekap operasional bulanan yang rapi.',
      },
    ],
  },
  {
    id: 'event',
    tabLabel: 'Event',
    headline: 'Kontrol kapasitas cepat untuk konser & pameran',
    subtitle:
      'Solusi parkir fleksibel berkapasitas tinggi untuk stadion, convention hall, konser, dan pameran dengan sistem pre-booking, scan cepat, dan audit real-time.',
    presetLabel: 'Event (Stadion / Convention Hall / Pameran)',
    steps: [
      {
        id: 'perencanaan',
        title: 'Perencanaan Kapasitas',
        duration: '3–7 hari',
        description:
          'Proyeksi gelombang kedatangan dan kepulangan pengunjung, pembagian zona VIP/kru/umum, serta penentuan jumlah gerbang portabel tambahan.',
      },
      {
        id: 'deployment',
        title: 'Setup Gerbang Cepat',
        duration: '1–2 minggu',
        description:
          'Pemasangan unit gate sementara atau permanen, perangkat handheld scan QR/e-money, dan rambu digital guna menghindari penumpukan di akses utama.',
      },
      {
        id: 'gladi',
        title: 'Simulasi Trafik',
        duration: '1–2 hari',
        description:
          'Uji coba jalur masuk-keluar serentak, kesiapan jaringan cadangan, serta briefing koordinator lapangan dan tim keamanan acara.',
      },
      {
        id: 'laporan-event',
        title: 'Laporan Real-Time',
        duration: 'Selama acara',
        description:
          'Pantau okupansi dan penerimaan tiket parkir secara langsung selama acara berlangsung hingga rekonsiliasi final pasca-event selesai.',
      },
    ],
  },
  {
    id: 'education',
    tabLabel: 'Education',
    headline: 'Keamanan & ketertiban parkir area kampus',
    subtitle:
      'Kelola akses parkir universitas dan sekolah secara tertib dengan database member dosen/mahasiswa, sistem tap kartu pintar, dan pemantauan keamanan terpadu.',
    presetLabel: 'Education (Universitas / Sekolah / Kampus)',
    steps: [
      {
        id: 'pemetaan-kampus',
        title: 'Audit Akses Kampus',
        duration: '1 minggu',
        description:
          'Pendataan zona parkir dosen, staf, mahasiswa, dan tamu umum serta identifikasi jam pergantian kuliah agar tidak terjadi kepadatan di gerbang.',
      },
      {
        id: 'kartu-member',
        title: 'Integrasi ID & Gate',
        duration: '2–4 minggu',
        description:
          'Pemasangan barrier gate otomatis, kamera ANPR pengaman kendaraan, serta integrasi kartu identitas kampus atau aplikasi member digital.',
      },
      {
        id: 'sosialisasi',
        title: 'Uji Coba & Edukasi',
        duration: '1 minggu',
        description:
          'Aktivasi data kendaraan civitas akademika, uji coba tap cepat pada jam masuk pagi, dan sosialisasi penggunaan aplikasi parkir kepada pengguna.',
      },
      {
        id: 'pengelolaan',
        title: 'Dukungan Berkala',
        duration: 'Berkelanjutan',
        description:
          'Manajemen perpanjangan member per semester, pemeliharaan perangkat rutin, serta laporan okupansi dan keamanan yang mudah diakses pengelola.',
      },
    ],
  },
  {
    id: 'real-estate',
    tabLabel: 'Real Estate',
    headline: 'Manajemen parkir modern untuk gedung & residensial',
    subtitle:
      'Optimalkan pendapatan dan nilai properti perkantoran, apartemen, maupun kawasan komersial terpadu dengan dashboard cloud transparan dan SLA terukur.',
    presetLabel: 'Real Estate (Perkantoran / Apartemen / Kawasan)',
    steps: [
      {
        id: 'kajian-properti',
        title: 'Audit Properti',
        duration: '1 minggu',
        description:
          'Pemetaan rasio slot penghuni/tenant vs pengunjung harian, kajian skema bagi hasil atau sewa, serta estimasi efisiensi biaya operasional gedung.',
      },
      {
        id: 'integrasi-tenant',
        title: 'Sistem Cloud & Member',
        duration: '2–4 minggu',
        description:
          'Pemasangan gerbang otomatis, kamera ANPR, portal registrasi member penghuni/tenant, serta pembayaran cashless terintegrasi penuh ke cloud.',
      },
      {
        id: 'go-live',
        title: 'Migrasi & Uji Coba',
        duration: '1 minggu',
        description:
          'Migrasi database kendaraan penghuni lama tanpa hambatan, simulasi keamanan akses malam hari, dan verifikasi laporan keuangan otomatis.',
      },
      {
        id: 'sla-properti',
        title: 'Audit & SLA 99,8%',
        duration: 'Berkelanjutan',
        description:
          'Pelaporan pendapatan real-time bagi pemilik gedung, respons teknisi siaga 24/7, dan evaluasi performa operasional rutin setiap bulan.',
      },
    ],
  },
];

export function PropertySegmentsSection({
  onSelectProperty,
}: PropertySegmentsSectionProps) {
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const activeTrack = SERVICE_TRACKS[activeTrackIndex];
  const activeStep = activeTrack.steps[activeStepIndex] ?? activeTrack.steps[0];

  const handleSelectTrack = (index: number) => {
    setActiveTrackIndex(index);
    setActiveStepIndex(0);
  };

  const handleTrackKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleSelectTrack((activeTrackIndex + 1) % SERVICE_TRACKS.length);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handleSelectTrack(
        (activeTrackIndex - 1 + SERVICE_TRACKS.length) % SERVICE_TRACKS.length,
      );
    }
  };

  const handleStepKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const count = activeTrack.steps.length;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setActiveStepIndex((prev) => (prev + 1) % count);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setActiveStepIndex((prev) => (prev - 1 + count) % count);
    }
  };

  return (
    <section
      id="solusi"
      aria-label="Layanan kami"
      className="scroll-mt-20 bg-band py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered uppercase section heading matching reference */}
        <h2 className="text-center font-display text-[clamp(1.35rem,2.4vw,1.8rem)] font-extrabold uppercase tracking-[0.06em] text-heading">
          Layanan Kami
        </h2>

        {/* Connected folder-style 7-sector menu tabs */}
        <div
          role="tablist"
          aria-label="Kategori layanan"
          onKeyDown={handleTrackKeyDown}
          className="mt-8 mb-3 flex flex-wrap items-end justify-center gap-1.5 sm:mt-10 lg:mb-0 lg:flex-nowrap lg:px-4"
        >
          {SERVICE_TRACKS.map((track, idx) => {
            const isActive = idx === activeTrackIndex;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                id={`service-tab-${track.id}`}
                aria-selected={isActive}
                aria-controls={`service-panel-${track.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => handleSelectTrack(idx)}
                className={`cursor-pointer whitespace-nowrap rounded-lg border px-3.5 py-2.5 text-center text-xs font-semibold transition-colors lg:flex-1 lg:rounded-t-xl lg:rounded-b-none lg:px-3 lg:py-3.5 lg:text-[13px] xl:px-4 ${
                  isActive
                    ? 'relative z-10 border-[#00529C]/35 bg-[#00529C] text-white shadow-xs lg:-mb-px lg:border-line lg:border-b-transparent lg:bg-card lg:text-[#00529C] lg:shadow-[0_-6px_18px_-12px_rgba(0,42,92,0.18)] dark:border-[#4DA8FF]/40 dark:bg-[#0076C8] dark:text-white dark:lg:border-[#134478] dark:lg:border-b-transparent dark:lg:bg-card dark:lg:text-[#4DA8FF]'
                    : 'border-transparent bg-[#E2ECF7] text-[#4A6582] hover:bg-[#D5E4F4] hover:text-[#002247] dark:bg-[#001A36] dark:text-[#9AB5D1] dark:hover:bg-[#002C59] dark:hover:text-white'
                }`}
              >
                {track.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Main elevated rounded service panel */}
        <div
          role="tabpanel"
          id={`service-panel-${activeTrack.id}`}
          aria-labelledby={`service-tab-${activeTrack.id}`}
          className="relative rounded-2xl border border-line bg-card p-6 shadow-[0_18px_45px_-28px_rgba(0,42,92,0.28)] dark:border-[#134478] sm:p-10 lg:p-14"
        >
          {/* Top headline + subtitle + right CTA */}
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h3 className="font-display text-[clamp(1.5rem,2.6vw,2.05rem)] font-extrabold leading-tight tracking-[-0.02em] text-heading">
                {activeTrack.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[16px]">
                {activeTrack.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectProperty(activeTrack.presetLabel)}
              className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-md bg-[#0065BD] px-7 py-3 text-xs font-extrabold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#00529C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00529C] dark:bg-[#0076C8] dark:hover:bg-[#1E8AD6] sm:min-w-[196px] sm:text-[13px]"
            >
              Minta Penawaran
            </button>
          </div>

          {/* 4-Step Interactive Timeline & Process */}
          <div className="mt-10 sm:mt-12">
            <p className="text-sm font-bold text-heading sm:text-[15px]">
              Linimasa &amp; proses
            </p>

            <div
              role="tablist"
              aria-label="Tahapan proses layanan"
              onKeyDown={handleStepKeyDown}
              className="mt-4 grid grid-cols-2 gap-1.5 md:grid-cols-4"
            >
              {activeTrack.steps.map((step, idx) => {
                const isActive = idx === activeStepIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    id={`step-tab-${activeTrack.id}-${step.id}`}
                    aria-selected={isActive}
                    aria-controls={`step-detail-${activeTrack.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveStepIndex(idx)}
                    className={`cursor-pointer rounded-md px-4 py-4 text-left transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00529C] sm:px-5 sm:py-5 ${
                      isActive
                        ? 'bg-[#0076C8] text-white shadow-[0_10px_22px_-12px_rgba(0,118,200,0.65)] dark:bg-[#0076C8]'
                        : 'bg-[#EEF5FC] text-[#355270] hover:bg-[#E1EDF9] dark:bg-[#0B3969] dark:text-blue-100/90 dark:hover:bg-[#114882]'
                    }`}
                  >
                    <span
                      className={`block font-display text-base font-extrabold leading-snug sm:text-[17px] ${
                        isActive ? 'text-white' : 'text-[#284461] dark:text-blue-50'
                      }`}
                    >
                      {step.title}
                    </span>
                    <span
                      className={`mt-1 block text-xs font-medium sm:text-[13px] ${
                        isActive ? 'text-sky-50/95' : 'text-[#55708B] dark:text-blue-200/75'
                      }`}
                    >
                      {step.duration}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`step-detail-${activeTrack.id}`}
              aria-labelledby={`step-tab-${activeTrack.id}-${activeStep.id}`}
              className="mt-5 min-h-[3.25rem]"
            >
              <p className="max-w-3xl text-sm leading-relaxed text-muted sm:text-[16px]">
                {activeStep.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const FEATURE_CARDS = [
  {
    id: MAIN_SOLUTIONS[2].id,
    index: '01',
    title: 'Barrier Gate Otomatis',
    spec: '1,2–1,8 detik · IP65 Outdoor',
    description:
      'Palang kecepatan tinggi tahan cuaca dengan sensor keselamatan anti-benturan untuk kelancaran jalur masuk-keluar.',
    image: MEDIA_ASSETS.heroGate,
    imageAlt: 'Palang parkir otomatis kecepatan tinggi modern di gerbang gedung',
  },
  {
    id: 'anpr',
    index: '02',
    title: 'Kamera ANPR / Deteksi Plat',
    spec: 'Akurasi 98,5% · 24 Jam',
    description:
      'Pencocokan foto dan plat nomor otomatis guna menutup celah pertukaran maupun manipulasi tiket.',
    image: MEDIA_ASSETS.hardwareAnpr,
    imageAlt: 'Kamera pembaca plat nomor otomatis ANPR terintegrasi dengan barrier gate',
  },
  {
    id: MAIN_SOLUTIONS[0].id,
    index: '03',
    title: 'Pembayaran Cashless & QRIS',
    spec: '2–3 detik · QRIS & e-Wallet',
    description:
      'Integrasi QRIS dinamis, e-wallet nasional, dan kartu uang elektronik dengan settlement H+1 terverifikasi.',
    image: MEDIA_ASSETS.cashlessTap,
    imageAlt: 'Pembayaran parkir nontunai cepat menggunakan kartu elektronik di gerbang otomatis',
  },
  {
    id: MAIN_SOLUTIONS[3].id,
    index: '04',
    title: 'Dashboard Real-Time & Cloud',
    spec: '99,8% Uptime SLA · Audit Trail',
    description:
      'Pantau okupansi lantai, arus kendaraan, dan laporan keuangan transparan kapan saja langsung dari cloud.',
    image: MEDIA_ASSETS.dashboardOps,
    imageAlt: 'Tim operasional memantau dashboard okupansi parkir real-time di pusat kendali',
  },
];

export function TechnologyFeaturesSection() {
  return (
    <section
      id="fitur"
      aria-label="Teknologi dan fitur unggulan"
      className="scroll-mt-20 bg-band py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold text-primary">Teknologi &amp; Transparansi</p>
            <h2 className="mt-1.5 font-display text-[clamp(1.65rem,3vw,2.35rem)] font-extrabold tracking-tight text-heading">
              Teknologi &amp; Fitur Unggulan
            </h2>
          </div>
          <a
            href="#form-penawaran"
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-lg bg-[#00529C] px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-[#003E78] dark:bg-[#4DA8FF] dark:text-[#001C3E] dark:hover:bg-[#7EC2FF]"
          >
            <span>Konsultasi Gratis</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* 4 aligned equal-height cards in a single desktop row */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {FEATURE_CARDS.map((feature) => (
            <article
              key={feature.id}
              data-testid={`feature-card-${feature.index}`}
              className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl border border-[#143E6E]/60 bg-[#001C3E] shadow-[0_18px_40px_-24px_rgba(0,23,51,0.45)] sm:min-h-[380px] lg:min-h-[430px]"
            >
              <ResilientImage
                src={feature.image}
                alt={feature.imageAlt}
                width={800}
                height={1000}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                fallbackLabel={feature.title}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#00142E]/96 via-[#002047]/68 via-52% to-[#001733]/18"
              />
              <div className="relative flex flex-col gap-2 p-5 sm:p-6">
                <p className="font-mono text-[11px] font-medium text-[#8DC9FF] tabular-nums">
                  {feature.index} · {feature.spec}
                </p>
                <h3 className="font-display text-lg font-extrabold leading-snug text-white xl:text-[1.2rem]">
                  {feature.title}
                </h3>
                <p className="text-[13px] leading-relaxed text-blue-100/90">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

interface PartnershipSchemesSectionProps {
  onSelectScheme: (schemeName: string) => void;
}

const PARTNERSHIP_SCHEMES = [
  {
    id: 'pengelolaan-area-parkir',
    index: '01',
    title: 'Pengelolaan Area Parkir',
    description:
      'Pengelolaan menyeluruh area parkir mulai dari perangkat gerbang, SDM lapangan, keamanan, bagi hasil transparan, hingga pelaporan keuangan.',
  },
  {
    id: 'jual-sewa-perangkat-parkir',
    index: '02',
    title: 'Jual Dan Sewa Perangkat Parkir',
    description:
      'Pengadaan atau sewa unit barrier gate otomatis, kamera ANPR, dan mesin pembayaran cashless lengkap dengan instalasi serta perawatan.',
  },
  {
    id: 'sewa-sistem',
    index: '03',
    title: 'Sewa Sistem',
    description:
      'Berlangganan software manajemen parkir & dashboard cloud real-time dengan biaya bulanan tetap tanpa beban belanja modal besar.',
  },
];

const FLOW_STEPS = [
  '1. Isi Formulir',
  '2. Survei Lokasi',
  '3. Proposal Sistem',
  '4. Instalasi & Operasional',
];

export function PartnershipSchemesSection({
  onSelectScheme,
}: PartnershipSchemesSectionProps) {
  return (
    <section
      id="skema-kerja-sama"
      aria-label="Skema bisnis dan alur kemitraan"
      className="relative scroll-mt-20 overflow-hidden bg-[#001C3E] py-16 text-white sm:py-20 lg:py-24"
    >
      {/* Full-bleed panoramic Jakarta twilight skyline backdrop */}
      <ResilientImage
        src={MEDIA_ASSETS.partnershipSkyline}
        alt="Panorama kawasan bisnis Jakarta saat senja dengan lampu lalu lintas dan gedung bertingkat modern"
        width={1200}
        height={900}
        className="absolute inset-0 h-full w-full object-cover object-center"
        fallbackLabel="Kemitraan PT Sejahtera Aman Sejati"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#001733]/88 via-[#002B5C]/78 to-[#001733]/92"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold text-[#FFAF66]">Fleksibilitas Investasi</p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-extrabold tracking-tight text-white">
            Skema Bisnis
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-blue-100/90 sm:text-base">
            Sesuaikan struktur kemitraan dengan target arus kas dan operasional gedung Anda.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
          {PARTNERSHIP_SCHEMES.map((scheme) => {
            const isParkingManagement = scheme.id === 'pengelolaan-area-parkir';
            const isEquipmentScheme = scheme.id === 'jual-sewa-perangkat-parkir';
            const isSystemRental = scheme.id === 'sewa-sistem';
            const targetSectionId = isParkingManagement
              ? 'pengelolaan-parkir'
              : isEquipmentScheme
                ? 'jual-sewa-alat'
                : isSystemRental
                  ? 'sewa-sistem-detail'
                  : null;
            const actionLabel = isParkingManagement
              ? 'Lihat 3 Model Pengelolaan'
              : isEquipmentScheme
                ? 'Lihat 3 Pilihan Alat'
                : isSystemRental
                  ? 'Lihat Detail Sewa Sistem'
                  : 'Konsultasikan Skema Ini';

            return (
              <button
                key={scheme.id}
                id={scheme.id}
                type="button"
                onClick={() => {
                  if (targetSectionId) {
                    smoothScrollToElement(document.getElementById(targetSectionId));
                    return;
                  }
                  onSelectScheme(scheme.title);
                }}
                className="group flex h-full scroll-mt-28 flex-col justify-between rounded-2xl border border-white/20 bg-[#001C3E]/55 p-6 text-left backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-[#FFAF66]/70 hover:bg-[#002855]/75 sm:p-7"
              >
                <div>
                  <p className="font-mono text-xs font-semibold text-[#8DC9FF] tabular-nums">
                    {scheme.index}
                  </p>
                  <h3 className="mt-2.5 font-display text-lg font-extrabold leading-snug text-white group-hover:text-[#FFAF66] sm:text-xl">
                    {scheme.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-blue-100/90">
                    {scheme.description}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#FFAF66]">
                  <span>{actionLabel}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </button>
            );
          })}
        </div>

        {/* 4-Step Horizontal Arrow Flow directly over the glowing skyline backdrop */}
        <ol
          aria-label="Alur proses kerja sama"
          className="mt-12 flex flex-col items-center justify-center gap-3 border-t border-white/20 pt-8 sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-3"
        >
          {FLOW_STEPS.map((label, idx) => (
            <li key={label} className="flex items-center gap-3 sm:gap-5">
              <span className="font-display text-xs font-bold text-white sm:text-sm">
                {label}
              </span>
              {idx < FLOW_STEPS.length - 1 && (
                <ArrowRight
                  className="hidden h-4 w-4 text-[#FFAF66] sm:block"
                  aria-hidden="true"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

interface ParkingManagementModelsSectionProps {
  onSelectModel: (modelName: string) => void;
}

const PARKING_MANAGEMENT_MODELS = [
  {
    id: 'gross-revenue',
    index: '01',
    icon: TrendingUp,
    title: 'Gross Revenue',
    subtitle: 'Bagi Hasil Pendapatan Kotor',
    description:
      'Pemilik lahan menerima persentase langsung dari total pendapatan parkir kotor sebelum dikurangi beban biaya operasional.',
    highlights: [
      'Bagi hasil dihitung langsung dari total omzet harian',
      'Seluruh biaya operasional & SDM ditanggung pengelola',
      'Arus kas transparan lewat dashboard real-time',
    ],
  },
  {
    id: 'net-profit-share',
    index: '02',
    icon: PieChart,
    title: 'Net Profit Share',
    subtitle: 'Bagi Hasil Laba Bersih',
    description:
      'Pembagian keuntungan bersih yang disepakati bersama setelah pendapatan dikurangi seluruh biaya operasional aktual.',
    highlights: [
      'Laporan laba rugi bulanan terbuka & teraudit',
      'Insentif seimbang untuk efisiensi biaya dan omzet',
      'Ideal untuk mal, gedung kantor, & rumah sakit',
    ],
  },
  {
    id: 'sewa-lahan',
    index: '03',
    icon: Building2,
    title: 'Sewa Lahan',
    subtitle: 'Pendapatan Tetap Berkala',
    description:
      'Pembayaran nilai sewa tetap setiap periode kepada pemilik properti tanpa terpengaruh naik-turunnya volume kendaraan.',
    highlights: [
      'Penerimaan pasti setiap bulan atau tahun',
      'Risiko operasional & pemeliharaan dikelola penuh',
      'Cocok untuk lahan kosong, ruko, & area komersial',
    ],
  },
];

export function ParkingManagementModelsSection({
  onSelectModel,
}: ParkingManagementModelsSectionProps) {
  return (
    <section
      id="pengelolaan-parkir"
      aria-label="Model pengelolaan parkir"
      className="scroll-mt-20 border-b border-line bg-band py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div
          data-testid="pengelolaan-parkir-card"
          className="rounded-3xl border border-line bg-card p-6 shadow-[0_20px_50px_-30px_rgba(0,42,92,0.2)] dark:border-[#134478] sm:p-10 lg:p-12"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-primary">
              Skema Pengelolaan Parkir
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-extrabold tracking-tight text-heading">
              Pengelolaan Parkir
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[15px]">
              Tiga pilihan skema pengelolaan area parkir yang dapat disesuaikan dengan target
              arus kas, efisiensi operasional, dan karakter properti Anda.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-11 lg:gap-6">
            {PARKING_MANAGEMENT_MODELS.map((model) => {
              const Icon = model.icon;
              return (
                <article
                  key={model.id}
                  id={model.id}
                  data-testid={`parking-model-${model.id}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-page p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00529C]/45 hover:shadow-[0_16px_36px_-22px_rgba(0,82,156,0.25)] dark:border-[#134478] dark:bg-[#001D3D] dark:hover:border-[#4DA8FF]/55 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF5FC] text-[#00529C] dark:bg-[#0B3969] dark:text-[#8DC9FF]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-muted tabular-nums">
                        {model.index}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-extrabold tracking-tight text-heading">
                      {model.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-primary">
                      {model.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {model.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                      {model.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13px] leading-snug text-default"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#F58220]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectModel(model.title)}
                    className="mt-7 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#00529C] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#003E78] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00529C] dark:bg-[#0076C8] dark:hover:bg-[#1E8AD6] sm:text-[13px]"
                  >
                    <span>Konsultasikan {model.title}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

interface EquipmentRentalModelsSectionProps {
  onSelectOption: (optionName: string) => void;
}

const EQUIPMENT_RENTAL_OPTIONS = [
  {
    id: 'jual-perangkat-parkir',
    index: '01',
    icon: PackageCheck,
    title: 'Jual Perangkat Parkir',
    subtitle: 'Kepemilikan Penuh (CAPEX)',
    description:
      'Pembelian putus unit barrier gate, kamera ANPR, dan mesin pembayaran cashless lengkap dengan instalasi serta garansi resmi.',
    highlights: [
      'Aset perangkat menjadi milik penuh pengelola gedung',
      'Termasuk instalasi, komisioning, & pelatihan teknisi',
      'Garansi unit resmi & opsi kontrak pemeliharaan',
    ],
    ctaLabel: 'Minta Penawaran Beli',
  },
  {
    id: 'sewa-perangkat-parkir',
    index: '02',
    icon: Repeat,
    title: 'Sewa Perangkat Parkir',
    subtitle: 'Fleksibel Tanpa CAPEX (OPEX)',
    description:
      'Penyewaan perangkat parkir otomatis dengan biaya bulanan tetap yang sudah mencakup servis rutin dan penggantian suku cadang.',
    highlights: [
      'Biaya operasional bulanan terukur & ringan di awal',
      'Perawatan preventif & dukungan teknisi 24/7',
      'Bebas upgrade unit mengikuti kebutuhan trafik',
    ],
    ctaLabel: 'Minta Penawaran Sewa',
  },
  {
    id: 'cicil-perangkat-parkir',
    index: '03',
    icon: CalendarClock,
    title: 'Cicil Perangkat Parkir',
    subtitle: 'Kepemilikan Bertahap',
    description:
      'Solusi kepemilikan perangkat parkir melalui pembayaran angsuran fleksibel sehingga arus kas properti tetap terjaga.',
    highlights: [
      'Tenor angsuran fleksibel sesuai rencana arus kas',
      'Langsung beroperasi penuh sejak hari pertama instalasi',
      'Perangkat menjadi hak milik penuh saat cicilan lunas',
    ],
    ctaLabel: 'Minta Simulasi Cicilan',
  },
];

export function EquipmentRentalModelsSection({
  onSelectOption,
}: EquipmentRentalModelsSectionProps) {
  return (
    <section
      id="jual-sewa-alat"
      aria-label="Jual dan sewa alat parkir"
      className="scroll-mt-20 border-b border-line bg-page py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div
          data-testid="jual-sewa-alat-card"
          className="rounded-3xl border border-line bg-band p-6 shadow-[0_20px_50px_-30px_rgba(0,42,92,0.16)] dark:border-[#134478] dark:bg-[#002244] sm:p-10 lg:p-12"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-primary">
              Pengadaan &amp; Perangkat
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-extrabold tracking-tight text-heading">
              Jual Dan Sewa Alat
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[15px]">
              Pilihan pengadaan dan pembiayaan perangkat parkir otomatis mulai dari barrier
              gate, kamera ANPR, hingga terminal cashless sesuai anggaran properti Anda.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-11 lg:gap-6">
            {EQUIPMENT_RENTAL_OPTIONS.map((option) => {
              const Icon = option.icon;
              return (
                <article
                  key={option.id}
                  id={option.id}
                  data-testid={`equipment-option-${option.id}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00529C]/45 hover:shadow-[0_16px_36px_-22px_rgba(0,82,156,0.22)] dark:border-[#134478] dark:bg-[#042D58] dark:hover:border-[#4DA8FF]/55 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF5FC] text-[#00529C] dark:bg-[#0B3969] dark:text-[#8DC9FF]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-muted tabular-nums">
                        {option.index}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-extrabold tracking-tight text-heading">
                      {option.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-primary">
                      {option.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {option.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                      {option.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13px] leading-snug text-default"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#F58220]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectOption(option.title)}
                    className="mt-7 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#00529C] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#003E78] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00529C] dark:bg-[#0076C8] dark:hover:bg-[#1E8AD6] sm:text-[13px]"
                  >
                    <span>{option.ctaLabel}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

interface SystemRentalSectionProps {
  onSelectModule: (moduleName: string) => void;
}

const SYSTEM_RENTAL_MODULES = [
  {
    id: 'sistem-kasir-gerbang',
    index: '01',
    icon: MonitorSmartphone,
    title: 'Sistem Kasir & Gerbang',
    subtitle: 'Operasional Gerbang Digital',
    description:
      'Aplikasi kasir dan kontrol gerbang terintegrasi untuk pencatatan kendaraan masuk-keluar, tarif progresif, serta cetak struk otomatis.',
    highlights: [
      'Mode offline otomatis saat koneksi internet terputus',
      'Aturan tarif dinamis, member tenant, & validasi diskon',
      'Kompatibel dengan perangkat barrier gate yang sudah ada',
    ],
    ctaLabel: 'Minta Demo Kasir',
  },
  {
    id: 'sistem-cashless-qris',
    index: '02',
    icon: QrCode,
    title: 'Cashless & QRIS',
    subtitle: 'Integrasi Transaksi Nontunai',
    description:
      'Modul pembayaran digital lengkap untuk mempercepat arus keluar kendaraan sekaligus menutup celah kebocoran uang tunai.',
    highlights: [
      'Integrasi QRIS dinamis, e-wallet, & kartu e-money',
      'Rekonsiliasi & settlement bank otomatis H+1',
      'Pencocokan bukti transaksi langsung per nomor polisi',
    ],
    ctaLabel: 'Minta Demo Cashless',
  },
  {
    id: 'dashboard-cloud-audit',
    index: '03',
    icon: CloudCog,
    title: 'Dashboard Cloud & Audit',
    subtitle: 'Pemantauan Real-Time 24/7',
    description:
      'Akses laporan pendapatan, okupansi area, dan jejak audit lintas lokasi kapan saja langsung dari browser atau perangkat mobile.',
    highlights: [
      'Monitoring omzet & trafik kendaraan secara real-time',
      'Jejak audit otomatis anti-manipulasi transaksi',
      'Pembaruan software berkala & uptime cloud 99,8%',
    ],
    ctaLabel: 'Minta Demo Dashboard',
  },
];

export function SystemRentalSection({ onSelectModule }: SystemRentalSectionProps) {
  return (
    <section
      id="sewa-sistem-detail"
      aria-label="Sewa sistem parkir cloud"
      className="scroll-mt-20 border-b border-line bg-band py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div
          data-testid="sewa-sistem-card"
          className="rounded-3xl border border-line bg-card p-6 shadow-[0_20px_50px_-30px_rgba(0,42,92,0.2)] dark:border-[#134478] sm:p-10 lg:p-12"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-primary">
              Software &amp; Cloud
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-extrabold tracking-tight text-heading">
              Sewa Sistem
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[15px]">
              Berlangganan platform manajemen parkir berbasis cloud tanpa investasi server
              besar, lengkap dengan pembaruan fitur berkala dan dukungan teknis 24/7.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-11 lg:gap-6">
            {SYSTEM_RENTAL_MODULES.map((module) => {
              const Icon = module.icon;
              return (
                <article
                  key={module.id}
                  id={module.id}
                  data-testid={`system-module-${module.id}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-page p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00529C]/45 hover:shadow-[0_16px_36px_-22px_rgba(0,82,156,0.25)] dark:border-[#134478] dark:bg-[#001D3D] dark:hover:border-[#4DA8FF]/55 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF5FC] text-[#00529C] dark:bg-[#0B3969] dark:text-[#8DC9FF]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-muted tabular-nums">
                        {module.index}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-extrabold tracking-tight text-heading">
                      {module.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-primary">
                      {module.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {module.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                      {module.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13px] leading-snug text-default"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#F58220]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectModule(module.title)}
                    className="mt-7 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#00529C] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#003E78] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00529C] dark:bg-[#0076C8] dark:hover:bg-[#1E8AD6] sm:text-[13px]"
                  >
                    <span>{module.ctaLabel}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

