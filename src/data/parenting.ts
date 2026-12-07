import {
  EXTRA_CASE_STUDIES,
  EXTRA_PARENTING_ARTICLES,
  EXTRA_PARENTING_MYTHS,
} from "@/data/parenting-extra";

export type ArticleCategory =
  | "Newborn"
  | "ASI & Menyusui"
  | "MPASI & GTM"
  | "Penyakit Umum"
  | "Tantrum & Emosi"
  | "Aturan Gawai"
  | "Perkembangan"
  | "Kesehatan Mental Ibu";

export interface ParentingArticle {
  slug: string;
  category: ArticleCategory;
  title: string;
  excerpt: string;
  readMinutes: number;
  verifiedDate: string;
  sources: readonly string[];
  summary30s: readonly string[];
  sections: readonly {
    heading: string;
    points: readonly string[];
  }[];
  whenToConsult: string;
}

export interface ParentingCaseStudy {
  id: string;
  badge: string;
  title: string;
  situation: string;
  analysis: string;
  doList: readonly string[];
  dontList: readonly string[];
  igdFlags: readonly string[];
  sources: readonly string[];
}

export interface ParentingMyth {
  id: string;
  topic: string;
  myth: string;
  verdict: "Mitos" | "Mitos Berbahaya" | "Keliru";
  fact: string;
  practicalTip: string;
  sources: readonly string[];
}

