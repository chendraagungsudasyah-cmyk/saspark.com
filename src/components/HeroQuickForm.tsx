import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  buildWhatsAppUrl,
  DEMO_FIELD_LIMITS,
  generateSasReference,
  isValidEmailOrPhone,
} from '../utils/parkingCalculator';
import { WhatsAppIcon } from './WhatsAppIcon';

export const PROPERTY_TYPE_OPTIONS = [
  'Pusat Perbelanjaan / Mall',
  'Rumah Sakit & Klinik',
  'Gedung Perkantoran',
  'Kawasan Komersial & Pasar',
  'Apartemen & Hotel',
  'Lainnya',
] as const;

interface HeroQuickFormProps {
  formPrefix?: string;
  selectedProperty?: string;
  presetNote?: string;
  onResetPreset?: () => void;
}

interface FormState {
  fullName: string;
  whatsapp: string;
  company: string;
  propertyType: string;
  city: string;
}

interface FormErrors {
  fullName?: string;
  whatsapp?: string;
  company?: string;
  propertyType?: string;
  city?: string;
}

const EMPTY_STATE: FormState = {
  fullName: '',
  whatsapp: '',
  company: '',
  propertyType: '',
  city: '',
};

export function HeroQuickForm({
  formPrefix = 'hero-quick',
  selectedProperty,
  presetNote,
}: HeroQuickFormProps) {
  const [form, setForm] = useState<FormState>(EMPTY_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<{
    code: string;
    fullName: string;
    company: string;
    slotInfo: string;
    whatsappUrl: string;
  } | null>(null);

  useEffect(() => {
    if (!selectedProperty) return;
    setForm((prev) => ({ ...prev, propertyType: selectedProperty }));
    setErrors((prev) => ({ ...prev, propertyType: undefined }));
  }, [selectedProperty]);

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (values.fullName.trim().length < DEMO_FIELD_LIMITS.fullName.min) {
      next.fullName = 'Nama lengkap minimal 2 karakter.';
    }
    if (!isValidEmailOrPhone(values.whatsapp)) {
      next.whatsapp = 'Masukkan nomor WhatsApp atau email valid.';
    }
    if (values.company.trim().length < DEMO_FIELD_LIMITS.company.min) {
      next.company = 'Nama properti / perusahaan wajib diisi.';
    }
    if (!values.propertyType.trim()) {
      next.propertyType = 'Pilih tipe properti Anda.';
    }
    if (values.city.trim().length < 2) {
      next.city = 'Masukkan kota lokasi properti.';
    }
    return next;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate(form);
    setErrors(nextErrors);
    setSubmitError(null);

    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0];
      document.getElementById(`${formPrefix}-${firstKey}`)?.focus();
      return;
    }

    const fullName = form.fullName.trim();
    const company = form.company.trim();
    const contact = form.whatsapp.trim();
    const slotInfo = `${form.propertyType.trim()} · ${form.city.trim()}`.slice(
      0,
      DEMO_FIELD_LIMITS.slotInfo.max,
    );
    const message = (
      presetNote ||
      `Permintaan konsultasi & estimasi pendapatan parkir untuk ${form.propertyType} di ${form.city}.`
    ).slice(0, DEMO_FIELD_LIMITS.message.max);

    const now = Date.now();
    const referenceCode = generateSasReference(now);
    const requestId = `${referenceCode}-${now}`;
    const docPath = `demo_requests/${requestId}`;

    setIsSubmitting(true);
    try {
      await setDoc(doc(db, 'demo_requests', requestId), {
        fullName,
        company,
        contact,
        slotInfo,
        message,
        referenceCode,
        status: 'new',
        source: 'contact_form',
        createdAt: serverTimestamp(),
      });

      const waMessage = [
        'Halo PT Sejahtera Aman Sejati, saya baru mengajukan permintaan proposal parkir melalui website.',
        `Kode Referensi: ${referenceCode}`,
        `Nama: ${fullName}`,
        `Properti/Perusahaan: ${company}`,
        `Kontak: ${contact}`,
        `Tipe & Kota: ${slotInfo}`,
      ].join('\n');

      setSubmittedRef({
        code: referenceCode,
        fullName,
        company,
        slotInfo,
        whatsappUrl: buildWhatsAppUrl(waMessage),
      });
      setForm(EMPTY_STATE);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.CREATE, docPath);
      } catch {
        // Keep form interactive and show fallback guidance below
      }
      setSubmitError(
        'Permintaan belum berhasil tersimpan saat ini. Silakan coba lagi atau langsung hubungi tim kami lewat WhatsApp.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="form-hero"
      className="scroll-mt-24 rounded-2xl border border-white/35 bg-card/95 p-6 text-default shadow-2xl shadow-[#00122A]/50 backdrop-blur-xl dark:border-[#4DA8FF]/25 dark:bg-[#001C3E]/90 sm:p-7"
    >
      <h2 className="text-center font-display text-lg font-bold leading-snug text-heading sm:text-xl">
        Konsultasi &amp; Estimasi
        <br />
        Pendapatan Gratis
      </h2>

      {submittedRef && (
        <div
          role="status"
          data-testid="hero-quick-success"
          className="mt-4 rounded-xl border border-emerald-500/35 bg-emerald-50 p-4 dark:bg-emerald-950/40"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2
              className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <div className="min-w-0 text-xs leading-relaxed text-default">
              <p className="font-bold text-heading">Permintaan berhasil dikirim</p>
              <p className="mt-0.5">
                Kode:{' '}
                <span className="font-mono font-semibold text-primary tabular-nums">
                  {submittedRef.code}
                </span>{' '}
                · {submittedRef.company} ({submittedRef.slotInfo}).
              </p>
              <a
                href={submittedRef.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1EBE5D]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Lanjut ke WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 p-3.5 text-xs text-default dark:border-red-500/40 dark:bg-red-950/40"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate aria-busy={isSubmitting} className="mt-5 space-y-3">
        <div>
          <label htmlFor={`${formPrefix}-fullName`} className="sr-only">
            Nama Lengkap
          </label>
          <input
            id={`${formPrefix}-fullName`}
            type="text"
            autoComplete="name"
            disabled={isSubmitting}
            maxLength={DEMO_FIELD_LIMITS.fullName.max}
            value={form.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            placeholder="Nama Lengkap"
            aria-invalid={Boolean(errors.fullName)}
            className={`min-h-[42px] w-full rounded-lg border bg-page px-3.5 text-sm text-default placeholder:text-muted/85 focus-visible:outline-none focus-visible:ring-2 ${
              errors.fullName
                ? 'border-red-500 focus-visible:ring-red-500/30'
                : 'border-line focus-visible:border-primary focus-visible:ring-primary/25'
            }`}
          />
          {errors.fullName && (
            <p role="alert" className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${formPrefix}-whatsapp`} className="sr-only">
            Nomor WhatsApp
          </label>
          <input
            id={`${formPrefix}-whatsapp`}
            type="text"
            autoComplete="tel"
            disabled={isSubmitting}
            maxLength={DEMO_FIELD_LIMITS.contact.max}
            value={form.whatsapp}
            onChange={(e) => updateField('whatsapp', e.target.value)}
            placeholder="Nomor WhatsApp"
            aria-invalid={Boolean(errors.whatsapp)}
            className={`min-h-[42px] w-full rounded-lg border bg-page px-3.5 text-sm text-default placeholder:text-muted/85 focus-visible:outline-none focus-visible:ring-2 ${
              errors.whatsapp
                ? 'border-red-500 focus-visible:ring-red-500/30'
                : 'border-line focus-visible:border-primary focus-visible:ring-primary/25'
            }`}
          />
          {errors.whatsapp && (
            <p role="alert" className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
              {errors.whatsapp}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${formPrefix}-company`} className="sr-only">
            Nama Properti atau Perusahaan
          </label>
          <input
            id={`${formPrefix}-company`}
            type="text"
            autoComplete="organization"
            disabled={isSubmitting}
            maxLength={DEMO_FIELD_LIMITS.company.max}
            value={form.company}
            onChange={(e) => updateField('company', e.target.value)}
            placeholder="Nama Properti / Perusahaan"
            aria-invalid={Boolean(errors.company)}
            className={`min-h-[42px] w-full rounded-lg border bg-page px-3.5 text-sm text-default placeholder:text-muted/85 focus-visible:outline-none focus-visible:ring-2 ${
              errors.company
                ? 'border-red-500 focus-visible:ring-red-500/30'
                : 'border-line focus-visible:border-primary focus-visible:ring-primary/25'
            }`}
          />
          {errors.company && (
            <p role="alert" className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
              {errors.company}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${formPrefix}-propertyType`} className="sr-only">
            Tipe Properti
          </label>
          <select
            id={`${formPrefix}-propertyType`}
            disabled={isSubmitting}
            value={form.propertyType}
            onChange={(e) => updateField('propertyType', e.target.value)}
            aria-invalid={Boolean(errors.propertyType)}
            className={`min-h-[42px] w-full rounded-lg border bg-page px-3.5 text-sm focus-visible:outline-none focus-visible:ring-2 ${
              form.propertyType ? 'text-default' : 'text-muted'
            } ${
              errors.propertyType
                ? 'border-red-500 focus-visible:ring-red-500/30'
                : 'border-line focus-visible:border-primary focus-visible:ring-primary/25'
            }`}
          >
            <option value="">Tipe Properti</option>
            {PROPERTY_TYPE_OPTIONS.map((type) => (
              <option key={type} value={type} className="text-slate-900">
                {type}
              </option>
            ))}
          </select>
          {errors.propertyType && (
            <p role="alert" className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
              {errors.propertyType}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${formPrefix}-city`} className="sr-only">
            Kota Lokasi
          </label>
          <input
            id={`${formPrefix}-city`}
            type="text"
            autoComplete="address-level2"
            disabled={isSubmitting}
            maxLength={60}
            value={form.city}
            onChange={(e) => updateField('city', e.target.value)}
            placeholder="Kota Lokasi"
            aria-invalid={Boolean(errors.city)}
            className={`min-h-[42px] w-full rounded-lg border bg-page px-3.5 text-sm text-default placeholder:text-muted/85 focus-visible:outline-none focus-visible:ring-2 ${
              errors.city
                ? 'border-red-500 focus-visible:ring-red-500/30'
                : 'border-line focus-visible:border-primary focus-visible:ring-primary/25'
            }`}
          />
          {errors.city && (
            <p role="alert" className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
              {errors.city}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          data-testid="hero-quick-submit"
          className="mt-1 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#F58220] px-5 py-2.5 text-sm font-extrabold tracking-tight text-[#001C3E] transition-colors hover:bg-[#E07010] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F58220] disabled:cursor-not-allowed disabled:opacity-75"
        >
          {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          <span>{isSubmitting ? 'Mengirim...' : 'Dapatkan Proposal Sekarang'}</span>
        </button>
      </form>
    </div>
  );
}
