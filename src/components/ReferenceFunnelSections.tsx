import {
  ArrowRight,
  Building,
  Building2,
  Hospital,
  Landmark,
} from 'lucide-react';
import { MAIN_SOLUTIONS, MEDIA_ASSETS } from '../data/companyData';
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

const PROPERTY_SEGMENTS = [
  {
    id: 'Pusat Perbelanjaan / Mall',
    kicker: 'Ritel & Hiburan',
    title: 'Pusat Perbelanjaan / Mall',
    description: 'Antrean keluar cepat dengan QRIS & panduan slot LED otomatis.',
    image: MEDIA_ASSETS.mallImmersive,
    imageAlt: 'Atrium parkir bawah tanah pusat perbelanjaan modern dengan indikator lampu biru otomatis',
  },
  {
    id: 'Rumah Sakit & Klinik',
    kicker: 'Layanan Kesehatan',
    title: 'Rumah Sakit & Klinik',
    description: 'Jalur prioritas pasien tetap tertib & bebas hambatan 24 jam.',
    image: MEDIA_ASSETS.hospitalImmersive,
    imageAlt: 'Pintu masuk parkir rumah sakit modern dengan kanopi penerangan biru dan palang otomatis',
  },
  {
    id: 'Gedung Perkantoran',
    kicker: 'Korporasi & Menara',
    title: 'Gedung Perkantoran',
    description: 'Akses member RFID & audit laporan keuangan tenant real-time.',
    image: MEDIA_ASSETS.portfolioTower,
    imageAlt: 'Kompleks gedung perkantoran modern dengan pengelolaan area parkir digital terintegrasi',
  },
  {
    id: 'Kawasan Komersial & Pasar',
    kicker: 'Distrik Bisnis Terbuka',
    title: 'Kawasan Komersial & Pasar',
    description: 'Sistem ticketless tahan cuaca untuk perputaran kendaraan tinggi.',
    image: MEDIA_ASSETS.commercialImmersive,
    imageAlt: 'Kawasan ritel komersial dan area parkir terbuka modern dengan gerbang tiket otomatis saat senja',
  },
];

