import { AlertTriangle, CheckCircle2, Clock, TrendingDown, Users } from 'lucide-react';
import { ACHIEVEMENT_STATS } from '../data/companyData';
import { buildWhatsAppUrl } from '../utils/parkingCalculator';
import { LeadCaptureForm, type PresetLead } from './LeadCaptureForm';
import { WhatsAppIcon } from './WhatsAppIcon';

interface LeadCaptureFunnelSectionProps {
  presetLead: PresetLead | null;
}

const AGITATION_POINTS = [
  {
    icon: Clock,
    title: 'Antrean Panjang di Gerbang',
    description:
      'Transaksi tunai manual dan tiket kertas memicu kemacetan keluar-masuk saat jam sibuk properti.',
  },
  {
    icon: TrendingDown,
    title: 'Potensi Kebocoran Pendapatan',
    description:
      'Tiket hilang tanpa foto verifikasi dan selisih setoran shift menggerus pemasukan bulanan pengelola.',
  },
  {
    icon: Users,
    title: 'Komplain Tenant & Pengunjung',
    description:
      'Pembaruan akses member yang lambat menurunkan kepuasan penghuni apartemen dan penyewa gedung.',
  },
  {
    icon: AlertTriangle,
    title: 'Rekap Keuangan Terlambat',
    description:
      'Laporan manual bulanan membuat koreksi tarif dan okupansi selalu terlambat diambil.',
  },
];

const AUDIT_DELIVERABLES = [
  'Audit tata letak gerbang & bottleneck antrean di properti Anda',
  'Proyeksi pemulihan kebocoran kas serta simulasi ROI tahunan',
  'Proposal paket & demo langsung terminal QRIS / kamera ANPR',
];

export function LeadCaptureFunnelSection({
  presetLead,
}: LeadCaptureFunnelSectionProps) {
  return (
    <>
      {/* Trust Proof Strip tepat di bawah Hero Split Screen */}
      <section
        aria-label="Statistik pencapaian PT Sejahtera Aman Sejati"
        className="bg-abstract-band border-b border-line py-10 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <dl className="grid grid-cols-2 gap-8 md:grid-cols-4 md:divide-x md:divide-line">
            {ACHIEVEMENT_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col text-center md:px-5">
                <dt className="order-2 mt-1.5 text-xs font-bold uppercase tracking-[0.1em] text-heading">
                  {stat.label}
                </dt>
                <dd className="order-1 font-display text-3xl font-extrabold tracking-tight text-primary tabular-nums sm:text-4xl">
                  {stat.value}
                </dd>
                <dd className="order-3 mt-1 text-xs text-muted">{stat.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Upper Lead-Generation Funnel: Pain Diagnostic & Free Audit Deliverables (Left) -> Direct Lead Form (Right) */}
      <section
        id="masalah"
        className="bg-abstract-page scroll-mt-20 border-b border-line py-16 sm:py-20"
      >
        <div id="konsultasi-leads" className="scroll-mt-24 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Kolom Kiri: Masalah Operasional & Nilai Penawaran Lead Magnet */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                Audit Parkir &amp; Proposal Gratis
              </p>
              <h2 className="mt-2.5 text-balance font-display text-[clamp(1.85rem,3.3vw,2.55rem)] font-bold leading-tight tracking-tight text-heading">
                Hentikan Kebocoran Pendapatan &amp; Antrean Gerbang Properti Anda
              </h2>
              <p className="mt-3.5 text-pretty text-sm leading-relaxed text-muted sm:text-base">
                Jangan biarkan sistem konvensional menghambat arus kendaraan dan kas
                gedung. Tim teknis kami siap menganalisis kondisi lapangan Anda tanpa biaya.
              </p>

              <div className="mt-7 rounded-2xl border border-primary/25 bg-band/80 p-5 sm:p-6">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.1em] text-heading">
                  Yang Anda Dapatkan dari Konsultasi Gratis (Senilai Rp 3,5 Juta):
                </p>
                <ul className="mt-3.5 space-y-2.5">
                  {AUDIT_DELIVERABLES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-default">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {AGITATION_POINTS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex flex-col rounded-xl border border-line bg-card p-4 shadow-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10 text-red-600 dark:bg-red-500/20 dark:text-red-400">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-xs font-semibold text-muted tabular-nums">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="mt-3 font-sans text-sm font-bold text-heading">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Kolom Kanan: Formulir Lead Capture Prioritas */}
            <div className="lg:col-span-6">
              <div
                id="form-audit-gratis"
                data-testid="upper-lead-card"
                className="scroll-mt-24 rounded-2xl border border-primary/30 bg-card p-6 shadow-xl shadow-slate-900/5 dark:shadow-black/40 sm:p-8"
              >
                <div className="border-b border-line pb-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                    Langkah Cepat Bermitra
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold tracking-[-0.01em] text-heading sm:text-2xl">
                    Jadwalkan Survei &amp; Minta Penawaran
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">
                    Isi data properti Anda untuk menerima proposal sistem parkir digital
                    yang sesuai kapasitas gedung.
                  </p>
                </div>

                <div className="mt-5">
                  <LeadCaptureForm
                    formPrefix="top-lead"
                    presetLead={presetLead}
                    submitLabel="Dapatkan Audit & Penawaran Gratis"
                    submitTestId="upper-lead-submit-button"
                    showPropertySelector
                    compact
                  />
                </div>

                <div className="mt-5 flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs text-muted">
                    Ingin respons lebih cepat dengan konsultan lapangan?
                  </span>
                  <a
                    href={buildWhatsAppUrl(
                      'Halo PT Sejahtera Aman Sejati, saya ingin menjadwalkan audit & demo sistem parkir gratis.',
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#1FA855] bg-[#25D366] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1EBE5D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    Chat WhatsApp Sekarang
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
