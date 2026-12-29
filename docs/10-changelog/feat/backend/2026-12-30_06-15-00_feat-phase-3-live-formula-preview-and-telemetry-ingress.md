# Changelog: Phase 3 — Kalkulator Live Formula Preview 6 Klaster & Integrasi Ingress Modal (`feat/ui`)

- **Tanggal & Waktu**: 2026-12-30 06:15:00 WIB
- **Tipe**: `feat(domain)` / `feat(ui)` / `telemetry` / `sports-science`
- **Commit Message Rujukan**: `feat(sports): implement deterministic live formula preview calculator across 6 physiological clusters for modal ingress` *(Uncommitted / Unstaged Working Tree)*
- **Branch**: `feat/ui`
- **Dokumen Terkait**:
  - [`docs/11-ai/10-SPESIFIKASI_UX_SELEKSI_CABOR_DINAMIS_DAN_TELEMETRI_INSTAN.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/11-ai/10-SPESIFIKASI_UX_SELEKSI_CABOR_DINAMIS_DAN_TELEMETRI_INSTAN.md)
  - [`docs/11-ai/09-SPESIFIKASI_FORMULA_DAN_KALKULASI_MATEMATIS_33_CABOR.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/11-ai/09-SPESIFIKASI_FORMULA_DAN_KALKULASI_MATEMATIS_33_CABOR.md)

---

## 1. Latar Belakang & Rasional Perubahan

Pada spesifikasi UX **Phase 3 (Zero-Friction Ingress & Live Preview Teaser)**, atlet tidak boleh dibebani untuk menghitung sendiri rasio beban, 1RM, atau indeks kelelahan sebelum menyimpan sesi latihan. Saat atlet mengetikkan 2–3 variabel mentah di modal pencatatan aktivitas, sistem harus langsung menampilkan pratinjau hasil formula sains olahraga secara *real-time*.

Sebelumnya, form telemetri modal ([`StrengthTelemetryFields.tsx`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/components/activity/modal/telemetry/StrengthTelemetryFields.tsx)) hanya menampilkan angka estimasi tonase dasar tanpa estimasi **1RM Brzycki**, **Sheiko INOL**, ataupun pratinjau formula untuk 5 klaster olahraga lainnya.

---

## 2. Rincian Modul & Perubahan yang Diimplementasikan

### A. Mesin Kalkulasi Pratinjau Deterministik (`src/lib/domain/sports/`)
1. **[`src/lib/domain/sports/liveTelemetryPreview.ts`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/lib/domain/sports/liveTelemetryPreview.ts) (199 baris)**:
   - Mengimplementasikan fungsi murni `computeLiveFormulaPreview(input)` untuk 6 klaster fisiologis:
     - **Strength & Power**: Total Tonase ($kg$), estimasi **1RM Brzycki** (dengan fallback Epley untuk $\ge 37$ reps), dan **Sheiko INOL** beserta klasifikasi zona (`Underload / Teknik`, `Volume Optimal`, `Intensitas Tinggi`, `Overload Danger (>2.0)`).
     - **Combat & Martial Arts**: Waktu aktif ronde, estimasi Strain (`AU`), pengali kelelahan cengkeraman **BJJ Gi ($1.25\times$)**, dan pemicu peringatan protokol **SCAT6** pada $\ge 5$ ronde benturan penuh.
     - **Aquatic**: Skor **SWOLF** ($strokeRate + lapTime$) dan konversi **Pace /100m**.
     - **Team Field & Court**: Estimasi **Catapult PlayerLoad** (`AU`) dan kepadatan **High-Speed Running (HSR)** (`m/mnt`) dengan peringatan beban hamstring.
     - **Racquet & Precision**: **Draw Volume** (`kg`) & **Hold TUT** (panahan) atau **Rotator Cuff Load** (`AU`) untuk olahraga raket.
     - **Functional & Extreme**: Kepadatan **Metcon** (`/mnt`) dan **Pulley Strain** (`AU`) dengan peringatan katrol jari **A2/A4**.

### B. Komponen Banner & Integrasi Form Modal (`src/components/activity/modal/`)
1. **[`src/components/activity/modal/telemetry/LiveFormulaPreviewBanner.tsx`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/components/activity/modal/telemetry/LiveFormulaPreviewBanner.tsx) (55 baris)**:
   - Komponen UI reaktif yang menampilkan hasil kalkulasi langsung beserta badge status zona fisiologis.
2. **[`src/components/activity/modal/telemetry/CombatAquaticFields.tsx`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/components/activity/modal/telemetry/CombatAquaticFields.tsx) (134 baris)**:
   - Menambahkan toggle `Mode Gi (1.25x Grip)` pada input telemetri bela diri untuk mendukung perhitungan faktor cengkeraman BJJ/Judo.
3. **[`src/components/activity/modal/SportSpecificTelemetryFields.tsx`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/components/activity/modal/SportSpecificTelemetryFields.tsx) (177 baris)** & **[`src/components/activity/modal/ActivityManualFormFields.tsx`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/components/activity/modal/ActivityManualFormFields.tsx) (216 baris)**:
   - Meneruskan total durasi sesi (menit) dan menyematkan `<LiveFormulaPreviewBanner />` secara langsung pada seluruh blok klaster telemetri.

---

## 3. Jaminan Kualitas & Pengujian (Quality Assurance)

| Komponen Pengujian | Perintah Eksekusi | Hasil Pengujian | Catatan |
| :--- | :--- | :---: | :--- |
| **Kompilasi TypeScript** | `npx tsc --noEmit` | **0 Errors** | Seluruh tipe input/output pratinjau tervalidasi ketat |
| **UI Telemetry Ingress** | `npm run test:ui-telemetry` | **14 Passed, 0 Failed** | Verifikasi formula klaster & arbitrase hibrida |
| **Batas Baris File** | Audit internal | **$< 300$ Baris** | `199`, `55`, `177`, `134`, `216` baris |
| **Status Git** | `git status --short` | **Unstaged Working Tree** | Tidak ada commit git yang dibuat |
