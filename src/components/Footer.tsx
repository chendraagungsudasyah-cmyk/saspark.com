import { CONTACT_INFO } from '../data/companyData';

export function Footer() {
  return (
    <footer className="bg-abstract-band border-t border-line text-default">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <a
              href="#beranda"
              className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-heading"
            >
              <img
                src="/assets/saspark-mark.png"
                alt="Logo PT Sejahtera Aman Sejati"
                width={36}
                height={36}
                className="h-9 w-9 shrink-0 object-contain"
              />
              <span>PT Sejahtera Aman Sejati</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              Mitra tepercaya manajemen dan teknologi aplikasi parkir berbasis Smart
              Mobility &amp; Security untuk efisiensi operasional dan transparansi
              pendapatan properti Anda.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-bold text-heading">Navigasi</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-muted">
              <li>
                <a href="#beranda" className="transition-colors hover:text-primary">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#tentang" className="transition-colors hover:text-primary">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#layanan" className="transition-colors hover:text-primary">
                  Layanan
                </a>
              </li>
              <li>
                <a href="#alat-dan-sistem" className="transition-colors hover:text-primary">
                  Alat dan Sistem
                </a>
              </li>
              <li>
                <a href="#skema-bisnis" className="transition-colors hover:text-primary">
                  Skema Bisnis
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-bold text-heading">Informasi</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-muted">
              <li>
                <a href="#alur-kerja" className="transition-colors hover:text-primary">
                  Cara Bermitra
                </a>
              </li>
              <li>
                <a href="#estimasi-roi" className="transition-colors hover:text-primary">
                  Estimasi ROI
                </a>
              </li>
              <li>
                <a href="#klien" className="transition-colors hover:text-primary">
                  Klien &amp; Testimoni
                </a>
              </li>
              <li>
                <a href="#artikel" className="transition-colors hover:text-primary">
                  Artikel
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-primary">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#kontak" className="transition-colors hover:text-primary">
                  Kontak
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold text-heading">Info Kontak</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-muted">
              <li>{CONTACT_INFO.address}</li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="transition-colors hover:text-primary"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="font-mono tabular-nums">{CONTACT_INFO.phone}</li>
              <li className="font-mono tabular-nums">{CONTACT_INFO.whatsapp}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>© 2026 PT Sejahtera Aman Sejati. Seluruh hak dilindungi.</p>
          <p>Smart Mobility &amp; Security · Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
