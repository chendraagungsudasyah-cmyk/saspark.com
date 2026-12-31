import { CONTACT_INFO, type AboutSubSection } from '../data/companyData';

interface FooterProps {
  onSelectAboutTab: (tab: AboutSubSection) => void;
}

export function Footer({ onSelectAboutTab }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#001733] pb-20 pt-10 text-blue-100 md:pb-8">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#beranda"
              className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-[-0.02em] text-white"
            >
              <img
                src="/assets/saspark-mark.png"
                alt="Logo PT Sejahtera Aman Sejati"
                width={34}
                height={34}
                className="h-8.5 w-8.5 shrink-0 object-contain"
              />
              <span>PT Sejahtera Aman Sejati</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-blue-100/80">
              Solusi manajemen dan teknologi parkir otomatis B2B berbasis IoT &amp; cloud
              untuk optimalisasi pendapatan dan keamanan properti di Indonesia.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold text-white">Navigasi</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <a href="#solusi" className="transition-colors hover:text-[#8DC9FF]">
                  Solusi Properti
                </a>
              </li>
              <li>
                <a href="#fitur" className="transition-colors hover:text-[#8DC9FF]">
                  Teknologi &amp; Fitur
                </a>
              </li>
              <li>
                <a href="#skema-kerja-sama" className="transition-colors hover:text-[#8DC9FF]">
                  Skema Kerja Sama
                </a>
              </li>
              <li>
                <a
                  href="#profil-perusahaan"
                  onClick={(event) => {
                    event.preventDefault();
                    window.history.replaceState(null, '', '#profil-perusahaan');
                    onSelectAboutTab('profil-perusahaan');
                  }}
                  className="transition-colors hover:text-[#8DC9FF]"
                >
                  Profil Perusahaan
                </a>
              </li>
              <li>
                <a
                  href="#visi-misi"
                  onClick={(event) => {
                    event.preventDefault();
                    window.history.replaceState(null, '', '#visi-misi');
                    onSelectAboutTab('visi-misi');
                  }}
                  className="transition-colors hover:text-[#8DC9FF]"
                >
                  Visi &amp; Misi
                </a>
              </li>
              <li>
                <a
                  href="#core-values"
                  onClick={(event) => {
                    event.preventDefault();
                    window.history.replaceState(null, '', '#core-values');
                    onSelectAboutTab('core-values');
                  }}
                  className="transition-colors hover:text-[#8DC9FF]"
                >
                  Core Values
                </a>
              </li>
              <li>
                <a
                  href="#direksi"
                  onClick={(event) => {
                    event.preventDefault();
                    window.history.replaceState(null, '', '#direksi');
                    onSelectAboutTab('direksi');
                  }}
                  className="transition-colors hover:text-[#8DC9FF]"
                >
                  Direksi
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(event) => {
                    event.preventDefault();
                    window.history.replaceState(null, '', '#faq');
                    onSelectAboutTab('faq');
                  }}
                  className="transition-colors hover:text-[#8DC9FF]"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold text-white">Kontak</h3>
            <address className="mt-3 not-italic">
              <ul className="space-y-2 text-sm text-slate-300">
                <li>{CONTACT_INFO.address}</li>
                <li>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="transition-colors hover:text-[#8DC9FF]"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </li>
                <li className="font-mono tabular-nums">{CONTACT_INFO.phone}</li>
                <li className="font-mono tabular-nums">{CONTACT_INFO.whatsapp}</li>
              </ul>
            </address>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-5 text-xs text-blue-200/70 sm:flex-row sm:items-center">
          <p>© 2026 PT Sejahtera Aman Sejati. Seluruh hak dilindungi.</p>
          <p>Smart Mobility &amp; Security · Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
