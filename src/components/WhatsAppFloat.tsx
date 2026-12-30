import { ArrowRight } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/parkingCalculator';
import { WhatsAppIcon } from './WhatsAppIcon';

const DEFAULT_WA_TEXT =
  'Halo PT Sejahtera Aman Sejati, saya ingin menjadwalkan audit & survei gratis sistem manajemen parkir digital untuk properti kami.';

export function WhatsAppFloat() {
  const waHref = buildWhatsAppUrl(DEFAULT_WA_TEXT);

  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Konsultasi langsung melalui WhatsApp"
        title="Konsultasi via WhatsApp"
        data-testid="floating-whatsapp"
        className="fixed right-6 bottom-6 z-30 hidden min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#1FA855] bg-[#25D366] px-5 text-sm font-semibold text-white shadow-lg shadow-slate-900/25 transition-colors hover:bg-[#1EBE5D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] dark:shadow-black/50 md:inline-flex"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span>WhatsApp</span>
      </a>

      {/* Mobile Compact Sticky Conversion Bar (56px height, keeping header + bar < 15% of 844px) */}
      <div
        aria-label="Aksi cepat konsultasi"
        className="fixed inset-x-0 bottom-0 z-30 grid h-14 grid-cols-2 gap-2 border-t border-line bg-page/95 px-3 py-1.5 backdrop-blur-lg md:hidden"
      >
        <a
          href="#form-penawaran"
          className="inline-flex h-full items-center justify-center gap-1.5 rounded-full bg-primary-solid px-3 text-xs font-semibold text-white transition-colors hover:bg-primary-solid-hover"
        >
          <span>Audit Gratis</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Konsultasi cepat melalui WhatsApp"
          className="inline-flex h-full items-center justify-center gap-1.5 rounded-full border border-[#1FA855] bg-[#25D366] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#1EBE5D]"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
