import type {
  ParentingArticle,
  ParentingCaseStudy,
  ParentingMyth,
} from "@/data/parenting";

export const EXTRA_PARENTING_ARTICLES: readonly ParentingArticle[] = [
  {
    slug: "manajemen-asip-ibu-bekerja",
    category: "ASI & Menyusui",
    title: "Panduan Lengkap Manajemen ASIP untuk Ibu Bekerja di Indonesia",
    excerpt:
      "Aturan daya tahan ASI perah (suhu ruang, kulkas, freezer), cara mencairkan tanpa merusak nutrisi, dan jadwal pumping di kantor.",
    readMinutes: 4,
    verifiedDate: "Desember 2026",
    sources: ["IDAI", "CDC", "Kemenkes RI"],
    summary30s: [
      "Suhu ruang sejuk (≤25°C): tahan 4 jam; cooler bag dengan ice gel beku: 24 jam; kulkas bawah (4°C): 3–4 hari; freezer 2 pintu (-18°C): hingga 6 bulan.",
      "Cairkan ASIP beku secara bertahap di kulkas bawah semalaman, lalu hangatkan dengan merendam wadah di air hangat (bukan direbus/microwave).",
      "Gunakan metode FIFO/LIFO sesuai stok dan simpan dalam porsi kecil (60–100 ml per kantong) agar tidak banyak terbuang.",
    ],
    sections: [
      {
        heading: "Aturan Penyimpanan ASIP yang Aman",
        points: [
          "Tulis selalu tanggal dan jam perah di setiap kantong/botol kaca sebelum masuk kulkas.",
          "Simpan ASIP di bagian belakang rak kulkas/freezer (bukan di pintu kulkas yang suhunya naik-turun saat dibuka).",
          "Jangan mencampur ASI perah yang baru diperah (hangat) langsung ke dalam botol ASI yang sudah dingin di kulkas—dinginkan dulu di wadah terpisah.",
        ],
      },
      {
        heading: "Cara Menghangatkan & Memberikan ASIP",
        points: [
          "ASIP yang sudah dicairkan dari freezer sebaiknya dihabiskan dalam 24 jam dan tidak boleh dibekukan ulang.",
          "Jika bayi menyusu langsung dari botol dan tersisa, sisa ASIP sebaiknya dihabiskan maksimal dalam 2 jam.",
          "Bantu pengasuh melatih pemberian ASIP dengan sendok, gelas sloki (cup feeder), atau dot aliran lambat (paced bottle feeding) untuk mencegah bingung puting.",
        ],
      },
    ],
    whenToConsult:
      "Konsultasikan ke konselor laktasi jika produksi ASI turun drastis saat kembali bekerja, payudara sering bengkak/tersumbat (mastitis), atau bayi menolak ASIP sama sekali.",
  },
  {
    slug: "bayi-kuning-ikterus-fisiologis-vs-bahaya",
    category: "Newborn",
    title: "Bayi Kuning (Ikterus): Membedakan Kuning Normal vs Tanda Bahaya",
    excerpt:
      "Kapan kuning pada bayi baru lahir masih wajar dan kapan wajib cek kadar bilirubin ke dokter—bukan sekadar dijemur matahari.",
    readMinutes: 3,
    verifiedDate: "Desember 2026",
    sources: ["IDAI", "Kemenkes RI (Buku KIA)"],
    summary30s: [
      "Kuning normal (fisiologis) muncul setelah usia >24 jam, memuncak hari ke-3–5, dan menghilang sendiri dalam 14 hari dengan menyusui lebih sering.",
      "Wajib segera cek dokter jika kuning muncul pada hari pertama (<24 jam), meluas hingga perut/paha/telapak tangan & kaki, atau bayi tampak malas menyusu.",
      "Terapi utama bayi kuning adalah kecukupan ASI dan fototerapi (sinar biru RS bila bilirubin tinggi)—menjemur tidak menggantikan fototerapi.",
    ],
    sections: [
      {
        heading: "Cara Mengecek Kuning di Rumah",
        points: [
          "Amati di ruangan terang dengan cahaya alami siang hari (bukan lampu kuning kamar).",
          "Tekan lembut kulit dahi, dada, atau paha bayi lalu lepaskan; lihat apakah rona kulit tampak kekuningan.",
          "Pastikan bayi menyusu efektif 8–12x/hari agar bilirubin keluar lancar bersama feses dan urin.",
        ],
      },
      {
        heading: "Tanda Kuning Patologis (Berbahaya)",
        points: [
          "Muncul sangat cepat di usia kurang dari 24 jam setelah lahir.",
          "Kuning menetap lebih dari 14 hari (bayi cukup bulan) atau disertai warna BAB pucat seperti dempul dan urin gelap seperti teh.",
          "Bayi sangat mengantuk, sulit dibangunkan untuk menyusu, demam, atau menangis melengking.",
        ],
      },
    ],
    whenToConsult:
      "Segera bawa ke dokter/IGD untuk pemeriksaan kadar bilirubin darah jika kuning mencapai pusar/tungkai, muncul <24 jam, atau bayi malas menyusu.",
  },
  {
    slug: "cegah-stunting-dan-anemia-pangan-lokal",
    category: "MPASI & GTM",
    title: "Cegah Stunting & Anemia Zat Besi dengan Pangan Lokal Indonesia",
    excerpt:
      "Mengapa 1 butir telur dan sepotong ikan kembung lokal jauh lebih kuat mencegah stunting daripada camilan mahal.",
    readMinutes: 4,
    verifiedDate: "Desember 2026",
    sources: ["Kemenkes RI (Permenkes No. 2/2020)", "IDAI", "WHO"],
    summary30s: [
      "1.000 Hari Pertama Kehidupan (kehamilan hingga usia 2 tahun) adalah masa paling menentukan pencegahan stunting.",
      "Protein hewani harian (telur, hati ayam, ikan kembung/lele, daging) terbukti paling signifikan memacu pertumbuhan tinggi badan anak.",
      "Pantau kurva KMS setiap bulan: berat badan mendatar (weight faltering) adalah alarm pertama sebelum stunting terjadi.",
    ],
    sections: [
      {
        heading: "Pangan Lokal Juara Gizi di Pasar Tradisional",
        points: [
          "Ikan Kembung & Lele: kaya protein hewani dan Omega-3 (DHA) dengan harga sangat ramah kantong.",
          "Hati Ayam: sumber zat besi heme paling tinggi untuk mencegah Anemia Defisiensi Besi (ADB) yang sering menurunkan nafsu makan & kecerdasan.",
          "Telur Ayam & Telur Puyuh: mengandung kolin dan asam amino lengkap; mudah diolah untuk bayi 6 bulan ke atas.",
        ],
      },
      {
        heading: "Langkah Harian Orang Tua",
        points: [
          "Pastikan ada minimal 1 jenis protein hewani di setiap porsi makan utama anak (pagi, siang, sore).",
          "Tambahkan lemak sehat (santan, minyak kelapa, mentega) secukupnya agar kalori padat dan penyerapan vitamin A/D/E/K maksimal.",
          "Lengkapi imunisasi dasar & jaga kebersihan air/sanitasi untuk mencegah infeksi berulang (diare/ISPA) yang menguras nutrisi anak.",
        ],
      },
    ],
    whenToConsult:
      "Segera periksa ke dokter anak/Puskesmas jika Z-Score PB/U atau TB/U berada di bawah -2 SD atau berat badan tidak naik selama 2 bulan berturut-turut.",
  },
  {
    slug: "alergi-makanan-dan-susu-sapi-pada-bayi",
    category: "MPASI & GTM",
    title: "Mengenali Alergi Makanan & Susu Sapi pada Bayi Saat MPASI",
    excerpt:
      "Bedakan ruam alergi vs ruam iritasi biasa, daftar makanan alergen utama, dan cara aman mengenalkan telur/ikan sejak 6 bulan.",
    readMinutes: 4,
    verifiedDate: "Desember 2026",
    sources: ["IDAI (UKK Alergi Imunologi)", "AAP"],
    summary30s: [
      "Menunda pengenalan telur, ikan, atau kacang terlalu lama justru tidak mencegah alergi—IDAI menyarankan pengenalan wajar sejak usia 6 bulan.",
      "Gejala alergi bisa cepat (<2 jam: biduran, bengkak bibir/mata, muntah) atau lambat (eksim memburuk, BAB berdarah/berlendir).",
      "Jangan langsung memvonis alergi dan memantang semua makanan tanpa evaluasi dokter karena berisiko membuat anak kurang gizi.",
    ],
    sections: [
      {
        heading: "Cara Aman Mengenalkan Makanan Alergen",
        points: [
          "Kenalkan 1 bahan alergen baru (misalnya telur, ikan laut, udang, kacang tanah halus) pada pagi/siang hari agar mudah diamati reaksinya.",
          "Berikan dalam porsi kecil dulu sebagai bagian dari menu lengkap, lalu amati selama 2–3 hari.",
          "Catat di Buku KIA/RuangOrtu makanan apa yang memicu reaksi beserta foto ruam untuk ditunjukkan ke dokter anak.",
        ],
      },
      {
        heading: "Membedakan Iritasi Kulit vs Alergi",
        points: [
          "Kemerahan ringan hanya di sekitar mulut setelah makan tomat/jeruk/kuah sering kali adalah iritasi kontak biasa, bukan alergi sistemik.",
          "Biduran menonjol menyebar ke badan, bengkak kelopak mata/bibir, atau BAB berlendir darah berulang memerlukan pemeriksaan dokter.",
        ],
      },
    ],
    whenToConsult:
      "SEGERA ke IGD jika setelah makan muncul bengkak bibir/lidah, suara serak, napas mengi/sesak, muntah hebat, atau anak tampak lemas (tanda anafilaksis).",
  },
  {
    slug: "waspada-dbd-fase-pelana-kuda-anak",
    category: "Penyakit Umum",
    title: "Waspada DBD pada Anak: Kenali Fase Pelana Kuda & Hari Kritis!",
    excerpt:
      "Di Indonesia, banyak kasus DBD terlambat ditangani karena orang tua mengira demam turun di hari ke-4 artinya anak sudah sembuh.",
    readMinutes: 4,
    verifiedDate: "Desember 2026",
    sources: ["IDAI", "Kemenkes RI (Pedoman DBD)"],
    summary30s: [
      "DBD memiliki pola 'pelana kuda': demam tinggi mendadak hari 1–3, lalu suhu TURUN di hari ke-4–5 — padahal justru itu FASE KRITIS kebocoran plasma!",
      "Jika suhu turun di hari ke-4 tetapi anak malah lemas, nyeri perut hebat, muntah terus, atau tangan/kaki dingin, SEGERA bawa ke IGD.",
      "Pencegahan paling efektif di rumah: 3M Plus, kelambu/lotion anti-nyamuk aman anak, dan jaga cairan cukup saat demam.",
    ],
    sections: [
      {
        heading: "3 Fase DBD yang Wajib Dipahami Orang Tua",
        points: [
          "Fase Demam (Hari 1–3): demam tinggi mendadak (39–40°C), sakit kepala, nyeri otot/belakang mata, nafsu makan turun, muka kemerahan.",
          "Fase Kritis (Hari 4–6): suhu turun mendekati normal! Risiko syok dengue paling tinggi di fase ini bila cairan kurang dan kebocoran plasma terjadi.",
          "Fase Pemulihan (Hari 6–7+): nafsu makan kembali, anak mulai aktif, urin banyak, kadang muncul ruam merah putih gatal di kaki/tangan.",
        ],
      },
      {
        heading: "Tanda Bahaya DBD (Warning Signs) Wajib IGD",
        points: [
          "Nyeri perut hebat atau terus-menerus, muntah berulang (>3x).",
          "Perdarahan: mimisan, gusi berdarah, muntah kecokelatan, atau BAB hitam.",
          "Anak tampak sangat lemas/gelisah, tangan & kaki terasa dingin/lembap, atau tidak pipis >6 jam.",
        ],
      },
    ],
    whenToConsult:
      "Segera periksa darah (NS1/Darah Lengkap) atas arahan dokter bila anak demam tinggi menetap ≥3 hari, dan SEGERA ke IGD bila muncul tanda bahaya di fase kritis.",
  },
  {
    slug: "batuk-pilek-ispa-vs-pneumonia-balita",
    category: "Penyakit Umum",
    title: "Membedakan Batuk Pilek Biasa (ISPA) vs Pneumonia pada Balita",
    excerpt:
      "Pneumonia adalah salah satu penyebab rawat inap tertinggi balita di Indonesia. Pelajari cara menghitung napas cepat anak dalam 1 menit.",
    readMinutes: 4,
    verifiedDate: "Desember 2026",
    sources: ["IDAI", "WHO (MTBS)", "Kemenkes RI"],
    summary30s: [
      "Batuk pilek virus biasa umumnya membaik dalam 7–10 hari tanpa antibiotik—cukup cairan hangat, saline hidung, dan istirahat.",
      "Tanda kunci Pneumonia adalah NAPAS CEPAT dan TARIKAN DINDING DADA ke dalam (cekung di bawah tulang rusuk saat menarik napas).",
      "Imunisasi PCV dan DPT-HB-Hib (gratis di Posyandu) serta rumah bebas asap rokok sangat melindungi anak dari pneumonia berat.",
    ],
    sections: [
      {
        heading: "Batas Napas Cepat Anak Menurut WHO/MTBS (Hitung 1 Menit Penuh Saat Tenang)",
        points: [
          "Bayi < 2 bulan: ≥ 60 kali per menit.",
          "Bayi 2 – 11 bulan: ≥ 50 kali per menit.",
          "Anak 1 – 5 tahun: ≥ 40 kali per menit.",
        ],
      },
      {
        heading: "Perawatan Aman Batuk Pilek Ringan di Rumah",
        points: [
          "Hindari memberi obat batuk pilek kombinasi bebas (OTC) secara sembarangan untuk anak di bawah 2 tahun tanpa resep dokter.",
          "Untuk anak usia ≥1 tahun, ½–1 sendok teh madu murni dapat membantu meredakan batuk malam (JANGAN berikan madu pada bayi <1 tahun).",
          "Pastikan rumah bebas asap rokok (termasuk residu asap di baju/rambut perokok).",
        ],
      },
    ],
    whenToConsult:
      "SEGERA ke IGD bila anak bernapas cepat melewati batas usia di atas, tampak tarikan dinding dada ke dalam, cuping hidung kembang-kempis, atau bibir membiru.",
  },
  {
    slug: "flu-singapura-hfmd-dan-cacar-air-anak",
    category: "Penyakit Umum",
    title: "Flu Singapura (HFMD) & Cacar Air pada Anak: Perawatan & Penularan",
    excerpt:
      "Sariawan menyakitkan di mulut dan bintil di telapak tangan/kaki sering mewabah di PAUD & tempat bermain Indonesia. Begini penanganannya.",
    readMinutes: 3,
    verifiedDate: "Desember 2026",
    sources: ["IDAI", "Kemenkes RI"],
    summary30s: [
      "Flu Singapura (HFMD) disebabkan virus (bukan bakteri) dan umumnya sembuh sendiri dalam 7–10 hari; fokus utama di rumah adalah mencegah dehidrasi akibat nyeri sariawan.",
      "Berikan minuman/makanan dingin dan lembut (susu dingin, puding dingin, air dingin) agar mulut tidak perih saat menelan.",
      "Isolasi anak di rumah sementara, cuci tangan pakai sabun, dan bersihkan mainan agar tidak menular ke anak lain.",
    ],
    sections: [
      {
        heading: "Ciri Khas Flu Singapura vs Cacar Air",
        points: [
          "Flu Singapura (HFMD): demam 1–2 hari, sariawan nyeri di mulut/lidah/tenggorokan, ruam/bintil merah khas di telapak tangan, telapak kaki, dan bokong.",
          "Cacar Air (Varisela): lenting berisi cairan jernih seperti tetesan embun yang sangat gatal, mulai dari badan/wajah lalu menyebar luas (bisa dicegah dengan vaksin Varisela).",
        ],
      },
      {
        heading: "Tips Merawat Anak HFMD di Rumah",
        points: [
          "Hindari makanan asam, asin, pedas, atau panas yang membuat sariawan makin perih.",
          "Berikan parasetamol sesuai dosis berat badan untuk meredakan demam sekaligus nyeri mulut agar anak mau minum.",
          "Tetap mandikan anak dengan air suhu ruang dan sabun lembut—jangan memecahkan bintil kulit.",
        ],
      },
    ],
    whenToConsult:
      "Segera ke dokter/IGD jika anak menolak minum sama sekali >6–8 jam (tanda dehidrasi), demam tinggi tidak turun >3 hari, muntah berulang, atau anak tampak lemas/kejang.",
  },
  {
    slug: "ruam-popok-dan-biang-keringat-iklim-tropis",
    category: "Newborn",
    title: "Mengatasi Ruam Popok & Biang Keringat di Iklim Tropis Indonesia",
    excerpt:
      "Cuaca panas dan lembap membuat kulit bayi rentan iritasi. Pelajari perawatan kulit lembut tanpa bedak tabur.",
    readMinutes: 3,
    verifiedDate: "Desember 2026",
    sources: ["IDAI", "AAP"],
    summary30s: [
      "Ganti popok segera setelah BAB dan tiap 3–4 jam sekali; bersihkan dengan air bersih mengalir (kurangi tisu basah berparfum saat ruam).",
      "Biarkan area popok terbuka kena udara 10–15 menit (diaper-free time) lalu oleskan krim pelindung berbahan Zinc Oxide atau Petroleum Jelly.",
      "Hindari menaburkan bedak tabur ke area popok maupun wajah/dada bayi karena partikel halus berisiko terhirup ke paru-paru dan memicu gumpalan lembap.",
    ],
    sections: [
      {
        heading: "Bedakan Ruam Popok Biasa vs Infeksi Jamur",
        points: [
          "Ruam iritasi biasa: kulit merah pada area yang bersentuhan dengan popok, tetapi lipatan selangkangan biasanya masih bersih; membaik dalam 2–3 hari dengan ganti popok rutin + krim zinc.",
          "Ruam jamur (Candida): merah terang menyala masuk hingga ke lipatan selangkangan dan disertai bintik-bintik merah kecil di tepinya (lesi satelit) — perlu salep anti-jamur resep dokter.",
        ],
      },
      {
        heading: "Mengatasi Biang Keringat (Miliaria)",
        points: [
          "Pakaikan baju katun 100% yang tipis dan longgar; jaga sirkulasi kamar sejuk nyaman.",
          "Mandikan dengan air suhu ruang dan keringkan lipatan leher/ketiak dengan menepuk lembut menggunakan handuk bersih.",
        ],
      },
    ],
    whenToConsult:
      "Periksa ke dokter jika ruam tidak membaik setelah 3 hari perawatan, muncul bintik satelit khas jamur, kulit melepuh/bernanah, atau disertai demam.",
  },
  {
    slug: "toilet-training-tanpa-stres",
    category: "Tantrum & Emosi",
    title: "Toilet Training Tanpa Stres: Kenali Tanda Siap Anak (18–36 Bulan)",
    excerpt:
      "Jangan bandingkan usia lepas popok dengan anak tetangga. Toilet training paling lancar bila dimulai saat anak menunjukkan tanda siap fisik & emosi.",
    readMinutes: 3,
    verifiedDate: "Desember 2026",
    sources: ["IDAI", "AAP"],
    summary30s: [
      "Sebagian besar anak baru benar-benar siap toilet training di usia 18–30 bulan (bahkan hingga 3 tahun masih wajar).",
      "Tanda siap: popok tetap kering ≥2 jam, anak bisa memberi tahu saat ingin/sesudah pipis/BAB, tertarik meniru orang tua ke kamar mandi, dan mampu mengikuti instruksi sederhana.",
      "Hindari memarahi atau mempermalukan saat anak 'kecolongan' (ngompol) karena dapat memicu anak menahan BAB hingga sembelit.",
    ],
    sections: [
      {
        heading: "Langkah Bertahap Toilet Training Positif",
        points: [
          "Kenalkan pispot kecil (potty) atau dudukan kloset anak dengan pijakan kaki agar lutut sedikit lebih tinggi dari pinggul saat BAB.",
          "Ajak ke toilet di waktu rutin: bangun tidur, 20–30 menit setelah makan, dan sebelum tidur.",
          "Berikan pujian spesifik untuk usahanya ('Hebat, tadi kamu bilang kalau mau pipis!'), bukan hukuman saat gagal.",
        ],
      },
      {
        heading: "Kapan Sebaiknya Menunda Sementara?",
        points: [
          "Jika sedang ada perubahan besar (baru pindah rumah, baru punya adik, sedang sakit, atau anak tampak sangat menolak/takut)—jeda 2–4 minggu lalu coba lagi dengan santai.",
        ],
      },
    ],
    whenToConsult:
      "Konsultasikan ke dokter anak jika di atas usia 4 tahun anak masih sering ngompol di siang hari, nyeri saat pipis, atau sering menahan BAB hingga sembelit kronis.",
  },
  {
    slug: "persiapan-paud-tk-dan-separation-anxiety",
    category: "Perkembangan",
    title: "Menyiapkan Anak Masuk PAUD/TK & Menghadapi Separation Anxiety",
    excerpt:
      "Tangisan di gerbang sekolah minggu pertama adalah hal sangat wajar. Pelajari trik perpisahan singkat tanpa 'kabur diam-diam'.",
    readMinutes: 3,
    verifiedDate: "Desember 2026",
    sources: ["IDAI", "CDC"],
    summary30s: [
      "JANGAN pergi diam-diam (kabur saat anak lengah)—hal itu justru membuat anak makin cemas dan kehilangan rasa percaya.",
      "Buat ritual perpisahan singkat, hangat, dan konsisten (peluk, cium, sampaikan kapan dijemput: 'Ibu jemput setelah makan siang ya, dadah!').",
      "Latih kemandirian kecil 1 bulan sebelum masuk: buka kotak bekal sendiri, memakai sepatu perekat, dan menyampaikan keinginan ke guru.",
    ],
    sections: [
      {
        heading: "Persiapan Emosional Sebelum Hari Pertama",
        points: [
          "Kunjungi lingkungan sekolah bersama sebelum hari pertama masuk dan ceritakan hal menyenangkan yang akan ditemui di sana.",
          "Main peran 'sekolah-sekolahan' di rumah menggunakan boneka untuk melatih skenario perpisahan dan penjemputan.",
          "Pastikan anak tidur cukup malam sebelumnya dan sarapan bergizi agar emosinya lebih stabil.",
        ],
      },
      {
        heading: "Sikap Orang Tua Saat Anak Menangis di Pintu Kelas",
        points: [
          "Tunjukkan ekspresi tenang dan percaya diri (kecemasan orang tua mudah menular ke anak).",
          "Percayakan anak ke guru yang menyambut, ucapkan perpisahan singkat tanpa berlama-lama bolak-balik mengintip, dan tepati janji datang menjemput tepat waktu.",
        ],
      },
    ],
    whenToConsult:
      "Berdiskusilah dengan guru dan psikolog anak jika kecemasan berat disertai sakit perut/muntah setiap pagi atau ketakutan ekstrem tidak mereda sama sekali setelah >4–6 minggu.",
  },
];