export function PropertySegmentsSection({
  onSelectProperty,
}: PropertySegmentsSectionProps) {
  return (
    <section
      id="solusi"
      aria-label="Solusi untuk berbagai properti"
      className="scroll-mt-20 bg-[#001733]"
    >
      <div className="bg-page py-12 sm:py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-5 sm:flex-row sm:items-end sm:px-8">
          <div>
            <p className="text-xs font-bold text-primary">Target Properti B2B</p>
            <h2 className="mt-1.5 text-balance font-display text-[clamp(1.65rem,3vw,2.35rem)] font-extrabold tracking-tight text-heading">
              Solusi untuk Berbagai Properti
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Pilih tipe properti Anda untuk langsung mengisi formulir estimasi pendapatan dan jadwal survei lokasi gratis.
          </p>
        </div>
      </div>

      {/* Full-bleed edge-to-edge 4-panel architectural photo mosaic */}
      <div className="grid grid-cols-1 gap-px bg-[#001733] sm:grid-cols-2 lg:grid-cols-4">
        {PROPERTY_SEGMENTS.map((segment) => (
          <button
            key={segment.id}
            type="button"
            onClick={() => onSelectProperty(segment.id)}
            className="group relative flex min-h-[340px] w-full flex-col justify-end overflow-hidden bg-[#001C3E] text-left focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#F58220] sm:min-h-[420px] lg:min-h-[500px]"
          >
            <ResilientImage
              src={segment.image}
              alt={segment.imageAlt}
              width={960}
              height={720}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              fallbackLabel={segment.title}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#00142E]/95 via-[#00224A]/55 via-45% to-[#001733]/15 transition-opacity duration-300 group-hover:via-[#002B5C]/45"
            />
            <div className="relative p-6 sm:p-7 lg:p-8">
              <p className="text-xs font-semibold text-[#8DC9FF]">{segment.kicker}</p>
              <h3 className="mt-1.5 font-display text-xl font-extrabold leading-snug text-white">
                {segment.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-blue-100/90 sm:text-sm">
                {segment.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#FFAF66] transition-transform duration-200 group-hover:translate-x-1">
                <span>Pilih Segmen Ini</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </button>
        ))}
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
    spec: 'Akurasi 98,5% · Siang & Malam',
    description:
      'Pencocokan foto dan plat nomor otomatis guna menutup celah pertukaran maupun manipulasi tiket.',
    image: MEDIA_ASSETS.hardwareAnpr,
    imageAlt: 'Kamera pembaca plat nomor otomatis ANPR terintegrasi dengan barrier gate',
  },
  {
    id: MAIN_SOLUTIONS[0].id,
    index: '03',
    title: 'Pembayaran Cashless & QRIS',
    spec: '2–3 detik · Multi-Bank & e-Wallet',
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
      className="scroll-mt-20 bg-[#001733]"
    >
      <div className="bg-band py-12 sm:py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-end sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold text-primary">Teknologi &amp; Transparansi</p>
            <h2 className="mt-1.5 font-display text-[clamp(1.65rem,3vw,2.35rem)] font-extrabold tracking-tight text-heading">
              Teknologi &amp; Fitur Unggulan
            </h2>
          </div>
          <a
            href="#estimasi-roi"
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-lg bg-[#00529C] px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-[#003E78] dark:bg-[#4DA8FF] dark:text-[#001C3E] dark:hover:bg-[#7EC2FF]"
          >
            <span>Simulasi Kalkulator ROI</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Full-bleed edge-to-edge 2x2 photographic technology showcase */}
      <div className="grid grid-cols-1 gap-px bg-[#001733] md:grid-cols-2">
        {FEATURE_CARDS.map((feature) => (
          <article
            key={feature.id}
            className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden bg-[#001C3E] sm:min-h-[360px] lg:min-h-[410px]"
          >
            <ResilientImage
              src={feature.image}
              alt={feature.imageAlt}
              width={1280}
              height={720}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              fallbackLabel={feature.title}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#00142E]/95 via-[#00224A]/55 via-50% to-[#001733]/20"
            />
            <div className="relative flex flex-col gap-2 p-6 sm:p-8 lg:p-10">
              <p className="font-mono text-xs font-medium text-[#8DC9FF] tabular-nums">
                {feature.index} · {feature.spec}
              </p>
              <h3 className="font-display text-2xl font-extrabold leading-tight text-white lg:text-[1.75rem]">
                {feature.title}
              </h3>
              <p className="max-w-lg text-sm leading-relaxed text-blue-100/90">
                {feature.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

interface PartnershipSchemesSectionProps {
  onSelectScheme: (schemeName: string) => void;
}

const PARTNERSHIP_SCHEMES = [
  {
    index: '01',
    title: 'Revenue Sharing (Bagi Hasil)',
    description:
      'Investasi sistem bersama dengan skema bagi hasil transparan berbasis audit cloud real-time.',
  },
  {
    index: '02',
    title: 'Sistem Sewa / Rental',
    description:
      'Biaya bulanan tetap tanpa beban belanja modal besar untuk perangkat keras, software, dan perawatan.',
  },
  {
    index: '03',
    title: 'Operasional Penuh (Full Management)',
    description:
      'Pengelolaan menyeluruh mulai dari perangkat gerbang, SDM lapangan, keamanan, hingga pelaporan keuangan.',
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
      aria-label="Skema kerja sama dan alur kemitraan"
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
            Skema Kerja Sama
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-blue-100/90 sm:text-base">
            Sesuaikan struktur kemitraan dengan target arus kas dan operasional gedung Anda.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
          {PARTNERSHIP_SCHEMES.map((scheme) => (
            <button
              key={scheme.title}
              type="button"
              onClick={() => onSelectScheme(scheme.title)}
              className="group flex h-full flex-col justify-between rounded-2xl border border-white/20 bg-[#001C3E]/55 p-6 text-left backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-[#FFAF66]/70 hover:bg-[#002855]/75 sm:p-7"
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
                <span>Konsultasikan Skema Ini</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}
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
