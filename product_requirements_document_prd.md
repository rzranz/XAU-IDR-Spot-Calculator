# Product Requirements Document (PRD)

**Nama Produk:** XAU-IDR Spot Calculator

**Versi Dokumen:** 1.1

**Tanggal:** 1 Desember 2026

**Target Deployment:** Vercel (Serverless + Edge CDN)

## 1. Ringkasan Produk (Product Overview)

### 1.1 Latar Belakang & Masalah

Harga emas dunia pada grafik perdagangan internasional (seperti XAU/USD di TradingView, Bloomberg, atau Reuters) menggunakan satuan **Troy Ounce (oz t)** dalam mata uang Dolar Amerika Serikat (USD). Sementara itu, masyarakat dan investor emas di Indonesia bertransaksi menggunakan satuan **gram** dalam mata uang **Rupiah (IDR)**. Pengguna sering kesulitan mengetahui nilai wajar harga emas murni secara *real-time* tanpa harus membuka banyak tab untuk mengecek harga emas dunia, kurs USD/IDR, dan melakukan konversi manual.

### 1.2 Tujuan Produk

Menyediakan aplikasi berbasis web (*mobile-first*, tanpa perlu instalasi) yang secara otomatis mengonversi harga emas *spot* dunia (XAU/USD) ke harga per gram dalam Rupiah (IDR), dilengkapi kalkulator simulasi berat dan kadar karat emas dengan antarmuka yang bersih dan mudah dipindai (*scannable*).

### 1.3 Target Pengguna

1. **Investor Emas Ritel:** Memantau harga dasar emas murni dunia untuk membandingkannya dengan harga jual/buyback emas batangan lokal (seperti Antam atau UBS).

2. **Pembeli & Penjual Perhiasan:** Menghitung estimasi nilai dasar emas berdasarkan berat (gram) dan tingkat kemurnian karat (24K, 22K, 18K, 14K).

3. **Pelaku Pasar Umum:** Pengguna yang membutuhkan referensi cepat nilai tukar emas global ke Rupiah.

## 2. Logika Bisnis & Rumus Perhitungan (Core Domain Logic)

### 2.1 Konstanta Standar

* **1 Troy Ounce (oz t):** `31.1034768` gram (berbeda dengan *avoirdupois ounce* biasa sebesar `28.3495` gram).

### 2.2 Rumus Dasar Konversi

$$
\text{Harga Emas Murni per Gram (IDR)} = \left( \frac{\text{Harga XAU/USD}}{31.1034768} \right) \times \text{Kurs USD/IDR}
$$

### 2.3 Rumus Berdasarkan Kadar Kemurnian (Karat) dan Berat

$$
\text{Total Estimasi Nilai (IDR)} = \text{Harga per Gram (IDR)} \times \text{Berat (Gram)} \times \left( \frac{\text{Persentase Kemurnian}}{100} \right)
$$

**Tabel Referensi Kadar Karat:**

| Kadar Karat | Persentase Kemurnian | Keterangan | 
| ----- | ----- | ----- | 
| **24K** | `99.9%` (`0.999`) | Emas murni / logam mulia batangan | 
| **22K** | `91.6%` (`0.916`) | Standar perhiasan emas tua | 
| **18K** | `75.0%` (`0.750`) | Standar perhiasan emas modern | 
| **14K** | `58.5%` (`0.585`) | Perhiasan emas kadar menengah | 
| **Custom** | `1% - 100%` | Input persentase manual oleh pengguna | 

## 3. Ruang Lingkup Fitur (Functional Requirements)

### 3.1 Fase 1: Minimum Viable Product (MVP)

#### F1. Live Spot Price Ticker & Global Matrix

* **Hero Spot Card:** Menampilkan harga acuan emas murni (24K) per 1 gram dalam format mata uang Rupiah (contoh: `Rp 2.148.177`) dengan indikator status `LIVE` dan stempel waktu pembaruan terakhir.