export const EXTRA_CASE_STUDIES: readonly ParentingCaseStudy[] = [
  {
    id: "kasus-bayi-kuning-hari-4",
    badge: "Newborn",
    title: "Bayi usia 4 hari tampak kuning di wajah & dada — cukup dijemur atau cek dokter?",
    situation:
      "Bayi baru lahir pulang dari RS kemarin, hari ini kulit wajah dan bagian atas dada terlihat agak kuning, namun bayi masih menyusu kuat tiap 2 jam dan pipis 6x sehari.",
    analysis:
      "Kuning yang muncul setelah 24 jam dan masih terbatas di wajah/dada atas sering kali merupakan ikterus fisiologis (normal). Namun kadar bilirubin hanya bisa dipastikan lewat pemeriksaan dokter—menjemur matahari pagi saja tidak cukup menurunkan bilirubin tinggi.",
    doList: [
      "Susui bayi lebih sering (minimal 8–12 kali dalam 24 jam) untuk membantu pembuangan bilirubin lewat BAB dan urin.",
      "Pantau penyebaran warna kuning tiap hari di bawah cahaya terang alami (apakah turun ke perut, paha, atau telapak kaki).",
      "Jadwalkan kontrol pasca-lahir (KN1/KN2) ke bidan/dokter anak di hari ke-3 sampai hari ke-7.",
    ],
    dontList: [
      "Jangan menjemur bayi telanjang di bawah matahari terik jam 9–10 pagi (berisiko luka bakar & dehidrasi).",
      "Jangan memberi air putih, air gula, atau jamu pada bayi baru lahir.",
    ],
    igdFlags: [
      "Kuning sudah tampak di hari pertama (<24 jam setelah lahir).",
      "Warna kuning meluas hingga perut bagian bawah, paha, betis, atau telapak tangan/kaki.",
      "Bayi sangat mengantuk/malas menyusu, demam, atau BAB berwarna pucat seperti dempul.",
    ],
    sources: ["IDAI", "Kemenkes RI (Buku KIA)"],
  },
  {
    id: "kasus-dbd-hari-4-suhu-turun",
    badge: "Waspada DBD",
    title: "Demam tinggi 3 hari, hari ke-4 suhu turun tapi anak malah lemas & nyeri perut",
    situation:
      "Anak usia 4 tahun demam 39,2°C selama 3 hari tanpa batuk pilek berat. Pagi hari ke-4 suhu turun ke 37,0°C sehingga keluarga lega, namun siang harinya anak tampak sangat lemas, muntah 3x, dan mengeluh sakit perut.",
    analysis:
      "Ini adalah gambaran klasik FASE KRITIS Demam Berdarah Dengue (pola pelana kuda). Turunnya suhu di hari ke-4 disertai lemas/nyeri perut/muntah BUKAN tanda sembuh, melainkan tanda bahaya kebocoran plasma yang dapat berujung syok bila terlambat ditangani.",
    doList: [
      "SEGERA bawa anak ke IGD Rumah Sakit terdekat hari itu juga untuk pemeriksaan darah lengkap (trombosit & hematokrit) dan penanganan cairan infus bila diperlukan.",
      "Sambil menuju RS, berikan minum cairan elektrolit/oralit/air putih sedikit-sedikit bila anak masih sadar dan tidak muntah terus.",
      "Catat jam terakhir anak buang air kecil dan jumlah muntah untuk dilaporkan ke dokter IGD.",
    ],
    dontList: [
      "Jangan menunda sampai besok pagi hanya karena suhu tubuh sudah tidak panas lagi.",
      "Jangan memberikan obat penurun panas golongan ibuprofen atau aspirin bila dicurigai DBD (meningkatkan risiko perdarahan lambung).",
    ],
    igdFlags: [
      "Tangan dan kaki terasa dingin atau berkeringat lembap.",
      "Nyeri perut hebat, muntah terus-menerus, mimisan/gusi berdarah, atau BAB hitam.",
      "Anak sangat mengantuk, gelisah, atau tidak pipis lebih dari 6 jam.",
    ],
    sources: ["IDAI", "Kemenkes RI"],
  },
  {
    id: "kasus-bayi-napas-cepat-pneumonia",
    badge: "Pernapasan",
    title: "Bayi 5 bulan batuk pilek berat dengan napas cepat & dada cekung",
    situation:
      "Setelah 3 hari batuk pilek dari kakaknya, malam ini bayi 5 bulan tampak bernapas sangat cepat (dihitung 56 kali dalam 1 menit), hidung kembang-kempis, dan perut/dada bawah tampak tertarik ke dalam tiap menarik napas.",
    analysis:
      "Batas napas cepat usia 2–11 bulan menurut WHO/MTBS adalah ≥50 kali/menit. Kombinasi napas cepat + tarikan dinding dada ke dalam adalah tanda kuat infeksi saluran napas bawah (Pneumonia / Bronkiolitis) yang memerlukan evaluasi oksigenasi segera.",
    doList: [
      "SEGERA bawa ke IGD terdekat untuk pengecekan saturasi oksigen dan pemeriksaan paru oleh dokter.",
      "Posisikan bayi digendong tegak/setengah duduk agar lebih nyaman bernapas selama perjalanan ke RS.",
      "Bawa catatan suhu tubuh dan jam terakhir bayi menyusu.",
    ],
    dontList: [
      "Jangan memberi obat batuk pilek bebas (warung/apotek tanpa resep) pada bayi di bawah 2 tahun.",
      "Jangan mengoleskan minyak gosok menyengat/menthol kuat di dekat hidung bayi.",
    ],
    igdFlags: [
      "Napas ≥50x/menit (usia 2–11 bln) atau ≥40x/menit (usia 1–5 thn).",
      "Ada tarikan dinding dada ke dalam, suara merintih saat mengembuskan napas, atau bibir pucat/kebiruan.",
      "Bayi tidak sanggup menyusu karena terengah-engah.",
    ],
    sources: ["IDAI", "WHO (MTBS)"],
  },
  {
    id: "kasus-flu-singapura-hfmd",
    badge: "Penyakit Umum",
    title: "Balita 1,5 tahun demam, sariawan banyak & bintil di telapak tangan-kaki (HFMD)",
    situation:
      "Anak sempat demam 38,5°C kemarin, hari ini menolak makan nasi, menangis saat minum air hangat, dan muncul bintil kemerahan di telapak tangan, telapak kaki, serta sekitar mulut.",
    analysis:
      "Gejala sangat khas mengarah ke Flu Singapura (Hand, Foot, and Mouth Disease / HFMD) akibat infeksi virus Coxsackie/Enterovirus. Penyakit ini menular lewat droplet/cairan bintil dan sembuh sendiri dalam 7–10 hari, namun nyeri sariawan membuat anak sangat rentan dehidrasi.",
    doList: [
      "Tawarkan cairan & makanan bersuhu dingin/sejuk lembut (susu dingin, puding dingin, air dingin, es loli ASI/buah rumahan) agar mulut nyaman.",
      "Berikan parasetamol sesuai dosis berat badan 30 menit sebelum jadwal minum/makan untuk membantu meredakan nyeri sariawan.",
      "Istirahatkan anak di rumah (jangan ke playground/daycare dulu) hingga demam hilang dan bintil mengering.",
    ],
    dontList: [
      "Jangan memaksa anak makan makanan panas, asam (jeruk/tomat), atau renyah/tajam.",
      "Jangan memecahkan lenting di tangan atau kaki.",
    ],
    igdFlags: [
      "Anak menolak minum sama sekali >6–8 jam atau popok kering >6 jam (dehidrasi).",
      "Demam tinggi menetap >3 hari, muntah berulang, kejang, atau anak tampak sangat lemas/mengantuk terus.",
    ],
    sources: ["IDAI", "Kemenkes RI"],
  },
  {
    id: "kasus-bayi-kolik-sore-malam",
    badge: "Newborn",
    title: "Bayi 2 bulan menangis keras tiap sore/malam jam 18–21 padahal sudah menyusu",
    situation:
      "Setiap menjelang maghrib hingga malam, bayi 2 bulan menangis keras, wajah memerah, kaki ditarik ke perut selama 1–2 jam. Di siang hari bayi ceria, menyusu bagus, tidak demam, dan berat badan naik baik.",
    analysis:
      "Bila bayi sehat dan kenaikan BB baik, pola tangisan rutin di sore/malam hari pada usia 2 minggu–3 bulan sering dikenal sebagai Kolik Infantil / fase PURPLE Crying. Ini adalah fase perkembangan sistem saraf & pencernaan yang sementara dan akan mereda sendiri di usia 3–4 bulan.",
    doList: [
      "Terapkan teknik menenangkan 5S: bedong longgar di kaki (Swaddle), miringkan di lengan saat digendong (Side), suara 'shhh' lembut/white noise (Shush), ayun pelan ritmis (Swing), dan tawarkan menyusu (Suck).",
      "Lakukan pijat I-L-U lembut searah jarum jam di perut bayi & gerakan kaki mengayuh sepeda untuk membantu mengeluarkan gas.",
      "Bergantian dengan pasangan saat merasa sangat lelah—taruh bayi di boks aman selama 5 menit untuk menenangkan diri bila emosi orang tua memuncak.",
    ],
    dontList: [
      "JANGAN PERNAH mengguncang-guncang tubuh bayi dengan keras (berisiko fatal Shaken Baby Syndrome!).",
      "Jangan memberi obat kembung/jamu/ramuan tanpa pemeriksaan dokter.",
    ],
    igdFlags: [
      "Tangisan disertai demam ≥38°C, muntah menyemprot/hijau, BAB berdarah, perut tampak keras/membuncit, atau bayi tampak lemas di luar jam tangis.",
    ],
    sources: ["IDAI", "AAP"],
  },
  {
    id: "kasus-sembelit-awal-mpasi",
    badge: "MPASI & GTM",
    title: "Anak 10 bulan susah BAB 4 hari & mengejan keras sejak MPASI",
    situation:
      "Sejak porsi MPASI bertambah, anak baru BAB 4 hari sekali dengan bentuk feses bulat-bulat keras seperti kotoran kambing dan tampak kesakitan saat mengejan.",
    analysis:
      "Sembelit (konstipasi) fungsional sangat umum saat bayi beradaptasi dengan makanan padat, terutama bila asupan cairan (air putih/ASI) atau lemak tambahan masih kurang, atau terlalu banyak makanan tinggi tepung/pisang mentah.",
    doList: [
      "Tingkatkan asupan air putih matang saat/di sela makan (sekitar 120–240 ml/hari untuk usia 6–12 bln) dan teruskan ASI.",
      "Berikan buah tinggi air & sorbitol alami yang ramah pencernaan: buah naga, pepaya matang, pir kukus, atau alpukat, serta pastikan ada lemak tambahan (minyak/santan) di menu MPASI.",
      "Bantu dengan pijat perut I-L-U lembut dan gerakan kaki mengayuh sepeda saat mandi air hangat.",
    ],
    dontList: [
      "Jangan memasukkan sabun, tangkai daun, atau obat pencahar dubur berulang tanpa petunjuk dokter.",
      "Jangan menghentikan protein hewani—cukup seimbangkan cairan, lemak, dan buah pelunak feses.",
    ],
    igdFlags: [
      "Perut tampak sangat kembung keras, anak muntah, terdapat darah segar banyak di feses, demam, atau sembelit menetap >2 minggu.",
    ],
    sources: ["IDAI (UKK Gastrohepatologi)"],
  },
  {
    id: "kasus-balita-memukul-saat-kesal",
    badge: "Tantrum & Emosi",
    title: "Balita 2,5 tahun suka memukul ibu atau teman saat mainannya direbut",
    situation:
      "Saat kesal atau mainannya diambil teman, balita usia 2,5 tahun refleks memukul atau mendorong. Orang tua bingung apakah harus dibalas tepuk tangan atau dimarahi keras.",
    analysis:
      "Di usia 2–3 tahun, kontrol impuls otak depan masih sangat muda dan kosakata emosi terbatas, sehingga tubuh bereaksi fisik lebih cepat daripada kata-kata. Membalas memukul justru mencontohkan bahwa memukul boleh dilakukan saat marah.",
    doList: [
      "Tahan tangan anak dengan lembut namun tegas (tanpa menyakiti) sambil turun sejajar mata: 'Tangan bukan untuk memukul. Sakit.'",
      "Validasi perasaannya lalu ajarkan penggantinya: 'Kamu marah ya mainanmu diambil? Bilang: Aku masih pakai!'",
      "Segera beri pujian hangat setiap kali anak berhasil menggunakan kata-kata atau mau bergiliran.",
    ],
    dontList: [
      "Jangan membalas memukul/mencubit tangan anak atau melabelinya 'anak nakal / jahat'.",
      "Jangan menertawakan saat anak memukul karena anak akan menganggapnya permainan.",
    ],
    igdFlags: [
      "Konsultasikan ke dokter anak/psikolog bila perilaku agresif sangat sering melukai parah, anak tampak tidak merespons teguran sama sekali, atau disertai keterlambatan bicara/interaksi sosial.",
    ],
    sources: ["IDAI", "AAP"],
  },
  {
    id: "kasus-ruam-popok-jamur",
    badge: "Perawatan Kulit",
    title: "Ruam merah terang di lipatan popok disertai bintik merah kecil tidak sembuh",
    situation:
      "Sudah 5 hari area popok bayi 9 bulan memerah terang hingga masuk ke lipatan selangkangan dan muncul bintik-bintik merah terpisah di pinggirnya, meski sudah diberi krim popok biasa.",
    analysis:
      "Ruam popok yang bertahan >3 hari, merah cerah menyala masuk ke lipatan kulit, dan memiliki bintik kecil di pinggir (lesi satelit) sangat khas merupakan infeksi jamur Candida (sering muncul di cuaca lembap atau pasca diare/antibiotik).",
    doList: [
      "Periksakan ke dokter/Puskesmas untuk mendapatkan salep anti-jamur (misal nistatin/mikonazol) sesuai anjuran medis.",
      "Ganti popok setiap 2–3 jam, bilas lembut dengan air bersih mengalir (tanpa menggosok), tepuk kering dengan handuk lembut, dan berikan waktu bebas popok 15 menit.",
      "Lanjutkan perawatan hingga beberapa hari setelah kulit tampak bersih sesuai petunjuk dokter agar jamur tuntas.",
    ],
    dontList: [
      "Jangan menaburkan bedak tabur atau mengoleskan salep steroid kuat tanpa resep dokter (steroid bisa membuat jamur makin meluas).",
      "Jangan memakai tisu basah beralkohol/berparfum saat kulit sedang luka perih.",
    ],
    igdFlags: [
      "Area ruam tampak bernanah kuning, melepuh luas, berdarah, bengkak panas, atau bayi mengalami demam.",
    ],
    sources: ["IDAI", "AAP"],
  },
];

