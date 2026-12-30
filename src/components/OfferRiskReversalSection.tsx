import { ArrowRight, Award, Check, ShieldCheck, Zap } from 'lucide-react';

interface OfferRiskReversalProps {
  onSelectPackage: (packageName: string) => void;
}

const PACKAGES = [
  {
    name: 'Paket Essential',
    target: 'Gedung Perkantoran & Ruko',
    capacity: '300 – 600 Slot',
    price: 'Mulai Rp 15 Juta / Bulan',
    description:
      'Modernisasi gerbang dan pembayaran nontunai untuk properti skala menengah.',
    features: [
      '2 jalur gerbang otomatis & barrier gate',
      'Terminal pembayaran QRIS & e-wallet',
      'Dashboard cloud monitoring harian',
      'Dukungan teknis jam kerja & on-call',
      'Settlement pendapatan otomatis H+1',
    ],
    isRecommended: false,
  },
  {
    name: 'Paket Enterprise',
    target: 'Mal & Kompleks Luas',
    capacity: '600 – 2.500+ Slot',
    price: 'Custom Enterprise SLA',
    description:
      'Sistem penuh berkinerja tinggi dengan kamera ANPR, multi-bank cashless, dan teknisi siaga.',
    features: [
      'Kamera ANPR pembaca plat (akurasi 98,5%)',
      'Terminal cashless multi-bank & RFID',
      'Aplikasi mobile pengunjung & tenant',
      'Dashboard real-time dengan jejak audit',
      'Teknisi siaga di lokasi & uptime SLA 99,8%',
    ],
    isRecommended: true,
  },
  {
    name: 'Paket Custom Hybrid',
    target: 'Apartemen, Rumah Sakit & Bandara',
    capacity: 'Kapasitas Fleksibel',
    price: 'Penawaran Khusus Properti',
    description:
      'Integrasi khusus zona penghuni, jalur prioritas darurat, serta manajemen kuota VIP.',
    features: [
      'Akses terpadu penghuni (RFID & QR Pass)',
      'Tarif khusus & kuota parkir tenant',
      'Mode cadangan offline terenkripsi',
      'Pelatihan staf & pengelola lapangan',
      'Dedicated account manager',
    ],
    isRecommended: false,
  },
];

const BONUSES_AND_GUARANTEES = [
  {
    icon: Award,
    title: 'Survei & Audit Lokasi Gratis',
    text: 'Analisis alur gerbang dan proyeksi ROI properti senilai Rp 3.500.000 tanpa biaya awal.',
  },
  {
    icon: Zap,
    title: 'Pelatihan Staf Tanpa Biaya',
    text: 'Pendampingan menyeluruh bagi manajemen, keuangan, dan petugas gerbang hingga siap go-live.',
  },
  {
    icon: ShieldCheck,
    title: 'Garansi Uptime SLA 99,8%',
    text: 'Mode penyimpanan lokal offline memastikan palang tetap beroperasi normal saat koneksi terganggu.',
  },
];

export function OfferRiskReversalSection({ onSelectPackage }: OfferRiskReversalProps) {
  return (
    <section
      id="skema-bisnis"
      aria-label="Skema bisnis dan garansi layanan"
      className="bg-band scroll-mt-20 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-primary">
              Skema Bisnis &amp; Penawaran
            </p>
            <h2 className="mt-1.5 text-balance font-display text-[clamp(1.85rem,3.4vw,2.55rem)] font-bold leading-tight tracking-tight text-heading">
              Pilih Skema Sesuai Skala Properti Anda
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-muted sm:text-sm">
            Fleksibel untuk skema sewa kelola, bagi hasil, maupun investasi perangkat
            keras dengan jaminan pemeliharaan penuh.
          </p>
        </div>

        {/* 3-Card Bento Pricing Row with Dark Navy Focal Center Tile */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-3 lg:items-stretch">
          {PACKAGES.map((pkg) => {
            const featured = pkg.isRecommended;
            return (
              <article
                key={pkg.name}
                className={`relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border p-6 sm:p-8 ${
                  featured
                    ? 'border-sas-slate-navy/60 bg-gradient-to-br from-[#061224] via-[#0B1E3B] to-[#112C54] text-white'
                    : 'border-line bg-card text-default'
                }`}
              >
                {featured && (
                  <div
                    aria-hidden="true"
                    className="bg-navy-grid pointer-events-none absolute inset-0 opacity-45"
                  />
                )}

                <div className="relative">
                  <p
                    className={`text-xs font-semibold ${
                      featured ? 'text-cyan-300' : 'text-primary'
                    }`}
                  >
                    {featured
                      ? 'Rekomendasi Utama · Paling Banyak Dipilih'
                      : pkg.target}
                  </p>
                  <h3
                    className={`mt-2 font-display text-2xl font-bold tracking-tight ${
                      featured ? 'text-white' : 'text-heading'
                    }`}
                  >
                    {pkg.name}
                  </h3>
                  <p
                    className={`mt-1 font-mono text-xs font-medium tabular-nums ${
                      featured ? 'text-slate-300' : 'text-muted'
                    }`}
                  >
                    {pkg.capacity}
                    {featured ? ` · ${pkg.target}` : ''}
                  </p>

                  <p
                    className={`mt-5 font-display text-xl font-extrabold tracking-tight tabular-nums ${
                      featured ? 'text-cyan-300' : 'text-primary'
                    }`}
                  >
                    {pkg.price}
                  </p>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      featured ? 'text-slate-200' : 'text-muted'
                    }`}
                  >
                    {pkg.description}
                  </p>

                  <ul
                    className={`mt-6 space-y-3 border-t pt-6 ${
                      featured ? 'border-white/15' : 'border-line'
                    }`}
                  >
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2.5 text-sm ${
                          featured ? 'text-slate-100' : 'text-default'
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            featured ? 'text-cyan-300' : 'text-primary'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative mt-8">
                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg.name)}
                    className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors ${
                      featured
                        ? 'bg-cyan-400 text-slate-950 hover:bg-cyan-300'
                        : 'bg-primary-solid text-white hover:bg-primary-solid-hover'
                    }`}
                  >
                    <span>Minta Penawaran {pkg.name.replace('Paket ', '')}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* 3-Tile Risk-Reversal Guarantee Bento Row */}
        <div
          aria-label="Jaminan tanpa risiko"
          className="mt-4 grid grid-cols-1 gap-4 sm:mt-5 sm:gap-5 md:grid-cols-3"
        >
          {BONUSES_AND_GUARANTEES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-3xl border border-line bg-card p-6"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-heading sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-[13px]">
                    {item.text}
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
