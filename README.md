# RuangOrtu

**Buku KIA Digital Interaktif, Alat Pintar Orang Tua & Ensiklopedia Parenting Indonesia** — ringan, ramah keluarga, penuh animasi karakter yang enteng, 100% gratis, dan menjaga privasi data anak secara lokal di perangkat Anda (`localStorage` tanpa login).

🌐 **Live Production:** [https://ruangortu-id.vercel.app](https://ruangortu-id.vercel.app)

---

## Mengapa RuangOrtu?

Banyak orang tua muda di Indonesia menghadapi dua masalah sekaligus: **Buku KIA fisik** sering terselip atau grafiknya sulit dibaca sendiri, sementara informasi parenting di media sosial penuh mitos simpang siur—terutama saat panik anak demam tengah malam.

**RuangOrtu** hadir sebagai pendamping praktis di HP yang merangkum alat hitung medis harian, pencatatan tumbuh kembang anak usia **0–60 bulan**, dan pustaka parenting berbasis pedoman resmi **Kemenkes RI**, **IDAI**, dan **WHO** — tanpa perlu daftar akun dan tetap ringan dibuka bahkan saat sinyal lemah di Posyandu.

---

## Fitur Utama

### 1. Alat Pintar Orang Tua (Langsung Bisa Dipakai Tanpa Login)
- **Kalkulator Takaran Parasetamol & Oralit Visual (`/alat` & Beranda):**
  - Geser slider **Berat Badan (`3–25 kg`)** dan pilih sediaan obat (*Drops 100 mg/ml*, *Sirup 120 mg/5 ml*, atau *Sirup Forte 250 mg/5 ml*) → **visual spuit/pipet SVG langsung terisi cairan sesuai `ml` aman** menggunakan rumus IDAI (`10–15 mg/kgBB`), lengkap dengan rentang aman, interval pemberian, batas harian, dan peringatan khusus bayi `<3 bulan`.
  - Dilengkapi tab **Oralit & Target Cairan Harian** sesuai pedoman WHO/Kemenkes Lintas Diare & rumus *Holliday-Segar*.
- **Triage Cepat "Cek Gejala 30 Detik" (`/alat` & Beranda):**
  - Pilih usia anak + 6 keluhan utama (*Demam, Batuk/Sesak, Diare/Muntah, Ruam Kulit, Jatuh/Benturan Kepala, Rewel Ekstrem*) → centang tanda yang teramati → langsung muncul **Kartu Status Warna** (*Hijau: Pantau di Rumah* / *Kuning: Periksa Dokter 24 Jam* / *Merah: SEGERA KE IGD + tombol 119*) + **1-klik salin ringkasan untuk dokter**.
- **Generator Jadwal MPASI 7 Hari & Daftar Belanja Pasar (`/alat` & `/tumbuh`):**
  - Pilih kelompok usia (`6–8 bln`, `9–11 bln`, `12–24 bln+`), centang bahan lokal yang tersedia (*telur, hati ayam, ikan kembung/lele, ayam, daging, tahu/tempe, santan*) → acak menu Senin–Minggu lengkap dengan **daftar belanja pasar otomatis, estimasi biaya mingguan, dan 1-klik salin ke WhatsApp**.

### 2. Profil Multi-Anak & Dashboard Adaptif (`/` & `/profil`)
- Kelola satu atau beberapa profil anak (nama panggilan, tanggal lahir, jenis kelamin, data lahir opsional) dengan perhitungan usia detail (tahun, bulan, hari) dan panduan perawatan sesuai fase usia.
- **100% Privat di Perangkat (`localStorage`):** data tidak pernah dikirim ke server mana pun.
- **Export & Import Backup JSON:** simpan dan pulihkan seluruh data anak dengan mudah saat pindah HP.

### 3. Kalkulator Gizi (Z-Score) & Grafik KMS Digital (`/kms`)
- Menghitung **Z-Score** untuk 4 indikator usia 0–60 bulan (Laki-laki & Perempuan) menggunakan parameter LMS WHO (2006) dan klasifikasi resmi **Permenkes RI No. 2 Tahun 2020**:
  - **BB/U** (*Berat Badan menurut Umur*)
  - **PB/U atau TB/U** (*Panjang/Tinggi Badan menurut Umur — deteksi dini stunting*)
  - **BB/PB atau BB/TB** (*Proporsi Gizi: gizi buruk, kurang, baik, berisiko lebih, obesitas*)
  - **LK/U** (*Lingkar Kepala menurut Umur*)
- **Grafik Kurva KMS Pure SVG** (tanpa library chart berat) dengan pita normal & waspada (`-3 SD`, `-2 SD`, `Median`, `+2 SD`), deteksi tren berat badan mendatar (*weight faltering*), serta **Mode Hitung Cepat** tanpa perlu membuat profil.

### 4. Jadwal & Tracker Imunisasi (`/imunisasi`)
- 18 jadwal terstruktur usia 0–5 tahun dengan pemisahan jelas antara **Gratis Program Pemerintah (Posyandu/Puskesmas)** dan **Rekomendasi Tambahan IDAI**.
- Dilengkapi status otomatis (*Selesai, Jadwal Dekat, Perlu Kejar, Akan Datang*), catatan tanggal/lokasi/reaksi **KIPI**, panduan **Imunisasi Kejar (*Catch-Up*)**, dan **Export Pengingat Kalender (`.ics`)** langsung ke Google/Apple Calendar (dengan alarm H-3).

### 5. Checklist Milestone KPSP & Panduan MPASI Lokal (`/tumbuh`)
- **Milestone KPSP:** 8 rentang usia (`0–3 bln` s/d `3–5 thn`) di 4 aspek (*Motorik Kasar, Motorik Halus, Bicara & Bahasa, Sosial & Kemandirian*), lengkap dengan **Ide Stimulasi Harian** dan **Tanda Bahaya (*Red Flags*)**.
- **Panduan MPASI Lokal:** matriks tekstur, porsi, frekuensi, 4 Pilar Menu Lengkap IDAI, *Feeding Rules* anti-GTM, serta **12 resep MPASI lokal hemat** (hati ayam, ikan kembung, telur puyuh, tempe, santan).

### 6. Pustaka Parenting Indonesia (`/pustaka`), Kartu Darurat (`/darurat`), Cetak (`/cetak`) & Panduan/FAQ (`/panduan`)
- **18 Artikel Terverifikasi** dengan *Ringkasan 30 Detik* (termasuk DBD Fase Pelana Kuda, Manajemen ASIP Ibu Bekerja, Bayi Kuning, Pneumonia vs ISPA, Flu Singapura/HFMD, Alergi, Stunting, Toilet Training, PAUD, hingga Baby Blues vs PPD).
- **14 Contoh Kasus Nyata Sehari-hari di Indonesia** dengan alur *Situasi → Analisis → Boleh Dilakukan → Hindari → Kapan ke IGD*.
- **20 Mitos vs Fakta Parenting Indonesia** dengan bahasa sopan dan rujukan medis.
- **Kartu Pertolongan Pertama 1-Klik (`/darurat`)** dengan tombol panggil cepat **119** & **112**.
- **Mode Cetak / Simpan PDF Ringkasan Buku KIA (`/cetak`)** untuk dibawa ke Posyandu atau dokter anak.
- **Panduan Cara Pakai, Kamus Awam & FAQ (`/panduan`)** agar mudah dipahami oleh orang awam.

---

## Sumber Rujukan Resmi

Seluruh perhitungan dan informasi di RuangOrtu disusun berdasarkan pedoman kesehatan resmi:
1. **Permenkes RI No. 2 Tahun 2020** tentang Standar Antropometri Anak (ambang batas Z-Score 0–60 bulan).
2. **WHO Child Growth Standards (2006)** (tabel parameter kurva LMS 0–5 tahun).
3. **Buku KIA Kemenkes RI & KPSP** (pemantauan KMS, jadwal imunisasi rutin nasional, tanda bahaya, dan skrining perkembangan).
4. **Rekomendasi Ikatan Dokter Anak Indonesia (IDAI)** (jadwal imunisasi, MPASI & Feeding Rules, dosis parasetamol berbasis BB, kejang demam, DBD, dan edukasi parenting).
5. **Pedoman Lintas Diare Kemenkes RI & WHO / MTBS** (takaran Oralit, Zinc 10 hari, dan batas napas cepat balita).

> **Catatan Medis:** RuangOrtu bersifat edukatif dan merupakan alat pencatatan mandiri orang tua, **bukan pengganti pemeriksaan dokter anak atau tenaga kesehatan**.

---

## Cara Pakai Singkat

1. Buka [https://ruangortu-id.vercel.app](https://ruangortu-id.vercel.app) dari HP atau desktop (bisa di-install sebagai **PWA** lewat menu *Tambahkan ke Layar Utama*).
2. Langsung coba **Alat Pintar** di halaman depan (Takaran Obat Visual, Cek Gejala 30 Detik, atau Generator MPASI 7 Hari).
3. Klik **Tambah Profil Anak** untuk mengaktifkan Dashboard personal, riwayat KMS, jadwal imunisasi otomatis, dan checklist KPSP.
4. Simpan **Backup JSON** secara berkala dari halaman `/profil` agar data aman saat ganti perangkat, dan gunakan `/cetak` untuk mencetak rekap saat konsultasi.

---

## Arsitektur & Tech Stack

Dirancang **ultra-ringan, zero-backend, dan ramah kuota**:
- **Framework:** Next.js 16 (App Router + Turbopack) + React 19 + TypeScript
- **Styling & Animasi:** Tailwind CSS 4 + Pure CSS GPU-accelerated keyframes + 7 inline animated SVG scenes (~2 KB/scene, tanpa Lottie/GIF/video berat dan tanpa library chart berat)
- **Rendering:** 35+ rute statis prerendered (SSG) + PWA manifest & service worker ringan
- **Storage:** 100% client-side `localStorage` + validasi Export/Import JSON
- **Deployment:** Vercel

```text
src/
├── app/            # Halaman & routing (/, /alat, /kms, /imunisasi, /tumbuh, /pustaka, /pustaka/[slug], /darurat, /panduan, /profil, /cetak)
├── components/     # Komponen UI interaktif, grafik KMS SVG, 7 adegan animasi SVG & kalkulator visual
├── data/           # Dataset WHO LMS, jadwal imunisasi, KPSP, MPASI, 18 artikel, 14 kasus, 20 mitos, darurat & FAQ
├── lib/            # Mesin Z-Score & tren berat badan, generator .ics, utilitas usia & localStorage store
└── types/          # Definisi tipe TypeScript
```

---

## Menjalankan Secara Lokal

```bash
git clone https://github.com/mosyahi/ruangortu.git
cd ruangortu
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

Untuk memverifikasi kualitas kode dan build production:

```bash
npm run lint
npm run build
```

---

Dibuat oleh **[Moch Syarif Hidayat](https://github.com/mosyahi)** · Open Source untuk membantu orang tua di Indonesia.