export const EXTRA_PARENTING_MYTHS: readonly ParentingMyth[] = [
  {
    id: "mitos-jemur-telanjang",
    topic: "Newborn",
    myth: "Bayi baru lahir harus dijemur telanjang di matahari jam 9–10 pagi biar tidak kuning dan tulangnya kuat.",
    verdict: "Keliru",
    fact: "Kulit bayi di bawah 6 bulan masih sangat tipis dan sensitif terhadap sinar UV; menjemur telanjang di jam terik berisiko luka bakar kulit dan dehidrasi. Selain itu, menjemur bukan terapi utama bayi kuning berbilirubin tinggi.",
    practicalTip:
      "Jika ingin berjemur santai, cukup 10–15 menit di bawah jam 08.00 pagi (atau sore hari), bayi tetap memakai baju/popok, hindari paparan matahari langsung ke mata, dan utamakan menyusui 8–12x/hari.",
    sources: ["IDAI", "AAP"],
  },
  {
    id: "mitos-air-putih-pisang-bayi",
    topic: "ASI & MPASI",
    myth: "Bayi usia di bawah 6 bulan boleh diberi air putih sedikit atau pisang kerok biar tidak haus dan tidur nyenyak.",
    verdict: "Mitos Berbahaya",
    fact: "88% kandungan ASI adalah air—bayi <6 bulan sudah tercukupi cairannya tanpa air putih. Memberi air putih pada bayi <6 bulan berisiko keracunan air (hiponatremia) dan infeksi, sedangkan pisang/makanan padat dini berisiko menyumbat usus (invaginasi) karena saluran cerna belum matang.",
    practicalTip:
      "Berikan ASI saja (atau susu formula sesuai takaran medis bila ada indikasi) hingga genap usia 6 bulan. Air putih dan MPASI baru dimulai saat usia 6 bulan.",
    sources: ["WHO", "IDAI", "Kemenkes RI"],
  },
  {
    id: "mitos-tarik-hidung",
    topic: "Newborn",
    myth: "Menarik atau memencet-mencet hidung bayi setiap pagi saat mandi akan membuat hidungnya mancung.",
    verdict: "Mitos",
    fact: "Bentuk hidung ditentukan 100% oleh genetik dan pertumbuhan tulang rawan seiring usia—bukan tarikan tangan. Memencet hidung bayi justru membuat bayi tidak nyaman dan berisiko mencederai jaringan lunak/mukosa hidung yang masih halus.",
    practicalTip:
      "Cukup bersihkan wajah dan area luar hidung bayi dengan waslap lembut hangat saat mandi.",
    sources: ["IDAI"],
  },
  {
    id: "mitos-bawang-merah-demam",
    topic: "Demam",
    myth: "Mengoleskan parutan bawang merah dicampur minyak telon/kayu putih ke seluruh tubuh bayi bikin demam cepat sembuh.",
    verdict: "Keliru",
    fact: "Kulit bayi dan balita sangat sensitif—bawang merah mentah dan minyak esensial kuat berisiko memicu iritasi berat, kulit melepuh/kemerahan (dermatitis kontak), hingga mengganggu pernapasan bayi jika aromanya terlalu menyengat.",
    practicalTip:
      "Gunakan kompres air hangat di lipatan ketiak/selangkangan, pakaikan baju tipis, perbanyak cairan, dan berikan parasetamol sesuai berat badan bila perlu.",
    sources: ["IDAI"],
  },
  {
    id: "mitos-gurita-bayi",
    topic: "Newborn",
    myth: "Bayi baru lahir wajib dipakaikan gurita kencang supaya perutnya tidak buncit dan pusarnya tidak bodong.",
    verdict: "Mitos",
    fact: "Bayi bernapas terutama menggunakan otot perut (pernapasan abdominal). Mengikat gurita terlalu kencang justru menghambat napas bayi, menekan lambung sehingga memicu gumoh/muntah, dan membuat area tali pusat lembap serta rawan infeksi.",
    practicalTip:
      "Cukup pakaikan baju/jumper katun longgar yang nyaman dan biarkan tali pusat terbuka kering terkena udara.",
    sources: ["IDAI", "Kemenkes RI"],
  },
  {
    id: "mitos-cegukan-benang",
    topic: "Newborn",
    myth: "Bayi cegukan artinya kedinginan dan harus ditempel potongan benang basah di dahinya supaya berhenti.",
    verdict: "Mitos",
    fact: "Cegukan pada bayi adalah refleks normal dari otot diafragma yang masih belajar berkoordinasi (sering muncul setelah menyusu atau menelan udara) dan sama sekali tidak berbahaya. Benang basah di dahi tidak memiliki efek medis apa pun.",
    practicalTip:
      "Sendawakan bayi dengan lembut setelah menyusu atau susui sebentar—cegukan biasanya berhenti sendiri dalam 5–10 menit.",
    sources: ["IDAI", "AAP"],
  },
  {
    id: "mitos-madu-bawah-1-tahun",
    topic: "Nutrisi",
    myth: "Memberikan sedikit madu murni pada bayi di bawah 1 tahun bagus untuk imun dan meredakan batuk.",
    verdict: "Mitos Berbahaya",
    fact: "Madu (meski murni/organik) dapat mengandung spora bakteri Clostridium botulinum. Saluran cerna bayi di bawah 1 tahun belum mampu melawannya sehingga berisiko menyebabkan botulisme bayi (kelumpuhan otot & gangguan napas fatal).",
    practicalTip:
      "Tunggu hingga anak genap berusia 1 tahun (12 bulan) ke atas baru boleh mengonsumsi madu.",
    sources: ["WHO", "IDAI", "CDC"],
  },
  {
    id: "mitos-potong-bulu-mata",
    topic: "Newborn",
    myth: "Memotong ujung bulu mata bayi akan membuatnya tumbuh lebih panjang, tebal, dan lentik.",
    verdict: "Mitos Berbahaya",
    fact: "Panjang dan ketebalan bulu mata ditentukan genetik; memotongnya tidak mengubah folikel rambut sama sekali. Mendekatkan gunting ke mata bayi yang bergerak tiba-tiba sangat berisiko melukai kornea mata dan menghilangkan pelindung alami mata dari debu.",
    practicalTip:
      "Biarkan bulu mata bayi tumbuh alami tanpa pernah dipotong.",
    sources: ["IDAI", "AAP"],
  },
  {
    id: "mitos-pantang-telur-luka",
    topic: "Nutrisi",
    myth: "Saat anak punya luka jatuh, bisul, atau pasca sunat tidak boleh makan telur dan ikan karena amis dan bikin luka bernanah/gatal.",
    verdict: "Mitos",
    fact: "Justru sebaliknya! Telur dan ikan kaya protein hewani dan zinc yang sangat dibutuhkan tubuh untuk mempercepat penutupan dan regenerasi jaringan luka. Luka bernanah disebabkan infeksi bakteri karena kebersihan luka kurang, bukan karena makan telur/ikan (kecuali anak memang punya alergi terdiagnosis).",
    practicalTip:
      "Tetap berikan protein hewani (telur, ikan, daging, ayam) agar luka cepat sembuh, sambil menjaga luka tetap bersih dan kering.",
    sources: ["IDAI", "Kemenkes RI"],
  },
  {
    id: "mitos-ibu-flu-stop-asi",
    topic: "ASI",
    myth: "Saat ibu sedang demam/flu atau habis minum es dan makan pedas, ibu harus berhenti menyusui biar bayi tidak ketularan sakit.",
    verdict: "Keliru",
    fact: "Flu tidak menular melalui ASI. Justru saat ibu sakit, tubuh ibu memproduksi antibodi khusus yang ikut mengalir melalui ASI untuk melindungi bayi! Suhu dingin es atau rasa pedas juga dicerna di lambung ibu, bukan langsung masuk ke ASI.",
    practicalTip:
      "Teruskan menyusui dengan memakai masker, rajin cuci tangan pakai sabun, dan konsultasikan obat ibu ke dokter agar memilih obat yang aman bagi ibu menyusui.",
    sources: ["WHO", "IDAI"],
  },
  {
    id: "mitos-gemuk-pasti-sehat",
    topic: "Gizi & KMS",
    myth: "Anak gemuk pipi chubby pasti gizinya paling bagus, dan anak yang kelihatan kurus tapi aktif tidak perlu dicek berat badannya.",
    verdict: "Keliru",
    fact: "Status gizi tidak bisa dinilai hanya dari 'kelihatan gemuk atau kurus'. Anak gemuk berlebih bisa berisiko obesitas, sedangkan anak yang tampak aktif bisa saja sebenarnya mengalami perlambatan tinggi badan (stunting) atau kurva berat badan mendatar.",
    practicalTip:
      "Gunakan pengukuran objektif timbangan + tinggi badan setiap bulan dan cek Z-Score KMS di RuangOrtu atau Posyandu.",
    sources: ["Kemenkes RI (Permenkes No. 2/2020)", "IDAI"],
  },
  {
    id: "mitos-gunting-kuku-40-hari",
    topic: "Newborn",
    myth: "Kuku bayi baru lahir tidak boleh digunting sebelum 40 hari; cukup dipakaikan sarung tangan terus.",
    verdict: "Mitos",
    fact: "Kuku bayi tumbuh sangat cepat dan tajam sehingga mudah menggores wajah atau kornea mata sendiri. Memakai sarung tangan terus-menerus sepanjang hari justru menghambat stimulasi sensori raba pada jari-jari bayi.",
    practicalTip:
      "Gunting kuku bayi secara rutin sejak minggu pertama saat bayi tidur pulas menggunakan gunting kuku khusus bayi berujung tumpul di bawah cahaya terang.",
    sources: ["IDAI", "AAP"],
  },
];