const BASE_PARENTING_ARTICLES: readonly ParentingArticle[] = [
  {
    slug: "tidur-aman-bayi-dan-perawatan-newborn",
    category: "Newborn",
    title: "Panduan Tidur Aman Bayi (Cegah SIDS) & Perawatan Tali Pusat",
    excerpt:
      "Aturan dasar posisi tidur telentang, alas rata bebas bantal/boneka, dan perawatan tali pusat kering tanpa ramuan.",
    readMinutes: 3,
    verifiedDate: "Desember 2026",
    sources: ["IDAI", "Kemenkes RI (Buku KIA)", "WHO"],
    summary30s: [
      "Selalu tidurkan bayi dalam posisi telentang di alas yang datar dan kokoh (bukan empuk/tenggelam).",
      "Kosongkan area tidur bayi dari bantal, guling, selimut tebal, bumper ranjang, dan boneka.",
      "Rawat tali pusat tetap bersih dan kering tanpa mengoleskan bedak, alkohol, betadine, atau ramuan.",
    ],
    sections: [
      {
        heading: "Prinsip Tidur Aman (Safe Sleep)",
        points: [
          "Posisi tidur telentang (back to sleep) setiap tidur siang maupun malam hingga usia 1 tahun untuk menurunkan risiko kematian mendadak bayi (SIDS).",
          "Berbagi kamar (room-sharing) sangat dianjurkan selama 6–12 bulan pertama, namun idealnya bayi tidur di permukaan terpisah (boks bayi di samping kasur orang tua).",
          "Pastikan suhu ruangan nyaman (tidak terlalu panas) dan pakaikan pakaian satu lapis lebih hangat dari pakaian dewasa yang nyaman.",
        ],
      },
      {
        heading: "Perawatan Tali Pusat yang Benar",
        points: [
          "Cuci tangan sebelum dan sesudah menyentuh area tali pusat.",
          "Biarkan terbuka terkena udara (lipat ujung depan popok di bawah tali pusat agar tidak basah terkena urin).",
          "Jika kotor oleh kotoran bayi, bersihkan lembut dengan air bersih matang lalu tepuk-tepuk hingga kering.",
        ],
      },
    ],
    whenToConsult:
      "Segera periksa ke dokter jika pangkal tali pusat tampak merah meluas, bengkak, berbau busuk, bernanah, atau bayi demam/tampak lemas.",
  },
  {
    slug: "tanda-bayi-cukup-asi-dan-pelekatan-benar",
    category: "ASI & Menyusui",
    title: "Cara Memastikan Bayi Cukup ASI & Pelekatan Menyusui Benar",
    excerpt:
      "Indikator objektif kecukupan ASI dari jumlah popok basah, warna urin, dan kenaikan berat badan—bukan dari rasa payudara lembek.",
    readMinutes: 3,
    verifiedDate: "Desember 2026",
    sources: ["IDAI", "WHO", "Kemenkes RI"],
    summary30s: [
      "Payudara terasa lembek atau hasil pompa sedikit BUKAN tanda ASI kurang.",
      "Tanda utama bayi cukup ASI (setelah hari ke-5): minimal 6 popok basah per hari dengan urin jernih/kuning muda.",
      "Pelekatan benar: mulut bayi membuka lebar, sebagian besar areola bawah masuk, dagu menempel, dan ibu tidak merasa nyeri lecet.",
    ],
    sections: [
      {
        heading: "Indikator Objektif Kecukupan ASI",
        points: [
          "Frekuensi menyusu 8–12 kali dalam 24 jam (termasuk malam hari) pada bayi baru lahir.",
          "Mulai hari ke-5 hingga 6 bulan: minimal 6–8 kali pipis dalam 24 jam berwarna jernih atau kuning pucat.",
          "Berat badan kembali ke berat lahir dalam 10–14 hari dan naik stabil sesuai kurva KMS setiap bulan.",
        ],
      },
      {
        heading: "Cek Pelekatan (Latch-On) Nyaman",
        points: [
          "Posisi tubuh bayi lurus (telinga, bahu, dan pinggul segaris) menghadap penuh ke tubuh ibu (perut ketemu perut).",
          "Bibir bawah bayi terlipat keluar (dower), pipi tampak penuh membulat (tidak kempot/berbunyi 'cek-cek').",
          "Terdengar suara menelan pelan berirama setelah hisapan cepat di awal.",
        ],
      },
    ],
    whenToConsult:
      "Konsultasikan ke konselor laktasi atau dokter anak jika puting terus lecet berdarah, popok basah <6 kali/hari, bayi tampak kuning meluas hingga telapak, atau BB tidak naik.",
  },
  {
    slug: "strategi-mengatasi-gtm-feeding-rules",
    category: "MPASI & GTM",
    title: "Mengatasi GTM Tanpa Drama dengan Feeding Rules IDAI",
    excerpt:
      "Kenapa anak tiba-tiba menutup mulut saat makan dan langkah praktis menerapkan jadwal makan terstruktur tanpa memaksa.",
    readMinutes: 4,
    verifiedDate: "Desember 2026",
    sources: ["IDAI (UKK Nutrisi & Penyakit Metabolik)", "Kemenkes RI"],
    summary30s: [
      "Penyebab GTM tersering adalah jadwal makan tidak teratur (terlalu sering nyusu/ngemil) atau tekstur tidak sesuai usia.",
      "Terapkan aturan 30 menit: bila anak menolak setelah dibujuk netral 10–15 menit, akhiri makan tanpa marah.",
      "Jangan menukar makan utama dengan susu berlebihan atau suapan sambil menonton HP.",
    ],
    sections: [
      {
        heading: "Evaluasi 4 Penyebab Utama GTM",
        points: [
          "Belum lapar: jeda terlalu dekat dengan ASI/susu formula atau camilan sebelumnya.",
          "Bosan atau tekstur keliru: bayi 9+ bulan masih diberi bubur halus, atau justru terlalu kering/keras.",
          "Tidak nyaman secara fisik: tumbuh gigi, sariawan, batuk pilek, atau infeksi saluran kemih/telinga.",
          "Trauma makan: anak merasa dipaksa, dimarahi, atau mulut dijejali sendok saat menolak.",
        ],
      },
      {
        heading: "Langkah Perbaikan 7 Hari",
        points: [
          "Buat jadwal tetap: 3x makan utama, 2x selingan padat kalori, dan jeda 2–3 jam hanya air putih sebelum makan.",
          "Sajikan porsi kecil dulu agar anak tidak kewalahan, lalu tambah bila habis.",
          "Ajak makan bersama keluarga di meja/kursi makan agar anak meniru orang tua.",
        ],
      },
    ],
    whenToConsult:
      "Periksa ke dokter anak jika GTM berlangsung >2 minggu, berat badan turun/tidak naik 2 bulan berturut-turut, atau disertai muntah, demam, dan tampak lemas.",
  },
  {
    slug: "penanganan-demam-anak-di-rumah",
    category: "Penyakit Umum",
    title: "Penanganan Demam Anak di Rumah: Obat, Kompres & Tanda Bahaya",
    excerpt:
      "Demam adalah respons alami tubuh melawan infeksi. Fokus utama di rumah adalah kenyamanan anak dan kecukupan cairan.",
    readMinutes: 3,
    verifiedDate: "Desember 2026",
    sources: ["IDAI", "WHO"],
    summary30s: [
      "Ukur suhu dengan termometer (demam bila ≥38°C), bukan hanya rabaan telapak tangan.",
      "Berikan cairan lebih sering, pakaikan baju tipis, dan kompres air hangat di lipatan ketiak/selangkangan (bukan air es/alkohol).",
      "Dosis parasetamol selalu dihitung berdasarkan berat badan anak (10–15 mg/kgBB per kali), bukan sekadar usia.",
    ],
    sections: [
      {
        heading: "Perawatan Utama Saat Anak Demam",
        points: [
          "Utamakan kenyamanan anak: bila anak masih aktif bermain dan minum baik pada suhu 38,2°C, obat penurun panas tidak selalu harus buru-buru diberikan.",
          "Jika anak rewel, nyeri, atau suhu ≥38,5°C, berikan parasetamol sesuai dosis berat badan (interval tiap 4–6 jam bila perlu, maks 4–5x/24 jam).",
          "Hindari membalut anak dengan selimut tebal saat demam agar panas tubuh dapat keluar.",
        ],
      },
      {
        heading: "Kapan Wajib Segera ke Dokter / IGD",
        points: [
          "Bayi usia di bawah 3 bulan dengan suhu ≥38°C — wajib segera diperiksa dokter hari itu juga.",
          "Demam menetap lebih dari 3 hari (72 jam) untuk evaluasi infeksi seperti DBD atau ISK.",
          "Disertai tanda bahaya: sesak napas, kejang, lemas/sulit dibangunkan, muntah terus-menerus, ruam keunguan, atau bibir kering/jarang pipis.",
        ],
      },
    ],
    whenToConsult:
      "Jangan ragu segera ke IGD jika orang tua melihat napas anak cepat/tarikan dinding dada, anak tampak sangat lemas, atau demam pada bayi <3 bulan.",
  },
  {
    slug: "menghadapi-tantrum-balita-tanpa-membentak",
    category: "Tantrum & Emosi",
    title: "Menghadapi Tantrum Balita di Tempat Umum Tanpa Membentak",
    excerpt:
      "Tantrum adalah fase normal usia 1,5–4 tahun karena otak pengatur emosi balita masih berkembang. Pelajari langkah tenang meredakannya.",
    readMinutes: 3,
    verifiedDate: "Desember 2026",
    sources: ["IDAI", "AAP (HealthyChildren)"],
    summary30s: [
      "Saat puncak tantrum, otak logika anak sedang 'mati sementara'—menasihati panjang lebar atau membentak justru memperpanjang tangisan.",
      "Prioritas pertama: pastikan keamanan fisik anak, tenangkan diri orang tua dulu, dan validasi perasaannya singkat.",
      "Tetap konsisten pada batasan (jangan menyerah membelikan barang hanya agar diam) dan ajak bicara setelah anak tenang.",
    ],
    sections: [
      {
        heading: "Langkah 3 Tahap Saat Tantrum Terjadi",
        points: [
          "1. Tenang & Amankan: tarik napas, pindahkan anak ke sudut yang lebih tenang/aman bila memungkinkan, dan abaikan tatapan orang sekitar.",
          "2. Validasi Singkat: sejajarkan tubuh dengan anak, ucapkan kalimat pendek tenang ('Kamu kesal ya karena mainannya tidak kita beli. Ibu di sini sampai kamu tenang').",
          "3. Sambungkan Setelah Reda: saat tangis berhenti, peluk anak dan ajarkan cara mengungkapkan keinginan dengan kata-kata.",
        ],
      },
      {
        heading: "Pencegahan Tantrum Harian",
        points: [
          "Kenali pemicu fisik: lapar, mengantuk, terlalu lelah, atau transisi mendadak (beri peringatan 5 menit sebelum pulang/berhenti main).",
          "Berikan pilihan terbatas agar anak merasa dihargai ('Mau pakai baju biru atau hijau?').",
        ],
      },
    ],
    whenToConsult:
      "Konsultasikan ke dokter anak atau psikolog anak jika tantrum sering melukai diri sendiri/orang lain secara ekstrem, berlangsung >30 menit berulang kali, atau makin parah di atas usia 4–5 tahun.",
  },
  {
    slug: "aturan-screen-time-anak-0-5-tahun",
    category: "Aturan Gawai",
    title: "Aturan Screen Time Anak 0–5 Tahun Sesuai IDAI & WHO",
    excerpt:
      "Batas aman paparan layar HP/TV berdasarkan usia dan dampaknya pada keterlambatan bicara, tidur, serta fokus anak.",
    readMinutes: 3,
    verifiedDate: "Desember 2026",
    sources: ["WHO Guidelines on Physical Activity & Sedentary Behaviour", "IDAI"],
    summary30s: [
      "Usia di bawah 2 tahun: nol screen time (tidak dianjurkan HP/TV), kecuali video call singkat bersama keluarga.",
      "Usia 2–5 tahun: maksimal 1 jam per hari, konten edukatif lambat/berkualitas, dan wajib didampingi orang tua.",
      "Terapkan zona bebas layar: saat makan dan minimal 1 jam sebelum tidur malam.",
    ],
    sections: [
      {
        heading: "Mengapa Layar Berlebih Menghambat Bicara?",
        points: [
          "Anak belajar bahasa dari komunikasi dua arah (serve and return) dengan manusia nyata, bukan dari tontonan satu arah di layar.",
          "Video bertempo cepat dan berganti-ganti warna memicu stimulasi berlebih yang dapat mengurangi daya fokus serta kualitas tidur malam.",
        ],
      },
      {
        heading: "Cara Mengurangi HP Tanpa Konflik Berat",
        points: [
          "Ganti rutinitas secara bertahap dengan aktivitas fisik sederhana: bermain air, buku bergambar, balok, menggambar, atau membantu pekerjaan rumah ringan.",
          "Orang tua memberi contoh dengan menaruh HP saat mendampingi anak makan dan bermain.",
        ],
      },
    ],
    whenToConsult:
      "Jika anak sudah terbiasa menatap layar >2 jam/hari dan mengalami keterlambatan bicara atau sulit lepas dari HP hingga mengamuk hebat, diskusikan strategi detoks layar bersama dokter anak.",
  },
  {
    slug: "membedakan-speech-delay-dan-variasi-normal",
    category: "Perkembangan",
    title: "Mengenali Tanda Awal Speech Delay vs Variasi Normal Anak",
    excerpt:
      "Panduan patokan kosakata usia 12, 18, dan 24 bulan agar orang tua tidak terlambat melakukan stimulasi atau skrining.",
    readMinutes: 4,
    verifiedDate: "Desember 2026",
    sources: ["IDAI", "CDC Milestones", "Buku KIA Kemenkes"],
    summary30s: [
      "Patokan penting IDAI: usia 12 bln ada gestur menunjuk & babbling, usia 18 bln minimal 6–20 kata bermakna, usia 24 bln minimal 50 kata & rangkai 2 kata.",
      "Jangan menunggu dengan anggapan 'nanti juga bisa sendiri'—intervensi dini sebelum usia 3 tahun memberi hasil jauh lebih optimal.",
      "Selalu evaluasi dua sisi: kemampuan bicara ekspresif sekaligus pemahaman bahasa & pendengaran anak.",
    ],
    sections: [
      {
        heading: "Tanda Awal yang Perlu Diwaspadai",
        points: [
          "Usia 12 bulan: tidak menoleh saat dipanggil, belum mengoceh suku kata, belum menunjuk atau melambaikan tangan.",
          "Usia 18 bulan: lebih sering menarik tangan orang tua daripada menunjuk/bersuara, belum ada kata bermakna.",
          "Usia 24 bulan: kosakata <50 kata, belum bisa merangkai 2 kata spontan ('mau minum', 'ayah kerja'), atau tidak mengerti perintah sederhana.",
        ],
      },
      {
        heading: "Stimulasi Bahasa Efektif di Rumah",
        points: [
          "Hentikan paparan layar pasif (HP/TV) dan perbanyak obrolan tatap muka sejajar mata anak.",
          "Gunakan teknik 'ekspansi': jika anak bilang 'bola', balas 'Iya, bola merah! Mau main bola?'.",
          "Bacakan buku bergambar minimal 15 menit setiap hari dengan menunjuk objek secara jelas.",
        ],
      },
    ],
    whenToConsult:
      "Segera jadwalkan skrining tumbuh kembang di dokter anak bila terdapat tanda bahaya di atas atau anak kehilangan kata yang sebelumnya sudah dikuasai.",
  },
  {
    slug: "membedakan-baby-blues-vs-postpartum-depression",
    category: "Kesehatan Mental Ibu",
    title: "Membedakan Baby Blues vs Postpartum Depression (PPD) & Peran Ayah",
    excerpt:
      "Kesehatan mental ibu sama pentingnya dengan kesehatan bayi. Kenali batas wajar baby blues dan kapan ibu berhak mendapat bantuan profesional.",
    readMinutes: 3,
    verifiedDate: "Desember 2026",
    sources: ["WHO", "Kemenkes RI", "ACOG"],
    summary30s: [
      "Baby blues dialami hingga 70–80% ibu baru, muncul hari ke-3–5 pasca melahirkan dan membaik sendiri dalam 2 minggu.",
      "Jika rasa sedih berat, cemas berlebihan, hampa, atau sulit tidur menetap >2 minggu, itu bisa mengarah ke Postpartum Depression (PPD) dan BUKAN kelemahan iman/pribadi.",
      "Dukungan nyata pasangan (berbagi jaga malam, urus rumah, mendengarkan tanpa menghakimi) adalah pelindung terkuat bagi ibu.",
    ],
    sections: [
      {
        heading: "Perbedaan Utama Baby Blues vs PPD",
        points: [
          "Baby Blues: suasana hati naik-turun, mudah menangis, lelah, tapi ibu masih bisa merasakan momen hangat bersama bayi dan membaik dalam ≤14 hari.",
          "Postpartum Depression (PPD): kesedihan mendalam/hampa >2 minggu, rasa bersalah berlebihan merasa 'bukan ibu yang baik', sulit tidur meski bayi tidur, panik berlebihan, atau menarik diri.",
        ],
      },
      {
        heading: "Langkah Nyata untuk Ayah & Keluarga",
        points: [
          "Ambil alih tugas domestik dan bergantian menjaga bayi agar ibu mendapat blok tidur minimal 4–5 jam tanpa terputus.",
          "Dengarkan keluhan ibu tanpa membandingkan dengan ibu lain atau memberi komentar yang menyudutkan.",
          "Dampingi ibu berkonsultasi ke dokter/psikolog—PPD sangat bisa ditangani dan sembuh dengan dukungan tepat.",
        ],
      },
    ],
    whenToConsult:
      "Segera cari bantuan medis atau psikolog profesional jika gejala menetap >2 minggu, atau SEGERA ke IGD jika muncul pikiran menyakiti diri sendiri maupun bayi.",
  },
];

