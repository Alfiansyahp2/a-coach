# Laporan Audit Teknis: Evaluasi Catatan Perbaikan Database (`docs/12-improvement/database.md`)

- **Tanggal Audit**: 2026-12-31
- **Dokumen Sumber yang Diaudit**: [`docs/12-improvement/database.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/12-improvement/database.md)
- **Acuan Verifikasi Codebase**: [`schema.sql`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/schema.sql), [`src/lib/db/`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/lib/db/), [`scripts/tests/`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/scripts/tests/)
- **Kesimpulan Umum**: **4 dari 4 poin temuan pada `database.md` TERVERIFIKASI VALID** secara faktual terhadap skema PostgreSQL dan kode sumber saat ini.

---

## 1. Ringkasan Eksekutif Hasil Audit

| Poin | Ringkasan Temuan di `database.md` | Status Verifikasi | Tingkat Urgensi |
| :--- | :--- | :---: | :---: |
| **1** | Tabel `athlete_training_readiness` masih hardcoded untuk 2 cabor (`running` & `cycling`). | **TERVERIFIKASI VALID** | **Tinggi** |
| **2** | Dashboard belum menampilkan Heart Rate Zone, Elevation, dan metrik lanjutan lainnya. | **TERVERIFIKASI SEBAGIAN** | **Sedang** |
| **3** | Tabel `activities` masih flat, belum membedakan aktivitas tubuh langsung vs alat bantu, serta belum ada relasi FK per cabor. | **TERVERIFIKASI VALID** | **Kritis** |
| **4** | Strava API belum memiliki test suite sama sekali. | **TERVERIFIKASI VALID** | **Tinggi** |

---

## 2. Bedah Audit Mendalam per Poin

### Poin 1: `athlete_training_readiness` Terkunci pada 2 Cabor
- **Fakta di Codebase**:
  Pada [`schema.sql`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/schema.sql#L322-L370) (sesuai tangkapan layar [`image.png`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/12-improvement/image.png)), struktur kolom masih kaku:
  - `running_readiness`, `cycling_readiness`, `general_readiness`
  - `running_restrictions`, `cycling_restrictions`
- **Dampak**:
  Tidak mampu merepresentasikan kesiapan klinis untuk 31 cabor lain (misalnya: kesiapan tendon jari `SPORT_CLIMBING`, *concussion clearance* `SPORT_BOXING`, atau kesiapan SSP `SPORT_POWERLIFTING`).
- **Rekomendasi Perbaikan Skema**:
  1. Tambahkan kolom `sport_readiness JSONB NOT NULL DEFAULT '{}'::jsonb` pada `athlete_training_readiness` (atau buat tabel relasi `athlete_sport_readiness(id, user_id, sport_code, readiness_status, restrictions, evaluated_at)`).
  2. Pertahankan kolom `running_readiness` dan `cycling_readiness` sementara sebagai *backward-compatible projection* hingga seluruh modul kesehatan bermigrasi.

---

### Poin 2: Data Aktivitas (Heart Rate Zone, Elevation) Belum Tampil di Dashboard
- **Fakta di Codebase**:
  1. Di level database ([`schema.sql`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/schema.sql#L50-L72)), kolom `elevation_gain_meters`, `average_heartrate`, `max_heartrate`, `average_cadence`, `average_watts`, dan `calories` sudah ada.
  2. Di **Halaman Detail Aktivitas** ([`src/app/activities/[id]/page.tsx`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/app/activities/%5Bid%5D/page.tsx)), `estimateHeartRateZones()` dan elevasi sudah dirender.
  3. Namun di **Dashboard Utama** ([`src/app/page.tsx`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/app/page.tsx) dan `src/components/dashboard/*.tsx`), agregat **distribusi Heart Rate Zone** dan **Total Elevation Gain** memang belum ditampilkan.
  4. Selain itu, tabel `activities` belum menyimpan kolom `hr_zone_distribution JSONB` (zona HR riil per detik dari Strava), sehingga halaman detail masih harus mengestimasi zona secara matematis dari rata-rata HR.
- **Rekomendasi Perbaikan**:
  1. Tambahkan kolom opsional `hr_zone_seconds JSONB` dan `telemetry_streams JSONB` pada `activities` (atau tabel terpisah `activity_streams`) untuk menyimpan data zona HR riil.
  2. Tambahkan kartu ringkasan **Weekly Elevation Gain** & **Time-in-Zone Distribution** pada dashboard utama.

---

### Poin 3: Tabel `activities` Flat, Belum Membedakan Tubuh Langsung vs Alat Bantu, & Ketiadaan FK Cabor
- **Fakta di Codebase**:
  1. Pada [`schema.sql`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/schema.sql#L50-L72) (sesuai [`image-1.png`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/12-improvement/image-1.png)), `activities` menggunakan `sport_type VARCHAR(50)` datar tanpa Foreign Key.
  2. Tidak ada kolom atau FK ke [`athlete_equipment`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/schema.sql#L409-L426) untuk membedakan aktivitas murni bobot tubuh/kaki (Lari, Kalistenik, Renang) dengan aktivitas yang bergantung pada alat bantu mekanis/eksternal (Sepeda Road/MTB, Dayung Ergometer, Panahan, Barbel).
  3. **Temuan Tambahan Audit**:
     - Tabel `sport_activity_telemetry` ([`schema.sql`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/schema.sql#L453-L466)) **tidak memiliki kolom `activity_id` FK** ke `activities(id)`. Akibatnya, penghubungan di halaman detail saat ini terpaksa mencocokkan berdasarkan selisih waktu sesi ($\pm 12$ jam), yang berisiko salah kait jika atlet berlatih 2 kali dalam sehari.
     - [`src/lib/db/sportRepo.ts`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/lib/db/sportRepo.ts) melakukan query ke tabel `sport_types`, namun definisi `CREATE TABLE sport_types` **belum tercantum di `schema.sql`**.
- **Rekomendasi Perbaikan Skema**:
  1. Resmikan tabel master `sport_types` (atau `sport_catalog`) di `schema.sql` dengan atribut: `code` (PK), `cluster`, `biomechanical_modality` (`BODYWEIGHT_DIRECT` | `EQUIPMENT_ASSISTED` | `IMPACT_CONTACT`), dan `is_distance_based`.
  2. Tambahkan pada `activities`:
     - `sport_code VARCHAR(50) REFERENCES sport_types(code)`
     - `equipment_id UUID REFERENCES athlete_equipment(id) ON DELETE SET NULL`
  3. Tambahkan pada `sport_activity_telemetry`:
     - `activity_id UUID REFERENCES activities(id) ON DELETE CASCADE` (beserta index unik/relasi 1:1 ke `activities`).

---

### Poin 4: Strava API Belum Memiliki Automated Test
- **Fakta di Codebase**:
  Dari 20 berkas uji otomatis di [`scripts/tests/`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/scripts/tests/), **belum ada satu pun unit test atau integration test** yang menguji [`src/lib/strava.ts`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/lib/strava.ts) maupun route `src/app/api/strava/*` (`authorize`, `callback`, `sync`, `disconnect`, `status`).
- **Catatan Penting**:
  Pengujian API Strava tidak harus menunggu akun/kredensial Strava produksi yang aktif. Pengujian dapat dijalankan secara deterministik menggunakan **mock `fetch` / HTTP stub** untuk memverifikasi alur refresh token OAuth, penanganan *rate limit* (`429`), serta pemetaan payload aktivitas Strava ke skema `activities`.
- **Rekomendasi Perbaikan**:
  Buat `scripts/tests/test_strava_integration.js` dengan mock `fetch` untuk menguji `src/lib/strava.ts` dan handler `/api/strava/sync` tanpa bergantung pada jaringan eksternal.

---

## 3. Prioritas Eksekusi yang Disarankan

1. **Prioritas 1 (Integritas Relasi)**: Tambahkan `activity_id` FK pada `sport_activity_telemetry`, resmikan `sport_types` di `schema.sql`, serta tambahkan `sport_code` & `equipment_id` di `activities`.
2. **Prioritas 2 (Skalabilitas 33 Cabor)**: Perluas `athlete_training_readiness` dengan kolom `sport_readiness JSONB` agar tidak terkunci pada Lari & Sepeda.
3. **Prioritas 3 (Reliabilitas Strava)**: Tambahkan test suite terisolasi berbasis mock untuk `src/lib/strava.ts` dan route sinkronisasi Strava.
4. **Prioritas 4 (Telemetry Dashboard)**: Simpan `hr_zone_seconds` dan tampilkan agregat zona HR serta total elevasi pada dashboard utama.