* **Ringkasan Kurs & Spot Global (Mini Cards):** Dua kartu berdampingan di bawah harga utama yang menampilkan:

  * **Spot XAU/USD:** Harga per troy ounce dalam USD (misal `$3,636.60`).

  * **Kurs USD/IDR:** Nilai tukar Dolar ke Rupiah yang digunakan (misal `Rp 18.373`).

* **Tabel Ringkasan Satuan Global:** Tabel ringkas 3 baris yang langsung menampilkan konversi dalam **Per Gram**, **Per Troy Oz**, dan **Per Kilogram** (dalam USD dan IDR).

#### F2. Kalkulator Konversi Gramasi & Karat

* **Input Berat & Quick-Select Chips:** Kolom input numerik dalam satuan gram (mendukung desimal seperti `0.5`, `2.5`, `10`) yang dilengkapi tombol pilihan cepat (*pills*) untuk berat populer: `0.5g`, `1g`, `2g`, `5g`, `10g`, `25g`, `50g`, `100g`.

* **Pilihan Karat:** Segmented control atau tombol pilihan untuk kadar `24K`, `22K`, `18K`, `14K`, serta opsi input persentase kemurnian kustom.

* **Kalkulasi Instan:** Perubahan angka berat atau pilihan karat harus langsung memperbarui hasil total harga di sisi klien (*client-side*) secara instan tanpa memuat ulang halaman atau memanggil API.

#### F3. Tabel Referensi Cepat (Matriks Gramasi x Karat)

* **Deskripsi:** Tabel matriks bersih (tanpa perlu mengetik input) yang menampilkan harga langsung untuk pecahan standar (`0.5g`, `1g`, `2g`, `5g`, `10g`, `25g`, `50g`, `100g`) melintasi kolom kadar karat (`24K`, `22K`, `18K`).

* **Responsivitas:** Pada layar *mobile*, kolom tabel dapat digeser secara horizontal (*horizontal scroll*) dengan kolom pertama (`Gramasi`) terkunci (*sticky left*).

#### F4. Mode Override Manual (Fallback & Simulasi)

* **Deskripsi:** Panel *accordion* atau *toggle* "Simulasi Kurs / Harga Manual" yang memungkinkan pengguna mengubah angka `XAU/USD` dan `USD/IDR` secara manual.

* **Tujuan:** Berfungsi sebagai alat simulasi skenario harga sekaligus mekanisme cadangan (*fallback*) apabila penyedia API eksternal mengalami gangguan.

* **Reset:** Tersedia tombol untuk mengembalikan nilai ke data *live* API.

### 3.2 Fase 2: Iterasi Pengembangan (Backlog)

* **Simulasi Spread / Harga Toko:** Input persentase tambahan (`+0%` hingga `+20%`) untuk mengestimasi biaya cetak, pajak, dan margin ritel fisik dibandingkan harga *spot* dunia.

* **Konversi Dua Arah (Nominal ke Gram):** Pengguna memasukkan nominal Rupiah (misal `Rp 5.000.000`) untuk menghitung berapa gram emas 24K yang didapatkan.

* **Salin Ringkasan (Copy to Clipboard):** Tombol satu klik untuk menyalin hasil perhitungan ke format teks siap kirim (WhatsApp/Catatan).

## 4. UI/UX Design Taste & Visual System

Mengacu pada prinsip desain platform informasi finansial modern seperti **harga-emas.co.id**, antarmuka dirancang dengan pendekatan **Clean Fintech Editorial**: mengutamakan keterbacaan angka dalam hitungan detik, kontras tinggi, hierarki visual yang tegas, dan bebas dari gangguan visual (*clutter-free*).

### 4.1 Prinsip Desain Utama

1. **Data-First Scannability:** Pengguna datang untuk melihat angka. Harga utama per gram harus menjadi titik fokus pertama (*above the fold*) dengan ukuran font besar, sementara data pendukung (`XAU/USD` dan `USD/IDR`) disusun dalam kartu metrik sekunder yang rapi.

2. **Bento Grid & Card Modularity:** Setiap kelompok informasi (Hero Price, Spot & Kurs Cards, Kalkulator Interaktif, dan Tabel Matriks) dibungkus dalam kartu modular dengan sudut membulat lembut (`rounded-xl` / `12px–16px`), latar belakang putih bersih, dan garis batas tipis (`1px solid`).

