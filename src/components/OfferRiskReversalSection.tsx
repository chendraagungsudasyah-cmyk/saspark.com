import { Award, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

interface OfferRiskReversalProps {
  onSelectPackage: (packageName: string) => void;
}

const PACKAGES = [
  {
    name: 'Paket Essential',
    target: 'Gedung Perkantoran & Ruko',
    capacity: 'Kapasitas 300 – 600 Slot',
    price: 'Mulai Rp 15 Juta / Bulan',
    description: 'Solusi esensial untuk modernisasi gerbang dan pembayaran nontunai properti skala menengah.',
    features: [
      '2 Jalur Gerbang Otomatis & Barrier Gate',
      'Terminal Pembayaran QRIS & E-Wallet',
      'Dashboard Cloud Monitoring Harian',
      'Dukungan Teknis Jam Kerja & On-Call',
      'Penyetoran Pendapatan Otomatis (H+1)',
    ],
    isRecommended: false,
  },
  {
    name: 'Paket Enterprise',
    target: 'Mal, Pusat Perbelanjaan & Kompleks Luas',
    capacity: 'Kapasitas 600 – 2.500+ Slot',
    price: 'Custom Enterprise SLA',
    description: 'Sistem lengkap berkinerja tinggi dengan kamera ANPR, pembayaran multi-bank, dan dukungan operasional penuh.',
    features: [
      'Kamera ANPR Pembaca Plat Otomatis (98.5% Akurasi)',
      'Terminal Cashless Multi-Bank & RFID Jarak Jauh',
      'Aplikasi Mobile Pengunjung & Manajemen Tenant',
      'Dashboard Cloud Real-Time dengan Audit Trail',
      'Teknisi Siaga di Lokasi & Uptime SLA 99.8%',
    ],
    isRecommended: true,
  },
  {
    name: 'Paket Custom Hybrid',
    target: 'Apartemen, Rumah Sakit & Bandara',
    capacity: 'Kapasitas Fleksibel Sesuai Kebutuhan',
    price: 'Penawaran Khusus Properti',
    description: 'Integrasi kustom khusus untuk pengaturan zona khusus penghuni, pasien darurat, dan VIP.',
    features: [
      'Akses Terpadu Penghuni (RFID & QR Pass)',
      'Pengaturan Tarif Khusus & Kuota Parkir Tenant',
      'Mode Cadangan Offline (Offline Fallback)',
      'Pelatihan Staf & Manajemen Properti Penuh',
      'Manajemen Akun Khusus (Dedicated Account Manager)',
    ],
    isRecommended: false,
  },
];

const BONUSES_AND_GUARANTEES = [
  {
    icon: Award,
    title: 'Bonus Survei & Konsultasi Gratis',
    text: 'Tim teknis kami memberikan analisis tata letak dan estimasi ROI properti senilai Rp 3.500.000 tanpa biaya.',
  },
  {
    icon: Zap,
    title: 'Pelatihan Staf Tanpa Biaya',
    text: 'Pendampingan penuh untuk pengelola, bagian keuangan, dan petugas lapangan hingga mahir mengoperasikan sistem.',
  },
  {
    icon: ShieldCheck,
    title: 'Garansi Uptime SLA 99.8%',
    text: 'Sistem gerbang dilengkapi mode penyimpanan lokal terenkripsi sehingga palang tetap beroperasi normal saat jaringan terganggu.',
  },
];

export function OfferRiskReversalSection({ onSelectPackage }: OfferRiskReversalProps) {
  return (
    <section
      id="skema-bisnis"
      className="bg-abstract-band scroll-mt-20 border-t border-line py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Skema Bisnis &amp; Penawaran
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(1.85rem,3.4vw,2.65rem)] font-bold leading-tight tracking-tight text-heading">
            Pilih Paket Implementasi Sesuai Skala Properti Anda
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-pretty text-base leading-relaxed text-muted">
            Transparan, fleksibel, dan didukung garansi pemeliharaan profesional untuk memastikan operasional parkir Anda tanpa hambatan.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative flex flex-col rounded-3xl border bg-card p-6 shadow-xl transition-all duration-200 sm:p-8 ${
                pkg.isRecommended
                  ? 'border-primary shadow-primary/10 ring-2 ring-primary/30'
                  : 'border-line shadow-slate-900/5 dark:shadow-black/30'
              }`}
            >
              {pkg.isRecommended && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-primary-solid px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                  Paling Diminati Pengelola
                </span>
              )}

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {pkg.target}
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-heading">
                  {pkg.name}
                </h3>
                <p className="mt-1 text-xs font-bold text-muted">{pkg.capacity}</p>
                <p className="mt-4 font-display text-xl font-bold text-primary">
                  {pkg.price}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {pkg.description}
                </p>
              </div>

              <hr className="my-6 border-line" />

              <div className="flex-1">
                <p className="text-xs font-bold uppercase tracking-wider text-heading">
                  Fasilitas &amp; Fitur Utama:
                </p>
                <ul className="mt-4 space-y-3">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm text-default">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onSelectPackage(`Saya tertarik dengan paket ${pkg.name}. Mohon info penawaran detail.`)}
                  className={`w-full inline-flex min-h-[46px] items-center justify-center rounded-xl px-6 py-2.5 text-sm font-semibold transition-colors shadow-sm ${
                    pkg.isRecommended
                      ? 'bg-primary-solid text-white hover:bg-primary-solid-hover'
                      : 'border border-line bg-band text-heading hover:border-primary/50 hover:bg-primary/5'
                  }`}
                >
                  Pilih &amp; Konsultasikan Paket
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-line bg-card p-8 shadow-lg sm:p-10">
          <div className="mx-auto max-w-3xl text-center">
            <h3 className="font-display text-2xl font-bold text-heading">
              Komitmen &amp; Garansi Layanan PT Sejahtera Aman Sejati
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Kami memberikan perlindungan penuh dan bonus layanan bernilai tinggi agar investasi teknologi parkir Anda memberikan hasil optimal.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BONUSES_AND_GUARANTEES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col items-start rounded-2xl border border-line bg-band p-6"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-solid text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h4 className="mt-4 font-display text-base font-bold text-heading">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {item.text}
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
