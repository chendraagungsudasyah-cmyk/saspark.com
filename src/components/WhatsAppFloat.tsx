import { buildWhatsAppUrl } from '../utils/parkingCalculator';
import { WhatsAppIcon } from './WhatsAppIcon';

const DEFAULT_WA_TEXT =
  'Halo PT Sejahtera Aman Sejati, saya ingin berkonsultasi mengenai sistem manajemen parkir digital untuk properti kami.';

export function WhatsAppFloat() {
  const waHref = buildWhatsAppUrl(DEFAULT_WA_TEXT);

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Konsultasi langsung melalui WhatsApp"
      title="Konsultasi via WhatsApp"
      data-testid="floating-whatsapp"
      className="fixed right-5 bottom-5 z-30 inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-2 rounded-xl border border-[#1FA855] bg-[#25D366] px-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/25 transition-colors hover:bg-[#1EBE5D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] dark:shadow-black/50 sm:right-6 sm:bottom-6 sm:px-4"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