3. **Zero-Friction Interaction:** Menyediakan tombol pilihan cepat (*quick-select pills*) untuk gramasi standar (`0.5g` hingga `100g`) dan kadar karat agar pengguna di perangkat *mobile* tidak wajib mengetik di keyboard.

### 4.2 Palet Warna (Color System)

Menggunakan dominasi latar belakang terang (*light mode*) dengan aksen emas yang elegan (tidak norak/terlalu kuning) serta warna semantik untuk indikator status.

| Token / Peran | Kode Warna (Hex) | Penggunaan UI | 
| ----- | ----- | ----- | 
| **Canvas Background** | `#F8FAFC` (Slate 50) | Latar belakang utama halaman agar kartu putih terlihat kontras | 
| **Card Surface** | `#FFFFFF` (White) | Permukaan kartu metrik, kalkulator, dan tabel data | 
| **Card Border** | `#E2E8F0` (Slate 200) | Garis tepi tipis (`1px`) untuk memisahkan antar kartu secara halus | 
| **Primary Text** | `#0F172A` (Slate 900) | Angka harga utama, judul bagian, dan label penting | 
| **Secondary Text** | `#64748B` (Slate 500) | Subjudul, keterangan satuan, dan *timestamp* pembaruan | 
| **Brand Gold Accent** | `#B45309` (Amber 700) | Teks aksen label emas, tab aktif, dan sorotan ikon | 
| **Soft Gold Tint** | `#FFFBEB` (Amber 50) | Latar belakang *badge* kadar karat atau sorotan baris 24K | 
| **Live Indicator (Green)** | `#10B981` (Emerald 500) | Titik indikator status `LIVE` dan badge perubahan positif | 
| **Negative Indicator** | `#EF4444` (Red 500) | Indikator koreksi/penurunan harga (jika tersedia) | 

### 4.3 Tipografi & Aturan Angka (Typography)

* **Font Utama:** `Plus Jakarta Sans` atau `Inter` (Sans-serif modern yang bersih dan mudah dibaca di layar kecil).

* **Aturan Wajib Angka Finansial (`tabular-nums`):** Seluruh elemen harga, kurs, dan persentase **wajib** menggunakan properti CSS `font-variant-numeric: tabular-nums;` agar lebar setiap digit angka sejajar secara vertikal di dalam tabel maupun saat angka kalkulator berubah secara *real-time* (mencegah teks bergetar/bergeser).

* **Skala Ukuran:**

  * **Harga Utama (1g 24K):** `32px` – `40px` (`font-bold`, `tracking-tight`).

  * **Angka Metrik Sekunder (`XAU/USD`, `USD/IDR`):** `20px` – `24px` (`font-semibold`).

  * **Angka Tabel & Input:** `14px` – `16px` (`font-medium`).

  * **Label & Metadata:** `12px` (`uppercase` untuk label kategori kecil dengan `tracking-wider`).

### 4.4 Wireframe Tata Letak (Layout Hierarchy)

