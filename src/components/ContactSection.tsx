import { Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/companyData';
import { buildWhatsAppUrl } from '../utils/parkingCalculator';
import { LeadCaptureForm, type PresetLead } from './LeadCaptureForm';
import { WhatsAppIcon } from './WhatsAppIcon';

export type { PresetLead };

interface ContactSectionProps {
  presetLead: PresetLead | null;
}

export function ContactSection({ presetLead }: ContactSectionProps) {
  return (
    <section
      id="kontak"
      aria-label="Formulir kontak dan penjadwalan demo"
      className="bg-band scroll-mt-20 pb-12 pt-10 sm:pb-16 sm:pt-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Asymmetric Contact Bento Pair */}
        <div
          id="form-penawaran"
          className="scroll-mt-24 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12"
        >
          {/* Left Bright Sky-Cyan CTA Bento Tile */}
          <div className="flex flex-col justify-between rounded-3xl border border-cyan-200/80 bg-gradient-to-br from-[#A6E9FF] via-[#7DD8FA] to-[#56C2F0] p-7 text-[#07152B] sm:p-9 lg:col-span-5">
            <div>
              <p className="text-xs font-bold text-[#053564]">
                Tetap Terhubung dengan Kami
              </p>
              <h2 className="mt-2.5 text-balance font-display text-[clamp(1.75rem,3vw,2.35rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#07152B]">
                Jadwalkan Demo &amp; Konsultasi Gratis
              </h2>
              <p className="mt-3.5 text-pretty text-sm leading-relaxed text-[#0C2A4A] sm:text-[15px]">
                Dapatkan pemetaan teknis area parkir, integrasi pembayaran cashless QRIS,
                serta proposal penawaran langsung dari tim PT Sejahtera Aman Sejati.
              </p>

              <address className="mt-8 space-y-4 border-t border-[#07152B]/15 pt-6 not-italic">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#07152B]/10 text-[#07152B]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-medium leading-relaxed text-[#0C2A4A] sm:text-sm">
                    {CONTACT_INFO.address}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#07152B]/10 text-[#07152B]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-xs font-semibold text-[#07152B] hover:underline sm:text-sm"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#07152B]/10 text-[#07152B]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="font-mono text-xs font-semibold text-[#07152B] tabular-nums sm:text-sm">
                    {CONTACT_INFO.phone}
                  </p>
                </div>
              </address>
            </div>

            <div className="mt-8 border-t border-[#07152B]/15 pt-6">
              <a
                href={buildWhatsAppUrl(
                  'Halo PT Sejahtera Aman Sejati, saya ingin menjadwalkan demo dan konsultasi sistem parkir.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#1FA855] bg-[#25D366] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1EBE5D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                Chat Langsung via WhatsApp
              </a>
              <p className="mt-3 text-xs font-medium text-[#0C2A4A]">
                {CONTACT_INFO.hours}
              </p>
            </div>
          </div>

          {/* Right Form Bento Tile */}
          <div className="rounded-3xl border border-line bg-card p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <div>
              <h3 className="font-display text-xl font-bold tracking-tight text-heading sm:text-2xl">
                Formulir Permintaan Demo &amp; Survei Lokasi
              </h3>
              <p className="mt-1.5 text-sm text-muted">
                Lengkapi data properti Anda untuk memperoleh jadwal survei serta proposal teknis gratis.
              </p>
            </div>

            <div className="mt-6">
              <LeadCaptureForm
                formPrefix="sas"
                presetLead={presetLead}
                submitLabel="Kirim Permintaan Demo"
                submitTestId="contact-submit-button"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
