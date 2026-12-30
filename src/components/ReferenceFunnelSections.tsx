import {
  ArrowRight,
  Building,
  Building2,
  Camera,
  Cloud,
  Cog,
  CreditCard,
  Handshake,
  Hospital,
  Landmark,
  Repeat,
  ShoppingBag,
  Store,
  TrafficCone,
} from 'lucide-react';
import { MAIN_SOLUTIONS } from '../data/companyData';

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
      className="border-b border-line bg-page py-8 sm:py-10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-center font-display text-sm font-bold text-heading sm:text-base">
          Telah Dipercaya di 180+ Lokasi di Indonesia
        </p>

        <div className="mt-6 grid grid-cols-2 items-center justify-items-center gap-6 sm:grid-cols-4 sm:gap-8">
          {TRUST_MARKERS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex flex-col items-center gap-2 text-center"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-band text-primary">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="text-xs font-semibold text-muted">
                  {item.label}
                  <span className="hidden sm:inline"> · {item.city}</span>
                </p>
              </div>
            );
          })}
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
    title: 'Pusat Perbelanjaan / Mall',
    icon: ShoppingBag,
    tone: 'bg-[#FFF3E6] text-[#C85A08] dark:bg-[#4A2506] dark:text-[#FFB06B]',
  },
  {
    id: 'Rumah Sakit & Klinik',
    title: 'Rumah Sakit & Klinik',
    icon: Hospital,
    tone: 'bg-[#E6F1FC] text-[#00529C] dark:bg-[#003870] dark:text-[#8DC9FF]',
  },
  {
    id: 'Gedung Perkantoran',
    title: 'Gedung Perkantoran',
    icon: Building2,
    tone: 'bg-[#EDF6FF] text-[#0076C8] dark:bg-[#0A3A6E] dark:text-[#99CEFF]',
  },
  {
    id: 'Kawasan Komersial & Pasar',
    title: 'Kawasan Komersial & Pasar',
    icon: Store,
    tone: 'bg-[#E6F1FC] text-[#003E78] dark:bg-[#062C56] dark:text-[#7EC2FF]',
  },
];