```
+-------------------------------------------------------------------+
|  [Logo] XAU-IDR Spot                    [● LIVE: 1 Des, 16:00]    |
+-------------------------------------------------------------------+
|                                                                   |
|  HARGA EMAS DUNIA HARI INI (24K / 99.9%)                          |
|  Rp 2.148.177 / gram                                              |
|  *Harga acuan pasar spot global (belum termasuk biaya cetak)      |
|                                                                   |
|  +-----------------------------+ +-----------------------------+  |
|  | SPOT XAU / USD              | | KURS USD / IDR              |  |
|  | $3,636.60 / oz t            | | Rp 18.373                   |  |
|  +-----------------------------+ +-----------------------------+  |
|                                                                   |
|  +-------------------------------------------------------------+  |
|  | KALKULATOR KONVERSI EMAS                                    |  |
|  |                                                             |  |
|  | Berat (Gram):  [   1.0   ] gr                               |  |
|  | Pilih Cepat:   [0.5g] [1g] [2g] [5g] [10g] [25g] [50g]      |  |
|  |                                                             |  |
|  | Kadar Karat:   [ 24K (99.9%) ] [ 22K ] [ 18K ] [ 14K ]      |  |
|  |                                                             |  |
|  | Estimasi Total Nilai:                                       |  |
|  | Rp 2.148.177                                                |  |
|  |                                                             |  |
|  | [v] Simulasi Kurs & Harga Spot Manual (Override)            |  |
|  +-------------------------------------------------------------+  |
|                                                                   |
|  +-------------------------------------------------------------+  |
|  | TABEL HARGA BERDASARKAN GRAMASI & KARAT                     |  |
|  | Gramasi   | 24K (Murni)    | 22K (91.6%)   | 18K (75.0%)    |  |
|  | ----------------------------------------------------------- |  |
|  | 0,5 gram  | Rp 1.074.089   | Rp 983.865    | Rp 805.566     |  |
|  | 1 gram    | Rp 2.148.177   | Rp 1.967.730  | Rp 1.611.133   |  |
|  | 5 gram    | Rp 10.740.885  | Rp 9.838.651  | Rp 8.055.664   |  |
|  | 10 gram   | Rp 21.481.770  | Rp 19.677.301 | Rp 16.111.328  |  |
|  +-------------------------------------------------------------+  |
|                                                                   |
|  Footer: Rates by Exchange Rate API • Disclaimer Harga Spot       |
+-------------------------------------------------------------------+

```

## 5. Arsitektur Sistem & Teknis (Vercel Deployment)

### 5.1 Tech Stack yang Direkomendasikan

* **Framework:** Next.js (App Router) atau Nuxt 3 (TypeScript).

* **Styling:** Tailwind CSS (memudahkan penerapan sistem warna Slate/Amber dan `tabular-nums`).

* **Hosting & CDN:** Vercel.

* **Sumber Data Eksternal (Free Tier):**

  1. **Harga Emas (XAU/USD):** `https://api.gold-api.com/price/XAU` (Gratis, tanpa API Key).

  2. **Kurs Mata Uang (USD/IDR):** `https://open.er-api.com/v6/latest/USD` (Gratis, tanpa API Key, wajib mencantumkan atribusi di footer).

### 5.2 Strategi Caching (Vercel Edge CDN)

Karena Vercel Serverless Functions bersifat *stateless*, penyimpanan *cache* dilakukan pada lapisan **Vercel Edge Network** menggunakan HTTP `Cache-Control` Header agar kuota API tetap aman dan respons tetap cepat meski diakses ribuan pengguna secara bersamaan.

```
[ User Browser ]
       │
       ▼  GET /api/gold-price
┌──────────────────────────────────────────────────────────┐
│                 VERCEL EDGE CDN CACHE                    │
│  Cache-Control: s-maxage=900, stale-while-revalidate=300 │
└──────┬───────────────────────────────────────────▲───────┘
       │ (Cache MISS / Expired > 15 menit)         │ (Simpan JSON)
       ▼                                           │
┌──────────────────────────────────────────────────────────┐
│           VERCEL SERVERLESS FUNCTION (/api/gold-price)   │
│  1. Fetch XAU/USD (Gold-API)                             │
│  2. Fetch USD/IDR (ExchangeRate-API)                     │
│  3. Hitung: (XAU_USD / 31.1034768) * USD_IDR             │
│  4. Return JSON terstruktur + Cache Headers              │
└──────────────────────────────────────────────────────────┘

```

### 5.3 Spesifikasi Endpoint Internal (`/api/gold-price`)

* **Method:** `GET`

* **HTTP Response Headers:**

  ```
  Content-Type: application/json
  Cache-Control: public, s-maxage=900, stale-while-revalidate=300, stale-if-error=86400
  
  ```

  * `s-maxage=900`: Data di-cache di CDN Vercel selama **15 menit** (900 detik).

  * `stale-while-revalidate=300`: Pada menit ke-15 hingga ke-20, pengguna tetap menerima data lama secara instan sementara Vercel memperbarui data di latar belakang.

  * `stale-if-error=86400`: Jika API eksternal *down*, Vercel tetap menyajikan data valid terakhir hingga 24 jam ke depan.

