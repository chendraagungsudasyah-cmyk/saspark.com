import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileBarChart2,
  MapPinned,
  TrendingDown,
  Users,
  Wrench,
} from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/companyData';

const PAIN_OUTCOMES = [
  {
    index: '01',
    icon: Clock,
    problem: 'Antrean panjang di gerbang',
    impact: 'Pengunjung kesal & arus kendaraan macet saat jam sibuk karena pembayaran tunai.',
    outcome: 'QRIS & e-wallet memangkas waktu keluar hingga 44% (2–3 detik).',
  },
  {
    index: '02',
    icon: TrendingDown,
    problem: 'Potensi kebocoran pendapatan',
    impact: 'Tiket manual hilang dan selisih setoran shift menggerus pemasukan bulanan.',
    outcome: 'Pencocokan foto kendaraan & settlement otomatis H+1 ke rekening mitra.',
  },
  {
    index: '03',
    icon: Users,
    problem: 'Komplain penghuni & tenant',
    impact: 'Perpanjangan akses member lambat sehingga membebani kantor pengelola.',
    outcome: 'Akses RFID jarak jauh dan perpanjangan mandiri lewat aplikasi mobile.',
  },
  {
    index: '04',
    icon: FileBarChart2,
    problem: 'Laporan keuangan terlambat',
    impact: 'Rekap bulanan manual memperlambat evaluasi tarif dan okupansi area.',
    outcome: 'Dashboard cloud real-time dengan jejak audit siap ekspor kapan saja.',
  },
];

const STEP_ICONS = [MapPinned, Wrench, Users, CheckCircle2];

export function PainToOutcomeSection() {
  return (
    <section
      id="keunggulan"
      aria-label="Masalah operasional parkir dan solusi PT Sejahtera Aman Sejati"
      className="bg-band scroll-mt-20 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-primary">
              Mengapa Properti Beralih ke Kami
            </p>
            <h2 className="mt-1.5 text-balance font-display text-[clamp(1.85rem,3.4vw,2.5rem)] font-bold leading-tight tracking-tight text-heading">
              Hentikan Kebocoran &amp; Hambatan Parkir Manual
            </h2>
          </div>
          <a
            href="#estimasi-roi"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-primary-solid px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-solid-hover"
          >
            <span>Hitung Kerugian Anda</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {PAIN_OUTCOMES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.index}
                className="flex h-full flex-col justify-between rounded-3xl border border-line bg-card p-6 transition-colors hover:border-primary/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-muted tabular-nums">
                      {item.index}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-base font-bold leading-snug text-heading sm:text-lg">
                    {item.problem}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                    {item.impact}
                  </p>
                </div>

                <div className="mt-5 border-t border-line pt-4">
                  <p className="text-xs font-semibold text-primary">Hasil bersama SAS</p>
                  <p className="mt-1 text-xs font-medium leading-relaxed text-default sm:text-[13px]">
                    {item.outcome}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface WorkflowSectionProps {
  onRequestSurvey: () => void;
}

export function WorkflowSection({ onRequestSurvey }: WorkflowSectionProps) {
  return (
    <section
      id="alur-kerja"
      aria-label="Tahapan implementasi parkir digital"
      className="bg-band scroll-mt-20 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-primary">Cara Bermitra</p>
            <h2 className="mt-1.5 text-balance font-display text-[clamp(1.85rem,3.4vw,2.5rem)] font-bold leading-tight tracking-tight text-heading">
              Go-Live Terukur dalam 4 Langkah Ringkas
            </h2>
          </div>
          <button
            type="button"
            onClick={onRequestSurvey}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary-solid px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-solid-hover"
          >
            <span>Mulai Survei Gratis</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ol className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[index] ?? CheckCircle2;
            return (
              <li
                key={step.step}
                className="flex h-full flex-col justify-between rounded-3xl border border-line bg-card p-6 transition-colors hover:border-primary/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-muted tabular-nums">
                      Langkah {step.step}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold leading-snug text-heading">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                    {step.description}
                  </p>
                </div>

                <p className="mt-5 border-t border-line pt-3.5 font-mono text-xs font-semibold text-primary tabular-nums">
                  {step.duration}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
