# Master Engineering Changelog Index & Ecosystem Catalog

**Status:** CONFIRMED & AUDITED  
**Repository:** `project_strava` (Personal Sports Training & Performance Platform)  
**Total Changelog Records:** 114 Berkas Dokumentasi Aktif  
**Owner:** Principal UI/UX Architect & Lead Telemetry Engineer  

---

## 1. Ikhtisar Direktori Changelog (*Executive Directory Map*)

Dokumen ini berfungsi sebagai **katalog navigasi resmi dan pengindeks kronologis** untuk seluruh berkas changelog yang mencatat setiap iterasi rekayasa perangkat lunak pada repositori `project_strava`.

Setiap perubahan kode dicatat secara granular sesuai domain fitur dan cabang pengembangan (*feature branches*), mematuhi prinsip *Clean Architecture* dan kebijakan visual *Anti-AI-Slop*.

```
docs/10-changelog/
├── CHANGELOG.md                 # 🏛️ Master Foundation v1.0.0 (01 Nov 2026)
├── README.md                    # 📑 Katalog & Indeks Utama (Dokumen ini)
├── main/                        # 🚀 Rilis Master & Integrasi Makro (3 berkas)
├── refactor/                    # 🛡️ Dekomposisi Berkas & Clean Architecture (17 berkas)
└── feat/                        # ⚡ Modul Fitur Berdasarkan Domain:
    ├── ui/                      # 🎨 Antarmuka, Obsidian Telemetry, & Kalender (38 berkas)
    ├── backend/                 # ⚙️ Python Sports Science Engine, DB, & API (27 berkas)
    ├── personal-record/         # 🏆 Personal Records & Analisis Rekap Pro (9 berkas)
    ├── training/                # 🚴 Kalender Latihan & AI Coach Engine (3 berkas)
    ├── health/                  # 🩺 Profil Kesehatan & Kesiapan Klinis (2 berkas)
    ├── profile/                 # 👤 Biometrik Atlet & Riwayat Prosedur Medis (2 berkas)
    └── strava/                  # 🔗 Integrasi Strava API v3
        ├── oauth-handshake/     # 🔐 OAuth 2.0 & Enkripsi Token AES-256 (1 berkas)
        └── activity-ingestion/  # 📥 Webhook & Pipeline Ingesti Sesi (1 berkas)
```

---

## 2. Katalog Domain & Riwayat Iterasi

### A. Antarmuka Atletik & Desain Sistem ([`feat/ui/`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/ui/)) — 39 Berkas

Mencatat evolusi visual antarmuka dari fase awal hingga kalender multi-model & telemetri multi-sport:

- **Dynamic Athlete Repertoire, Sport Vault Modal 33 Cabor, & Integrasi Sidebar Navigation**:
  - [`2026-11-24_13-40-00_feat-dynamic-athlete-repertoire-sport-vault-modal-and-sidebar-integration.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/ui/2026-11-24_13-40-00_feat-dynamic-athlete-repertoire-sport-vault-modal-and-sidebar-integration.md) — Implementasi arsitektur UX *Dynamic Athlete Repertoire* untuk atlet yang saat ini aktif di 2 cabor (Lari & Sepeda) tanpa polusi 31 tab kosong di feed. Memperkenalkan modal katalog `SportVaultModal` dengan status `🟢 Formula Siap` untuk 33 cabor dunia, filter adaptif feed dengan tombol `[ + Cabor (33) ]`, serta integrasi navigasi `Direktori 33 Cabor [33]` dan `+ Aktifkan Coach [VAULT]` di sidebar tanpa reload halaman.
- **Mesin Icon Khusus 33 Cabang Olahraga Sistem (Specialized Sport Icons Engine)**:
  - [`2026-11-20_13-35-00_feat-specialized-sport-icons-for-33-cabor-and-reusable-icon-engine.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/ui/2026-11-20_13-35-00_feat-specialized-sport-icons-for-33-cabor-and-reusable-icon-engine.md) — Implementasi komponen modular `<SportIcon />` dengan pemetaan icon unik & presisi untuk masing-masing dari 33 cabor dunia (mengeliminasi penggunaan icon sepeda/dumbbell generik pada cabor lain), 8 icon SVG buatan tangan, fallback kluster otomatis, dan test suite verifikasi 42 checks.
