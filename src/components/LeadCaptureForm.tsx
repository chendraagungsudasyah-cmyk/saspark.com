import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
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
import { WhatsAppIcon } from './WhatsAppIcon';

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

interface LeadCaptureFormProps {
  formPrefix: string;
  presetLead: PresetLead | null;
  submitLabel?: string;
  submitTestId?: string;
  showPropertySelector?: boolean;
  compact?: boolean;
}

const PROPERTY_TYPES = [
  { id: 'Mal & Ritel', defaultHint: '600+ slot · Mal / Ritel' },
  { id: 'Perkantoran', defaultHint: '450 slot · Gedung Kantor' },
  { id: 'Apartemen', defaultHint: '350 slot · Apartemen' },
  { id: 'Rumah Sakit', defaultHint: '400 slot · Rumah Sakit' },
];

const EMPTY_FORM: DemoRequestForm = {
  fullName: '',
  company: '',
  contact: '',
  slotInfo: '',
  message: '',
};

function formatWhatsAppFollowUp(record: SubmittedRecord): string {
  const lines = [
    `Halo PT Sejahtera Aman Sejati, saya baru mengirim permintaan audit & demo melalui website.`,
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
    `Halo PT Sejahtera Aman Sejati, saya ingin mengajukan permintaan audit & penawaran.`,
  ];
  if (form.fullName.trim()) lines.push(`Nama: ${form.fullName.trim()}`);
  if (form.company.trim()) lines.push(`Perusahaan/Properti: ${form.company.trim()}`);
  if (form.contact.trim()) lines.push(`Kontak: ${form.contact.trim()}`);
  if (form.slotInfo.trim()) lines.push(`Slot/Lokasi: ${form.slotInfo.trim()}`);
  if (form.message.trim()) lines.push(`Kebutuhan: ${form.message.trim()}`);
  return lines.join('\n');
}