* **Contoh Payload Response (`200 OK`):**

  ```
  {
    "status": "success",
    "data": {
      "xau_usd_oz": 3636.60,
      "usd_idr": 18373.00,
      "troy_oz_in_grams": 31.1034768,
      "spot_idr_per_gram": 2148177,
      "purities": {
        "24k": 2148177,
        "22k": 1967730,
        "18k": 1611133,
        "14k": 1256684
      }
    },
    "meta": {
      "updated_at": "2026-12-01T09:00:00.000Z",
      "sources": {
        "gold": "gold-api.com",
        "forex": "exchangerate-api.com"
      }
    }
  }
  
  ```

### 5.4 Struktur Direktori Proyek

```
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── gold-price/
│   │   │       └── route.ts       # Fetch API eksternal, kalkulasi, & Edge Cache Header
│   │   ├── layout.tsx             # Konfigurasi font Plus Jakarta Sans, SEO, & footer
│   │   └── page.tsx               # Halaman utama aplikasi
│   ├── components/
│   │   ├── HeroSpotSection.tsx    # Harga utama 1g 24K + 2 kartu metrik XAU/USD & USD/IDR
│   │   ├── GoldCalculator.tsx     # Input gram, quick pills, pilihan karat, & mode manual
│   │   └── GramasiMatrixTable.tsx # Tabel referensi harga 0.5g - 100g per kadar karat
│   └── lib/
│       └── goldMath.ts            # Pure functions konversi & formatter mata uang IDR
├── vercel.json                    # Konfigurasi opsional header keamanan
└── package.json

```

## 6. Non-Functional Requirements & Batasan

1. **Performa & Kecepatan:**

   * *First Contentful Paint (FCP)* < 1,5 detik pada jaringan seluler 4G.

   * Respons `/api/gold-price` pada kondisi `Cache HIT` < 100ms.

2. **Penanganan Error (Graceful Degradation):**

   * Aplikasi tidak boleh menampilkan nilai `NaN`, `undefined`, atau layar kosong (*blank screen*) jika API gagal merespons.

   * Jika *fetch* awal gagal dan tidak ada *cache*, aplikasi otomatis beralih ke **Mode Manual** dengan nilai default yang wajar disertai notifikasi peringatan kecil kepada pengguna.

3. **Kepatuhan Lisensi & Atribusi API:**

   * Menyertakan tautan atribusi pada bagian *footer* halaman: *"Kurs mata uang oleh Exchange Rate API"* sesuai syarat penggunaan paket gratis *Open Access*.

4. **Disclaimer Finansial:**

   * Menyertakan catatan kaki yang jelas bahwa harga yang ditampilkan adalah harga acuan pasar *spot* dunia (emas murni tanpa biaya cetak/pajak) dan dapat berbeda dengan harga jual/buyback toko emas maupun butik logam mulia di Indonesia.

## 7. Kriteria Penerimaan (Acceptance Criteria)

* \[ \] Rumus konversi dari `XAU/USD` ke `IDR/gram` menggunakan pembagi tepat `31.1034768`.

* \[ \] Header `x-vercel-cache` pada endpoint `/api/gold-price` menunjukkan status `HIT` saat diakses ulang dalam rentang waktu di bawah 15 menit setelah *deployment* di Vercel.

* \[ \] Seluruh tampilan angka menggunakan `tabular-nums` dan sejajar rapi di tabel maupun kartu metrik.

* \[ \] Pengguna dapat memasukkan angka desimal pada input gram maupun memilih tombol cepat (`0.5g` – `100g`) tanpa menyebabkan *error* kalkulasi.

* \[ \] Pemilihan kadar karat (`24K`, `22K`, `18K`, `14K`, `Custom`) memperbarui nominal total Rupiah secara *real-time* di sisi *client*.

* \[ \] Tabel matriks gramasi dapat digeser secara horizontal dengan lancar di layar *mobile* (360px ke atas) dengan kolom gramasi yang tetap terlihat (*sticky*).