- **Penyelarasan Pemilih Cabor dengan 33 Cabor Resmi Sistem**:
  - [`2026-11-20_13-20-00_feat-system-sports-selector-alignment-and-33-cabor-registry.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/ui/2026-11-20_13-20-00_feat-system-sports-selector-alignment-and-33-cabor-registry.md) — Penyelarasan penuh pemilih cabor modal dengan 33 cabor terdaftar sistem, tab filter kluster, pencarian live, serta remediasi bug visual duplikasi tanda plus dan teks terpotong.
- **Kontrol Auto-Generate UI Cabor Coach (Schema-Driven Adaptive UI Control)**:
  - [`2026-11-20_13-00-00_feat-schema-driven-dynamic-sport-coach-ui-generator-control.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/ui/2026-11-20_13-00-00_feat-schema-driven-dynamic-sport-coach-ui-generator-control.md) — Implementasi kontrol UI dinamis berbasis skema deklaratif yang langsung men-generate antarmuka form telemetri dan panel AI coach debrief seketika saat cabor baru ditambahkan.
- **Ingress Telemetri Multi-Sport & Radar Kapasitas Atlet Hibrida (Phase 8)**:
  - [`2026-11-19_11-30-00_feat-ui-ingress-multi-sport-telemetry-widgets-and-radar-chart-phase-8.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/ui/2026-11-19_11-30-00_feat-ui-ingress-multi-sport-telemetry-widgets-and-radar-chart-phase-8.md) — Implementasi entri telemetri modular dinamis 33 cabor, *hexagonal capacity radar chart* atlet hibrida, serta *dynamic telemetry badges* pada kartu aktivitas.
- **Kalender Multi-Model & Command Deck**:
  - [`2026-11-14_07-26-00_feat-minimalist-view-selector-labels-and-number-cleanup.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/ui/2026-11-14_07-26-00_feat-minimalist-view-selector-labels-and-number-cleanup.md) — Perampingan selektor model kalender & eliminasi badge berlebih.
  - [`2026-11-14_07-22-00_feat-training-calendar-ui-audit-and-quick-wins-refinements.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/ui/2026-11-14_07-22-00_feat-training-calendar-ui-audit-and-quick-wins-refinements.md) — Audit holistik 4 tindakan penyempurnaan cepat.
  - [`2026-11-13_18-25-00_feat-multi-model-calendar-suite-kinetic-journal-gantt-and-micro-hud.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/ui/2026-11-13_18-25-00_feat-multi-model-calendar-suite-kinetic-journal-gantt-and-micro-hud.md) — Implementasi 7 model kalender atletik terpadu.
  - [`2026-11-12_08-20-00_docs-calendar-ui-design-variants-specification-and-multi-model-catalog.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/ui/2026-11-12_08-20-00_docs-calendar-ui-design-variants-specification-and-multi-model-catalog.md) — Master spesifikasi 5+ varian antarmuka kalender.
  - [`2026-11-12_07-45-00_feat-training-calendar-pro-redesign-month-grid-and-sleek-command-bar.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/ui/2026-11-12_07-45-00_feat-training-calendar-pro-redesign-month-grid-and-sleek-command-bar.md) — Redesain grid bulan 8-kolom & bilah kendali ramping.
- **Desain Sistem & Avionics HUD**:
  - [`2026-11-10_13-15-00_feat-global-avionics-hud-ui-overhaul.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/ui/2026-11-10_13-15-00_feat-global-avionics-hud-ui-overhaul.md) — Overhaul antarmuka avionics telemetry global.
  - [`2026-11-10_12-38-00_feat-codebase-alignment-with-design-system-and-anti-ai-slop.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/ui/2026-11-10_12-38-00_feat-codebase-alignment-with-design-system-and-anti-ai-slop.md) — Penyelarasan prinsip anti-AI-slop.
- **Modul Taktil & Interaksi**:
  - [`2026-11-10_11-55-00_feat-open-book-multi-step-checkin-and-injury-assessment.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/ui/2026-11-10_11-55-00_feat-open-book-multi-step-checkin-and-injury-assessment.md) — Lembar check-in buku taktil & skrining cedera.
  - [`2026-11-05_19-10-00_feat-open-book-activity-telemetry-notebook-modal.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/ui/2026-11-05_19-10-00_feat-open-book-activity-telemetry-notebook-modal.md) — Modal buku catatan fisik dua halaman.

