import { CONTACT_INFO, type AboutSubSection } from '../data/companyData';

interface FooterProps {
  onSelectAboutTab: (tab: AboutSubSection) => void;
}

export function Footer({ onSelectAboutTab }: FooterProps) {
  return (
    <footer className="bg-band px-5 pb-6 sm:px-8 sm:pb-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-sas-slate-navy/60 bg-[#041024] px-6 pb-8 pt-12 text-slate-200 sm:px-10 sm:pt-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <a
              href="#beranda"
              className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-[-0.02em] text-white"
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
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300/90">
              Mitra tepercaya manajemen dan teknologi aplikasi parkir berbasis Smart
              Mobility &amp; Security untuk efisiensi operasional dan transparansi
              pendapatan properti Anda.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-bold tracking-wide text-white">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <a href="#beranda" className="transition-colors hover:text-cyan-300">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#tentang" className="transition-colors hover:text-cyan-300">
                  Tentang Kami
                </a>
                <ul className="mt-1.5 space-y-1.5 pl-3 text-xs text-slate-400">
                  <li>
                    <a
                      href="#visi-misi"
                      onClick={(event) => {
                        event.preventDefault();
                        window.history.replaceState(null, '', '#visi-misi');
                        onSelectAboutTab('visi-misi');
                      }}
                      className="transition-colors hover:text-cyan-300"
                    >
                      Visi &amp; Misi
                    </a>
                  </li>
                  <li>
                    <a
                      href="#team-kami"
                      onClick={(event) => {
                        event.preventDefault();
                        window.history.replaceState(null, '', '#team-kami');
                        onSelectAboutTab('team-kami');
                      }}
                      className="transition-colors hover:text-cyan-300"
                    >
                      Team Kami
                    </a>
                  </li>
                </ul>
              </li>
              <li>
                <a href="#layanan" className="transition-colors hover:text-cyan-300">
                  Layanan
                </a>
              </li>
              <li>
                <a href="#portofolio" className="transition-colors hover:text-cyan-300">
                  Portofolio
                </a>
              </li>
              <li>
                <a href="#artikel" className="transition-colors hover:text-cyan-300">
                  Artikel
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-bold tracking-wide text-white">
              Layanan Kami
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <a href="#alat-dan-sistem" className="transition-colors hover:text-cyan-300">
                  Cashless &amp; QRIS
                </a>
              </li>
              <li>
                <a href="#alat-dan-sistem" className="transition-colors hover:text-cyan-300">
                  Aplikasi Parkir Pintar
                </a>
              </li>
              <li>
                <a href="#alat-dan-sistem" className="transition-colors hover:text-cyan-300">
                  ANPR, RFID &amp; Gate
                </a>
              </li>
              <li>
                <a href="#estimasi-roi" className="transition-colors hover:text-cyan-300">
                  Kalkulator ROI
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-cyan-300">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold tracking-wide text-white">
              Alamat &amp; Kontak
            </h3>
            <address className="mt-4 not-italic">
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>{CONTACT_INFO.address}</li>
                <li>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="transition-colors hover:text-cyan-300"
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

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© 2026 PT Sejahtera Aman Sejati. Seluruh hak dilindungi.</p>
          <p>Smart Mobility &amp; Security · Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
