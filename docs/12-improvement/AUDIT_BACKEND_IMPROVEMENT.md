# Laporan Audit Teknis: Evaluasi Catatan Perbaikan Backend (`docs/12-improvement/backend.md`)

- **Tanggal Audit**: 2026-12-31
- **Dokumen Sumber yang Diaudit**: [`docs/12-improvement/backend.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/12-improvement/backend.md)
- **Acuan Verifikasi Codebase**: [`.env.example`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/.env.example), [`src/app/api/coach/`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/src/app/api/coach/), [`python_engine/`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/python_engine/), [`docs/11-ai/06-AUDIT_VALIDASI_ILMIAH_DAN_FILTER_ANTI_HALUSINASI.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/11-ai/06-AUDIT_VALIDASI_ILMIAH_DAN_FILTER_ANTI_HALUSINASI.md)
- **Kesimpulan Umum**: Usulan pada `backend.md` **TERVERIFIKASI VALID DAN KRITIS**. Sistem saat ini belum memiliki otak AI (Neural Network / LLM) sama sekali — seluruhnya masih berupa perhitungan matematis deterministik dan *template string* statis.

---

## 1. Fakta Kondisi Saat Ini di Codebase

1. **Ketiadaan Otak AI (LLM / Neural Model)**:
   - Pemeriksaan terhadap [`.env.example`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/.env.example) serta seluruh berkas di `src/` dan `python_engine/` mengonfirmasi **tidak ada variabel API Key LLM** (`GEMINI_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`) maupun koneksi ke model LLM lokal (`Ollama` / `llama.cpp`).
2. **Sistem "AI Coach" Saat Ini 100% Rule-Based (Bukan AI Generatif)**:
   - Seluruh endpoint di `src/app/api/coach/` (`pmc`, `debrief`, `multi-sport`) dan `python_engine/` saat ini menghitung metrik (Banister CTL/ATL/TSB, Foster sRPE, Gabbett ACWR, Brzycki 1RM, Sheiko INOL, SCAT6, PlayerLoad) murni dengan rumus matematika dan menghasilkan teks saran dari *if/else template string*.
3. **Kesenjangan Nyata**:
   - Karena tidak ada model AI/LLM, sistem belum mampu:
     - Memahami teks bebas atlet yang tidak terstruktur (*unstructured notes*, keluhan subjektif, konteks latihan harian).
     - Mengenali pola lintas-tabel secara fleksibel di luar aturan `if/else` yang di-hardcode.
     - Menyusun analisis naratif yang benar-benar adaptif dari gabungan data mentah database dan hasil kalkulasi kode.

---

## 2. Solusi AI Sungguhan Tanpa API Key Berbayar vs Dengan API Key

Agar aplikasi memiliki **kemampuan AI (Neural Network / Transformer) sungguhan** — bukan sekadar parser `if/else` atau kalkulator biasa — terdapat **3 opsi implementasi nyata**:

| Opsi Otak AI | Biaya & API Key | Kebutuhan Resource | Kemampuan Pengenalan Data & Penalaran |
| :--- | :--- | :--- | :--- |
| **1. Local Neural LLM via Ollama** (`http://127.0.0.1:11434`) | **100% Gratis, Tanpa API Key** | Aplikasi Ollama + model ringan (`qwen2.5:3b` / `llama3.2:3b`, ~2 GB) | **AI Transformer asli** berjalan lokal. Memahami teks bebas, membaca JSON database + Python Engine, dan menjaga privasi data lokal. |
| **2. Embedded Local Model di `python_engine/`** (`llama-cpp-python`) | **100% Gratis, Tanpa API Key** | Bobot model `.gguf` (~1.5–2.5 GB) + RAM 2–4 GB | **AI Transformer asli** tertanam langsung di FastAPI tanpa service eksternal terpisah. |
| **3. Free-Tier Cloud API Key** (`GEMINI_API_KEY` AI Studio / Groq) | **Gratis (Kuota Harian Personal)** | Koneksi internet + API Key gratis (tanpa kartu kredit) | **AI Cloud kapasitas besar**, sangat cerdas memahami konteks multi-minggu tanpa membebani RAM laptop. |

> **Catatan Penting**: Logika `if/else` dan regex **tidak boleh diklaim sebagai pengganti AI**. Apabila seluruh opsi LLM di atas sedang mati/offline, *template string* deterministik hanya berfungsi sebagai **jaring pengaman darurat (emergency fallback)** agar aplikasi tidak crash.

---

## 3. Arsitektur Hybrid: Pemisahan Tegas Kode/Database vs Otak AI

Sesuai prinsip pada [`06-AUDIT_VALIDASI_ILMIAH_DAN_FILTER_ANTI_HALUSINASI.md`](file:///c:/Users/MyBook%20Hype%20AMD/OneDrive/Documents/kerja/_code/project_strava/docs/11-ai/06-AUDIT_VALIDASI_ILMIAH_DAN_FILTER_ANTI_HALUSINASI.md), **otak AI (LLM) dan mesin kalkulasi (Kode/Database) saling melengkapi**, bukan saling menggantikan:

1. **Layer 1 — Ground Truth & Kalkulasi Deterministik (PostgreSQL + Python Engine + TypeScript)**:
   - Menyimpan riwayat sesi, *pain logs*, cedera, dan menghitung seluruh angka presisi (CTL, ATL, TSB, ACWR, 1RM Brzycki, Sheiko INOL, Catapult PlayerLoad, SCAT6, interferensi AMPK/mTORC1) secara deterministik tanpa halusinasi aritmatika.
2. **Layer 2 — Adapter Soket Terpadu (`IAICoachProvider`)**:
   - Antarmuka tunggal di backend agar aplikasi dapat memilih otak AI secara fleksibel melalui konfigurasi `.env`:
     - `AI_PROVIDER=ollama` (Lokal gratis tanpa API Key)
     - `AI_PROVIDER=gemini` / `openai` (Cloud via API Key)
     - Fallback darurat ke `deterministic_template` hanya jika layanan LLM tidak aktif.
3. **Layer 3 — Tugas Khusus Otak AI (LLM)**:
   - **Data Understanding & Extraction**: Mengubah input teks bebas atlet menjadi JSON terstruktur sebelum masuk ke Python Engine & PostgreSQL.
   - **Contextual Synthesis & Recap**: Membaca payload hasil hitungan Python Engine + riwayat cedera dari PostgreSQL, lalu menghasilkan analisis performa tubuh dan rekap mingguan yang kontekstual dengan aturan ketat **dilarang mengarang angka di luar data terverifikasi**.

---

## 4. Langkah Implementasi yang Disarankan

1. Tambahkan variabel konfigurasi provider AI pada `.env.example` (hanya diakses di server):
   - `AI_PROVIDER=ollama` *(default lokal tanpa API key)*
   - `OLLAMA_BASE_URL=http://127.0.0.1:11434`
   - `OLLAMA_MODEL=qwen2.5:3b`
   - `GEMINI_API_KEY=` *(opsional untuk upgrade ke cloud)*
2. Bangun modul `IAICoachProvider` di backend (`src/lib/ai/` atau `python_engine/services/`) yang mendukung **Ollama Local LLM** sebagai default gratis tanpa API key, sekaligus siap menerima `GEMINI_API_KEY`.
3. Hubungkan endpoint `/api/coach/debrief` dan rekap mingguan ke provider AI tersebut dengan menyuntikkan hasil kalkulasi deterministik Python Engine + ringkasan database sebagai konteks wajib (*Grounded Prompting*).