---


### B. Backend & Mesin Komputasi Sains Olahraga ([`feat/backend/`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/)) — 30 Berkas

- [`2026-12-30_13-15-00_feat-phase-5-nextjs-to-python-cabor-telemetry-bridge.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/2026-12-30_13-15-00_feat-phase-5-nextjs-to-python-cabor-telemetry-bridge.md) — Implementasi Phase 5 Bridge Next.js API ke FastAPI Python Engine (`caborPythonBridge.ts` & `/api/coach/multi-sport`): Menghubungkan route Next.js ke endpoint `/calculate/coach/cabor-telemetry` dan `/calculate/coach/hybrid-arbitration` secara paralel dengan fallback TypeScript yang aman.
- [`2026-12-30_06-55-00_feat-phase-4-polymorphic-activity-detail-telemetry-cards.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/2026-12-30_06-55-00_feat-phase-4-polymorphic-activity-detail-telemetry-cards.md) — Implementasi Phase 4 Polymorphic Activity Detail View (`ActivitySportPolymorphicDeck.tsx` & kartu klaster Strength, Combat, Team, Precision/Extreme): Adaptasi halaman detail aktivitas berdasarkan klaster fisiologis dari `sport_activity_telemetry` tanpa menampilkan peta GPS atau pace kosong pada cabor non-siklik.
- [`2026-12-30_06-15-00_feat-phase-3-live-formula-preview-and-telemetry-ingress.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/2026-12-30_06-15-00_feat-phase-3-live-formula-preview-and-telemetry-ingress.md) — Implementasi Phase 3 Live Formula Preview (`liveTelemetryPreview.ts`): Kalkulasi real-time 6 klaster fisiologis (Tonase, 1RM Brzycki, Sheiko INOL, SWOLF, Catapult PlayerLoad, Draw Volume, dan mode BJJ Gi 1.25x) beserta integrasi `<LiveFormulaPreviewBanner />` pada modal ingress.
- [`2026-11-23_01-10-00_refactor-phase-1-strength-rpe-calibration-and-calisthenics-levers.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/2026-11-23_01-10-00_refactor-phase-1-strength-rpe-calibration-and-calisthenics-levers.md) — Refaktor Fase 1 Mesin Kekuatan (`strength_engine.py`): Kalibrasi 1RM berbasis RPE/RIR (Reactive Training Systems), progresi tuas biomekanika kalistenik (Tuck, Adv Tuck, Straddle, Full), penanganan aman sesi kosong (guard clause), dan pengali kelelahan SSP non-linier Boris Sheiko untuk angkatan berat $\ge 90\%$.
- [`2026-11-23_00-50-00_feat-phase-6-systemic-fatigue-arbiter-and-multi-sport-ingress.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/2026-11-23_00-50-00_feat-phase-6-systemic-fatigue-arbiter-and-multi-sport-ingress.md) — Implementasi Fase 6 Arbitrase Kelelahan Sistemik & Multi-Sport Ingress API (`systemic_arbiter.py`): Jendela interferensi molekuler AMPK vs mTORC1 (jeda minimal 6 jam), akumulasi indeks pengurasan SSP global harian (CNS drain), matriks tubrukan biomekanis sendi rentan dengan riwayat cedera klinis, dan dispatcher ingress telemetri universal 33 cabor dunia.
- [`2026-11-23_00-38-00_feat-phase-5-functional-extreme-sports-physiology-engine.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/2026-11-23_00-38-00_feat-phase-5-functional-extreme-sports-physiology-engine.md) — Implementasi Fase 5 Mesin Fisiologi Fungsional & Ekstrem (`functional_extreme_engine.py`): daya kerja aktif Metcon & penalti transisi, tegangan katrol tendon jari panjat tebing A2/A4, puncak gaya reaksi tanah pendaratan (GRF), rasio dayung ombak selancar, indeks asimetri dorongan skateboard, kompresi aksial pergelangan tangan senam artistik, dan 10 uji Pytest baru.
- [`2026-11-23_00-25-00_feat-phase-4-racquet-precision-sports-physiology-engine.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/2026-11-23_00-25-00_feat-phase-4-racquet-precision-sports-physiology-engine.md) — Implementasi Fase 4 Mesin Fisiologi Raket & Presisi Neuromuskular (`racquet_precision_engine.py`): volume tarikan panahan (lbs/kg), indeks getaran penahanan anchor panahan (tremor index), sinkronisasi kardiomotorik diastolik menembak presisi, beban rotasi bahu servis tenis, kinetika jump smash bulu tangkis, densitas gerak kaki tenis meja, degradasi postural sway, dan 10 uji Pytest baru.
- [`2026-11-22_07-20-00_feat-phase-3-intermittent-team-field-court-sports-physiology-engine.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/2026-11-22_07-20-00_feat-phase-3-intermittent-team-field-court-sports-physiology-engine.md) — Implementasi Fase 3 Mesin Fisiologi Beregu & Lapangan Intermiten (`team_engine.py`): Catapult PlayerLoad triaksial, zonasi kecepatan Bradley HSR, alarm lonjakan risiko hamstring, energi kinetik pendaratan & tendinopati patellar (kunci pliometrik 48 jam), degradasi eksentrik neuromuskular CMJ, mikrode-selerasi futsal, tubrukan rugbi, postur membungkuk hoki lapangan, dan 10 uji Pytest baru.
- [`2026-11-22_07-15-00_feat-phase-2-combat-sports-physiology-engine-implementation.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/2026-11-22_07-15-00_feat-phase-2-combat-sports-physiology-engine-implementation.md) — Implementasi Fase 2 Mesin Fisiologi Bela Diri & Kontak Fisik (`combat_engine.py`): punch density, partisi beban MMA (standup vs matras), gerbang gegar otak SCAT6, kerja lemparan Judo Nage-Waza (kJ), indeks impak tulang kering Muay Thai, regangan isometrik BJJ, dan 10 uji Pytest baru.
- [`2026-11-21_19-35-00_feat-phase-1-strength-power-hypertrophy-engine-implementation.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/2026-11-21_19-35-00_feat-phase-1-strength-power-hypertrophy-engine-implementation.md) — Implementasi Fase 1 Mesin Fisiologi Kekuatan, Daya & Hipertrofi (`strength_engine.py`): 1RM Brzycki & Epley, volume tonase kumulatif, Sheiko INOL, VBT velocity loss cut-off, torsi kalistenik, evaluasi pengurasan SSP (CNS drain), dan 8 uji Pytest baru.
- [`2026-11-21_09-30-00_feat-sports-science-mathematics-and-33-cabor-calculation-specification.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/2026-11-21_09-30-00_feat-sports-science-mathematics-and-33-cabor-calculation-specification.md) — Spesifikasi formula deterministik & kalkulasi matematis komprehensif untuk seluruh 33 cabor dunia lintas 6 klaster fisiologis serta arbitrase atlet hibrida.
- [`2026-11-18_10-30-00_feat-multi-sport-ai-coordinator-and-shared-science-kernels-phase-1.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/2026-11-18_10-30-00_feat-multi-sport-ai-coordinator-and-shared-science-kernels-phase-1.md) — Implementasi Phase 1: Koordinator Multi-Sport AI, 3 shared science kernels (Foster sRPE, Gabbett ACWR, Issurin Block Periodization), PostgreSQL Tabel 18 sport_activity_telemetry, dan 13 uji verifikasi otomatis.
- [`2026-11-16_09-58-00_feat-dynamic-ground-truth-telemetry-and-record-synchronization.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/2026-11-16_09-58-00_feat-dynamic-ground-truth-telemetry-and-record-synchronization.md) — Dynamic ground-truth telemetry engine, equipment mileage subquery, dan personal record synchronization.

- [`2026-11-14_08-16-00_feat-backend-full-stack-audit-complete-bola-and-sport-persistence.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/2026-11-14_08-16-00_feat-backend-full-stack-audit-complete-bola-and-sport-persistence.md) — Penyelesaian 100% remediasi audit: BOLA defense, session auth guard kriptografis, & persistensi tabel sport_types.
- [`2026-11-14_07-55-00_feat-backend-full-stack-audit-remediation-and-p0-p1-validation.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/2026-11-14_07-55-00_feat-backend-full-stack-audit-remediation-and-p0-p1-validation.md) — Remediasi temuan audit P0/P1, integrasi basis data riil, & validasi 97 tes lulus.
- [`2026-11-11_05-35-00_feat-python-sports-science-engine-and-streak-thermodynamics-decoupling.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/2026-11-11_05-35-00_feat-python-sports-science-engine-and-streak-thermodynamics-decoupling.md) — FastAPI micro-engine mandiri port 8000 & termodinamika streak.
- [`2026-11-09_20-45-00_feat-weekly-recap-engine-audit-and-timezone-remediation.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/2026-11-09_20-45-00_feat-weekly-recap-engine-audit-and-timezone-remediation.md) — Audit timezone UTC+7 & batas minggu retrospektif.
- [`2026-11-07_08-30-00_feat-backend-hardening-phase-1-and-phase-2-remediation.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/2026-11-07_08-30-00_feat-backend-hardening-phase-1-and-phase-2-remediation.md) — Hardening API endpoint & integritas repositori.
- [`2026-11-04_08-55-00_feat-authoritative-primary-goal-engine-and-single-effort-architecture.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/2026-11-04_08-55-00_feat-authoritative-primary-goal-engine-and-single-effort-architecture.md) — Engine target utama Century Ride 100km.
- [`2026-11-02_20-45-00_feat-full-body-anatomical-taxonomy-and-kinematic-injury-engine.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/backend/2026-11-02_20-45-00_feat-full-body-anatomical-taxonomy-and-kinematic-injury-engine.md) — Taksonomi anatomi & proteksi ligamen ATFL.