const BASE_PARENTING_CASE_STUDIES: readonly ParentingCaseStudy[] = [
  {
    id: "kasus-gtm-tumbuh-gigi",
    badge: "MPASI & GTM",
    title: "Bayi 8–10 bulan tiba-tiba GTM 3 hari saat tumbuh gigi & BB seret",
    situation:
      "Anak sebelumnya makan lahap, namun 3 hari terakhir menutup mulut saat disuapi, lebih sering mengeluarkan air liur (ngiler), rewel, dan senang menggigit mainan.",
    analysis:
      "Gusi yang bengkak dan nyeri saat tumbuh gigi sering menyebabkan penurunan nafsu makan sementara selama 3–7 hari. Kuncinya menjaga kenyamanan gusi, tetap konsisten pada jadwal makan, dan menjaga kepadatan kalori agar BB tidak turun.",
    doList: [
      "Sajikan makanan bertekstur sedikit lebih lembut dan bersuhu sejuk/dingin alami (mis. puding telur santan dingin atau buah lumat dingin).",
      "Berikan teether bersih yang didinginkan di kulkas (bukan freezer keras) 10 menit sebelum jadwal makan untuk meredakan nyeri gusi.",
      "Tetap pertahankan feeding rules (maks 30 menit tanpa HP/TV) dan tawarkan ASI/cairan cukup.",
    ],
    dontList: [
      "Jangan memaksa membuka mulut anak atau menjejali sendok karena dapat memicu trauma makan jangka panjang.",
      "Jangan mengganti makan utama dengan biskuit manis kemasan terus-menerus.",
      "Hindari gel pereda nyeri gusi yang mengandung benzokain/lidokain tanpa resep dokter.",
    ],
    igdFlags: [
      "Anak menolak minum/ASI sama sekali >8 jam atau popok kering >6 jam.",
      "Demam tinggi ≥38,5°C menetap >3 hari (tumbuh gigi biasanya hanya memicu suhu hangat ringan, bukan demam tinggi).",
      "Anak tampak lemas, menangis kesakitan terus-menerus, atau muncul sariawan luas di mulut.",
    ],
    sources: ["IDAI", "AAP"],
  },
  {
    id: "kasus-demam-pasca-dpt",
    badge: "Pasca Imunisasi",
    title: "Anak demam 38,8°C malam hari setelah imunisasi DPT & paha bengkak",
    situation:
      "Sekitar 6–8 jam setelah suntik DPT-HB-Hib di Posyandu, paha anak tampak agak kemerahan dan bengkak saat disentuh, disertai suhu tubuh 38,8°C dan rewel di malam hari.",
    analysis:
      "Demam dan nyeri bengkak ringan selama 24–48 jam pasca imunisasi DPT adalah reaksi KIPI (Kejadian Ikutan Pasca Imunisasi) yang wajar, menandakan sistem imun tubuh sedang merespons vaksin untuk membentuk antibodi.",
    doList: [
      "Berikan parasetamol sesuai dosis berat badan (10–15 mg/kgBB per kali) bila anak tampak rewel/tidak nyaman.",
      "Kompres dingin lembut di area bekas suntikan bila bengkak/nyeri, dan kompres air hangat di lipatan ketiak/selangkangan untuk membantu menurunkan demam.",
      "Susui atau beri minum lebih sering dan pakaikan baju tipis menyerap keringat.",
    ],
    dontList: [
      "Jangan kompres anak dengan air es atau alkohol.",
      "Jangan memijat/mengurut area bekas suntikan atau mengoleskan balsam/minyak panas.",
    ],
    igdFlags: [
      "Demam mencapai >40°C atau tidak membaik setelah >48 jam.",
      "Anak mengalami kejang atau menangis melengking terus-menerus >3 jam.",
      "Bengkak kemerahan meluas ke seluruh paha, muncul sesak napas, atau bengkak di wajah/bibir.",
    ],
    sources: ["IDAI", "Kemenkes RI"],
  },
  {
    id: "kasus-speech-delay-gadget",
    badge: "Perkembangan",
    title: "Anak 2 tahun baru bisa 5 kata & terbiasa makan sambil menonton HP",
    situation:
      "Anak aktif bermain sendiri, namun saat ingin sesuatu lebih sering menarik tangan orang tua dan baru mengucapkan 5 kata jelas. Sehari-hari terbiasa menonton video di HP selama 2–3 jam (termasuk saat makan).",
    analysis:
      "Pada usia 24 bulan, acuan perkembangan minimal 50 kata dan mulai merangkai 2 kata. Paparan layar pasif berlebih mengurangi interaksi komunikasi dua arah sehingga sangat sering berkontribusi pada keterlambatan bicara.",
    doList: [
      "Lakukan stop/detoks layar secara konsisten di rumah (terutama saat makan dan bermain).",
      "Terapkan 'sound bath': narasikan aktivitas harian dengan kalimat pendek, lambat, dan tatapan sejajar mata.",
      "Jadwalkan evaluasi ke dokter anak / klinik tumbuh kembang sesegera mungkin agar bila perlu terapi wicara bisa dimulai sejak usia emas.",
    ],
    dontList: [
      "Jangan menunda pemeriksaan dengan anggapan 'nanti juga bisa sendiri, dulu ayahnya juga telat bicara'.",
      "Jangan langsung memenuhi keinginan anak begitu ia menarik tangan—tunggu 3–5 detik sambil memberi contoh kata sederhananya ('Mau minum? Bilang: mi-num').",
    ],
    igdFlags: [
      "Bukan kondisi IGD, namun segera periksa ke dokter anak bila anak tidak menoleh saat dipanggil (perlu cek pendengaran), minim kontak mata, atau kehilangan kata yang dulu sudah bisa.",
    ],
    sources: ["IDAI", "WHO"],
  },
  {
    id: "kasus-diare-oralit",
    badge: "Penyakit Umum",
    title: "Anak diare cair 5x sehari — takaran oralit, zinc & ciri dehidrasi",
    situation:
      "Balita usia 18 bulan mengalami BAB cair tanpa darah sebanyak 5 kali sejak pagi, tampak agak rewel, tetapi masih mau minum dan bermain sesekali.",
    analysis:
      "Mayoritas diare akut pada anak disebabkan infeksi virus (seperti Rotavirus) yang akan sembuh sendiri dalam 3–7 hari. Bahaya utamanya bukan frekuensi BAB semata, melainkan dehidrasi (kekurangan cairan & elektrolit).",
    doList: [
      "Berikan Oralit setiap habis BAB cair: anak <2 tahun sebanyak 50–100 ml; anak ≥2 tahun sebanyak 100–200 ml, diberikan sedikit-sedikit memakai sendok.",
      "Teruskan ASI dan berikan makanan lembut bergizi dalam porsi kecil tapi lebih sering.",
      "Berikan suplemen Zinc selama 10 hari berturut-turut sesuai anjuran tenaga kesehatan (10 mg/hari untuk <6 bln, 20 mg/hari untuk ≥6 bln).",
    ],
    dontList: [
      "Jangan memberi obat penghenti diare dewasa atau antibiotik tanpa pemeriksaan dokter.",
      "Jangan menghentikan ASI/makan atau memberi minuman manis kemasan/soda yang dapat memperparah diare.",
    ],
    igdFlags: [
      "Tanda dehidrasi: mata cekung, bibir sangat kering, menangis tanpa air mata, tidak pipis >6 jam, atau anak tampak sangat lemas/mengantuk terus.",
      "Muntah berulang setiap kali minum sehingga cairan tidak bisa masuk.",
      "BAB berdarah/berlendir banyak atau disertai demam tinggi.",
    ],
    sources: ["IDAI", "WHO", "Kemenkes RI"],
  },
  {
    id: "kasus-tantrum-umum",
    badge: "Tantrum & Emosi",
    title: "Balita 3 tahun tantrum hebat & berguling di minimarket",
    situation:
      "Saat berbelanja, anak meminta mainan yang tidak direncanakan. Ketika ditolak, anak menjerit, menangis keras, dan menjatuhkan diri ke lantai sementara pengunjung lain mulai menoleh.",
    analysis:
      "Rasa malu di depan umum sering membuat orang tua memilih antara membentak atau langsung menuruti permintaan anak. Padahal menuruti saat tantrum justru mengajarkan anak bahwa menjerit adalah cara ampuh mendapatkan sesuatu.",
    doList: [
      "Tarik napas dan abaikan penilaian orang sekitar—fokus penuh pada anak.",
      "Pindahkan anak perlahan ke area pinggir/parkiran yang aman dan sepi sambil tetap tenang.",
      "Validasi emosi singkat ('Kamu kecewa ya tidak beli mobil-mobilan. Boleh nangis, Ayah tunggu di sini sampai tenang'), lalu lanjutkan aktivitas setelah reda.",
    ],
    dontList: [
      "Jangan membentak, memukul, mencubit, atau mengancam ('Nanti ditinggal sama satpam!').",
      "Jangan langsung membelikan mainan hanya supaya cepat diam.",
    ],
    igdFlags: [
      "Tantrum biasa bukan kondisi IGD, namun segera periksa bila anak menahan napas hingga bibir membiru/pingsan (breath-holding spells) atau cedera kepala saat menjatuhkan diri.",
    ],
    sources: ["IDAI", "AAP"],
  },
  {
    id: "kasus-bb-seret-mpasi",
    badge: "Gizi & KMS",
    title: "Berat badan bayi 7 bulan mendatar di bulan pertama MPASI",
    situation:
      "Saat usia 6 bulan BB bayi 7,5 kg, namun saat timbang usia 7 bulan BB tetap 7,5 kg (kurva KMS mendatar). Selama ini bayi diberi bubur buah dan bubur sayur halus 2x sehari.",
    analysis:
      "Di usia 6 bulan ke atas, ASI saja tidak lagi cukup memenuhi seluruh kebutuhan kalori dan zat besi. Menu MPASI yang didominasi buah/sayur atau bubur encer sangat rendah kalori sehingga sering memicu berat badan seret (weight faltering).",
    doList: [
      "Segera perbaiki komposisi MPASI menjadi menu lengkap: karbohidrat + protein hewani wajib (telur, hati ayam, ikan kembung, daging) + lemak tambahan (santan, minyak kelapa, mentega).",
      "Pastikan tekstur bubur kental padat kalori (bukan encer berair) sebanyak 2–3x makan utama + 1–2x selingan.",
      "Jadwalkan timbang ulang 2 minggu kemudian di Posyandu/dokter anak untuk mengevaluasi respon kenaikan BB.",
    ],
    dontList: [
      "Jangan menunda perbaikan gizi hingga kurva turun melewati garis -2 SD.",
      "Jangan memberi kaldu bening saja tanpa daging/protein utuhnya.",
    ],
    igdFlags: [
      "Segera periksa ke dokter anak bila berat badan turun 2 bulan berturut-turut, disertai demam lama, batuk >2 minggu, diare kronis, atau bayi tampak pucat/lemas.",
    ],
    sources: ["IDAI", "Permenkes No. 2/2020"],
  },
];

