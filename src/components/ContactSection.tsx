import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { CONTACT_INFO } from '../data/companyData';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  buildWhatsAppUrl,
  DEMO_FIELD_LIMITS,
  generateSasReference,
  validateDemoRequest,
  type DemoFormErrors,
  type DemoRequestForm,
  type DemoRequestSource,
} from '../utils/parkingCalculator';

export interface PresetLead {
  message: string;
  slotInfo?: string;
  source?: DemoRequestSource;
  nonce: number;
}

interface SubmittedRecord extends DemoRequestForm {
  referenceCode: string;
  source: DemoRequestSource;
}

interface ContactSectionProps {
  presetLead: PresetLead | null;
}

const EMPTY_FORM: DemoRequestForm = {
  fullName: '',
  company: '',
  contact: '',
  slotInfo: '',
  message: '',
};

function formatWhatsAppFollowUp(record: SubmittedRecord): string {
  const lines = [
    `Halo PT Sejahtera Aman Sejati, saya baru mengirim permintaan demo melalui website.`,
    `Kode Referensi: ${record.referenceCode}`,
    `Nama: ${record.fullName}`,
    `Perusahaan/Properti: ${record.company}`,
    `Kontak: ${record.contact}`,
    `Slot/Lokasi: ${record.slotInfo}`,
  ];
  if (record.message) {
    lines.push(`Kebutuhan: ${record.message}`);
  }
  return lines.join('\n');
}

function formatWhatsAppFallback(form: DemoRequestForm): string {
  const lines = [
    `Halo PT Sejahtera Aman Sejati, saya ingin mengajukan permintaan demo & penawaran.`,
  ];
  if (form.fullName.trim()) lines.push(`Nama: ${form.fullName.trim()}`);
  if (form.company.trim()) lines.push(`Perusahaan/Properti: ${form.company.trim()}`);
  if (form.contact.trim()) lines.push(`Kontak: ${form.contact.trim()}`);
  if (form.slotInfo.trim()) lines.push(`Slot/Lokasi: ${form.slotInfo.trim()}`);
  if (form.message.trim()) lines.push(`Kebutuhan: ${form.message.trim()}`);
  return lines.join('\n');
}