---

### C. Dekomposisi Kode & Clean Architecture ([`refactor/`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/refactor/)) — 17 Berkas

- [`2026-11-23_02-05-00_refactor-phase-5-and-6-functional-extreme-and-systemic-arbiter.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/refactor/2026-11-23_02-05-00_refactor-phase-5-and-6-functional-extreme-and-systemic-arbiter.md) — Refaktor Fase 5 & 6: Fallback estimasi gaya tumpuan ujung jari panjat tebing dari bobot badan atlet ($40\%\text{ BW}$ crimp), deteksi kebocoran pacing transisi Metcon ($> 30\%$), safeguard jadwal latihan kosong arbitrase hibrida, ekspansi taksonomi matriks tubrukan biomekanis sendi 33 cabor dunia, relaksasi validasi Pydantic durasi $\ge 0.0$, dan safeguard sesi kosong.
- [`2026-11-23_01-45-00_refactor-phase-3-and-4-team-catapult-and-racquet-precision.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/refactor/2026-11-23_01-45-00_refactor-phase-3-and-4-team-catapult-and-racquet-precision.md) — Refaktor Fase 3 & 4: Penskalaan frekuensi sampling Catapult PlayerLoad ($100\text{ Hz}$ IMU vs $10\text{ Hz}$ GPS), batas proteksi paparan sprint akut tanpa baseline ($> 300\text{ m}$ Aspetar protocol), kriteria ganda tendinopati patellar ($> 60$ lompatan atau $\ge 200\text{ kJ}$ energi impak), penalti waktu tahan busur panahan ($> 4.5\text{ s}$ per anak panah), gerbang kardiomotorik asinkron kritis (`CRITICAL_ASYNC` $< 50\%$), relaksasi validasi Pydantic durasi $\ge 0.0$, dan safeguard sesi kosong.
- [`2026-11-23_01-25-00_refactor-phase-2-combat-scat6-rotational-and-partner-fallback.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/refactor/2026-11-23_01-25-00_refactor-phase-2-combat-scat6-rotational-and-partner-fallback.md) — Refaktor Fase 2 Mesin Bela Diri (`combat_engine.py`): Pembobotan akselerasi sudut/rotasional benturan kepala SCAT6 (faktor $1.5\times$ shear stress), trigger otomatis suspensi 7 hari ($\ge 6$ benturan rotasional), fallback bobot badan referensi ($75.0\text{ kg}$) pada lemparan Judo Nage-Waza, pengali kelelahan cengkeraman lengan bawah BJJ Gi ($1.25\times$), dan *guard clause* sesi ronde kosong.
- [`2026-11-23_01-10-00_refactor-phase-1-strength-rpe-calibration-and-calisthenics-levers.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/refactor/2026-11-23_01-10-00_refactor-phase-1-strength-rpe-calibration-and-calisthenics-levers.md) — Refaktor Fase 1 Mesin Kekuatan (`strength_engine.py`): Kalibrasi 1RM berbasis RPE/RIR (Reactive Training Systems), progresi tuas biomekanika kalistenik (Tuck, Adv Tuck, Straddle, Full), penanganan aman sesi kosong (guard clause), dan pengali kelelahan SSP non-linier Boris Sheiko untuk angkatan berat $\ge 90\%$.
- [`2026-11-20_19-00-00_refactor-facade-elimination-formatters-db-agents.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/refactor/2026-11-20_19-00-00_refactor-facade-elimination-formatters-db-agents.md) — Eliminasi berkas facade redundan `formatters.ts`, `db.ts`, dan direktori `coach/agents/`, pemindahan 47 impor UI/domain ke kanonikal `@/lib/shared/formatters`, serta verifikasi 100% build dan 18 test suite.
- [`2026-11-20_14-30-00_refactor-legacy-facade-elimination-and-canonical-import-alignment.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/refactor/2026-11-20_14-30-00_refactor-legacy-facade-elimination-and-canonical-import-alignment.md) — Eliminasi berkas *legacy facade/shim* usang (`streakDateUtils.ts`, `activityRepo.ts`, `healthRepo.ts`, serta 35 berkas shim `agents/`), penyelarasan impor kanonikal langsung, dan verifikasi nol regresi pada 18 test suite.
- [`2026-11-20_14-00-00_refactor-clean-vertical-slice-architecture-by-sport.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/refactor/2026-11-20_14-00-00_refactor-clean-vertical-slice-architecture-by-sport.md) — Implementasi arsitektur Clean Vertical Slice per cabang olahraga: pembagian 33 cabor ke dalam micro-domain folder mandiri (`sports/<cabor>/`), pemisahan inti orkestrator (`core/`), penegakan isolasi *Zero Inter-Sport Coupling*, dan verifikasi otomatis 202 pengujian arsitektur.
- [`2026-11-16_19-30-00_refactor-clean-architecture-facade-elimination-and-date-unification.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/refactor/2026-11-16_19-30-00_refactor-clean-architecture-facade-elimination-and-date-unification.md) — Eliminasi 15 berkas *backward-compatibility facade* usang di root directory dan unifikasi manipulasi tanggal ISO 8601 UTC+7.
- [`2026-11-11_06-15-00_refactor-bulk-line-remediation-and-clean-architecture-decomposition.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/refactor/2026-11-11_06-15-00_refactor-bulk-line-remediation-and-clean-architecture-decomposition.md) — Penegakan ketat batas < 300 baris kode per berkas.
- [`2026-11-07_09-55-00_feat-clean-architecture-decomposition-and-bulk-line-remediation.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/refactor/2026-11-07_09-55-00_feat-clean-architecture-decomposition-and-bulk-line-remediation.md) — Pemecahan god-components menjadi atomik sub-komponen.
- [`2026-11-04_09-30-00_refactor-authoritative-clean-architecture-folder-structure-and-modularization.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/refactor/2026-11-04_09-30-00_refactor-authoritative-clean-architecture-folder-structure-and-modularization.md) — Restrukturisasi arsitektur direktori domain v3.0.

---

### D. Rekap Analitik & Rekor Personal ([`feat/personal-record/`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/personal-record/)) — 9 Berkas

- [`2026-11-19_10-45-00_feat-global-systemic-fatigue-arbiter-and-hybrid-athlete-integration-phase-7.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/personal-record/2026-11-19_10-45-00_feat-global-systemic-fatigue-arbiter-and-hybrid-athlete-integration-phase-7.md) — Implementasi Phase 7: Global Systemic Fatigue Arbiter, resolusi interferensi latihan serentak (AMPK vs mTORC1), gerbang deplesi neuromuskular CNS, matriks tubrukan sendi anatomis lintas 33 cabor, dan harmonisasi jadwal atlet hibrida.
- [`2026-11-16_09-15-00_feat-sports-science-prescriptive-bridge-and-deload-engine.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/personal-record/2026-11-16_09-15-00_feat-sports-science-prescriptive-bridge-and-deload-engine.md) — Implementasi 5 pilar sains olahraga: Jembatan Preskriptif, Pengenalan Deload Otomatis, Momen Refleksi Senin 00:00, Rapor Adaptasi Biologis, dan Hukum Validitas Ganda.

- [`2026-11-16_02-05-00_feat-recap-selector-ui-refinement-and-pr-sync-remediation.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/personal-record/2026-11-16_02-05-00_feat-recap-selector-ui-refinement-and-pr-sync-remediation.md) — Penyempurnaan tampilan selektor siklus, eliminasi native scrollbar, dan sinkronisasi 8 rekor personal ke PostgreSQL.

