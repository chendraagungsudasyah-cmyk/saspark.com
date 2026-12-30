import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { MAIN_SOLUTIONS } from '../data/companyData';
import { ResilientImage } from './ResilientImage';

interface SolutionsSectionProps {
  onRequestSolutionDemo: (solutionTitle: string) => void;
}

const BENTO_SPAN_CLASSES = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-7',
];

export function SolutionsSection({ onRequestSolutionDemo }: SolutionsSectionProps) {
  const [activeId, setActiveId] = useState(MAIN_SOLUTIONS[0].id);
  const current =
    MAIN_SOLUTIONS.find((item) => item.id === activeId) ?? MAIN_SOLUTIONS[0];

  return (
    <section
      id="layanan"
      className="bg-band scroll-mt-20 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-primary">Layanan Kami</p>
            <h2 className="mt-1.5 font-display text-[clamp(1.85rem,3.4vw,2.55rem)] font-bold tracking-tight text-heading">
              Ekosistem Parkir Digital Terpadu
            </h2>
          </div>
          <a
            href="#kontak"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-heading transition-colors hover:text-primary"
          >
            <span>Konsultasi Solusi</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Asymmetric 7/5 + 5/7 Bento Grid */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-12">
          {MAIN_SOLUTIONS.map((item, idx) => {
            const isActive = item.id === current.id;
            const spanClass = BENTO_SPAN_CLASSES[idx] ?? 'lg:col-span-6';
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveId(item.id)}
                className={`group relative min-h-[290px] w-full overflow-hidden rounded-3xl border bg-slate-900 text-left transition-all duration-200 sm:min-h-[320px] ${spanClass} ${
                  isActive
                    ? 'border-primary ring-2 ring-primary/40'
                    : 'border-line hover:border-primary/50'
                }`}
              >
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  width={1200}
                  height={760}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  fallbackLabel={item.title}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 via-50% to-slate-950/50"
                />
                <div className="relative flex h-full min-h-[290px] flex-col justify-between p-6 sm:min-h-[320px] sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-medium text-cyan-200 tabular-nums">
                      {item.index} · {item.categoryLabel}
                    </span>
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isActive
                          ? 'border-cyan-400 bg-cyan-400 text-slate-950'
                          : 'border-white/45 bg-slate-950/40 text-white group-hover:border-white group-hover:bg-white group-hover:text-slate-950'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="max-w-lg">
                    <h3 className="font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
                      {item.summary}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Solution Specification Bento Pair */}
        <div
          id="alat-dan-sistem"
          data-testid="solution-detail-panel"
          className="mt-4 grid scroll-mt-24 grid-cols-1 gap-4 sm:mt-5 sm:gap-5 lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between rounded-3xl border border-line bg-card p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <div>
              <p className="text-xs font-semibold text-primary">
                {current.categoryLabel} · Spesifikasi Sistem
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold leading-snug tracking-tight text-heading">
                {current.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                {current.summary}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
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

            <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6">
              <dl className="flex flex-wrap gap-x-8 gap-y-3">
                {current.specs.map((spec) => (
                  <div key={spec.label}>
                    <dt className="text-xs text-muted">{spec.label}</dt>
                    <dd className="mt-0.5 font-mono text-sm font-semibold text-heading tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <button
                type="button"
                onClick={() => onRequestSolutionDemo(current.title)}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-primary-solid px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-solid-hover"
              >
                Minta Penawaran Solusi Ini
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="min-h-[260px] overflow-hidden rounded-3xl border border-line bg-card lg:col-span-5">
            <ResilientImage
              src={current.image}
              alt={current.imageAlt}
              width={1200}
              height={900}
              className="h-full w-full object-cover"
              fallbackLabel={current.title}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
