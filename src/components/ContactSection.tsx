import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { CONTACT_INFO, MEDIA_ASSETS } from '../data/companyData';
import { ResilientImage } from './ResilientImage';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  buildWhatsAppUrl,
  DEMO_FIELD_LIMITS,
  generateSasReference,
  isValidEmailOrPhone,
  type DemoRequestSource,
} from '../utils/parkingCalculator';
import { WhatsAppIcon } from './WhatsAppIcon';

export interface PresetLead {
  message: string;
  slotInfo?: string;
  source?: DemoRequestSource;
  nonce: number;
}

interface ContactSectionProps {
  presetLead: PresetLead | null;
}

export function ContactSection({ presetLead }: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [company, setCompany] = useState('');
  const [slotInfo, setSlotInfo] = useState('Survei Lokasi Gratis');
  const [message, setMessage] = useState('');
  const [leadSource, setLeadSource] = useState<DemoRequestSource>('contact_form');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{
    referenceCode: string;
    waUrl: string;
    company: string;
  } | null>(null);

  useEffect(() => {
    if (!presetLead) return;
    if (presetLead.slotInfo) setSlotInfo(presetLead.slotInfo);
    if (presetLead.message) setMessage(presetLead.message);
    setLeadSource(presetLead.source ?? 'contact_form');
    setSubmitted(null);
    setError(null);
  }, [presetLead]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const cleanName = fullName.trim();
    const cleanContact = whatsapp.trim();
    const cleanCompany = company.trim();

    if (cleanName.length < DEMO_FIELD_LIMITS.fullName.min) {
      setError('Mohon masukkan nama lengkap Anda (minimal 2 karakter).');
      document.getElementById('closing-fullName')?.focus();
      return;
    }
    if (!isValidEmailOrPhone(cleanContact)) {
      setError('Mohon masukkan nomor WhatsApp atau email yang valid.');
      document.getElementById('closing-whatsapp')?.focus();
      return;
    }
    if (cleanCompany.length < DEMO_FIELD_LIMITS.company.min) {
      setError('Mohon masukkan nama properti atau perusahaan Anda.');
      document.getElementById('closing-company')?.focus();
      return;
    }

    setError(null);
    const now = Date.now();
    const referenceCode = generateSasReference(now);
    const requestId = `${referenceCode}-${now}`;
    const docPath = `demo_requests/${requestId}`;
    const finalSlotInfo = (slotInfo.trim() || 'Survei Lokasi Gratis').slice(
      0,
      DEMO_FIELD_LIMITS.slotInfo.max,
    );
    const finalMessage = (
      message.trim() ||
      `Permintaan survei lokasi & konsultasi gratis untuk ${cleanCompany}.`
    ).slice(0, DEMO_FIELD_LIMITS.message.max);

    const waText = [
      'Halo PT Sejahtera Aman Sejati, saya ingin mengoptimalkan lahan parkir properti kami.',
      `Kode Referensi: ${referenceCode}`,
      `Nama: ${cleanName}`,
      `Properti/Perusahaan: ${cleanCompany}`,
      `Kontak: ${cleanContact}`,
      finalMessage,
    ].join('\n');
    const waUrl = buildWhatsAppUrl(waText);

    setIsSubmitting(true);
    try {
      await setDoc(doc(db, 'demo_requests', requestId), {
        fullName: cleanName,
        company: cleanCompany,
        contact: cleanContact,
        slotInfo: finalSlotInfo,
        message: finalMessage,
        referenceCode,
        status: 'new',
        source: leadSource,
        createdAt: serverTimestamp(),
      });

      setSubmitted({ referenceCode, waUrl, company: cleanCompany });
      setFullName('');
      setWhatsapp('');
      setCompany('');
      setMessage('');
      setSlotInfo('Survei Lokasi Gratis');
      setLeadSource('contact_form');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, docPath);
      } catch {
        // Show graceful fallback below
      }
      setError(
        'Permintaan belum berhasil tersimpan otomatis. Silakan hubungi tim kami langsung melalui tombol WhatsApp di bawah.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="kontak"
      aria-label="Ajakan penutup dan formulir survei gratis"
      className="relative scroll-mt-20 overflow-hidden bg-[#001C3E] py-16 text-white sm:py-20 lg:py-24"
    >
      <ResilientImage
        src={MEDIA_ASSETS.partnershipSkyline}
        alt=""
        width={1200}
        height={900}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        fallbackLabel="Kontak PT Sejahtera Aman Sejati"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#001733]/92 via-[#002D62]/84 to-[#004A8F]/74"
      />
      <div
        id="form-penawaran"
        className="relative mx-auto max-w-7xl scroll-mt-24 px-5 sm:px-8"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold text-[#FFAF66]">Konsultasi &amp; Survei Gratis</p>
            <h2 className="mt-2 text-balance font-display text-[clamp(1.85rem,3.2vw,2.55rem)] font-extrabold leading-[1.12] tracking-tight text-white">
              Siap Mengoptimalkan
              <br />
              Lahan Parkir Anda?
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-blue-100/95 sm:text-[15px]">
              Dapatkan survei lokasi, pemetaan gerbang otomatis, dan estimasi pendapatan
              gratis untuk Mall, Rumah Sakit, Kantor, maupun Kawasan Komersial.
            </p>
            <address className="mt-6 space-y-1 text-xs not-italic text-blue-100/85">
              <p>{CONTACT_INFO.address}</p>
              <p className="font-mono text-white tabular-nums">
                {CONTACT_INFO.phone} · {CONTACT_INFO.email}
              </p>
            </address>
          </div>

          {/* Right Compact Frosted White Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/30 bg-card/95 p-5 text-default shadow-2xl shadow-[#00122A]/50 backdrop-blur-xl dark:border-[#4DA8FF]/25 dark:bg-[#001C3E]/90 sm:p-7">
              {submitted && (
                <div
                  role="status"
                  data-testid="contact-success-panel"
                  className="mb-4 rounded-xl border border-emerald-500/35 bg-emerald-50 p-4 text-xs text-default dark:bg-emerald-950/40"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-heading">
                        Permintaan tersimpan ({submitted.referenceCode})
                      </p>
                      <p className="mt-0.5 text-muted">
                        Data {submitted.company} sudah kami terima. Klik di bawah untuk
                        mempercepat jadwal survei via WhatsApp.
                      </p>
                      <a
                        href={submitted.waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1EBE5D]"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>Lanjut ke WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="mb-4 flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 p-3.5 text-xs text-default dark:border-red-500/40 dark:bg-red-950/40"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              {message && !submitted && (
                <p className="mb-3 rounded-lg border border-primary/25 bg-primary/5 px-3 py-2 text-xs text-default">
                  Topik terpilih: <span className="font-medium">{message}</span>
                </p>
              )}

              <form onSubmit={handleSubmit} noValidate aria-busy={isSubmitting} className="space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="closing-fullName" className="sr-only">
                      Nama Lengkap
                    </label>
                    <input
                      id="closing-fullName"
                      type="text"
                      autoComplete="name"
                      disabled={isSubmitting}
                      maxLength={DEMO_FIELD_LIMITS.fullName.max}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Nama Lengkap"
                      className="min-h-[44px] w-full rounded-lg border border-line bg-page px-3.5 text-sm text-default placeholder:text-muted/85 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
                    />
                  </div>
                  <div>
                    <label htmlFor="closing-whatsapp" className="sr-only">
                      Nomor WhatsApp
                    </label>
                    <input
                      id="closing-whatsapp"
                      type="text"
                      autoComplete="tel"
                      disabled={isSubmitting}
                      maxLength={DEMO_FIELD_LIMITS.contact.max}
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="Nomor WhatsApp"
                      className="min-h-[44px] w-full rounded-lg border border-line bg-page px-3.5 text-sm text-default placeholder:text-muted/85 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="closing-company" className="sr-only">
                    Nama Properti / Perusahaan
                  </label>
                  <input
                    id="closing-company"
                    type="text"
                    autoComplete="organization"
                    disabled={isSubmitting}
                    maxLength={DEMO_FIELD_LIMITS.company.max}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Nama Properti / Perusahaan"
                    className="min-h-[44px] w-full rounded-lg border border-line bg-page px-3.5 text-sm text-default placeholder:text-muted/85 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  data-testid="contact-submit-button"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-[#1FA855] bg-[#25D366] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1EBE5D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] disabled:cursor-not-allowed disabled:opacity-75"
                >
                  {isSubmitting ? (
                    <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  )}
                  <span>{isSubmitting ? 'Menyimpan...' : 'Hubungi via WhatsApp'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
