import { useMemo, useState } from 'react';
import { Calculator, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  calculateParkingRoi,
  formatRupiah,
  formatSlotCount,
  type RoiInput,
} from '../utils/parkingCalculator';

interface SectorPreset {
  id: string;
  label: string;
  values: RoiInput;
}

const SECTOR_PRESETS: SectorPreset[] = [
  {
    id: 'mall',
    label: 'Mal & Ritel',
    values: { slots: 800, turnoverPerDay: 3.5, avgFeeIdr: 8000, leakagePct: 14 },
  },
  {
    id: 'office',
    label: 'Perkantoran',
    values: { slots: 450, turnoverPerDay: 1.8, avgFeeIdr: 10000, leakagePct: 10 },
  },
  {
    id: 'apartment',
    label: 'Apartemen',
    values: { slots: 350, turnoverPerDay: 1.5, avgFeeIdr: 5000, leakagePct: 8 },
  },
  {
    id: 'hospital',
    label: 'Rumah Sakit',
    values: { slots: 400, turnoverPerDay: 3.0, avgFeeIdr: 6000, leakagePct: 12 },
  },
];

interface RoiCalculatorSectionProps {
  onApplyToDemo: (payload: { slotInfo: string; message: string }) => void;
}

export function RoiCalculatorSection({ onApplyToDemo }: RoiCalculatorSectionProps) {
  const [activePreset, setActivePreset] = useState<string>('office');
  const [input, setInput] = useState<RoiInput>(SECTOR_PRESETS[1].values);

  const result = useMemo(() => calculateParkingRoi(input), [input]);

  const handlePreset = (preset: SectorPreset) => {
    setActivePreset(preset.id);
    setInput(preset.values);
  };

  const handleFieldChange = (field: keyof RoiInput, value: number) => {
    setActivePreset('custom');
    setInput((prev) => ({ ...prev, [field]: value }));
  };

  const summaryText = `Halo PT Sejahtera Aman Sejati, saya ingin menjadwalkan demo berdasarkan simulasi ROI: ${formatSlotCount(input.slots)}, perputaran ${input.turnoverPerDay}x/hari, tarif rata-rata ${formatRupiah(input.avgFeeIdr)}, asumsi kebocoran manual ${input.leakagePct}%. Estimasi indikatif pemulihan ${formatRupiah(result.estimatedAnnualRecovery)}/tahun (${result.recommendedPackage}).`;

  const handleRequestDemo = () => {
    onApplyToDemo({
      slotInfo: `${formatSlotCount(input.slots)} (Simulasi ROI)`,
      message: summaryText,
    });
  };

  const whatsappUrl = buildWhatsAppUrl(summaryText);

  return (
    <section
      id="estimasi-roi"
      className="bg-abstract-page scroll-mt-20 border-t border-line py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Kalkulator Estimasi
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.55rem)] font-bold leading-tight tracking-tight text-heading">
            Simulasi ROI &amp; Efisiensi Parkir Digital
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-pretty text-base leading-relaxed text-muted">
            Ubah asumsi kapasitas dan tarif sesuai kondisi properti Anda untuk melihat
            gambaran indikatif potensi penghematan kebocoran dan waktu transaksi gerbang.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-card p-6 shadow-xs sm:p-7 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Calculator className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-bold leading-snug text-heading">
                    Parameter Operasional Properti
                  </h3>
                </div>
                <span className="shrink-0 font-mono text-xs font-medium text-muted">
                  Simulasi Estimasi
                </span>
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold text-muted">
                  Pilih profil cepat sektor properti:
                </p>
                <div
                  role="group"
                  aria-label="Profil cepat sektor properti"
                  className="mt-2.5 flex flex-wrap gap-2"
                >
                  {SECTOR_PRESETS.map((preset) => {
                    const isActive = activePreset === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => handlePreset(preset)}
                        className={`min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          isActive
                            ? 'border-primary bg-primary-solid text-white'
                            : 'border-line bg-band/60 text-default hover:border-primary/50 hover:text-heading'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <label
                      htmlFor="roi-slots"
                      className="min-w-0 text-sm font-semibold text-heading"
                    >
                      Kapasitas Slot Parkir
                    </label>
                    <output
                      htmlFor="roi-slots"
                      className="shrink-0 whitespace-nowrap font-mono text-sm font-bold text-primary tabular-nums"
                    >
                      {formatSlotCount(input.slots)}
                    </output>
                  </div>
                  <input
                    id="roi-slots"
                    type="range"
                    min={50}
                    max={2500}
                    step={50}
                    value={input.slots}
                    onChange={(e) => handleFieldChange('slots', Number(e.target.value))}
                    className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-line accent-[#0253a5] dark:accent-[#1fbee8]"
                  />
                  <div className="mt-1 flex justify-between font-mono text-xs text-muted tabular-nums">
                    <span>50</span>
                    <span>2.500</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <label
                      htmlFor="roi-turnover"
                      className="min-w-0 text-sm font-semibold text-heading"
                    >
                      Rata-Rata Perputaran per Slot / Hari
                    </label>
                    <output
                      htmlFor="roi-turnover"
                      className="shrink-0 whitespace-nowrap font-mono text-sm font-bold text-primary tabular-nums"
                    >
                      {input.turnoverPerDay.toFixed(1)}x / hari
                    </output>
                  </div>
                  <input
                    id="roi-turnover"
                    type="range"
                    min={1}
                    max={8}
                    step={0.5}
                    value={input.turnoverPerDay}
                    onChange={(e) =>
                      handleFieldChange('turnoverPerDay', Number(e.target.value))
                    }
                    className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-line accent-[#0253a5] dark:accent-[#1fbee8]"
                  />
                  <div className="mt-1 flex justify-between font-mono text-xs text-muted tabular-nums">
                    <span>1,0x</span>
                    <span>8,0x</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <label
                      htmlFor="roi-fee"
                      className="min-w-0 text-sm font-semibold text-heading"
                    >
                      Tarif Parkir Rata-Rata per Kendaraan
                    </label>
                    <output
                      htmlFor="roi-fee"
                      className="shrink-0 whitespace-nowrap font-mono text-sm font-bold text-primary tabular-nums"
                    >
                      {formatRupiah(input.avgFeeIdr)}
                    </output>
                  </div>
                  <input
                    id="roi-fee"
                    type="range"
                    min={2000}
                    max={30000}
                    step={1000}
                    value={input.avgFeeIdr}
                    onChange={(e) =>
                      handleFieldChange('avgFeeIdr', Number(e.target.value))
                    }
                    className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-line accent-[#0253a5] dark:accent-[#1fbee8]"
                  />
                  <div className="mt-1 flex justify-between font-mono text-xs text-muted tabular-nums">
                    <span>Rp 2.000</span>
                    <span>Rp 30.000</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <label
                      htmlFor="roi-leakage"
                      className="min-w-0 text-sm font-semibold text-heading"
                    >
                      Asumsi Potensi Kebocoran / Selisih Sistem Manual
                    </label>
                    <output
                      htmlFor="roi-leakage"
                      className="shrink-0 whitespace-nowrap font-mono text-sm font-bold text-primary tabular-nums"
                    >
                      {input.leakagePct}%
                    </output>
                  </div>
                  <input
                    id="roi-leakage"
                    type="range"
                    min={0}
                    max={30}
                    step={1}
                    value={input.leakagePct}
                    onChange={(e) =>
                      handleFieldChange('leakagePct', Number(e.target.value))
                    }
                    className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-line accent-[#0253a5] dark:accent-[#1fbee8]"
                  />
                  <div className="mt-1 flex justify-between font-mono text-xs text-muted tabular-nums">
                    <span>0%</span>
                    <span>30%</span>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
              Catatan: Perhitungan waktu gerbang mengasumsikan selisih 11 detik per
              kendaraan antara pembayaran tunai manual (14 detik) dan cashless QRIS/tap
              (3 detik). Hasil merupakan simulasi indikatif, bukan jaminan angka pasti.
            </p>
          </div>

          <div
            data-testid="roi-summary-panel"
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-sas-slate-navy/60 bg-gradient-to-br from-[#07152B] via-[#0B1E3B] to-[#102A4A] p-6 text-white shadow-xl shadow-slate-900/15 dark:border-line dark:shadow-black/50 sm:p-7 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="bg-navy-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_85%_75%_at_50%_20%,#000_35%,transparent_100%)]"
            />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
                Hasil Simulasi Indikatif
              </p>
              <p className="mt-4 text-sm text-slate-200">
                Estimasi potensi pendapatan terjaga per tahun
              </p>
              <p
                data-testid="roi-annual-recovery"
                className="mt-1 font-display text-[clamp(1.9rem,3vw,2.5rem)] font-extrabold leading-tight tracking-tight text-white tabular-nums"
              >
                {formatRupiah(result.estimatedAnnualRecovery)}
              </p>

              <dl className="mt-5 divide-y divide-white/15 border-y border-white/15 text-sm">
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-slate-300">Potensi terjaga / bulan</dt>
                  <dd className="whitespace-nowrap font-mono font-semibold text-white tabular-nums">
                    {formatRupiah(result.estimatedMonthlyRecovery)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-slate-300">Volume kendaraan / hari</dt>
                  <dd className="whitespace-nowrap font-mono font-semibold text-white tabular-nums">
                    {result.dailyVehicles.toLocaleString('id-ID')} unit
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-slate-300">Waktu gerbang dihemat / hari</dt>
                  <dd className="whitespace-nowrap font-mono font-semibold text-sky-300 tabular-nums">
                    {result.dailyHoursSavedAtGate.toLocaleString('id-ID')} jam
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-slate-300">Rekomendasi awal</dt>
                  <dd className="text-right font-semibold text-white">
                    {result.recommendedPackage}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="relative mt-6 space-y-2.5">
              <button
                type="button"
                onClick={handleRequestDemo}
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-primary-solid px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-solid-hover"
              >
                Ajukan Demo dengan Estimasi Ini
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-sky-300/80 hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Kirim Simulasi ke WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
