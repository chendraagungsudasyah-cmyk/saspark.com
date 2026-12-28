# Security Specification: PT Sejahtera Aman Sejati (`demo_requests`)

## 1. Data Invariants
- Setiap dokumen `/demo_requests/{requestId}` wajib memiliki `requestId` valid (`^[a-zA-Z0-9_\-]+$`, maksimal 128 karakter).
- Pengunjung publik hanya dapat melakukan `create` dengan skema persis (`hasAll` + `hasOnly`), `status == 'new'`, `createdAt == request.time`, `source` bernilai `'contact_form'` atau `'roi_calculator'`, serta `referenceCode` berformat `^SAS-[0-9]{6}$`.
- Dokumen memuat PII (`fullName`, `company`, `contact`), sehingga `get`, `list`, `update`, dan `delete` tertutup rapat kecuali untuk admin terverifikasi (`email_verified == true` dan email admin atau dokumen `/admins/{uid}`).
- Field `createdAt`, `fullName`, `company`, `contact`, `slotInfo`, `message`, `referenceCode`, dan `source` bersifat immutable pada saat `update`; admin hanya boleh memperbarui `status` dan `updatedAt` (wajib `== request.time`).
- `status: 'closed'` terkunci dari transisi non-admin.

## 2. Dirty Dozen Payloads (Wajib Ditolak `PERMISSION_DENIED`)
1. **Shadow field injection (`isAdmin: true`)** saat `create` oleh publik.
2. **Status shortcutting (`status: 'closed'`)** saat `create` oleh publik.
3. **Spoofed timestamp (`createdAt` client Date bukan `request.time`)** saat `create`.
4. **Invalid referenceCode (`INVALID-123`)** yang melanggar pola `^SAS-[0-9]{6}$`.
5. **Oversized message (1.500 karakter)** melebihi batas `maxLength: 1200`.
6. **Oversized document ID (200 karakter)** atau berisi karakter spesial `$@!`.
7. **Missing required field (`company` hilang)** saat `create`.
8. **Invalid enum `source: 'bot_script'`** di luar `['contact_form', 'roi_calculator']`.
9. **Unauthorized PII `get`** oleh pengunjung anonim atau user terautentikasi non-admin.
10. **Unauthorized collection scraping `list`** oleh pengunjung anonim atau non-admin.
11. **Admin email spoofing (`email_verified: false`)** saat membaca/mengubah `demo_requests`.
12. **Value poisoning (`status: 123` atau mengubah `createdAt` saat `update`)**.
