# Changelog: Phase 4 — Polymorphic Activity Detail Cards Lintas Klaster Cabor (`feat/ui`)

- **Tanggal & Waktu**: 2026-12-30 06:55:00 WIB
- **Tipe**: `feat(ui)` / `feat(telemetry)` / `clean-architecture`
- **Commit Message Rujukan**: `feat(activity-detail): implement polymorphic sport-specific telemetry cards across all 6 physiological clusters` *(Uncommitted / Unstaged Working Tree)*
- **Branch**: `feat/ui`
- **Dokumen Terkait**:
  - [`docs/11-ai/10-SPESIFIKASI_UX_SELEKSI_CABOR_DINAMIS_DAN_TELEMETRI_INSTAN.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/11-ai/10-SPESIFIKASI_UX_SELEKSI_CABOR_DINAMIS_DAN_TELEMETRI_INSTAN.md)
  - [`docs/11-ai/09-SPESIFIKASI_FORMULA_DAN_KALKULASI_MATEMATIS_33_CABOR.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/11-ai/09-SPESIFIKASI_FORMULA_DAN_KALKULASI_MATEMATIS_33_CABOR.md)

---

## 1. Latar Belakang & Rasional Perubahan

Pada implementasi sebelumnya, halaman detail aktivitas ([`src/app/activities/[id]/page.tsx`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/app/activities/%5Bid%5D/page.tsx)) secara seragam memaksakan tampilan metrik ketahanan siklik (peta rute GPS, pace `min/km`, kecepatan `km/j`, dan rasio waktu bergerak) untuk semua jenis olahraga. Akibatnya, aktivitas non-siklik seperti Powerlifting, Tinju/BJJ, Sepak Bola, Bulu Tangkis, atau Panjat Tebing menampilkan metrik jarak/pace kosong tanpa telemetri domain spesifiknya.

Melalui **Phase 4 (Polymorphic Activity Detail View)**, halaman detail kini beradaptasi secara otomatis berdasarkan klaster fisiologis cabang olahraga yang dicatat.

---

## 2. Rincian Modul & Komponen yang Dibuat / Diperbarui

### A. Kartu Telemetri Khusus Klaster (`src/components/activity/detail/cards/`)
1. **[`ActivityStrengthCards.tsx`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/components/activity/detail/cards/ActivityStrengthCards.tsx) (115 baris)**:
   - Menyajikan **Total Tonase** ($kg$), **Estimasi 1RM Brzycki** beserta rasio terhadap berat badan atlet ($\times\text{BW}$), **Sheiko INOL Fatigue Gauge** (`Underload`, `Optimal Stimulus`, `High CNS Strain`, `Overload (>2.0)`), dan **CNS & Tendon Guard**.
2. **[`ActivityCombatCards.tsx`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/components/activity/detail/cards/ActivityCombatCards.tsx) (98 baris)**:
   - Menyajikan **Volume Ronde**, **Combat Strain (`AU`)** dengan pengali isometrik **Gi $1.25\times$** untuk BJJ/Judo, **Puncak Kardio** (`max_heartrate` & `average_heartrate`), dan status protokol gegar otak **SCAT6**.
3. **[`ActivityTeamCards.tsx`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/components/activity/detail/cards/ActivityTeamCards.tsx) (91 baris)**:
   - Menyajikan estimasi **Catapult PlayerLoad (`AU`)**, **High-Speed Running (`HSR m`)** beserta kepadatan ($m/\text{mnt}$), jumlah **Sprint Eksplosif**, dan **Hamstring Guard**.
4. **[`ActivityPrecisionExtremeCards.tsx`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/components/activity/detail/cards/ActivityPrecisionExtremeCards.tsx) (119 baris)**:
   - Menangani klaster **Raket & Presisi** (Total Anak Panah/Smash, Draw Volume $kg$ atau Rotator Cuff Load `AU`, Tendon Guard) serta klaster **Fungsional & Ekstrem** (Metcon/WOD density, Pulley Strain, dan peringatan katrol jari **A2/A4**).

### B. Deck Polimorfik & Integrasi Halaman Detail
1. **[`ActivitySportPolymorphicDeck.tsx`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/components/activity/detail/ActivitySportPolymorphicDeck.tsx) (124 baris)**:
   - Menyediakan `resolveSportCluster(sportType)` menggunakan [`findSystemSport`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/lib/domain/sports/systemSportsRegistry.ts) dengan fallback kata kunci, lalu me-render kartu telemetri klaster yang tepat.
2. **[`src/app/activities/[id]/page.tsx`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/app/activities/%5Bid%5D/page.tsx) (185 baris)**:
   - Mengambil data telemetri dari `getSportActivityTelemetry`, mencocokkan record berdasarkan `sport_code` dan jendela waktu sesi, menampilkan `<ActivitySportPolymorphicDeck />` untuk klaster non-siklik, serta menyembunyikan peta GPS dan kartu kinematika jarak jika aktivitas non-siklik tidak memiliki jarak.

---

## 3. Jaminan Kualitas & Pengujian (Quality Assurance)

| Komponen Pengujian | Perintah Eksekusi | Hasil Pengujian | Catatan |
| :--- | :--- | :---: | :--- |
| **Kompilasi TypeScript** | `npx tsc --noEmit` | **0 Errors** | Validasi tipe ketat lintas halaman detail & komponen kartu |
| **Batas Baris File** | Audit internal | **$< 300$ Baris** | `115`, `98`, `91`, `119`, `124`, `185` baris |
| **Status Git** | `git status --short` | **Unstaged Working Tree** | Mematuhi kebijakan *NO GIT COMMITS* |
