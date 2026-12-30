# Changelog: Phase 5 — Bridge Next.js API ke FastAPI Python Engine 33 Cabor (`feat/ui`)

- **Tanggal & Waktu**: 2026-12-30 13:15:00 WIB
- **Tipe**: `feat(api)` / `feat(backend)` / `integration` / `python-bridge`
- **Commit Message Rujukan**: `feat(api): bridge Next.js multi-sport route to FastAPI Python 33-cabor telemetry and hybrid arbitration endpoints with graceful fallback` *(Uncommitted / Unstaged Working Tree)*
- **Branch**: `feat/ui`
- **Dokumen Terkait**:
  - [`docs/11-ai/10-SPESIFIKASI_UX_SELEKSI_CABOR_DINAMIS_DAN_TELEMETRI_INSTAN.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/11-ai/10-SPESIFIKASI_UX_SELEKSI_CABOR_DINAMIS_DAN_TELEMETRI_INSTAN.md)
  - [`docs/11-ai/09-SPESIFIKASI_FORMULA_DAN_KALKULASI_MATEMATIS_33_CABOR.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/11-ai/09-SPESIFIKASI_FORMULA_DAN_KALKULASI_MATEMATIS_33_CABOR.md)

---

## 1. Latar Belakang & Rasional Perubahan

Sebelumnya, klien HTTP Python [`coachPythonClient.ts`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/lib/api/coachPythonClient.ts) hanya terhubung ke endpoint endurance dasar (`/calculate/coach/pmc`, `/calculate/coach/debrief`, dan `/calculate/coach/weekly-recap`). Sementara itu, endpoint FastAPI Python Engine untuk 33 cabang olahraga (`/calculate/coach/cabor-telemetry` dan `/calculate/coach/hybrid-arbitration`) belum dipanggil oleh route Next.js [`/api/coach/multi-sport`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/app/api/coach/multi-sport/route.ts), yang selama ini hanya mengandalkan agent TypeScript *in-memory*.

Melalui **Phase 5**, jalur Next.js API dihubungkan secara langsung ke FastAPI Python Engine dengan mekanisme *graceful fallback* agar tetap berjalan normal ketika server Python sedang tidak aktif.

---

## 2. Rincian Modul & Perubahan yang Diimplementasikan

### A. Modul Bridge HTTP 33 Cabor & Arbitrase Hibrida (`src/lib/api/`)
1. **[`src/lib/api/caborPythonBridge.ts`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/lib/api/caborPythonBridge.ts) (122 baris)**:
   - `computeCaborTelemetryViaPython(sportCode, durationMinutes, sessionRpe, sportSpecificMetrics)`:
     - Memanggil `POST /calculate/coach/cabor-telemetry` dengan timeout 2.5 detik (`AbortSignal.timeout(2500)`).
     - Memetakan otomatis input modal kekuatan (`setsCount`, `repsPerSet`, `weightKg`) menjadi array `sets` sesuai kontrak Pydantic `strength_engine.py`.
     - Mengembalikan `null` dengan log peringatan yang aman apabila Python Engine tidak terjangkau.
   - `computeHybridArbitrationViaPython(sessionsToday, knownInjuryJoints)`:
     - Memanggil `POST /calculate/coach/hybrid-arbitration` untuk mengevaluasi interferensi molekuler **AMPK vs mTORC1**, akumulasi **CNS drain**, dan tabrakan sendi anatomis.
2. **[`src/lib/api/coachPythonClient.ts`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/lib/api/coachPythonClient.ts) (264 baris)**:
   - Mengekspor ulang `computeCaborTelemetryViaPython` dan `computeHybridArbitrationViaPython` sebagai titik masuk klien Python terpadu sambil menjaga ukuran berkas $< 300$ baris.

### B. Integrasi Route API Multi-Sport (`src/app/api/coach/multi-sport/`)
1. **[`src/app/api/coach/multi-sport/route.ts`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/app/api/coach/multi-sport/route.ts) (164 baris)**:
   - **`GET ?mode=hybrid-arbitration`**: Memanggil `computeHybridArbitrationViaPython()` dan menyertakan `engineSource` (`python_engine` atau `typescript_fallback`) serta `pythonArbitration` pada respons JSON.
   - **`POST`**: Menjalankan `computeCaborTelemetryViaPython()` secara paralel dengan `sportCoordinatorRouter`, lalu melampirkan `pythonMetrics` ke dalam `agentPrescription.pythonEngineMetrics` dan respons JSON sebelum disimpan ke tabel `sport_activity_telemetry`.

---

## 3. Jaminan Kualitas & Pengujian (Quality Assurance)

| Komponen Pengujian | Perintah Eksekusi | Hasil Pengujian | Catatan |
| :--- | :--- | :---: | :--- |
| **Kompilasi TypeScript** | `npx tsc --noEmit` | **0 Errors** | Validasi tipe ketat pada bridge HTTP & API route |
| **Multi-Sport Coordinator** | `npm run test:coordinator` | **13 Passed, 0 Failed** | Verifikasi shared kernels, router, & persistensi DB |
| **FastAPI Python Engine** | `npm run test:python` | **94 Passed, 0 Failed** | Seluruh modul fisiologi 33 cabor & arbiter teruji |
| **Batas Baris File** | Audit internal | **$< 300$ Baris** | `122`, `264`, `164` baris |
| **Status Git** | `git status --short` | **Unstaged Working Tree** | Mematuhi kebijakan *NO GIT COMMITS* |