const BASE_PARENTING_MYTHS: readonly ParentingMyth[] = [
  {
    id: "mitos-bedong",
    topic: "Newborn",
    myth: "Bayi harus dibedong kencang dan kakinya diluruskan agar kelak tidak berbentuk huruf O.",
    verdict: "Mitos",
    fact: "Kaki bayi baru lahir memang alami sedikit melengkung karena posisi di dalam rahim, dan akan lurus sendiri secara bertahap seiring pertumbuhan tulang. Membedong terlalu ketat di panggul justru meningkatkan risiko pergeseran sendi pinggul (DDH).",
    practicalTip:
      "Jika membedong untuk membuat bayi hangat/nyaman, pastikan bagian pinggul dan kaki tetap longgar sehingga kaki bayi bisa menekuk alami seperti posisi katak.",
    sources: ["IDAI", "AAP"],
  },
  {
    id: "mitos-kompres-es",
    topic: "Demam",
    myth: "Saat anak demam tinggi, kompres dengan air es atau alkohol supaya panasnya cepat turun.",
    verdict: "Mitos Berbahaya",
    fact: "Air es membuat pembuluh darah di kulit menyempit dan tubuh menggigil sehingga panas inti tubuh justru makin naik. Alkohol berisiko terserap lewat kulit atau terhirup dan membahayakan anak.",
    practicalTip:
      "Gunakan kompres air hangat suam-suam kuku di area lipatan ketiak, leher, dan selangkangan selama 10–15 menit.",
    sources: ["IDAI"],
  },
  {
    id: "mitos-kopi-kejang",
    topic: "Kejang Demam",
    myth: "Memberikan sesendok kopi hitam pada bayi dapat mencegah atau menghentikan kejang demam (step).",
    verdict: "Mitos Berbahaya",
    fact: "Kafein sama sekali tidak mencegah kejang demam. Sebaliknya, kopi berbahaya bagi jantung dan lambung bayi, serta memasukkan cairan ke mulut anak yang sedang kejang sangat berisiko menyebabkan tersedak ke paru-paru.",
    practicalTip:
      "Saat anak kejang, miringkan tubuhnya, jangan masukkan apa pun ke mulut, catat lama kejang, dan segera cari pertolongan medis jika kejang >5 menit.",
    sources: ["IDAI", "Kemenkes RI"],
  },
  {
    id: "mitos-mpasi-tunggal",
    topic: "MPASI",
    myth: "Awal MPASI 6 bulan harus diberi menu tunggal (buah atau bubur tepung saja) selama 14 hari dulu.",
    verdict: "Keliru",
    fact: "Cadangan zat besi bayi mulai menipis di usia 6 bulan. WHO dan IDAI merekomendasikan menu lengkap (karbohidrat, protein hewani, lemak tambahan, sedikit sayur) langsung sejak hari pertama MPASI.",
    practicalTip:
      "Anda tetap bisa memantau alergi saat memberi menu lengkap dengan mengenalkan 1 jenis protein baru per 2–3 hari tanpa menghilangkan komponen gizi lain.",
    sources: ["IDAI", "WHO"],
  },
  {
    id: "mitos-baby-walker",
    topic: "Motorik",
    myth: "Memakai baby walker (alat bantu jalan beroda) membuat bayi lebih cepat bisa berjalan.",
    verdict: "Mitos",
    fact: "Penelitian medis menunjukkan baby walker justru dapat menunda kemampuan berjalan mandiri karena melatih otot kaki yang kurang tepat, sekaligus menjadi penyebab tinggi kecelakaan jatuh dari tangga atau terbentur di rumah.",
    practicalTip:
      "Biarkan bayi bebas berguling, merangkak, dan belajar merambat di lantai aman atau menggunakan push walker dorong yang stabil di bawah pengawasan.",
    sources: ["IDAI", "AAP"],
  },
  {
    id: "mitos-pencet-bcg",
    topic: "Imunisasi",
    myth: "Bisul kecil bekas suntikan BCG di lengan bayi harus dipencet atau diolesi salep/ramuan biar cepat kering.",
    verdict: "Mitos",
    fact: "Bisul kecil (pustul) yang muncul 2–6 minggu setelah vaksin BCG adalah reaksi normal tubuh membentuk kekebalan terhadap TB. Memencetnya justru berisiko menimbulkan infeksi bakteri sekunder.",
    practicalTip:
      "Cukup jaga area lengan tetap bersih dan kering saat mandi; bekas BCG akan mengering sendiri menjadi jaringan parut kecil.",
    sources: ["Kemenkes RI", "IDAI"],
  },
  {
    id: "mitos-speech-turunan",
    topic: "Perkembangan",
    myth: "Anak 2 tahun belum bisa bicara tidak apa-apa karena keturunan, nanti juga lancar sendiri.",
    verdict: "Keliru",
    fact: "Menunggu tanpa evaluasi bisa membuat anak kehilangan masa emas intervensi (di bawah 3 tahun) bila ternyata ada gangguan pendengaran, paparan layar berlebih, atau gangguan perkembangan bahasa.",
    practicalTip:
      "Gunakan checklist KPSP secara rutin dan segera konsultasi ke dokter anak jika di usia 24 bulan kosakata <50 kata atau belum merangkai 2 kata.",
    sources: ["IDAI"],
  },
  {
    id: "mitos-asi-kurang-nangis",
    topic: "ASI",
    myth: "Bayi baru lahir yang sering menangis dan minta menyusu terus berarti ASI ibu tidak cukup.",
    verdict: "Keliru",
    fact: "Ukuran lambung bayi baru lahir sangat kecil dan ASI cepat dicerna, ditambah adanya fase growth spurt (lonjakan pertumbuhan) yang membuat bayi menyusu lebih sering untuk meningkatkan produksi ASI.",
    practicalTip:
      "Nilai kecukupan ASI dari tanda objektif: minimal 6 popok basah per hari dan kenaikan berat badan bulanan yang sesuai kurva KMS.",
    sources: ["IDAI", "WHO"],
  },
];

export const PARENTING_ARTICLES: readonly ParentingArticle[] = [
  ...BASE_PARENTING_ARTICLES,
  ...EXTRA_PARENTING_ARTICLES,
];

export const PARENTING_CASE_STUDIES: readonly ParentingCaseStudy[] = [
  ...BASE_PARENTING_CASE_STUDIES,
  ...EXTRA_CASE_STUDIES,
];

export const PARENTING_MYTHS: readonly ParentingMyth[] = [
  ...BASE_PARENTING_MYTHS,
  ...EXTRA_PARENTING_MYTHS,
];
