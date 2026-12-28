import { AlertTriangle, Clock, TrendingDown, Users } from 'lucide-react';

const AGITATION_POINTS = [
  {
    icon: Clock,
    title: 'Antrean Panjang & Kemacetan di Gerbang',
    description:
      'Pengemudi terjebak antrean lama saat jam sibuk akibat transaksi tunai manual, tiket kertas robek, dan proses pencarian uang kembalian yang menghambat laju keluar masuk kendaraan.',
  },
  {
    icon: TrendingDown,
    title: 'Potensi Kebocoran Pendapatan & Selisih Kas',
    description:
      'Sistem konvensional rentan terhadap manipulasi tiket, tiket hilang tanpa verifikasi foto, dan selisih setoran kas per shift yang merugikan pengelola properti.',
  },
  {
    icon: Users,
    title: 'Komplain Tenant & Penghuni Apartemen',
    description:
      'Akses parkir yang lambat, antrean kartu member yang habis masa aktif, serta sulitnya pembaruan langganan memicu ketidakpuasan penghuni dan menurunkan prestise gedung.',
  },
  {
    icon: AlertTriangle,
    title: 'Laporan Keuangan Terlambat & Manual',
    description:
      'Manajemen baru mengetahui adanya selisih pendapatan atau penurunan okupansi setelah rekap bulanan selesai, membuat koreksi operasional terlambat dilakukan.',
  },
];

export function ProblemAgitationSection() {
  return (
    <section
      id="masalah"
      className="bg-abstract-page border-b border-line py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-red-600 dark:text-red-400">
            Tantangan Operasional Parkir
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(1.85rem,3.4vw,2.65rem)] font-bold leading-tight tracking-tight text-heading">
            Apakah Gedung, Mal, atau Apartemen Anda Masih Mengalami Masalah Ini?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-pretty text-base leading-relaxed text-muted">
            Pengelolaan parkir konvensional sering kali menjadi sumber inefisiensi, komplain pengunjung, dan kebocoran pendapatan yang tersembunyi.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AGITATION_POINTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group relative flex flex-col rounded-2xl border border-line bg-card p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-red-500/40 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-600 dark:bg-red-500/20 dark:text-red-400">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-bold text-muted">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-heading">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl border border-primary/30 bg-primary/5 p-6 text-center sm:p-8">
          <p className="font-display text-base font-bold text-heading sm:text-lg">
            Solusi dari PT Sejahtera Aman Sejati:
          </p>
          <p className="mx-auto mt-2 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            Ubah tantangan operasional menjadi sistem parkir digital yang cepat, transparan, dan otomatis dengan teknologi ANPR, pembayaran cashless QRIS, serta monitoring cloud real-time.
          </p>
          <div className="mt-6 flex justify-center">
            <a
              href="#layanan"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-primary-solid px-6 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-solid-hover"
            >
              Lihat Solusi &amp; Fitur Utama
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
