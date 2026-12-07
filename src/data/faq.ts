export interface UsageStep {
  step: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
}

export interface GlossaryTerm {
  term: string;
  meaning: string;
}

export interface FaqItem {
  id: string;
  category: "Cara Pakai" | "Data & Medis" | "Privasi & Offline";
  question: string;
  answer: string;
}

export const USAGE_STEPS: readonly UsageStep[] = [
  {
    step: "Langkah 1",
    title: "Langsung Coba Alat Pintar (Tanpa Login)",
    description:
      "Begitu membuka Beranda atau halaman Alat Pintar, Anda bisa langsung geser slider berat badan untuk melihat takaran obat Parasetamol/Oralit, cek gejala anak dalam 30 detik, atau mengacak jadwal MPASI 7 hari.",
    href: "/alat",
    ctaLabel: "Buka Alat Pintar",
  },
  {
    step: "Langkah 2",
    title: "Buat Profil Anak (Cukup 30 Detik)",
    description:
      "Masukkan nama panggilan, tanggal lahir, dan jenis kelamin anak di menu Profil. Data berat/panjang lahir bersifat opsional. Semua data hanya tersimpan di HP/browser Anda sendiri.",
    href: "/profil",
    ctaLabel: "Buat Profil Anak",
  },
  {
    step: "Langkah 3",
    title: "Catat Rutin Setelah dari Posyandu atau Dokter",
    description:
      "Input berat, tinggi, dan lingkar kepala di halaman KMS untuk melihat kurva & deteksi dini stunting, centang jadwal imunisasi (bisa export pengingat ke kalender HP), serta cek milestone perkembangan KPSP.",
    href: "/kms",
    ctaLabel: "Buka Gizi & KMS",
  },
  {
    step: "Langkah 4",
    title: "Backup JSON & Cetak Ringkasan Saat Konsultasi",
    description:
      "Gunakan tombol Cetak Ringkasan KIA untuk menyimpan PDF/mencetak rekap lengkap anak saat hendak ke Posyandu atau dokter anak, dan unduh Backup JSON berkala agar data aman bila ganti HP.",
    href: "/cetak",
    ctaLabel: "Lihat Ringkasan KIA",
  },
];

