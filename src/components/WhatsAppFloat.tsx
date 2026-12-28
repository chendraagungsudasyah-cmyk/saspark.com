import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/parkingCalculator';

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
      className="fixed right-5 bottom-5 z-30 inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-2 rounded-xl border border-sky-300/35 bg-primary-solid px-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition-colors hover:bg-primary-solid-hover dark:shadow-black/50 sm:right-6 sm:bottom-6 sm:px-4"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