export function PropertySegmentsSection({
  onSelectProperty,
}: PropertySegmentsSectionProps) {
  return (
    <section
      id="solusi"
      aria-label="Solusi untuk berbagai properti"
      className="scroll-mt-20 bg-page py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="text-center font-display text-[clamp(1.5rem,2.8vw,2rem)] font-extrabold tracking-tight text-heading">
          Solusi untuk Berbagai Properti
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {PROPERTY_SEGMENTS.map((segment) => {
            const Icon = segment.icon;
            return (
              <button
                key={segment.id}
                type="button"
                onClick={() => onSelectProperty(segment.id)}
                className="group flex flex-col items-center justify-center rounded-2xl border border-line bg-card px-5 py-7 text-center shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
              >
                <span
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-150 group-hover:scale-105 ${segment.tone}`}
                >
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-sm font-bold leading-snug text-heading sm:text-[15px]">
                  {segment.title}
                </h3>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const FEATURE_CARDS = [
  {
    id: MAIN_SOLUTIONS[2].id,
    title: 'Barrier Gate Otomatis',
    description:
      'Palang kecepatan tinggi (1,2–1,8 detik) tahan cuaca IP65 dengan sensor keselamatan anti-benturan.',
    icon: TrafficCone,
    tone: 'bg-[#FFF3E6] text-[#C85A08] dark:bg-[#4A2506] dark:text-[#FFB06B]',
  },
  {
    id: 'anpr',
    title: 'Kamera ANPR / Deteksi Plat',
    description:
      'Pencocokan foto & plat nomor otomatis (akurasi 98,5%) siang dan malam guna mencegah manipulasi tiket.',
    icon: Camera,
    tone: 'bg-[#E6F1FC] text-[#003E78] dark:bg-[#062C56] dark:text-[#7EC2FF]',
  },
  {
    id: MAIN_SOLUTIONS[0].id,
    title: 'Pembayaran Cashless & QRIS',
    description:
      'Integrasi QRIS dinamis, e-wallet nasional, dan kartu uang elektronik multi-bank dalam 2–3 detik.',
    icon: CreditCard,
    tone: 'bg-[#E6F1FC] text-[#00529C] dark:bg-[#003870] dark:text-[#8DC9FF]',
  },
  {
    id: MAIN_SOLUTIONS[3].id,
    title: 'Dashboard Real-Time & Cloud',
    description:
      'Pantau okupansi lantai, arus kendaraan, dan laporan keuangan H+1 transparan langsung dari cloud.',
    icon: Cloud,
    tone: 'bg-[#EDF6FF] text-[#0076C8] dark:bg-[#0A3A6E] dark:text-[#99CEFF]',
  },
];

export function TechnologyFeaturesSection() {
  return (
    <section
      id="fitur"
      aria-label="Teknologi dan fitur unggulan"
      className="scroll-mt-20 border-y border-line bg-band py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-[clamp(1.5rem,2.8vw,2rem)] font-extrabold tracking-tight text-heading">
            Teknologi &amp; Fitur Unggulan
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[15px]">
            Dirancang untuk menutup celah kebocoran pendapatan sekaligus mempercepat arus
            kendaraan masuk dan keluar properti Anda.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {FEATURE_CARDS.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.id}
                className="flex h-full flex-col items-center rounded-2xl border border-line bg-card px-5 py-7 text-center shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-md"
              >
                <span
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${feature.tone}`}
                >
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-[15px] font-bold leading-snug text-heading">
                  {feature.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted sm:text-[13px]">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href="#estimasi-roi"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-primary/40 bg-card px-5 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            <span>Simulasikan Potensi Pendapatan di Kalkulator ROI</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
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
    title: 'Revenue Sharing (Bagi Hasil)',
    description:
      'Investasi sistem bersama dengan skema bagi hasil transparan berbasis audit cloud real-time.',
    icon: Handshake,
    tone: 'bg-[#FFF3E6] text-[#C85A08] dark:bg-[#4A2506] dark:text-[#FFB06B]',
  },
  {
    title: 'Sistem Sewa / Rental',
    description:
      'Biaya bulanan tetap tanpa beban belanja modal besar untuk perangkat keras, software, dan perawatan.',
    icon: Repeat,
    tone: 'bg-[#EDF6FF] text-[#0076C8] dark:bg-[#0A3A6E] dark:text-[#99CEFF]',
  },
  {
    title: 'Operasional Penuh (Full Management)',
    description:
      'Pengelolaan menyeluruh mulai dari perangkat gerbang, SDM lapangan, keamanan, hingga pelaporan keuangan.',
    icon: Cog,
    tone: 'bg-[#E6F1FC] text-[#00529C] dark:bg-[#003870] dark:text-[#8DC9FF]',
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
      className="scroll-mt-20 bg-page py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="text-center font-display text-[clamp(1.5rem,2.8vw,2rem)] font-extrabold tracking-tight text-heading">
          Skema Kerja Sama
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 md:grid-cols-3 md:gap-5">
          {PARTNERSHIP_SCHEMES.map((scheme) => {
            const Icon = scheme.icon;
            return (
              <button
                key={scheme.title}
                type="button"
                onClick={() => onSelectScheme(scheme.title)}
                className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-card p-6 text-left shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
              >
                <span
                  className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${scheme.tone}`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold leading-snug text-heading group-hover:text-primary">
                    {scheme.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-[13px]">
                    {scheme.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* 4-Step Horizontal Arrow Flow directly below schemes */}
        <ol
          aria-label="Alur proses kerja sama"
          className="mt-10 flex flex-col items-center justify-center gap-3 border-t border-line pt-8 sm:flex-row sm:flex-wrap sm:gap-x-4 sm:gap-y-3"
        >
          {FLOW_STEPS.map((label, idx) => (
            <li key={label} className="flex items-center gap-3 sm:gap-4">
              <span className="font-display text-xs font-bold text-heading sm:text-sm">
                {label}
              </span>
              {idx < FLOW_STEPS.length - 1 && (
                <ArrowRight
                  className="hidden h-4 w-4 text-muted sm:block"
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
