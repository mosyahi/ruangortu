export type VaccineProgram = "pemerintah" | "idai";

export interface VaccineScheduleItem {
  id: string;
  name: string;
  shortName: string;
  ageLabel: string;
  recommendedMonth: number;
  program: VaccineProgram;
  protectsAgainst: string;
  benefit: string;
  normalKipi: string;
  warningKipi: string;
  catchUpNote: string;
}

export const IMMUNIZATION_SCHEDULE: readonly VaccineScheduleItem[] = [
  {
    id: "hb0",
    name: "Hepatitis B (HB-0)",
    shortName: "HB-0",
    ageLabel: "Baru lahir (<24 jam)",
    recommendedMonth: 0,
    program: "pemerintah",
    protectsAgainst: "Infeksi virus Hepatitis B (kerusakan hati kronis)",
    benefit:
      "Mencegah penularan Hepatitis B dari ibu ke bayi sejak hari pertama kehidupan.",
    normalKipi:
      "Nyeri atau kemerahan ringan di bekas suntikan paha yang hilang dalam 1–2 hari.",
    warningKipi:
      "Bengkak luas tidak membaik, ruam menyeluruh, atau bayi tampak sangat lemas/sulit menyusu.",
    catchUpNote:
      "Jika terlewat saat lahir, segera lengkapi pada jadwal DPT-HB-Hib di usia 2, 3, dan 4 bulan sesuai arahan tenaga kesehatan.",
  },
  {
    id: "bcg-opv1",
    name: "BCG & Polio Tetes 1 (OPV-1)",
    shortName: "BCG + Polio 1",
    ageLabel: "Usia 1 bulan",
    recommendedMonth: 1,
    program: "pemerintah",
    protectsAgainst: "Tuberkulosis (TB) berat/meningitis TB dan Polio",
    benefit:
      "Melindungi bayi dari TB berat pada otak/paru serta kelumpuhan akibat virus polio.",
    normalKipi:
      "Muncul bisul kecil (pustul) di lengan kanan 2–6 minggu setelah BCG yang mengering menjadi bekas parut kecil. Jangan dipencet atau diolesi ramuan.",
    warningKipi:
      "Pembengkakan kelenjar getah bening ketiak yang besar, bernanah luas, atau demam tinggi berkepanjangan.",
    catchUpNote:
      "BCG dapat dikejar hingga usia <3 bulan tanpa tes Mantoux; bila >3 bulan, konsultasikan dokter anak (umumnya perlu uji tuberkulin/Mantoux dulu).",
  },
  {
    id: "dpt1-pcv1-rv1",
    name: "DPT-HB-Hib 1, Polio 2, PCV 1 & Rotavirus 1",
    shortName: "DPT 1 + PCV 1 + RV 1",
    ageLabel: "Usia 2 bulan",
    recommendedMonth: 2,
    program: "pemerintah",
    protectsAgainst:
      "Difteri, Pertusis (batuk rejan), Tetanus, Hepatitis B, Hib, Polio, Pneumonia (PCV), dan Diare berat (Rotavirus)",
    benefit:
      "Paket perlindungan dasar utama Program Pemerintah (Posyandu) yang mencegah infeksi saluran napas berat, radang otak, dan diare dehidrasi pada bayi. Catatan: di klinik swasta (IDAI), PCV/Rotavirus kadang diberikan pada jadwal 2, 4, dan 6 bulan tergantung merek vaksin.",
    normalKipi:
      "Demam ringan–sedang (37,5–38,5°C), bayi agak rewel, dan nyeri lokal di paha selama 1–2 hari.",
    warningKipi:
      "Demam >40°C, kejang, menangis melengking terus-menerus >3 jam, atau muntah/BAB berdarah pasca Rotavirus.",
    catchUpNote:
      "DPT-HB-Hib dan PCV bisa dikejar kapan saja tanpa mengulang dari awal. Khusus Rotavirus dosis 1 idealnya diberikan sebelum usia 15 minggu.",
  },
  {
    id: "dpt2-pcv2-rv2",
    name: "DPT-HB-Hib 2, Polio 3, PCV 2 & Rotavirus 2",
    shortName: "DPT 2 + PCV 2 + RV 2",
    ageLabel: "Usia 3 bulan",
    recommendedMonth: 3,
    program: "pemerintah",
    protectsAgainst:
      "Lanjutan perlindungan Difteri, Pertusis, Tetanus, Hep B, Hib, Polio, Pneumonia, dan Diare Rotavirus",
    benefit:
      "Memperkuat kadar antibodi dari dosis pertama agar daya tahan bayi makin optimal.",
    normalKipi:
      "Demam ringan 1–2 hari, mengantuk atau sedikit rewel, dan pegal di area suntikan.",
    warningKipi:
      "Demam sangat tinggi, sesak napas, kejang, atau bengkak hebat pada seluruh paha.",
    catchUpNote:
      "Jika terlambat, cukup lanjutkan dosis ke-2 dengan jarak minimal 4 minggu dari dosis pertama (tidak perlu mengulang dosis 1).",
  },
  {
    id: "dpt3-ipv1-rv3",
    name: "DPT-HB-Hib 3, Polio 4, IPV 1 & Rotavirus 3",
    shortName: "DPT 3 + IPV 1 + RV 3",
    ageLabel: "Usia 4 bulan",
    recommendedMonth: 4,
    program: "pemerintah",
    protectsAgainst:
      "Melengkapi seri primer DPT-HB-Hib, Polio tetes & suntik (IPV), serta Rotavirus dosis 3",
    benefit:
      "Menuntaskan rangkaian imunisasi dasar awal bayi dengan perlindungan ganda terhadap Polio.",
    normalKipi:
      "Demam ringan dan bengkak ringan lokal di paha yang membaik dengan kompres hangat/dingin lokal dan parasetamol sesuai dosis BB bila perlu.",
    warningKipi:
      "Reaksi alergi berat (bengkak wajah/bibir, sesak), kejang, atau anak sangat lemas.",
    catchUpNote:
      "Lanjutkan segera bila terlewat dengan interval minimal 4 minggu dari dosis 2. Rotavirus dosis terakhir maksimal sebelum usia 32 minggu (8 bulan).",
  },
  {
    id: "flu1",
    name: "Influenza Dosis 1",
    shortName: "Influenza 1",
    ageLabel: "Usia 6 bulan",
    recommendedMonth: 6,
    program: "idai",
    protectsAgainst: "Virus Influenza musiman yang berisiko memicu pneumonia pada bayi",
    benefit:
      "Mengurangi risiko flu berat, demam tinggi, infeksi telinga, dan rawat inap akibat komplikasi influenza.",
    normalKipi:
      "Nyeri ringan di bekas suntikan atau demam ringan 1 hari.",
    warningKipi:
      "Biduran menyeluruh, bengkak bibir/kelopak mata, atau sesak napas segera setelah suntik.",
    catchUpNote:
      "Dapat dimulai kapan saja sejak usia 6 bulan. Anak di bawah 9 tahun yang baru pertama kali vaksin influenza perlu 2 dosis berjarak 4 minggu.",
  },
  {
    id: "flu2",
    name: "Influenza Dosis 2",
    shortName: "Influenza 2",
    ageLabel: "Usia 7 bulan",
    recommendedMonth: 7,
    program: "idai",
    protectsAgainst: "Penyempurnaan antibodi Influenza dosis primer",
    benefit:
      "Melengkapi seri primer influenza (berjarak 4 minggu dari dosis 1), selanjutnya cukup 1x setiap tahun.",
    normalKipi:
      "Kemerahan atau pegal ringan pada area suntikan.",
    warningKipi:
      "Reaksi alergi berat atau demam tinggi menetap >48 jam.",
    catchUpNote:
      "Berikan minimal 4 minggu setelah dosis pertama jika sempat tertunda.",
  },
  {
    id: "mr1-ipv2",
    name: "Campak-Rubela (MR 1) & IPV 2",
    shortName: "MR 1 + IPV 2",
    ageLabel: "Usia 9 bulan",
    recommendedMonth: 9,
    program: "pemerintah",
    protectsAgainst: "Campak (Measles), Rubela (Campak Jerman), dan Polio suntik dosis 2",
    benefit:
      "Mencegah wabah campak yang dapat menyebabkan komplikasi radang paru, diare berat, dan radang otak.",
    normalKipi:
      "Demam ringan atau ruam merah halus 5–12 hari pasca suntik MR yang sembuh sendiri tanpa pengobatan khusus.",
    warningKipi:
      "Demam tinggi disertai kejang, anak sesak, atau ruam disertai memar/perdarahan.",
    catchUpNote:
      "Bila terlewat di usia 9 bulan, segera berikan MR (atau MMR bila anak sudah ≥12 bulan) tanpa perlu menunggu.",
  },
  {
    id: "je",
    name: "Japanese Encephalitis (JE)",
    shortName: "JE",
    ageLabel: "Usia 9 bulan (daerah endemis)",
    recommendedMonth: 9,
    program: "pemerintah",
    protectsAgainst: "Radang otak akibat virus Japanese Encephalitis (nyamuk Culex)",
    benefit:
      "Program pemerintah gratis di daerah endemis (seperti Bali, Kalimantan Barat, Sulawesi Utara/daerah prioritas Kemenkes) dan direkomendasikan IDAI bila tinggal atau sering bepergian ke wilayah endemis.",
    normalKipi:
      "Nyeri ringan lokal atau demam ringan sementara.",
    warningKipi:
      "Demam tinggi berkepanjangan, kejang, atau reaksi alergi berat.",
    catchUpNote:
      "Dapat dikejar mulai usia 9 bulan hingga 15 tahun; booster umumnya 1–2 tahun kemudian sesuai rekomendasi dokter.",
  },
  {
    id: "pcv3",
    name: "PCV Dosis 3 (Booster)",
    shortName: "PCV 3",
    ageLabel: "Usia 12 bulan",
    recommendedMonth: 12,
    program: "pemerintah",
    protectsAgainst: "Bakteri Pneumokokus (pneumonia, meningitis, infeksi telinga tengah)",
    benefit:
      "Dosis penguat wajib Program Pemerintah agar kekebalan terhadap pneumonia bertahan jangka panjang.",
    normalKipi:
      "Demam ringan, agak rewel, atau nyeri tekan lokal di bekas suntikan 1–2 hari.",
    warningKipi:
      "Demam tinggi >39,5°C tidak membaik, sesak, atau reaksi alergi.",
    catchUpNote:
      "Jika belum pernah mendapat PCV di bawah 1 tahun, anak usia 12–23 bulan cukup mendapat 2 dosis berjarak minimal 2 bulan (usia 2–5 tahun cukup 1 dosis).",
  },
  {
    id: "var1",
    name: "Varisela (Cacar Air) Dosis 1",
    shortName: "Varisela 1",
    ageLabel: "Usia 12–15 bulan",
    recommendedMonth: 12,
    program: "idai",
    protectsAgainst: "Virus Varicella-Zoster (cacar air)",
    benefit:
      "Mencegah cacar air berat, infeksi kulit sekunder, dan risiko komplikasi pada paru/otak.",
    normalKipi:
      "Nyeri lokal ringan atau muncul 1–3 bintil kecil ringan 1–3 minggu kemudian.",
    warningKipi:
      "Demam tinggi berkepanjangan atau reaksi alergi berat.",
    catchUpNote:
      "Dapat dikejar kapan saja mulai usia 12 bulan dengan total 2 dosis (interval 6 minggu – 3 bulan).",
  },
  {
    id: "hepa1",
    name: "Hepatitis A Dosis 1",
    shortName: "Hep A 1",
    ageLabel: "Usia 12–18 bulan",
    recommendedMonth: 15,
    program: "idai",
    protectsAgainst: "Virus Hepatitis A (penularan lewat makanan/minuman terkontaminasi)",
    benefit:
      "Melindungi anak dari radang hati akut (sakit kuning) terutama saat mulai makan makanan luar/jajan.",
    normalKipi:
      "Nyeri lokal ringan di area suntikan atau sedikit lelah 1 hari.",
    warningKipi:
      "Reaksi alergi berat atau demam tinggi menetap.",
    catchUpNote:
      "Bisa mulai kapan saja sejak usia 12 bulan; dosis ke-2 diberikan 6–12 bulan setelah dosis pertama.",
  },
  {
    id: "dpt4-mr2",
    name: "Booster DPT-HB-Hib 4 & Campak-Rubela (MR 2)",
    shortName: "Booster DPT 4 + MR 2",
    ageLabel: "Usia 18 bulan",
    recommendedMonth: 18,
    program: "pemerintah",
    protectsAgainst:
      "Penguat kekebalan Difteri, Pertusis, Tetanus, Hep B, Hib, Campak, dan Rubela",
    benefit:
      "Imunisasi lanjutan wajib (BADUTA) di Posyandu/Puskesmas untuk mencegah antibodi menurun di usia balita.",
    normalKipi:
      "Demam ringan–sedang dan nyeri/bengkak di area suntikan 1–2 hari (bisa diberikan parasetamol sesuai BB).",
    warningKipi:
      "Demam >40°C, kejang, atau bengkak hebat tidak kunjung membaik setelah 3 hari.",
    catchUpNote:
      "Segera lengkapi di Posyandu/Puskesmas meskipun anak sudah melewati usia 18 bulan (jarak minimal 6–12 bulan dari DPT 3).",
  },
  {
    id: "var2",
    name: "Varisela Dosis 2",
    shortName: "Varisela 2",
    ageLabel: "Usia 18–24 bulan",
    recommendedMonth: 18,
    program: "idai",
    protectsAgainst: "Penguat perlindungan jangka panjang terhadap cacar air",
    benefit:
      "Meningkatkan efektivitas perlindungan cacar air hingga >90% dan mencegah penularan di PAUD/TK.",
    normalKipi: "Kemerahan atau nyeri ringan sementara di tempat suntik.",
    warningKipi: "Reaksi alergi berat atau demam tinggi.",
    catchUpNote:
      "Dapat diberikan minimal 6 minggu hingga 3 bulan setelah Varisela dosis 1.",
  },
  {
    id: "hepa2",
    name: "Hepatitis A Dosis 2",
    shortName: "Hep A 2",
    ageLabel: "Usia 21–24 bulan",
    recommendedMonth: 21,
    program: "idai",
    protectsAgainst: "Melengkapi kekebalan jangka panjang terhadap Hepatitis A",
    benefit:
      "Memberikan proteksi jangka panjang (puluhan tahun) terhadap infeksi Hepatitis A.",
    normalKipi: "Nyeri lokal ringan 1 hari.",
    warningKipi: "Reaksi alergi berat.",
    catchUpNote:
      "Diberikan 6–12 bulan setelah dosis 1; bila lebih dari 12 bulan tetap langsung lanjutkan dosis 2 tanpa mengulang.",
  },
  {
    id: "tifoid1",
    name: "Tifoid (Tipes) Dosis 1",
    shortName: "Tifoid 1",
    ageLabel: "Usia 24 bulan (2 tahun)",
    recommendedMonth: 24,
    program: "idai",
    protectsAgainst: "Bakteri Salmonella typhi penyebab demam tifoid (tipes)",
    benefit:
      "Penting di Indonesia karena tipes mudah menular melalui makanan/air; diulang setiap 3 tahun.",
    normalKipi: "Nyeri ringan lokal di lengan dan demam ringan 1 hari.",
    warningKipi: "Demam tinggi menetap atau tanda alergi berat.",
    catchUpNote:
      "Dapat diberikan kapan saja mulai usia 2 tahun, lalu diulang setiap 3 tahun sekali.",
  },
  {
    id: "flu-tahunan",
    name: "Influenza Booster Tahunan",
    shortName: "Influenza Tahunan",
    ageLabel: "Setiap 1 tahun (usia 2–5 thn)",
    recommendedMonth: 30,
    program: "idai",
    protectsAgainst: "Strain virus Influenza terbaru setiap tahun",
    benefit:
      "Strain virus flu berubah tiap tahun; booster tahunan menjaga anak aktif di PAUD/TK tetap terlindungi.",
    normalKipi: "Pegal ringan di lengan 1–2 hari.",
    warningKipi: "Reaksi alergi berat.",
    catchUpNote:
      "Cukup 1 dosis setiap tahun setelah seri primer selesai.",
  },
  {
    id: "dpt5-polio5",
    name: "Booster Pra-Sekolah (DPT 5 & Polio / MR)",
    shortName: "Booster 5 Tahun",
    ageLabel: "Usia 5 tahun (60 bulan)",
    recommendedMonth: 60,
    program: "idai",
    protectsAgainst: "Penguat menjelang masuk SD (Difteri, Pertusis, Tetanus, Polio, Campak-Rubela)",
    benefit:
      "Menjaga kekebalan tetap tinggi sebelum anak masuk lingkungan sekolah dasar (juga dilanjutkan di program BIAS SD).",
    normalKipi: "Nyeri lengan lokal atau demam ringan 1–2 hari.",
    warningKipi: "Demam sangat tinggi, kejang, atau bengkak hebat.",
    catchUpNote:
      "Bisa dilengkapi di usia 5–7 tahun (atau mengikuti jadwal BIAS di kelas 1 SD).",
  },
];

export const CATCH_UP_PRINCIPLES: readonly { title: string; detail: string }[] = [
  {
    title: "Tidak perlu mengulang dari awal",
    detail:
      "Jika dosis ke-2 atau ke-3 terlambat, sistem imun tetap mengingat dosis sebelumnya. Cukup lanjutkan dosis berikutnya sesuai interval minimal.",
  },
  {
    title: "Imunisasi ganda dalam satu kunjungan aman",
    detail:
      "IDAI dan Kemenkes menyatakan pemberian lebih dari satu vaksin sekaligus (di lokasi suntikan berbeda) aman dan sangat efektif untuk mengejar ketertinggalan.",
  },
  {
    title: "Tetap bawa catatan ke Posyandu atau dokter anak",
    detail:
      "Tunjukkan riwayat vaksin yang sudah dicentang di RuangOrtu (atau Buku KIA) agar tenaga kesehatan dapat menyusun jadwal kejar yang paling efisien.",
  },
];
