import { Compass, Target } from 'lucide-react';
import { ACHIEVEMENT_STATS, MEDIA_ASSETS } from '../data/companyData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <>
      <section
        id="tentang"
        className="bg-abstract-page scroll-mt-20 border-b border-line py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Tentang Kami
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.85rem,3.4vw,2.65rem)] font-bold leading-tight tracking-tight text-heading">
              Mitra Strategis Manajemen &amp; Teknologi Aplikasi Parkir
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-base leading-relaxed text-default">
                PT Sejahtera Aman Sejati adalah perusahaan pengelola dan pengembang
                teknologi aplikasi parkir yang mengutamakan keamanan transaksi,
                ketertiban arus kendaraan, serta kemudahan operasional bagi pemilik
                properti maupun pengunjung di seluruh Indonesia.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <div className="flex items-start gap-4 rounded-xl border border-line bg-card p-5 shadow-xs">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-solid text-white">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-heading">
                      Visi
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      Menjadi pemimpin solusi mobilitas dan manajemen parkir digital
                      paling tepercaya melalui inovasi aplikasi yang aman, efisien, dan
                      berkelanjutan.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl border border-line bg-card p-5 shadow-xs">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-solid text-white">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-heading">
                      Misi
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      Menghadirkan sistem parkir tanpa celah kebocoran, mempercepat
                      layanan nontunai, serta menyediakan pemantauan dan laporan
                      keuangan real-time bagi setiap mitra.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-line bg-card p-1.5 shadow-xl shadow-slate-900/5 dark:shadow-black/40 sm:p-2">
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-band">
                  <ResilientImage
                    src={MEDIA_ASSETS.portfolioTower}
                    alt="Kompleks gedung perkantoran, rumah sakit, dan pusat perbelanjaan dengan area parkir terkelola modern"
                    className="h-full w-full object-cover"
                    fallbackLabel="Portofolio Properti SAS"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Statistik pencapaian"
        className="bg-abstract-band border-b border-line py-12 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <dl className="grid grid-cols-2 gap-8 md:grid-cols-4 md:divide-x md:divide-line">
            {ACHIEVEMENT_STATS.map((stat) => (
              <div key={stat.label} className="text-center md:px-5">
                <dd className="font-display text-3xl font-extrabold tracking-tight text-primary tabular-nums sm:text-4xl lg:text-[2.75rem]">
                  {stat.value}
                </dd>
                <dt className="mt-1.5 text-xs font-bold uppercase tracking-[0.1em] text-heading">
                  {stat.label}
                </dt>
                <p className="mt-1 text-xs text-muted">{stat.detail}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
