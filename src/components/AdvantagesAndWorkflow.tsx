import {
  Building2,
  CheckCircle2,
  Cloud,
  Headphones,
  MapPinned,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import { ADVANTAGES, MEDIA_ASSETS, WORKFLOW_STEPS } from '../data/companyData';
import { ResilientImage } from './ResilientImage';

const ADVANTAGE_ICONS = [ShieldCheck, Headphones, Cloud, Building2];
const STEP_ICONS = [MapPinned, Wrench, Users, CheckCircle2];

interface AdvantagesAndWorkflowProps {
  onRequestSurvey?: () => void;
}

export function AdvantagesAndWorkflow({ onRequestSurvey }: AdvantagesAndWorkflowProps) {
  return (
    <>
      <section
        id="keunggulan"
        className="bg-abstract-band scroll-mt-20 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                Keunggulan Utama
              </p>
              <h2 className="mt-2.5 text-balance font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-bold leading-tight tracking-tight text-heading">
                Keamanan Tinggi &amp; Keandalan di Setiap Sektor
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-muted">
                Dirancang khusus untuk menjawab tantangan pengelolaan gedung perkantoran,
                mal, rumah sakit, apartemen, hingga kawasan bandara.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
              {ADVANTAGES.map((item, idx) => {
                const Icon = ADVANTAGE_ICONS[idx] ?? ShieldCheck;
                return (
                  <article
                    key={item.index}
                    className="flex h-full flex-col justify-between rounded-xl border border-line bg-card p-6 shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-xs font-semibold text-muted tabular-nums">
                          {item.index}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-lg font-bold leading-snug text-heading">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>

                    <p className="mt-5 border-t border-line pt-3.5 font-mono text-xs font-semibold text-accent tabular-nums">
                      {item.metric}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        id="alur-kerja"
        className="bg-abstract-page scroll-mt-20 border-y border-line py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:order-1 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                Cara Bermitra
              </p>
              <h2 className="mt-2.5 text-balance font-display text-[clamp(1.85rem,3.4vw,2.65rem)] font-bold leading-tight tracking-tight text-heading">
                Empat Langkah Mudah Menuju Parkir Digital
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Pendampingan terstruktur dari survei awal hingga operasional harian dan
                pemeliharaan berkala.
              </p>

              <ol className="mt-9">
                {WORKFLOW_STEPS.map((step, index) => {
                  const Icon = STEP_ICONS[index] ?? CheckCircle2;
                  const isLast = index === WORKFLOW_STEPS.length - 1;
                  return (
                    <li key={step.step} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary/50 bg-primary/10 text-primary">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        {!isLast && (
                          <span
                            className="my-1.5 h-full w-px bg-line"
                            aria-hidden="true"
                          />
                        )}
                      </div>

                      <div className={isLast ? 'pb-0' : 'pb-7'}>
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <h3 className="font-display text-base font-bold text-heading sm:text-lg">
                            Langkah {step.step}: {step.title}
                          </h3>
                          <span className="font-mono text-xs font-medium text-accent tabular-nums">
                            {step.duration}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>

              {onRequestSurvey && (
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={onRequestSurvey}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-primary-solid px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-solid-hover"
                  >
                    Mulai Langkah 01: Jadwalkan Survei Gratis
                  </button>
                </div>
              )}
            </div>

            <div className="lg:order-2 lg:col-span-6">
              <div className="h-full rounded-2xl border border-line bg-card p-1.5 shadow-xl shadow-slate-900/5 dark:shadow-black/40 sm:p-2">
                <div className="aspect-[4/3] h-full overflow-hidden rounded-xl bg-band lg:aspect-auto">
                  <ResilientImage
                    src={MEDIA_ASSETS.dashboardOps}
                    alt="Tim operasional PT Sejahtera Aman Sejati memantau alur kendaraan dan sistem gerbang otomatis dari ruang kendali"
                    width={1200}
                    height={900}
                    className="h-full w-full object-cover"
                    fallbackLabel="Alur Kerja & Monitoring 24/7"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