export function ContactSection({ presetLead }: ContactSectionProps) {
  const [form, setForm] = useState<DemoRequestForm>(EMPTY_FORM);
  const [leadSource, setLeadSource] = useState<DemoRequestSource>('contact_form');
  const [errors, setErrors] = useState<DemoFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedRecord | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!presetLead) return;
    setForm((prev) => ({
      ...prev,
      slotInfo: presetLead.slotInfo !== undefined ? presetLead.slotInfo : prev.slotInfo,
      message: presetLead.message || prev.message,
    }));
    setLeadSource(presetLead.source ?? 'contact_form');
    setSubmitted(null);
    setSubmitError(null);
    setErrors({});
  }, [presetLead]);

  const updateField = (field: keyof DemoRequestForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const trimmed: DemoRequestForm = {
      fullName: form.fullName.trim(),
      company: form.company.trim(),
      contact: form.contact.trim(),
      slotInfo: form.slotInfo.trim(),
      message: form.message.trim(),
    };

    const nextErrors = validateDemoRequest(trimmed);
    setErrors(nextErrors);
    setSubmitError(null);

    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0] as keyof DemoRequestForm;
      const target = document.getElementById(`sas-${firstKey}`);
      target?.focus();
      return;
    }

    const now = Date.now();
    const referenceCode = generateSasReference(now);
    const requestId = `${referenceCode}-${now}`;
    const docPath = `demo_requests/${requestId}`;

    setIsSubmitting(true);
    try {
      await setDoc(doc(db, 'demo_requests', requestId), {
        fullName: trimmed.fullName,
        company: trimmed.company,
        contact: trimmed.contact,
        slotInfo: trimmed.slotInfo,
        message: trimmed.message,
        referenceCode,
        status: 'new',
        source: leadSource,
        createdAt: serverTimestamp(),
      });

      setSubmitted({
        ...trimmed,
        referenceCode,
        source: leadSource,
      });
      setForm(EMPTY_FORM);
      setLeadSource('contact_form');
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.CREATE, docPath);
      } catch {
        // Keep the form interactive and show a friendly fallback message below
      }
      setSubmitError(
        'Maaf, permintaan belum berhasil disimpan ke sistem kami saat ini. Data yang sudah Anda isi tetap aman. Silakan coba lagi atau kirim langsung melalui WhatsApp.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="kontak"
      className="bg-abstract-page scroll-mt-20 border-t border-line py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-sas-slate-navy/60 bg-gradient-to-br from-[#07152B] via-[#0B1E3B] to-[#102A4A] p-8 text-center text-white shadow-2xl shadow-slate-900/15 dark:border-line dark:shadow-black/50 sm:p-12">
          <div
            aria-hidden="true"
            className="bg-navy-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_80%_at_50%_50%,#000_40%,transparent_100%)]"
          />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
              Siap Memodernisasi Area Parkir Anda?
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.75rem,3.4vw,2.6rem)] font-extrabold leading-tight tracking-tight text-white">
              Jadwalkan Demo &amp; Permintaan Penawaran
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-pretty text-base leading-relaxed text-slate-200">
              Diskusikan kebutuhan lahan parkir, integrasi pembayaran cashless, dan sistem
              monitoring <span className="whitespace-nowrap">real-time</span> bersama konsultan PT Sejahtera Aman Sejati.
            </p>
            <a
              href="#form-penawaran"
              className="mt-7 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-primary-solid px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-solid-hover"
            >
              Isi Formulir Demo
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          id="form-penawaran"
          className="scroll-mt-24 mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-heading">
                Informasi Kantor &amp; Kontak
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                Tim kami siap melakukan survei lokasi dan memberikan rekomendasi
                arsitektur perangkat keras maupun aplikasi sesuai kapasitas properti Anda.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-muted">Alamat Kantor</p>
                    <p className="mt-0.5 text-sm font-semibold text-heading">
                      {CONTACT_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-muted">Email Resmi</p>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="mt-0.5 text-sm font-semibold text-heading hover:text-primary"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-muted">
                      Telepon &amp; WhatsApp
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-semibold text-heading tabular-nums">
                      {CONTACT_INFO.phone} · {CONTACT_INFO.whatsapp}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-8 border-t border-line pt-5 text-xs leading-relaxed text-muted">
              {CONTACT_INFO.hours}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-line bg-card p-6 shadow-sm sm:p-8 lg:p-10">
              {submitted && (
                <div
                  role="status"
                  data-testid="contact-success-panel"
                  className="mb-6 rounded-xl border border-primary/40 bg-sky-50 p-5 dark:bg-sky-950/50"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-heading">
                        Permintaan demo berhasil tersimpan
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-default">
                        Kode referensi:{' '}
                        <span
                          data-testid="contact-reference-code"
                          className="font-mono font-semibold text-primary tabular-nums"
                        >
                          {submitted.referenceCode}
                        </span>{' '}
                        · {submitted.company} ({submitted.slotInfo}). Tim kami akan
                        segera menghubungi {submitted.fullName} melalui {submitted.contact}.
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <a
                          data-testid="contact-whatsapp-handoff"
                          href={buildWhatsAppUrl(formatWhatsAppFollowUp(submitted))}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-primary-solid px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-primary-solid-hover focus-visible:outline-2 focus-visible:outline-offset-2"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          Lanjut ke WhatsApp
                        </a>
                        <span className="text-xs text-muted">
                          Percepat jadwal survei dengan meneruskan kode referensi Anda.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {submitError && (
                <div
                  role="alert"
                  data-testid="contact-error-panel"
                  className="mb-6 rounded-xl border border-red-300 bg-red-50 p-5 dark:border-red-500/40 dark:bg-red-950/40"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-heading">
                        Gagal menyimpan permintaan demo
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-default">
                        {submitError}
                      </p>
                      <a
                        href={buildWhatsAppUrl(formatWhatsAppFallback(form))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-red-300 bg-white px-4 py-2 text-xs font-semibold text-heading transition-colors hover:bg-red-50 dark:border-red-500/40 dark:bg-card dark:hover:bg-red-950/40"
                      >
                        <MessageCircle className="h-4 w-4 text-primary" aria-hidden="true" />
                        Kirim Langsung via WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate aria-busy={isSubmitting} className="space-y-5">
                {leadSource === 'roi_calculator' && (
                  <div className="flex items-center justify-between gap-3 rounded-lg border border-primary/30 bg-primary/5 px-3.5 py-2.5 text-xs text-default">
                    <span>
                      Parameter simulasi ROI sudah dilampirkan otomatis pada formulir ini.
                    </span>
                    <button
                      type="button"
                      onClick={() => setLeadSource('contact_form')}
                      className="shrink-0 font-semibold text-primary hover:underline"
                    >
                      Hapus penanda
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="sas-fullName"
                      className="block text-sm font-semibold text-heading"
                    >
                      Nama Lengkap *
                    </label>
                    <input
                      id="sas-fullName"
                      type="text"
                      autoComplete="name"
                      disabled={isSubmitting}
                      maxLength={DEMO_FIELD_LIMITS.fullName.max}
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="Contoh: Darmawan Putra"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'sas-fullName-error' : undefined}
                      className={`mt-1.5 min-h-[44px] w-full rounded-lg border bg-page px-3.5 text-sm text-default placeholder:text-muted/80 focus-visible:outline-none focus-visible:ring-2 disabled:opacity-60 ${
                        errors.fullName
                          ? 'border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/30'
                          : 'border-line focus-visible:border-primary focus-visible:ring-primary/30'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="sas-fullName-error"
                        role="alert"
                        className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="sas-company"
                      className="block text-sm font-semibold text-heading"
                    >
                      Perusahaan / Properti *
                    </label>
                    <input
                      id="sas-company"
                      type="text"
                      autoComplete="organization"
                      disabled={isSubmitting}
                      maxLength={DEMO_FIELD_LIMITS.company.max}
                      value={form.company}
                      onChange={(e) => updateField('company', e.target.value)}
                      placeholder="Contoh: Menara Nusantara"
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={errors.company ? 'sas-company-error' : undefined}
                      className={`mt-1.5 min-h-[44px] w-full rounded-lg border bg-page px-3.5 text-sm text-default placeholder:text-muted/80 focus-visible:outline-none focus-visible:ring-2 disabled:opacity-60 ${
                        errors.company
                          ? 'border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/30'
                          : 'border-line focus-visible:border-primary focus-visible:ring-primary/30'
                      }`}
                    />
                    {errors.company && (
                      <p
                        id="sas-company-error"
                        role="alert"
                        className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
                      >
                        {errors.company}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="sas-contact"
                      className="block text-sm font-semibold text-heading"
                    >
                      Email / No. WA *
                    </label>
                    <input
                      id="sas-contact"
                      type="text"
                      autoComplete="email"
                      disabled={isSubmitting}
                      maxLength={DEMO_FIELD_LIMITS.contact.max}
                      value={form.contact}
                      onChange={(e) => updateField('contact', e.target.value)}
                      placeholder="nama@perusahaan.co.id atau 0812..."
                      aria-invalid={Boolean(errors.contact)}
                      aria-describedby={errors.contact ? 'sas-contact-error' : undefined}
                      className={`mt-1.5 min-h-[44px] w-full rounded-lg border bg-page px-3.5 text-sm text-default placeholder:text-muted/80 focus-visible:outline-none focus-visible:ring-2 disabled:opacity-60 ${
                        errors.contact
                          ? 'border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/30'
                          : 'border-line focus-visible:border-primary focus-visible:ring-primary/30'
                      }`}
                    />
                    {errors.contact && (
                      <p
                        id="sas-contact-error"
                        role="alert"
                        className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
                      >
                        {errors.contact}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="sas-slotInfo"
                      className="block text-sm font-semibold text-heading"
                    >
                      Jumlah Slot / Lokasi *
                    </label>
                    <input
                      id="sas-slotInfo"
                      type="text"
                      disabled={isSubmitting}
                      maxLength={DEMO_FIELD_LIMITS.slotInfo.max}
                      value={form.slotInfo}
                      onChange={(e) => updateField('slotInfo', e.target.value)}
                      placeholder="Contoh: 450 slot · Jakarta Selatan"
                      aria-invalid={Boolean(errors.slotInfo)}
                      aria-describedby={errors.slotInfo ? 'sas-slotInfo-error' : undefined}
                      className={`mt-1.5 min-h-[44px] w-full rounded-lg border bg-page px-3.5 text-sm text-default placeholder:text-muted/80 focus-visible:outline-none focus-visible:ring-2 disabled:opacity-60 ${
                        errors.slotInfo
                          ? 'border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/30'
                          : 'border-line focus-visible:border-primary focus-visible:ring-primary/30'
                      }`}
                    />
                    {errors.slotInfo && (
                      <p
                        id="sas-slotInfo-error"
                        role="alert"
                        className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
                      >
                        {errors.slotInfo}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="sas-message"
                    className="block text-sm font-semibold text-heading"
                  >
                    Pesan / Kebutuhan Sistem
                  </label>
                  <textarea
                    id="sas-message"
                    rows={4}
                    disabled={isSubmitting}
                    maxLength={DEMO_FIELD_LIMITS.message.max}
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Ceritakan kebutuhan seperti integrasi QRIS, ANPR, aplikasi mobile, atau jumlah jalur gerbang."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'sas-message-error' : undefined}
                    className={`mt-1.5 w-full rounded-lg border bg-page px-3.5 py-2.5 text-sm text-default placeholder:text-muted/80 focus-visible:outline-none focus-visible:ring-2 disabled:opacity-60 ${
                      errors.message
                        ? 'border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/30'
                        : 'border-line focus-visible:border-primary focus-visible:ring-primary/30'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="sas-message-error"
                      role="alert"
                      className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <p className="text-xs text-muted">
                    Data disimpan aman untuk penjadwalan demo dan penawaran resmi.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    data-testid="contact-submit-button"
                    className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary-solid px-7 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-solid-hover focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-75"
                  >
                    {isSubmitting && (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    )}
                    {isSubmitting ? 'Menyimpan...' : 'Kirim Permintaan Demo'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
