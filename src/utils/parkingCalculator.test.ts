import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildWhatsAppUrl,
  calculateParkingRoi,
  DEMO_FIELD_LIMITS,
  formatRupiah,
  formatSlotCount,
  generateSasReference,
  isValidEmailOrPhone,
  recommendPackageLabel,
  validateDemoRequest,
} from './parkingCalculator.ts';

test('isValidEmailOrPhone accepts valid email and Indonesian WA numbers', () => {
  assert.equal(isValidEmailOrPhone('admin@sejahteraamansejati.co.id'), true);
  assert.equal(isValidEmailOrPhone('+62 812-8890-4500'), true);
  assert.equal(isValidEmailOrPhone('081288904500'), true);
  assert.equal(isValidEmailOrPhone('bukan-email'), false);
  assert.equal(isValidEmailOrPhone('12345'), false);
});

test('validateDemoRequest reports errors for missing and invalid inputs', () => {
  const errors = validateDemoRequest({
    fullName: '',
    company: ' ',
    contact: 'abc',
    slotInfo: '',
    message: '',
  });
  assert.ok(errors.fullName);
  assert.ok(errors.company);
  assert.ok(errors.contact);
  assert.ok(errors.slotInfo);

  const longMsgErrors = validateDemoRequest({
    fullName: 'Budi',
    company: 'Menara Satu',
    contact: '081288904500',
    slotInfo: '200 slot',
    message: 'a'.repeat(DEMO_FIELD_LIMITS.message.max + 1),
  });
  assert.ok(longMsgErrors.message);
});

test('validateDemoRequest accepts complete valid submission', () => {
  const errors = validateDemoRequest({
    fullName: 'Darmawan Putra',
    company: 'Sentral Plaza Jakarta',
    contact: 'darmawan@sentralplaza.co.id',
    slotInfo: '800 slot Jakarta Selatan',
    message: 'Mohon jadwal demo sistem ANPR.',
  });
  assert.deepEqual(errors, {});
});

test('generateSasReference creates deterministic SAS-prefixed 6-digit reference', () => {
  assert.equal(generateSasReference(42), 'SAS-000042');
  assert.match(generateSasReference(1234567), DEMO_FIELD_LIMITS.referencePattern);
});

test('recommendPackageLabel maps parking capacity tiers accurately', () => {
  assert.equal(recommendPackageLabel(0), 'Konsultasi Awal & Survei');
  assert.equal(recommendPackageLabel(120), 'Paket Smart Gate & Cloud');
  assert.equal(recommendPackageLabel(450), 'Paket Cashless & Dashboard Terpadu');
  assert.equal(recommendPackageLabel(1200), 'Paket Enterprise Multi-Gate & ANPR');
});

test('formatSlotCount formats Indonesian thousands cleanly', () => {
  assert.equal(formatSlotCount(1250), '1.250 slot');
  assert.equal(formatSlotCount(-5), '0 slot');
});

test('calculateParkingRoi produces transparent, bounded estimates', () => {
  const result = calculateParkingRoi({
    slots: 400,
    turnoverPerDay: 2.5,
    avgFeeIdr: 7000,
    leakagePct: 12,
  });
  assert.equal(result.dailyVehicles, 1000);
  assert.equal(result.monthlyGrossRevenue, 210_000_000);
  assert.equal(result.estimatedMonthlyRecovery, 25_200_000);
  assert.equal(result.estimatedAnnualRecovery, 302_400_000);
  assert.equal(result.dailyHoursSavedAtGate, 3.1);
  assert.equal(result.recommendedPackage, 'Paket Cashless & Dashboard Terpadu');
});

test('formatRupiah and buildWhatsAppUrl format outputs safely', () => {
  assert.equal(formatRupiah(25200000), 'Rp 25.200.000');
  const url = buildWhatsAppUrl('Halo PT SAS, saya ingin demo.', '+62 812-8890-4500');
  assert.equal(
    url,
    'https://wa.me/6281288904500?text=Halo%20PT%20SAS%2C%20saya%20ingin%20demo.',
  );
});