export const PLAIN_GLOSSARY: readonly GlossaryTerm[] = [
  {
    term: "Z-Score (SD)",
    meaning:
      "Angka standar WHO/Kemenkes untuk melihat posisi berat, tinggi, atau lingkar kepala anak dibanding rata-rata anak seusianya. Nilai antara -2 SD sampai +1/+2 SD umumnya berada di rentang normal.",
  },
  {
    term: "Stunting (PB/U atau TB/U < -2 SD)",
    meaning:
      "Kondisi gagal tumbuh tinggi badan akibat kekurangan gizi jangka panjang atau infeksi berulang—bukan sekadar pendek biasa. Deteksi dini sejak di bawah 2 tahun sangat membantu perbaikan.",
  },
  {
    term: "Weight Faltering",
    meaning:
      "Berat badan anak tidak naik optimal atau kurva KMS mulai mendatar dari bulan ke bulan. Ini alarm dini sebelum anak jatuh ke gizi kurang/stunting.",
  },
  {
    term: "KIPI (Kejadian Ikutan Pasca Imunisasi)",
    meaning:
      "Reaksi tubuh setelah anak disuntik vaksin. Mayoritas bersifat ringan & wajar (demam 1–2 hari, pegal di paha) sebagai tanda tubuh sedang membentuk kekebalan.",
  },
  {
    term: "Imunisasi Kejar (Catch-Up)",
    meaning:
      "Melengkapi jadwal vaksin yang sempat terlewat. Anak tidak perlu mengulang dosis dari awal—cukup lanjutkan dosis berikutnya sesuai jarak minimal.",
  },
  {
    term: "KPSP",
    meaning:
      "Kuesioner Pra Skrining Perkembangan—alat pantau resmi Kemenkes untuk mengecek gerak kasar, gerak halus, bicara/bahasa, dan kemandirian anak sesuai usia.",
  },
  {
    term: "Feeding Rules",
    meaning:
      "Aturan makan terstruktur dari IDAI (jadwal teratur, durasi maks 30 menit, lingkungan tenang tanpa HP/TV, dan tidak memaksa) untuk mencegah serta mengatasi GTM.",
  },
  {
    term: "Oralit",
    meaning:
      "Larutan garam-gula standar medis (bukan air gula biasa) untuk mengganti cairan & elektrolit yang hilang saat anak diare agar tidak mengalami dehidrasi.",
  },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "faq-gratis",
    category: "Privasi & Offline",
    question: "Apakah RuangOrtu gratis dan perlu membuat akun / login?",
    answer:
      "100% gratis, tanpa iklan mengganggu, dan tidak perlu login atau mendaftar akun. Anda bisa langsung memakai semua fitur sejak detik pertama.",
  },
  {
    id: "faq-privasi",
    category: "Privasi & Offline",
    question: "Di mana data anak saya disimpan? Apakah aman?",
    answer:
      "Seluruh profil anak, catatan timbangan KMS, imunisasi, dan milestone disimpan 100% lokal di browser perangkat Anda (localStorage). Data anak tidak pernah dikirim atau disimpan di server mana pun.",
  },
  {
    id: "faq-ganti-hp",
    category: "Privasi & Offline",
    question: "Bagaimana kalau saya ganti HP atau membersihkan cache browser?",
    answer:
      "Karena data tersimpan lokal di browser, silakan klik tombol 'Export JSON' di halaman Profil atau Beranda secara berkala untuk menyimpan file backup. Saat pindah HP, cukup buka RuangOrtu lalu klik 'Import JSON' untuk memulihkan seluruh catatan anak.",
  },
  {
    id: "faq-offline",
    category: "Privasi & Offline",
    question: "Apakah RuangOrtu bisa dibuka saat sinyal lemah di Posyandu?",
    answer:
      "Ya! RuangOrtu mendukung PWA (bisa klik 'Tambahkan ke Layar Utama / Install App' di browser HP) dan dilengkapi cache ringan sehingga halaman yang sudah pernah dibuka tetap dapat diakses meski sinyal lemah.",
  },
  {
    id: "faq-multi-anak",
    category: "Cara Pakai",
    question: "Saya punya lebih dari satu anak, apakah bisa dicatat semua?",
    answer:
      "Bisa. Di menu Profil Anda dapat menambahkan beberapa profil anak sekaligus, lalu berganti profil aktif dalam 1 klik di Beranda, KMS, Imunisasi, maupun Milestone.",
  },
  {
    id: "faq-kalender-ics",
    category: "Cara Pakai",
    question: "Bagaimana cara memakai tombol Export Pengingat (.ics) di halaman Imunisasi?",
    answer:
      "Klik 'Export Pengingat (.ics)' untuk mengunduh file kalender standar, lalu buka file tersebut di HP Anda. Google Calendar (Android) atau Apple Calendar (iPhone) akan otomatis menawarkan untuk menyimpan jadwal imunisasi beserta pengingat H-3.",
  },
  {
    id: "faq-sumber-zscore",
    category: "Data & Medis",
    question: "Apakah hasil hitung Z-Score di KMS Digital RuangOrtu valid?",
    answer:
      "Perhitungan menggunakan rumus LMS resmi WHO Child Growth Standards (2006) dan kategori ambang batas resmi Permenkes RI No. 2 Tahun 2020 (BB/U, PB/TB/U, BB/PB atau BB/TB, dan LK/U usia 0–60 bulan) dengan interpolasi halus antar bulan (selisih akurasi ±0,01–0,03 SD dari tabel harian penuh). Hasil ini sangat akurat untuk skrining mandiri di rumah, sementara diagnosis medis akhir tetap ditegakkan oleh dokter/tenaga kesehatan.",
  },
  {
    id: "faq-dosis-parasetamol",
    category: "Data & Medis",
    question: "Kenapa takaran Parasetamol di RuangOrtu dihitung dari Berat Badan, bukan usia?",
    answer:
      "Sesuai pedoman dokter anak (IDAI & WHO), berat badan anak di usia yang sama bisa sangat berbeda sehingga dosis paling aman dan tepat dihitung dari berat badan (10–15 mg/kgBB per kali pemberian). Selalu periksa kembali konsentrasi mg/ml di label botol obat Anda sebelum menakar.",
  },
  {
    id: "faq-posyandu-vs-idai",
    category: "Data & Medis",
    question: "Kenapa jadwal PCV/Rotavirus di Posyandu kadang berbeda bulan dengan dokter spesialis anak?",
    answer:
      "Program Pemerintah (Posyandu/Puskesmas) menggunakan skema nasional yang efisien (misalnya PCV usia 2, 3, dan 12 bulan; Rotavirus 2, 3, 4 bulan) yang 100% gratis dan efektif. Di klinik/RS mandiri (jadwal IDAI), beberapa jenis vaksin memakai skema 2, 4, 6 bulan (+ booster 12–15 bln) sesuai jenis/merek vaksin. RuangOrtu menandai keduanya dengan jelas agar orang tua tidak bingung.",
  },
  {
    id: "faq-ganti-dokter",
    category: "Data & Medis",
    question: "Apakah Triage Cek Gejala 30 Detik bisa menggantikan pemeriksaan dokter?",
    answer:
      "Tidak. Triage dan seluruh artikel RuangOrtu adalah alat bantu edukasi awal untuk membantu orang tua mengenali tanda bahaya lebih cepat dan tetap tenang. Jika muncul tanda merah (IGD) atau naluri orang tua merasa kondisi anak memburuk, segera bawa anak ke dokter atau IGD terdekat.",
  },
];

export const OFFICIAL_REFERENCES: readonly {
  title: string;
  scope: string;
}[] = [
  {
    title: "Permenkes RI No. 2 Tahun 2020 tentang Standar Antropometri Anak",
    scope: "Ambang batas & klasifikasi Z-Score BB/U, PB/TB/U (stunting), dan BB/PB atau BB/TB usia 0–60 bulan.",
  },
  {
    title: "WHO Child Growth Standards (2006)",
    scope: "Parameter kurva referensi LMS (Weight, Length/Height, Weight-for-Height, Head Circumference) usia 0–5 tahun.",
  },
  {
    title: "Buku KIA (Kesehatan Ibu dan Anak) Kemenkes RI & KPSP",
    scope: "Pemantauan KMS, jadwal imunisasi rutin lengkap nasional, tanda bahaya bayi/balita, dan checklist perkembangan KPSP.",
  },
  {
    title: "Rekomendasi Ikatan Dokter Anak Indonesia (IDAI 2023/2024)",
    scope: "Jadwal imunisasi anak, panduan MPASI & Feeding Rules, dosis parasetamol berbasis berat badan, kejang demam, DBD, dan edukasi parenting.",
  },
  {
    title: "Pedoman Lintas Diare Kemenkes RI & WHO / MTBS",
    scope: "Takaran Oralit & Zinc 10 hari, batas napas cepat pneumonia balita, serta prinsip pertolongan pertama.",
  },
];