- [`2026-11-15_11-00-00_feat-multi-week-and-monthly-mesocycle-recap-engine-with-monday-midnight-automation.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/personal-record/2026-11-15_11-00-00_feat-multi-week-and-monthly-mesocycle-recap-engine-with-monday-midnight-automation.md) — Mesin rekap multi-minggu & mesosiklus 1-bulan dengan otomatisasi transisi Senin 00:00.
- [`2026-11-11_10-45-00_feat-weekly-recap-pro-physiological-analytics-and-seiler-polarization.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/personal-record/2026-11-11_10-45-00_feat-weekly-recap-pro-physiological-analytics-and-seiler-polarization.md) — Model polarisasi Stephen Seiler 80/20 & Foster sRPE.
- [`2026-11-08_09-18-00_feat-weekly-activity-and-injury-recap-engine.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/personal-record/2026-11-08_09-18-00_feat-weekly-activity-and-injury-recap-engine.md) — Engine rekap mingguan retrospektif.
- [`2026-11-02_09-45-00_feat-multi-sport-personal-records.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/personal-record/2026-11-02_09-45-00_feat-multi-sport-personal-records.md) — Pelacakan rekor personal multi-olahraga (Lari & Sepeda).

---

### E. Pelatih Atletik AI & Program Latihan ([`feat/training/`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/training/)) — 3 Berkas

