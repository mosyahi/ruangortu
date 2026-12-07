# RuangOrtu

Buku KIA digital interaktif & ensiklopedia parenting terpercaya untuk orang tua Indonesia. Ringan, bersih, cepat dibuka di HP, dan 100% privat di perangkat (`localStorage` tanpa login).

Mengacu pada standar resmi **Kemenkes RI (Permenkes No. 2/2020 & Buku KIA)**, **IDAI**, dan **WHO**.

## Rencana Fitur

1. **Profil & Dashboard Multi-Anak (Local-First):** Catat satu atau beberapa profil anak dengan export/import backup JSON.
2. **Kalkulator Gizi (Z-Score) & KMS Digital:** Evaluasi BB/U, PB/TB/U (deteksi dini stunting), BB/PB, dan LK/U usia 0–60 bulan lengkap dengan grafik kurva pertumbuhan.
3. **Jadwal & Tracker Imunisasi:** Timeline otomatis IDAI vs Program Pemerintah (Posyandu/Puskesmas), catatan KIPI, panduan Imunisasi Kejar (*Catch-Up*), dan export pengingat kalender (`.ics`).
4. **Checklist Milestone (KPSP) & Panduan MPASI Lokal:** Pemantauan 4 aspek perkembangan, ide stimulasi harian, tanda bahaya (*red flags*), dan panduan menu MPASI lokal terjangkau.
5. **Pustaka Parenting, Contoh Kasus Nyata & Mitos vs Fakta:** Artikel ringkas terverifikasi, studi kasus nyata sehari-hari, serta pelurusan mitos parenting Indonesia berbasis medis.
6. **Kartu Pertolongan Pertama (1-Klik):** Panduan cepat kejang demam, tersedak, diare/dehidrasi, dan akses nomor darurat 119.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS 4 (tanpa library UI berat agar ringan & hemat kuota)
- **Storage:** `localStorage` (client-side, privasi terjaga)
- **Deployment:** Vercel

## Struktur Folder

```text
src/
├── app/          # Halaman & routing (Next.js App Router)
├── components/   # Komponen UI ringan & reusable
├── data/         # Dataset Antropometri, Imunisasi, KPSP, MPASI, Artikel & Kasus
├── lib/          # Utilitas (Z-Score, storage, .ics generator, konfigurasi situs)
└── types/        # Definisi tipe TypeScript
```

## Tahapan Pengembangan

- **Fase 0:** Fondasi project, logo, layout ringan, dan inisialisasi GitHub (`main`)
- **Fase 1:** Navigasi mobile-first, profil multi-anak & Dashboard (`feat/core-layout-and-profile`)
- **Fase 2:** Kalkulator Z-Score & grafik KMS digital (`feat/growth-and-kms`)
- **Fase 3:** Jadwal & tracker imunisasi IDAI/Pemerintah + export `.ics` (`feat/immunization-tracker`)
- **Fase 4:** Checklist milestone KPSP & panduan MPASI lokal (`feat/milestone-and-mpasi`)
- **Fase 5:** Pustaka parenting, contoh kasus nyata, Mitos vs Fakta & darurat (`feat/parenting-library-and-emergency`)
- **Fase 6:** PWA, optimasi SEO, mode cetak ringkasan & rilis v1.0 (`feat/pwa-seo-polish`)

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

> **Catatan Medis:** RuangOrtu adalah alat bantu edukatif dan pencatatan mandiri, bukan pengganti pemeriksaan dokter anak atau tenaga kesehatan.
