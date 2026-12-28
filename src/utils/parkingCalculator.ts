export const DEMO_FIELD_LIMITS = {
  fullName: { min: 2, max: 120 },
  company: { min: 2, max: 150 },
  contact: { min: 6, max: 150 },
  slotInfo: { min: 2, max: 120 },
  message: { min: 0, max: 1200 },
  referencePattern: /^SAS-[0-9]{6}$/,
} as const;

export const SAS_WHATSAPP_NUMBER = '6281288904500';

export interface DemoRequestForm {
  fullName: string;
  company: string;
  contact: string;
  slotInfo: string;
  message: string;
}

export interface DemoFormErrors {
  fullName?: string;
  company?: string;
  contact?: string;
  slotInfo?: string;
  message?: string;
}

export type DemoRequestSource = 'contact_form' | 'roi_calculator';

export interface RoiInput {
  slots: number;
  turnoverPerDay: number;
  avgFeeIdr: number;
  leakagePct: number;
}

export interface RoiResult {
  dailyVehicles: number;
  monthlyGrossRevenue: number;
  estimatedMonthlyRecovery: number;
  estimatedAnnualRecovery: number;
  dailyHoursSavedAtGate: number;
  recommendedPackage: string;
}

export function isValidEmailOrPhone(raw: string): boolean {
  const value = raw.trim();
  if (!value) return false;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailPattern.test(value)) return true;

  const digits = value.replace(/[^\d]/g, '');
  const looksLikePhone = /^(\+?\d[\d\s\-()]*)$/.test(value);
  return looksLikePhone && digits.length >= 9 && digits.length <= 15;
}

export function validateDemoRequest(form: DemoRequestForm): DemoFormErrors {
  const errors: DemoFormErrors = {};
  const fullName = form.fullName.trim();
  const company = form.company.trim();
  const contact = form.contact.trim();
  const slotInfo = form.slotInfo.trim();
  const message = form.message.trim();

  if (fullName.length < DEMO_FIELD_LIMITS.fullName.min) {
    errors.fullName = 'Nama lengkap minimal 2 karakter.';
  } else if (fullName.length > DEMO_FIELD_LIMITS.fullName.max) {
    errors.fullName = `Nama lengkap maksimal ${DEMO_FIELD_LIMITS.fullName.max} karakter.`;
  }

  if (company.length < DEMO_FIELD_LIMITS.company.min) {
    errors.company = 'Nama perusahaan atau properti minimal 2 karakter.';
  } else if (company.length > DEMO_FIELD_LIMITS.company.max) {
    errors.company = `Nama perusahaan maksimal ${DEMO_FIELD_LIMITS.company.max} karakter.`;
  }

  if (!contact) {
    errors.contact = 'Email atau nomor WhatsApp wajib diisi.';
  } else if (contact.length < DEMO_FIELD_LIMITS.contact.min || !isValidEmailOrPhone(contact)) {
    errors.contact = 'Masukkan email valid atau nomor WhatsApp (9-15 digit).';
  } else if (contact.length > DEMO_FIELD_LIMITS.contact.max) {
    errors.contact = `Kontak maksimal ${DEMO_FIELD_LIMITS.contact.max} karakter.`;
  }

  if (slotInfo.length < DEMO_FIELD_LIMITS.slotInfo.min) {
    errors.slotInfo = 'Perkiraan jumlah slot atau lokasi wajib diisi.';
  } else if (slotInfo.length > DEMO_FIELD_LIMITS.slotInfo.max) {
    errors.slotInfo = `Informasi slot maksimal ${DEMO_FIELD_LIMITS.slotInfo.max} karakter.`;
  }

  if (message.length > DEMO_FIELD_LIMITS.message.max) {
    errors.message = `Pesan maksimal ${DEMO_FIELD_LIMITS.message.max} karakter.`;
  }

  return errors;
}

export function generateSasReference(seed: number = Date.now()): string {
  const digits = String(Math.abs(Math.floor(seed)) % 1000000).padStart(6, '0');
  return `SAS-${digits}`;
}

export function formatSlotCount(count: number): string {
  const safe = Number.isFinite(count) && count > 0 ? Math.round(count) : 0;
  return `${safe.toLocaleString('id-ID')} slot`;
}

export function formatRupiah(amount: number): string {
  const safe = Number.isFinite(amount) && amount > 0 ? Math.round(amount) : 0;
  return `Rp ${safe.toLocaleString('id-ID')}`;
}

export function recommendPackageLabel(slotCount: number): string {
  if (!Number.isFinite(slotCount) || slotCount <= 0) {
    return 'Konsultasi Awal & Survei';
  }
  if (slotCount < 200) return 'Paket Smart Gate & Cloud';
  if (slotCount < 700) return 'Paket Cashless & Dashboard Terpadu';
  return 'Paket Enterprise Multi-Gate & ANPR';
}

export function calculateParkingRoi(input: RoiInput): RoiResult {
  const slots = Math.max(0, Math.min(20000, Number.isFinite(input.slots) ? input.slots : 0));
  const turnover = Math.max(0, Math.min(20, Number.isFinite(input.turnoverPerDay) ? input.turnoverPerDay : 0));
  const avgFee = Math.max(0, Math.min(200000, Number.isFinite(input.avgFeeIdr) ? input.avgFeeIdr : 0));
  const leakagePct = Math.max(0, Math.min(50, Number.isFinite(input.leakagePct) ? input.leakagePct : 0));

  const dailyVehicles = Math.round(slots * turnover);
  const monthlyGrossRevenue = Math.round(dailyVehicles * avgFee * 30);
  const estimatedMonthlyRecovery = Math.round(monthlyGrossRevenue * (leakagePct / 100));
  const estimatedAnnualRecovery = estimatedMonthlyRecovery * 12;

  // Indicative gate time saved: 11 seconds per exit (14s manual cash vs 3s cashless tap/QRIS)
  const dailyHoursSavedAtGate = Number(((dailyVehicles * 11) / 3600).toFixed(1));

  return {
    dailyVehicles,
    monthlyGrossRevenue,
    estimatedMonthlyRecovery,
    estimatedAnnualRecovery,
    dailyHoursSavedAtGate,
    recommendedPackage: recommendPackageLabel(slots),
  };
}

export function buildWhatsAppUrl(
  message: string,
  phoneNumber: string = SAS_WHATSAPP_NUMBER,
): string {
  const digits = phoneNumber.replace(/[^\d]/g, '') || SAS_WHATSAPP_NUMBER;
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${digits}?text=${encoded}`;
}