- [`2026-11-11_10-25-00_feat-real-world-coach-intelligence-and-banister-pmc-engine.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/training/2026-11-11_10-25-00_feat-real-world-coach-intelligence-and-banister-pmc-engine.md) — Banister Impulse Response PMC Engine (CTL, ATL, TSB).
- [`2026-11-02_11-50-00_feat-coach-training-calendar-and-12-week-zone2-plan.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/training/2026-11-02_11-50-00_feat-coach-training-calendar-and-12-week-zone2-plan.md) — Rencana periodisasi 12-minggu Zone 2 & proteksi puasa.

---

### F. Rilis Master & Integrasi Utama ([`main/`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/main/)) — 4 Berkas

- [`2026-11-15_10-40-00_feat-tactical-deck-goals-telemetry-and-unlock-banner-remediation.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/main/2026-11-15_10-40-00_feat-tactical-deck-goals-telemetry-and-unlock-banner-remediation.md) — Remediasi bug pembagian 1000 telemetri sasaran & spanduk kontekstual.
- [`2026-11-13_18-55-00_feat-calendar-command-deck-popover-selector-and-ui-modernization.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/main/2026-11-13_18-55-00_feat-calendar-command-deck-popover-selector-and-ui-modernization.md) — Desain ulang command deck & popover selector.
- [`2026-11-01_19-46-00_feat-core-foundation-schema-strava-oauth-and-domain-logic.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/main/2026-11-01_19-46-00_feat-core-foundation-schema-strava-oauth-and-domain-logic.md) — Skema database PostgreSQL, AES-256 token crypto, dan Strava client.

---

### G. Kesehatan, Profil Atlet, & Integrasi Strava

- **Kesehatan ([`feat/health/`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/health/))**: Kesiapan klinis, safety gate, dan indikator beban.
- **Profil ([`feat/profile/`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/profile/))**: Biometrik atlet, zona detak jantung Karvonen, dan data riwayat medis.
- **Integrasi Strava & Ingesti Multi-Sport ([`feat/strava-activity-ingestion/`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/strava-activity-ingestion/))**:
  - [`2026-11-19_10-00-00_feat-racquet-precision-aquatic-and-functional-sports-phase-6.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/strava-activity-ingestion/2026-11-19_10-00-00_feat-racquet-precision-aquatic-and-functional-sports-phase-6.md) — Implementasi Phase 6: Klaster Raket, Presisi, Akuatik & Fungsional (Swimming, Rowing, Triathlon, Badminton, Tennis, Table Tennis, Archery, Shooting, Functional Fitness, Climbing, Gymnastics, Surfing, Skateboarding), SWOLF swimming efficiency, Archery tonnage, ACSM Rhabdomyolysis warning, dan Finger Pulley biomechanics (Melengkapi 33 cabor dunia).
  - [`2026-11-19_09-15-00_feat-combat-and-martial-arts-multi-sport-agents-phase-5.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/strava-activity-ingestion/2026-11-19_09-15-00_feat-combat-and-martial-arts-multi-sport-agents-phase-5.md) — Implementasi Phase 5: Klaster Bela Diri & Kontak (Boxing, MMA, BJJ, Pencak Silat, Judo, Muay Thai), SCAT6 Concussion 14-day lockout, Round Density, dan Weight-Cut Safety.
  - [`2026-11-18_16-20-00_feat-team-field-and-court-intermittent-multi-sport-agents-phase-4.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/strava-activity-ingestion/2026-11-18_16-20-00_feat-team-field-and-court-intermittent-multi-sport-agents-phase-4.md) — Implementasi Phase 4: Klaster Lapangan & Gelanggang (Football, Basketball, Volleyball, Futsal, Rugby, Field Hockey), Bradley/Buchheit HSR, Catapult PlayerLoad, dan gerbang cedera FIFA 11+ / SCAT6 concussion.
  - [`2026-11-18_12-49-00_feat-strength-power-and-hypertrophy-multi-sport-agents-phase-3.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/strava-activity-ingestion/2026-11-18_12-49-00_feat-strength-power-and-hypertrophy-multi-sport-agents-phase-3.md) — Implementasi Phase 3: Klaster Kekuatan & Daya Maksimal (Powerlifting, Weightlifting, Calisthenics, Strongman, Bodybuilding), 1RM Brzycki, dan Sheiko INOL limiter.
  - [`2026-11-18_11-45-00_feat-decoupled-endurance-flagship-agents-and-multi-sport-ingestion.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/strava-activity-ingestion/2026-11-18_11-45-00_feat-decoupled-endurance-flagship-agents-and-multi-sport-ingestion.md) — Implementasi Phase 2: Decoupled endurance flagship agents (Running, Road Cycling, MTB XC), alias matching Strava, dan endpoint multi-sport API.
  - [`2026-11-01_21-15-00_feat-strava-activity-ingestion.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/strava/activity-ingestion/2026-11-01_21-15-00_feat-strava-activity-ingestion.md) — Pipeline webhook ingesti aktivitas Strava & parsing stream.
- **Autentikasi Strava ([`feat/strava/oauth-handshake/`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/10-changelog/feat/strava/oauth-handshake/))**: Handshake autentikasi OAuth 2.0 dan enkripsi token AES-256.

---

## 3. Konvensi Penamaan & Standar Berkas Changelog

Setiap berkas changelog wajib mematuhi konvensi nama terstandarisasi:

```
YYYY-MM-DD_HH-mm-ss_<type>-<slug-deskripsi>.md
```

- **`YYYY-MM-DD`**: Tanggal pembuatan (Waktu Indonesia Barat / UTC+7).
- **`HH-mm-ss`**: Waktu pembuatan presisi.
- **`<type>`**: Kategori konvensional (`feat`, `refactor`, `fix`, `docs`).
- **`<slug>`**: Rangkuman singkat perubahan teknis dalam format kebab-case.

### Persyaratan Isi Wajib Berkas

1. **Metadata Header**: Tanggal, Tipe, Commit Message Rujukan, Branch, dan Lokasi Berkas.
2. **Ringkasan Eksekutif & Latar Belakang Masalah**.
3. **Rincian Perubahan Teknis / Git Diff**: Menyertakan modul yang diubah dan potongan kode penting.
4. **Matriks Kepatuhan Batas Baris Kode**: Verifikasi ketat seluruh berkas produksi `< 300 baris`.
5. **Hasil Verifikasi Sistem**: Bukti kompilasi TypeScript (`0 error`), pengujian unit, dan status pohon git.
