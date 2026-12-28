import { useState } from 'react';
import { Building2, Quote } from 'lucide-react';
import {
  CLIENT_PARTNERS,
  TESTIMONIALS,
  type ClientSector,
} from '../data/companyData';

const SECTORS: ClientSector[] = [
  'Semua',
  'Mal & Ritel',
  'Perkantoran',
  'Apartemen',
  'Rumah Sakit',
];

export function ClientsAndTestimonials() {
  const [selectedSector, setSelectedSector] = useState<ClientSector>('Semua');

  const filteredTestimonials =
    selectedSector === 'Semua'
      ? TESTIMONIALS
      : TESTIMONIALS.filter((item) => item.sector === selectedSector);

  return (
    <section
      id="klien"
      className="bg-abstract-band scroll-mt-20 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Klien &amp; Testimoni
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(1.85rem,3.4vw,2.65rem)] font-bold leading-tight tracking-tight text-heading">
            Kepercayaan Pengelola Properti di Berbagai Sektor
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-pretty text-base leading-relaxed text-muted">
            Ulasan pengelola mal, perkantoran, apartemen, dan rumah sakit setelah
            beralih ke ekosistem parkir digital PT Sejahtera Aman Sejati.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CLIENT_PARTNERS.map((partner) => (
            <div
              key={partner.name}
              className="flex items-start gap-3 rounded-xl border border-line bg-card p-4 shadow-xs transition-all duration-150 hover:border-primary/45 hover:shadow-sm"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Building2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-bold text-heading">
                  {partner.name}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  {partner.sector} · {partner.city}
                </p>
                <p className="mt-1 font-mono text-xs font-medium text-accent tabular-nums">
                  {partner.capacity}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center overflow-x-auto pb-1">
          <div
            role="tablist"
            aria-label="Filter testimoni berdasarkan sektor properti"
            className="inline-flex min-w-max items-center gap-1 rounded-xl border border-line bg-card p-1.5 shadow-xs"
          >
            {SECTORS.map((sector) => {
              const isSelected = sector === selectedSector;
              return (
                <button
                  key={sector}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSector(sector)}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    isSelected
                      ? 'bg-primary-solid text-white shadow-xs'
                      : 'text-default hover:bg-band hover:text-heading'
                  }`}
                >
                  {sector}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="sas-testimonials-grid"
          className={`mt-8 grid grid-cols-1 gap-6 ${
            filteredTestimonials.length === 1
              ? 'mx-auto max-w-2xl'
              : 'md:grid-cols-2'
          }`}
        >
          {filteredTestimonials.map((item) => (
            <article
              key={item.id}
              className="flex h-full flex-col justify-between rounded-xl border border-line bg-card p-6 shadow-xs transition-colors hover:border-primary/40 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-medium text-muted">
                    <span>{item.sector}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{item.city}</span>
                  </p>
                  <Quote
                    className="h-5 w-5 shrink-0 text-primary/50"
                    aria-hidden="true"
                  />
                </div>

                <blockquote className="mt-4 text-sm leading-relaxed text-default sm:text-[15px]">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="mt-6 border-t border-line pt-4">
                <p className="text-xs font-semibold text-primary">
                  {item.outcome}
                </p>
                <p className="mt-2 font-display text-base font-bold text-heading">
                  {item.authorName}
                </p>
                <p className="text-xs text-muted">
                  {item.role} · {item.organization}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