export function LeadCaptureForm({
  formPrefix,
  presetLead,
  submitLabel = 'Kirim Permintaan Demo',
  submitTestId,
  showPropertySelector = false,
  compact = false,
}: LeadCaptureFormProps) {
  const [form, setForm] = useState<DemoRequestForm>(EMPTY_FORM);
  const [selectedPropertyType, setSelectedPropertyType] = useState<string>('');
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

  const handleSelectPropertyType = (label: string, defaultHint: string) => {
    setSelectedPropertyType(label);
    setForm((prev) => ({
      ...prev,
      slotInfo: prev.slotInfo.trim() ? prev.slotInfo : defaultHint,
      message: prev.message.trim()
        ? prev.message
        : `Kebutuhan properti tipe ${label}: konsultasi sistem parkir digital, cashless QRIS, dan survei lokasi.`,
    }));
    if (errors.slotInfo) {
      setErrors((prev) => ({ ...prev, slotInfo: undefined }));
    }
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
      const target = document.getElementById(`${formPrefix}-${firstKey}`);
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
      setSelectedPropertyType('');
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
    <div>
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
                · {submitted.company} ({submitted.slotInfo}). Tim kami akan segera
                menghubungi {submitted.fullName} melalui {submitted.contact}.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  data-testid="contact-whatsapp-handoff"
                  href={buildWhatsAppUrl(formatWhatsAppFollowUp(submitted))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#1FA855] bg-[#25D366] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1EBE5D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
                >
                  <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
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
              <p className="mt-1 text-xs leading-relaxed text-default">{submitError}</p>
              <a
                href={buildWhatsAppUrl(formatWhatsAppFallback(form))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-[#1FA855] bg-[#25D366] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1EBE5D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
              >
                <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                Kirim Langsung via WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        aria-busy={isSubmitting}
        className={compact ? 'space-y-4' : 'space-y-5'}
      >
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

        {showPropertySelector && (
          <div>
            <p className="text-xs font-semibold text-muted">
              Pilih sektor properti Anda (opsional):
            </p>
            <div
              role="group"
              aria-label="Pilih sektor properti"
              className="mt-2 flex flex-wrap gap-2"
            >
              {PROPERTY_TYPES.map((item) => {
                const isSelected = selectedPropertyType === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Pilih sektor ${item.id}`}
                    aria-pressed={isSelected}
                    onClick={() =>
                      handleSelectPropertyType(item.id, item.defaultHint)
                    }
                    className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'border-primary bg-primary-solid text-white'
                        : 'border-line bg-band/70 text-default hover:border-primary/40 hover:text-heading'
                    }`}
                  >
                    {item.id}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${formPrefix}-fullName`}
              className="block text-sm font-semibold text-heading"
            >
              Nama Lengkap *
            </label>
            <input
              id={`${formPrefix}-fullName`}
              type="text"
              autoComplete="name"
              disabled={isSubmitting}
              maxLength={DEMO_FIELD_LIMITS.fullName.max}
              value={form.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              placeholder="Contoh: Darmawan Putra"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={
                errors.fullName ? `${formPrefix}-fullName-error` : undefined
              }
              className={`mt-1.5 min-h-[44px] w-full rounded-lg border bg-page px-3.5 text-sm text-default placeholder:text-muted/80 focus-visible:outline-none focus-visible:ring-2 disabled:opacity-60 ${
                errors.fullName
                  ? 'border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/30'
                  : 'border-line focus-visible:border-primary focus-visible:ring-primary/30'
              }`}
            />
            {errors.fullName && (
              <p
                id={`${formPrefix}-fullName-error`}
                role="alert"
                className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
              >
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${formPrefix}-company`}
              className="block text-sm font-semibold text-heading"
            >
              Perusahaan / Properti *
            </label>
            <input
              id={`${formPrefix}-company`}
              type="text"
              autoComplete="organization"
              disabled={isSubmitting}
              maxLength={DEMO_FIELD_LIMITS.company.max}
              value={form.company}
              onChange={(e) => updateField('company', e.target.value)}
              placeholder="Contoh: Menara Nusantara"
              aria-invalid={Boolean(errors.company)}
              aria-describedby={
                errors.company ? `${formPrefix}-company-error` : undefined
              }
              className={`mt-1.5 min-h-[44px] w-full rounded-lg border bg-page px-3.5 text-sm text-default placeholder:text-muted/80 focus-visible:outline-none focus-visible:ring-2 disabled:opacity-60 ${
                errors.company
                  ? 'border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/30'
                  : 'border-line focus-visible:border-primary focus-visible:ring-primary/30'
              }`}
            />
            {errors.company && (
              <p
                id={`${formPrefix}-company-error`}
                role="alert"
                className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
              >
                {errors.company}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${formPrefix}-contact`}
              className="block text-sm font-semibold text-heading"
            >
              Email / No. WA *
            </label>
            <input
              id={`${formPrefix}-contact`}
              type="text"
              autoComplete="email"
              disabled={isSubmitting}
              maxLength={DEMO_FIELD_LIMITS.contact.max}
              value={form.contact}
              onChange={(e) => updateField('contact', e.target.value)}
              placeholder="nama@perusahaan.co.id atau 0812..."
              aria-invalid={Boolean(errors.contact)}
              aria-describedby={
                errors.contact ? `${formPrefix}-contact-error` : undefined
              }
              className={`mt-1.5 min-h-[44px] w-full rounded-lg border bg-page px-3.5 text-sm text-default placeholder:text-muted/80 focus-visible:outline-none focus-visible:ring-2 disabled:opacity-60 ${
                errors.contact
                  ? 'border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/30'
                  : 'border-line focus-visible:border-primary focus-visible:ring-primary/30'
              }`}
            />
            {errors.contact && (
              <p
                id={`${formPrefix}-contact-error`}
                role="alert"
                className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
              >
                {errors.contact}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${formPrefix}-slotInfo`}
              className="block text-sm font-semibold text-heading"
            >
              Jumlah Slot / Lokasi *
            </label>
            <input
              id={`${formPrefix}-slotInfo`}
              type="text"
              disabled={isSubmitting}
              maxLength={DEMO_FIELD_LIMITS.slotInfo.max}
              value={form.slotInfo}
              onChange={(e) => updateField('slotInfo', e.target.value)}
              placeholder="Contoh: 450 slot · Jakarta Selatan"
              aria-invalid={Boolean(errors.slotInfo)}
              aria-describedby={
                errors.slotInfo ? `${formPrefix}-slotInfo-error` : undefined
              }
              className={`mt-1.5 min-h-[44px] w-full rounded-lg border bg-page px-3.5 text-sm text-default placeholder:text-muted/80 focus-visible:outline-none focus-visible:ring-2 disabled:opacity-60 ${
                errors.slotInfo
                  ? 'border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/30'
                  : 'border-line focus-visible:border-primary focus-visible:ring-primary/30'
              }`}
            />
            {errors.slotInfo && (
              <p
                id={`${formPrefix}-slotInfo-error`}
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
            htmlFor={`${formPrefix}-message`}
            className="block text-sm font-semibold text-heading"
          >
            Pesan / Kebutuhan Sistem
          </label>
          <textarea
            id={`${formPrefix}-message`}
            rows={compact ? 3 : 4}
            disabled={isSubmitting}
            maxLength={DEMO_FIELD_LIMITS.message.max}
            value={form.message}
            onChange={(e) => updateField('message', e.target.value)}
            placeholder="Ceritakan kebutuhan seperti integrasi QRIS, ANPR, aplikasi mobile, atau jumlah jalur gerbang."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? `${formPrefix}-message-error` : undefined
            }
            className={`mt-1.5 w-full rounded-lg border bg-page px-3.5 py-2.5 text-sm text-default placeholder:text-muted/80 focus-visible:outline-none focus-visible:ring-2 disabled:opacity-60 ${
              errors.message
                ? 'border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/30'
                : 'border-line focus-visible:border-primary focus-visible:ring-primary/30'
            }`}
          />
          {errors.message && (
            <p
              id={`${formPrefix}-message-error`}
              role="alert"
              className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
            >
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex flex-col justify-between gap-4 pt-1 sm:flex-row sm:items-center">
          <p className="text-xs text-muted">
            Gratis survei lokasi &amp; estimasi ROI resmi dalam 1×24 jam kerja.
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            data-testid={submitTestId}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary-solid px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-solid-hover focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-75"
          >
            {isSubmitting && (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            )}
            {isSubmitting ? 'Menyimpan...' : submitLabel}
          </button>
        </div>
      </form>
    </div>
  );
}
