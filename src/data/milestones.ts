export type MilestoneDomain =
  | "motorik_kasar"
  | "motorik_halus"
  | "bicara_bahasa"
  | "sosial_kemandirian";

export const DOMAIN_LABELS: Record<MilestoneDomain, string> = {
  motorik_kasar: "Motorik Kasar",
  motorik_halus: "Motorik Halus",
  bicara_bahasa: "Bicara & Bahasa",
  sosial_kemandirian: "Sosial & Kemandirian",
};

export interface MilestoneItem {
  id: string;
  domain: MilestoneDomain;
  text: string;
}

export interface MilestoneStage {
  id: string;
  label: string;
  shortLabel: string;
  minMonth: number;
  maxMonth: number;
  summary: string;
  items: readonly MilestoneItem[];
  stimulations: readonly string[];
  redFlags: readonly string[];
}

export const MILESTONE_STAGES: readonly MilestoneStage[] = [
  {
    id: "0-3",
    label: "Usia 0–3 Bulan",
    shortLabel: "0–3 bln",
    minMonth: 0,
    maxMonth: 3,
    summary:
      "Fokus pada kontrol kepala saat tengkurap, kontak mata, senyum sosial, dan respons terhadap suara.",
    items: [
      { id: "m03-1", domain: "motorik_kasar", text: "Mengangkat kepala setinggi 45° saat ditengkurapkan (tummy time)." },
      { id: "m03-2", domain: "motorik_kasar", text: "Menggerakkan kedua tangan dan kaki secara simetris saat telentang." },
      { id: "m03-3", domain: "motorik_halus", text: "Menatap wajah orang tua dan mengikuti gerakan mainan dari kiri ke kanan." },
      { id: "m03-4", domain: "motorik_halus", text: "Mulai membuka kepalan tangan dan menggenggam jari saat disentuhkan." },
      { id: "m03-5", domain: "bicara_bahasa", text: "Terkejut atau menoleh saat mendengar suara keras / suara ibu." },
      { id: "m03-6", domain: "bicara_bahasa", text: "Mengeluarkan suara vokal lembut seperti 'ooh' atau 'aah' (cooing)." },
      { id: "m03-7", domain: "sosial_kemandirian", text: "Membalas senyum saat diajak bicara atau tersenyum (senyum sosial)." },
      { id: "m03-8", domain: "sosial_kemandirian", text: "Mulai tenang saat digendong atau mendengar suara lembut pengasuh." },
    ],
    stimulations: [
      "Lakukan tummy time bertahap 3–5 menit beberapa kali sehari saat bayi bangun dan diawasi.",
      "Ajak bicara sambil menatap mata bayi dengan jarak 20–30 cm dan ekspresi hangat.",
      "Gerakkan mainan berwarna kontras (hitam-putih/merah) pelan dari kiri ke kanan.",
      "Nyanyikan lagu lembut atau bunyikan kerincingan pelan di sisi kanan dan kiri telinga.",
    ],
    redFlags: [
      "Tidak bereaksi terhadap suara keras atau tidak pernah menatap wajah orang tua di usia 3 bulan.",
      "Belum tersenyum sosial di usia 3 bulan.",
      "Tubuh tampak sangat lemas (lunglai) atau justru sangat kaku pada satu sisi tubuh.",
    ],
  },
  {
    id: "3-6",
    label: "Usia 3–6 Bulan",
    shortLabel: "3–6 bln",
    minMonth: 3,
    maxMonth: 6,
    summary:
      "Fokus pada berguling, kepala tegak stabil, meraih mainan, dan tertawa/mengoceh aktif.",
    items: [
      { id: "m36-1", domain: "motorik_kasar", text: "Kepala tegak stabil tanpa terkulai saat digendong duduk." },
      { id: "m36-2", domain: "motorik_kasar", text: "Berbalik dari telungkup ke telentang (atau sebaliknya)." },
      { id: "m36-3", domain: "motorik_halus", text: "Meraih dan memegang mainan kecil di depannya dengan dua tangan." },
      { id: "m36-4", domain: "motorik_halus", text: "Memasukkan tangan atau mainan yang aman ke mulut untuk eksplorasi." },
      { id: "m36-5", domain: "bicara_bahasa", text: "Menoleh ke arah sumber suara yang tidak terlihat langsung." },
      { id: "m36-6", domain: "bicara_bahasa", text: "Tertawa keras, memekik gembira, dan mulai mengoceh (babbling awal)." },
      { id: "m36-7", domain: "sosial_kemandirian", text: "Mengenali wajah orang tua dan tampak senang saat diajak bermain." },
      { id: "m36-8", domain: "sosial_kemandirian", text: "Tersenyum pada bayangannya sendiri di cermin." },
    ],
    stimulations: [
      "Letakkan mainan favorit sedikit di samping untuk memancing bayi berguling.",
      "Berikan mainan aman bertekstur ringan agar bayi belajar meraih dan memindahkan benda.",
      "Tirukan celoteh bayi secara bergantian untuk melatih komunikasi dua arah.",
      "Gendong dan ajak melihat cermin sambil menyebutkan nama bagian wajah.",
    ],
    redFlags: [
      "Kepala masih belum tegak stabil saat didudukkan di usia 4–6 bulan.",
      "Belum berusaha meraih benda di dekatnya pada usia 6 bulan.",
      "Tidak mengeluarkan suara ocehan/tawa atau tidak menoleh ke arah suara.",
    ],
  },
  {
    id: "6-9",
    label: "Usia 6–9 Bulan",
    shortLabel: "6–9 bln",
    minMonth: 6,
    maxMonth: 9,
    summary:
      "Fokus pada duduk mandiri, memindahkan benda antar tangan, mengoceh suku kata, dan mulai MPASI.",
    items: [
      { id: "m69-1", domain: "motorik_kasar", text: "Duduk sendiri tanpa topangan selama minimal beberapa detik–menit." },
      { id: "m69-2", domain: "motorik_kasar", text: "Menyangga berat badan di kedua kaki saat dipegang berdiri." },
      { id: "m69-3", domain: "motorik_halus", text: "Memindahkan mainan atau benda dari satu tangan ke tangan lainnya." },
      { id: "m69-4", domain: "motorik_halus", text: "Memungut potongan benda kecil dengan gerakan meraup jari." },
      { id: "m69-5", domain: "bicara_bahasa", text: "Menoleh secara konsisten saat namanya dipanggil." },
      { id: "m69-6", domain: "bicara_bahasa", text: "Mengoceh rangkaian suku kata berulang seperti 'ma-ma', 'ba-ba', 'da-da'." },
      { id: "m69-7", domain: "sosial_kemandirian", text: "Senang bermain cilukba dan mulai mengenal orang asing (stranger anxiety)." },
      { id: "m69-8", domain: "sosial_kemandirian", text: "Memegang biskuit/finger food lembut dan mencoba memasukkannya ke mulut." },
    ],
    stimulations: [
      "Dampingi bayi latihan duduk di alas empuk dengan mainan di depan sebagai jangkauan.",
      "Ajak main cilukba dan panggil nama anak dengan intonasi ceria tanpa distraksi TV/HP.",
      "Berikan dua mainan ringan agar bayi belajar membenturkan dan memindahkan benda antar tangan.",
      "Libatkan bayi saat jadwal makan MPASI dengan mengenalkan tekstur dan sendok bayi.",
    ],
    redFlags: [
      "Belum bisa duduk tanpa topangan sama sekali saat mencapai usia 9 bulan.",
      "Tidak menoleh saat dipanggil namanya atau tidak ada kontak mata.",
      "Belum mengoceh suku kata berulang (babbling) hingga usia 9 bulan.",
    ],
  },
  {
    id: "9-12",
    label: "Usia 9–12 Bulan",
    shortLabel: "9–12 bln",
    minMonth: 9,
    maxMonth: 12,
    summary:
      "Fokus pada merangkak/berdiri berpegangan, jepit ibu jari-telunjuk (pincer grasp), menunjuk, dan gestur sosial.",
    items: [
      { id: "m912-1", domain: "motorik_kasar", text: "Merangkak aktif atau menarik tubuh untuk berdiri berpegangan pada perabot." },
      { id: "m912-2", domain: "motorik_kasar", text: "Mulai merambat (cruising) di tepi sofa/meja rendah." },
      { id: "m912-3", domain: "motorik_halus", text: "Mengambil potongan kecil makanan dengan ibu jari dan telunjuk (pincer grasp)." },
      { id: "m912-4", domain: "motorik_halus", text: "Memasukkan dan mengeluarkan mainan dari wadah atau cangkir." },
      { id: "m912-5", domain: "bicara_bahasa", text: "Mengerti perintah sederhana seperti 'jangan', 'sini', atau 'dadah'." },
      { id: "m912-6", domain: "bicara_bahasa", text: "Menunjuk benda yang diinginkan dan mulai mengucapkan 1 kata bermakna." },
      { id: "m912-7", domain: "sosial_kemandirian", text: "Melambaikan tangan (dadah) atau bertepuk tangan meniru orang tua." },
      { id: "m912-8", domain: "sosial_kemandirian", text: "Mulai belajar minum dari gelas terbuka/sedotan dengan bantuan." },
    ],
    stimulations: [
      "Berikan finger food lembut (telur dadar potong, pisang matang, tahu kukus) untuk melatih pincer grasp.",
      "Ajak latihan berdiri berpegangan di sofa rendah yang aman tanpa memakai baby walker.",
      "Ajarkan gestur harian: menunjuk gambar di buku, melambaikan tangan, dan bertepuk tangan.",
      "Hindari layar (HP/TV) agar bayi fokus menyerap bahasa dari interaksi langsung.",
    ],
    redFlags: [
      "Belum bisa menumpu berat badan pada kaki saat dipegang berdiri di usia 12 bulan.",
      "Tidak menunjuk benda, tidak melambaikan tangan, atau tidak menoleh saat dipanggil di usia 12 bulan.",
      "Kehilangan keterampilan yang sebelumnya sudah dikuasai.",
    ],
  },
  {
    id: "12-18",
    label: "Usia 12–18 Bulan",
    shortLabel: "12–18 bln",
    minMonth: 12,
    maxMonth: 18,
    summary:
      "Fokus pada berjalan mandiri, menumpuk balok, kosakata pertama, dan makan menggunakan sendok.",
    items: [
      { id: "m1218-1", domain: "motorik_kasar", text: "Berjalan sendiri beberapa langkah tanpa berpegangan." },
      { id: "m1218-2", domain: "motorik_kasar", text: "Membungkuk mengambil mainan di lantai lalu berdiri kembali." },
      { id: "m1218-3", domain: "motorik_halus", text: "Menumpuk 2–3 kubus atau balok kecil." },
      { id: "m1218-4", domain: "motorik_halus", text: "Mencoret-coret spontan dengan krayon besar di kertas." },
      { id: "m1218-5", domain: "bicara_bahasa", text: "Mengucapkan minimal 3–6 kata bermakna (selain mama/papa) di usia 18 bln." },
      { id: "m1218-6", domain: "bicara_bahasa", text: "Menunjuk bagian tubuh atau gambar yang disebutkan orang tua." },
      { id: "m1218-7", domain: "sosial_kemandirian", text: "Minum sendiri dari cangkir dan mencoba menyendok makanan meski masih berceceran." },
      { id: "m1218-8", domain: "sosial_kemandirian", text: "Meniru aktivitas sederhana seperti menyapu atau mengelap meja." },
    ],
    stimulations: [
      "Biarkan anak banyak berjalan tanpa alas kaki di lantai bersih untuk melatih keseimbangan.",
      "Bacakan buku bergambar setiap hari; minta anak menunjuk hewan atau benda yang disebut.",
      "Sediakan balok kayu, wadah tutup-buka, dan krayon besar untuk melatih motorik halus.",
      "Ajak makan bersama di meja makan dengan sendok khusus anak tanpa gawai.",
    ],
    redFlags: [
      "Belum bisa berjalan mandiri saat mencapai usia 18 bulan.",
      "Belum mengucapkan satu pun kata bermakna di usia 16–18 bulan.",
      "Tidak menunjuk untuk berbagi ketertarikan atau tidak meniru tindakan/suara orang lain.",
    ],
  },
  {
    id: "18-24",
    label: "Usia 18–24 Bulan",
    shortLabel: "18–24 bln",
    minMonth: 18,
    maxMonth: 24,
    summary:
      "Fokus pada berlari stabil, menendang bola, lonjakan kosakata (>50 kata & rangkai 2 kata), dan bermain pura-pura.",
    items: [
      { id: "m1824-1", domain: "motorik_kasar", text: "Berlari cukup stabil dan menendang bola ke depan tanpa kehilangan keseimbangan." },
      { id: "m1824-2", domain: "motorik_kasar", text: "Naik tangga dengan berpegangan tangan orang tua atau railing." },
      { id: "m1824-3", domain: "motorik_halus", text: "Menumpuk 4–6 balok dan membalik halaman buku satu per satu." },
      { id: "m1824-4", domain: "motorik_halus", text: "Meniru garis lurus vertikal saat mencoret dengan krayon." },
      { id: "m1824-5", domain: "bicara_bahasa", text: "Memiliki minimal 50 kosakata dan mulai merangkai 2 kata ('mau susu', 'ibu pergi')." },
      { id: "m1824-6", domain: "bicara_bahasa", text: "Mengikuti instruksi 2 langkah sederhana ('ambil bola lalu taruh di kotak')." },
      { id: "m1824-7", domain: "sosial_kemandirian", text: "Bermain pura-pura (menyuapi boneka atau menelepon)." },
      { id: "m1824-8", domain: "sosial_kemandirian", text: "Mulai melepas sepatu/celana longgar sendiri dan makan lebih rapi." },
    ],
    stimulations: [
      "Narasikan aktivitas harian dengan kalimat pendek & jelas; tunggu anak merespons sebelum langsung memenuhi permintaannya.",
      "Ajak bermain bola, memanjat aman di taman, dan menyusun balok bersama.",
      "Main peran sederhana (masak-masakan/dokter-dokteran) untuk mengasah bahasa dan empati.",
      "Tetap terapkan zero screen time di bawah usia 2 tahun (kecuali video call keluarga).",
    ],
    redFlags: [
      "Di usia 24 bulan kosakata masih kurang dari 50 kata atau belum bisa merangkai 2 kata spontan.",
      "Cara berjalan tidak stabil atau terus-menerus jinjit.",
      "Minim kontak mata, tidak merespons panggilan, atau tidak bermain pura-pura.",
    ],
  },
  {
    id: "24-36",
    label: "Usia 2–3 Tahun",
    shortLabel: "2–3 thn",
    minMonth: 24,
    maxMonth: 36,
    summary:
      "Fokus pada melompat, mengayuh sepeda roda tiga, kalimat 3 kata+, toilet training awal, dan regulasi emosi.",
    items: [
      { id: "m2436-1", domain: "motorik_kasar", text: "Melompat dengan kedua kaki terangkat bersamaan dan naik tangga bergantian kaki." },
      { id: "m2436-2", domain: "motorik_kasar", text: "Mengayuh sepeda roda tiga atau push bike dengan koordinasi baik." },
      { id: "m2436-3", domain: "motorik_halus", text: "Meniru gambar lingkaran dan memegang pensil/krayon dengan jari (bukan mengepal penuh)." },
      { id: "m2436-4", domain: "motorik_halus", text: "Memutar gagang pintu atau membuka tutup botol/toples kecil." },
      { id: "m2436-5", domain: "bicara_bahasa", text: "Berbicara dengan kalimat 3–4 kata dan >75% ucapannya dipahami orang tua." },
      { id: "m2436-6", domain: "bicara_bahasa", text: "Menyebutkan nama lengkapnya, usia, serta mulai bertanya 'apa?' atau 'di mana?'." },
      { id: "m2436-7", domain: "sosial_kemandirian", text: "Makan sendiri dengan sendok dan mencuci tangan dengan sedikit bantuan." },
      { id: "m2436-8", domain: "sosial_kemandirian", text: "Mulai bermain bergiliran dengan teman sebaya dan menunjukkan empati sederhana." },
    ],
    stimulations: [
      "Ajak berdiskusi dua arah setelah membacakan buku: tanyakan apa yang terjadi pada gambar.",
      "Berikan kegiatan meronce manik besar, bermain plastisin aman, dan menggambar bentuk dasar.",
      "Latih kemandirian kecil: membereskan mainan, memakai baju, dan mulai mengenalkan tanda siap toilet training.",
      "Batasi screen time maksimal 1 jam/hari dengan konten berkualitas dan selalu didampingi.",
    ],
    redFlags: [
      "Ucapan di usia 3 tahun masih sangat tidak jelas sehingga anggota keluarga inti sulit memahaminya.",
      "Belum bisa merangkai kalimat sederhana atau sering jatuh saat berlari/naik tangga.",
      "Sama sekali tidak tertarik bermain dengan anak lain atau mengalami kemunduran perkembangan.",
    ],
  },
  {
    id: "36-60",
    label: "Usia 3–5 Tahun",
    shortLabel: "3–5 thn",
    minMonth: 36,
    maxMonth: 60,
    summary:
      "Fokus pada keseimbangan satu kaki, menggunting/menggambar orang, bercerita runtut, dan kesiapan pra-sekolah.",
    items: [
      { id: "m3660-1", domain: "motorik_kasar", text: "Berdiri dengan satu kaki selama 3–5 detik dan melompat dengan satu kaki (engklek)." },
      { id: "m3660-2", domain: "motorik_kasar", text: "Menangkap bola sedang dengan kedua tangan." },
      { id: "m3660-3", domain: "motorik_halus", text: "Menggambar bentuk tanda tambah (+), kotak, atau figur orang dengan minimal 3 bagian tubuh." },
      { id: "m3660-4", domain: "motorik_halus", text: "Menggunting kertas mengikuti garis sederhana menggunakan gunting tumpul anak." },
      { id: "m3660-5", domain: "bicara_bahasa", text: "Bercerita kembali tentang aktivitas sehari-hari dengan kalimat runtut dan jelas." },
      { id: "m3660-6", domain: "bicara_bahasa", text: "Mengenal warna dasar, menghitung 1–10, dan memahami konsep besar-kecil / di atas-di bawah." },
      { id: "m3660-7", domain: "sosial_kemandirian", text: "Berpakaian sendiri, mengancingkan kancing besar, dan ke toilet mandiri." },
      { id: "m3660-8", domain: "sosial_kemandirian", text: "Mematuhi aturan permainan sederhana dan bekerja sama dengan teman sebaya." },
    ],
    stimulations: [
      "Ajak main permainan tradisional aktif seperti engklek, lempar-tangkap bola, dan keseimbangan.",
      "Latih keterampilan pra-menulis lewat menggambar, menggunting kertas, dan melipat origami sederhana.",
      "Minta anak menceritakan ulang kegiatannya di PAUD/TK atau kisah dari buku sebelum tidur.",
      "Libatkan anak dalam tugas rumah kecil yang aman untuk membangun rasa percaya diri.",
    ],
    redFlags: [
      "Kesulitan mengikuti instruksi 3 langkah atau bicara masih cadel berat/sulit dipahami orang luar di usia 4–5 tahun.",
      "Tidak mampu memegang krayon dengan stabil, menggambar lingkaran/garis, atau kesulitan berinteraksi sosial secara ekstrem.",
      "Perilaku sangat agresif/menarik diri berkepanjangan yang mengganggu keseharian di rumah maupun PAUD.",
    ],
  },
];

export function getMilestoneStageForAge(totalMonths: number): MilestoneStage {
  const found = MILESTONE_STAGES.find(
    (s) => totalMonths >= s.minMonth && totalMonths < s.maxMonth
  );
  if (found) return found;
  return totalMonths < 0
    ? MILESTONE_STAGES[0]
    : MILESTONE_STAGES[MILESTONE_STAGES.length - 1];
}
