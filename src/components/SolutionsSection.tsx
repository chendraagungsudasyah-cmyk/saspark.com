import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Check,
  CreditCard,
  ScanLine,
  Smartphone,
} from 'lucide-react';
import { MAIN_SOLUTIONS } from '../data/companyData';
import { ResilientImage } from './ResilientImage';

interface SolutionsSectionProps {
  onRequestSolutionDemo: (solutionTitle: string) => void;
}

const SOLUTION_ICONS: Record<string, typeof CreditCard> = {
  'cashless-system': CreditCard,
  'mobile-app': Smartphone,
  'hardware-anpr': ScanLine,
  'realtime-dashboard': BarChart3,
};

export function SolutionsSection({ onRequestSolutionDemo }: SolutionsSectionProps) {
  const [activeId, setActiveId] = useState(MAIN_SOLUTIONS[0].id);
  const current =
    MAIN_SOLUTIONS.find((item) => item.id === activeId) ?? MAIN_SOLUTIONS[0];

  return (
    <section
      id="layanan"
      className="bg-abstract-page scroll-mt-20 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Layanan &amp; Solusi Utama
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(1.85rem,3.4vw,2.65rem)] font-bold leading-tight tracking-tight text-heading">
            Ekosistem Terpadu dari Gerbang hingga Laporan Keuangan
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-pretty text-base leading-relaxed text-muted">
            Pilih salah satu solusi di bawah untuk melihat spesifikasi teknis dan
            manfaat operasionalnya bagi properti Anda.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {MAIN_SOLUTIONS.map((item) => {
            const Icon = SOLUTION_ICONS[item.id] ?? CreditCard;
            const isActive = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveId(item.id)}
                className={`group flex h-full items-start gap-4 rounded-xl border p-6 text-left transition-all duration-150 ${
                  isActive
                    ? 'border-primary/70 bg-card shadow-md shadow-slate-900/5 ring-1 ring-primary/15 dark:bg-band dark:shadow-black/30'
                    : 'border-line bg-card hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm'
                }`}
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary-solid text-white shadow-xs'
                      : 'bg-primary/10 text-primary group-hover:bg-primary-solid group-hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold leading-snug text-heading">
                      {item.title}
                    </h3>
                    <span className="shrink-0 font-mono text-xs font-semibold text-primary tabular-nums">
                      {item.index}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-accent">
                    {item.categoryLabel}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {item.summary}
                  </p>
                  <p className="mt-3 text-xs font-semibold text-primary">
                    {isActive ? 'Sedang ditampilkan di bawah' : 'Lihat detail spesifikasi'}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div
          id="alat-dan-sistem"
          data-testid="solution-detail-panel"
          className="mt-7 grid scroll-mt-24 grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-line bg-card shadow-lg shadow-slate-900/5 dark:shadow-black/35 lg:grid-cols-12"
        >
          <div className="min-h-[260px] bg-band sm:min-h-[340px] lg:col-span-6">
            <ResilientImage
              src={current.image}
              alt={current.imageAlt}
              className="h-full w-full object-cover"
              fallbackLabel={current.title}
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                {current.categoryLabel}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold leading-snug tracking-tight text-heading">
                {current.title}
              </h3>
              <p className="mt-3.5 text-sm leading-relaxed text-muted sm:text-[15px]">
                {current.summary}
              </p>

              <ul className="mt-6 space-y-2.5">
                {current.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-default"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-line pt-6">
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {current.specs.map((spec) => (
                  <div key={spec.label}>
                    <dt className="text-xs text-muted">{spec.label}</dt>
                    <dd className="mt-1 font-mono text-sm font-semibold text-heading tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <button
                type="button"
                onClick={() => onRequestSolutionDemo(current.title)}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-primary-solid px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-solid-hover"
              >
                Minta Demo Solusi Ini
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
