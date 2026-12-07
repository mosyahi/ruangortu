# RuangOrtu

Buku KIA digital interaktif & ensiklopedia parenting terpercaya untuk orang tua Indonesia. Ringan, sederhana, cepat dibuka di HP, dan 100% privat di perangkat (`localStorage` tanpa login).

Mengacu pada standar resmi **Kemenkes RI (Permenkes No. 2/2020 & Buku KIA)**, **IDAI**, dan **WHO**.

## Fitur Utama (v1.0)

1. **Profil & Dashboard Multi-Anak (Local-First):** Catat satu atau beberapa profil anak dengan kalkulasi usia detail, fokus perawatan per fase usia, serta **Export/Import Backup JSON**.
2. **Kalkulator Gizi (Z-Score) & KMS Digital:** Evaluasi BB/U, PB/TB/U (deteksi dini stunting), BB/PB atau BB/TB, dan LK/U usia 0–60 bulan lengkap dengan **grafik kurva KMS pure SVG**, detektor tren berat badan (*weight faltering*), dan mode Hitung Cepat.
3. **Jadwal & Tracker Imunisasi:** 18 jadwal terstruktur yang memisahkan **Gratis Program Pemerintah (Posyandu/Puskesmas)** vs **Rekomendasi Tambahan IDAI**, catatan KIPI, panduan Imunisasi Kejar (*Catch-Up*), dan **export pengingat kalender (`.ics`)**.
4. **Checklist Milestone (KPSP) & Panduan MPASI Lokal:** Pemantauan 8 rentang usia (0–5 tahun) di 4 aspek perkembangan, ide stimulasi harian, tanda bahaya (*red flags*), serta panduan tekstur/porsi & **12 ide menu MPASI lokal terjangkau**.
5. **Pustaka Parenting, Contoh Kasus Nyata & Mitos vs Fakta:** 8 artikel terverifikasi dengan *Ringkasan 30 Detik*, 6 studi kasus sehari-hari, dan 8 Mitos vs Fakta parenting Indonesia.
6. **Kartu Pertolongan Pertama (1-Klik):** Panduan cepat kejang demam, anak tersedak, diare/oralit, demam tinggi, jatuh/luka bakar, serta akses cepat **119** & **112**.
7. **PWA, SEO & Cetak Ringkasan KIA:** Siap di-install di HP (*offline-friendly* saat antre di Posyandu), dilengkapi `sitemap.xml`, `robots.txt`, OpenGraph, dan halaman `/cetak` untuk mencetak/simpan PDF ringkasan anak.

## Tech Stack

- **Framework:** Next.js 16 (App Router + Turbopack) + React 19 + TypeScript
- **Styling:** Tailwind CSS 4 (tanpa library UI/chart berat agar ringan & hemat kuota)
- **Storage:** `localStorage` (client-side, privasi terjaga) + Export/Import JSON
- **Deployment:** Vercel

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

> **Catatan Medis:** RuangOrtu adalah alat bantu edukatif dan pencatatan mandiri, bukan pengganti pemeriksaan dokter anak atau tenaga kesehatan.
