export type MpasiBracket = "6-8" | "9-11" | "12-23";

export type MenuTag =
  | "BB Booster"
  | "Tinggi Zat Besi"
  | "Finger Food"
  | "Menu Keluarga";

export interface MpasiGuideBracket {
  id: MpasiBracket;
  label: string;
  texture: string;
  portion: string;
  frequency: string;
  asiNote: string;
  keyTip: string;
}

export interface MpasiMenuIdea {
  id: string;
  bracket: MpasiBracket;
  name: string;
  estimatedCost: string;
  tags: readonly MenuTag[];
  ingredients: readonly string[];
  steps: readonly string[];
  nutritionNote: string;
}

export const MPASI_BRACKETS: readonly MpasiGuideBracket[] = [
  {
    id: "6-8",
    label: "6–8 Bulan",
    texture:
      "Bubur kental halus (lumat/saring) — tidak encer dan tidak langsung jatuh saat sendok dimiringkan.",
    portion: "Mulai 2–3 sendok makan, naik bertahap hingga ½ mangkuk 250 ml (125 ml).",
    frequency: "2–3x makan utama + 1–2x selingan sehat.",
    asiNote: "ASI tetap diberikan semau bayi (on demand).",
    keyTip:
      "Langsung berikan menu lengkap (karbohidrat, protein hewani, lemak tambahan) sejak hari pertama — hindari menu tunggal buah/tepung saja.",
  },
  {
    id: "9-11",
    label: "9–11 Bulan",
    texture:
      "Dicincang halus hingga kasar (minced/chopped) + mulai kenalkan finger food lembut.",
    portion: "½ hingga ¾ mangkuk ukuran 250 ml (125–200 ml) per kali makan.",
    frequency: "3–4x makan utama + 1–2x selingan padat kalori.",
    asiNote: "ASI tetap dilanjutkan sesuai permintaan bayi.",
    keyTip:
      "Naikkan tekstur bertahap agar kemampuan mengunyah dan otot bicara berkembang baik — jangan terlalu lama bertahan di bubur saring.",
  },
  {
    id: "12-23",
    label: "12–24 Bulan+",
    texture:
      "Makanan keluarga (nasi biasa/lembek) dipotong kecil sesuai kemampuan kunyah anak.",
    portion: "¾ hingga 1 mangkuk penuh ukuran 250 ml (200–250 ml).",
    frequency: "3–4x makan utama + 2x selingan bergizi.",
    asiNote: "Lanjutkan ASI hingga 2 tahun; air putih cukup saat/sesudah makan.",
    keyTip:
      "Anak sudah boleh menyantap masakan rumahan keluarga dengan garam/gula sangat terbatas dan tanpa cabai pedas.",
  },
];

export const FOUR_PILLARS_MPASI: readonly { title: string; examples: string }[] = [
  {
    title: "1. Karbohidrat",
    examples: "Nasi, kentang, ubi, singkong, jagung, bihun (sumber energi utama).",
  },
  {
    title: "2. Protein Hewani (Wajib)",
    examples: "Telur, hati ayam, ikan kembung/lele/tongkol, daging ayam/sapi — kunci cegah stunting.",
  },
  {
    title: "3. Lemak Tambahan",
    examples: "Santan segar, minyak kelapa/goreng bersih, mentega unsalted, kaldu berlemak untuk BB optimal.",
  },
  {
    title: "4. Sayur & Buah (Pengenalan)",
    examples: "Bayam, wortel, labu, brokoli, pisang secukupnya — jangan mendominasi porsi agar bayi tidak cepat kenyang serat.",
  },
];

export const FEEDING_RULES: readonly string[] = [
  "Jadwal teratur: beri jeda 2–3 jam antara makan utama/selingan dan ASI/susu agar anak merasakan lapar alami.",
  "Durasi maksimal 30 menit: bila anak menutup mulut atau menolak setelah dibujuk netral, akhiri sesi makan tanpa marah atau memaksa.",
  "Lingkungan netral tanpa distraksi: hindari menyuapi sambil menonton HP/TV atau berjalan keliling.",
  "Gunakan bumbu aromatik lokal (bawang merah, bawang putih, daun salam, jahe, serai, santan) agar makanan terasa gurih alami.",
];

export const MPASI_MENUS: readonly MpasiMenuIdea[] = [
  // 6–8 Bulan
  {
    id: "m68-hati-santan",
    bracket: "6-8",
    name: "Bubur Hati Ayam Santan & Wortel",
    estimatedCost: "~Rp8.000/porsi",
    tags: ["Tinggi Zat Besi", "BB Booster"],
    ingredients: [
      "4 sdm nasi putih",
      "1 pasang hati ayam kampung/segar (cuci bersih, rendam jeruk nipis sebentar)",
      "3 sdm santan segar + 1 sdt minyak kelapa untuk menumis",
      "1 sdm parutan wortel, 1 siung bawang putih, 1 lembar daun salam",
    ],
    steps: [
      "Tumis bawang putih & daun salam dengan minyak kelapa, masukkan hati ayam cincang hingga berubah warna.",
      "Tambahkan nasi, wortel, santan, dan air secukupnya; masak sambil diaduk hingga menjadi bubur kental matang sempurna.",
      "Buang daun salam lalu saring/haluskan sesuai tekstur usia 6–8 bulan; sajikan hangat.",
    ],
    nutritionNote:
      "Hati ayam adalah salah satu sumber zat besi heme tertinggi dan termurah di Indonesia untuk mencegah anemia bayi.",
  },
  {
    id: "m68-kembung-telur",
    bracket: "6-8",
    name: "Bubur Ikan Kembung, Kuning Telur & Labu",
    estimatedCost: "~Rp9.000/porsi",
    tags: ["BB Booster", "Tinggi Zat Besi"],
    ingredients: [
      "4 sdm nasi lembek",
      "30 g daging ikan kembung kukus (pastikan bersih dari duri)",
      "1 butir kuning telur ayam (atau 2 telur puyuh)",
      "2 sdm labu kuning kukus + 1 sdt minyak goreng bersih/EVOO",
    ],
    steps: [
      "Masak nasi bersama kaldu/air dan labu kuning hingga lembut.",
      "Masukkan suwiran ikan kembung dan kocokan kuning telur, aduk cepat sampai matang merata.",
      "Haluskan/saring hingga kental, lalu tambahkan 1 sdt minyak tambahan sebelum disajikan.",
    ],
    nutritionNote:
      "Kandungan Omega-3 (DHA/EPA) pada ikan kembung lokal setara bahkan lebih tinggi dari salmon dengan harga jauh lebih terjangkau.",
  },
  {
    id: "m68-ayam-tahu",
    bracket: "6-8",
    name: "Bubur Soto Ayam Santan & Tahu Sutra",
    estimatedCost: "~Rp8.500/porsi",
    tags: ["BB Booster"],
    ingredients: [
      "4 sdm nasi, 35 g daging paha ayam cincang",
      "1 potong kecil tahu putih, 2 sdm santan",
      "Bumbu aromatik: kunyit sedikit, bawang putih, serai geprek, daun jeruk",
    ],
    steps: [
      "Tumis bumbu aromatik dengan sedikit minyak, masukkan ayam cincang hingga matang.",
      "Masukkan nasi, tahu hancur, santan, dan air; masak hingga bubur mengental harum.",
      "Angkat serai & daun jeruk, saring sesuai kemampuan makan bayi.",
    ],
    nutritionNote:
      "Daging paha ayam memiliki lemak alami lebih tinggi dibanding dada sehingga lebih lembut dan padat kalori.",
  },
  {
    id: "m68-puding-telur",
    bracket: "6-8",
    name: "Selingan: Puding Telur Santan Pisang",
    estimatedCost: "~Rp6.000/porsi",
    tags: ["BB Booster"],
    ingredients: [
      "1 butir telur ayam kocok lepas",
      "60 ml santan cair matang",
      "½ buah pisang ambon/kepok matang lumatkan",
    ],
    steps: [
      "Campurkan pisang lumat, santan, dan telur kocok, lalu saring agar teksturnya lembut.",
      "Tuang ke mangkuk tahan panas, kukus selama 15–20 menit hingga set.",
      "Sajikan hangat atau agak dingin (sangat membantu saat bayi GTM tumbuh gigi).",
    ],
    nutritionNote:
      "Selingan padat kalori dan protein hewani tanpa perlu tambahan gula pasir.",
  },

  // 9–11 Bulan
  {
    id: "m911-tim-kembung",
    bracket: "9-11",
    name: "Nasi Tim Ikan Kembung Bumbu Kuning & Telur Puyuh",
    estimatedCost: "~Rp10.000/porsi",
    tags: ["Tinggi Zat Besi", "BB Booster"],
    ingredients: [
      "6 sdm nasi tim lembut",
      "40 g fillet ikan kembung cincang (bebas duri)",
      "2 butir telur puyuh rebus cincang",
      "1 sdm daun bayam cincang, bumbu kuning ringan, 1 sdt minyak kelapa",
    ],
    steps: [
      "Tumis bumbu kuning (bawang putih, bawang merah, sedikit kunyit) dengan minyak kelapa.",
      "Masukkan ikan kembung dan sedikit air kaldu hingga matang dan meresap.",
      "Aduk bersama nasi tim, telur puyuh cincang, dan bayam yang sudah direbus sebentar.",
    ],
    nutritionNote:
      "Protein hewani ganda (ikan + telur) membantu mengejar kenaikan berat badan dan mendukung perkembangan otak.",
  },
  {
    id: "m911-bola-daging",
    bracket: "9-11",
    name: "Bola Nasi Daging Sapi Kukus & Tahu",
    estimatedCost: "~Rp13.000/porsi",
    tags: ["Finger Food", "Tinggi Zat Besi", "BB Booster"],
    ingredients: [
      "6 sdm nasi lembek",
      "40 g daging sapi giling (tanpa urat)",
      "2 sdm tahu putih haluskan, 1 butir telur kocok, 1 sdm keju parut/santan kental",
      "Bawang putih cincang halus & sedikit seledri",
    ],
    steps: [
      "Campurkan semua bahan hingga rata dan bisa dibentuk bola-bola kecil seukuran genggaman bayi.",
      "Kukus selama 20 menit sampai daging matang sempurna dan tekstur tetap empuk.",
      "Sajikan sebagai finger food untuk melatih pincer grasp dan makan mandiri.",
    ],
    nutritionNote:
      "Daging sapi kaya zat besi dan zinc yang berperan penting untuk nafsu makan serta pertumbuhan tinggi badan.",
  },
  {
    id: "m911-opor-ayam",
    bracket: "9-11",
    name: "Nasi Lembek Opor Ayam Tempe Santan",
    estimatedCost: "~Rp9.000/porsi",
    tags: ["BB Booster", "Menu Keluarga"],
    ingredients: [
      "6 sdm nasi lembek",
      "40 g daging paha ayam cincang kasar, 2 potong kecil tempe kukus cincang",
      "4 sdm santan, bumbu putih (bawang merah, bawang putih, kemiri sangrai, daun salam)",
    ],
    steps: [
      "Tumis bumbu putih dan daun salam hingga harum dengan 1 sdt minyak.",
      "Masukkan ayam dan tempe, tuang santan dan air, masak hingga kuah mengental dan ayam empuk.",
      "Sajikan hangat bersama nasi lembek.",
    ],
    nutritionNote:
      "Kuah opor santan gurih alami sering disukai bayi dan menambah asupan lemak sehat untuk BB.",
  },
  {
    id: "m911-omelet-sayur",
    bracket: "9-11",
    name: "Selingan: Omelet Telur Keju & Brokoli Kukus",
    estimatedCost: "~Rp7.000/porsi",
    tags: ["Finger Food", "BB Booster"],
    ingredients: [
      "1 butir telur ayam, 1 sdm santan/susu UHT full cream",
      "1 sdm brokoli kukus cincang halus",
      "1 sdt mentega/minyak untuk memasak",
    ],
    steps: [
      "Kocok telur bersama santan dan brokoli cincang hingga rata.",
      "Masak di wajan anti-lengket dengan api kecil hingga matang lembut (tidak kering/gosong).",
      "Potong memanjang seukuran jari agar mudah digenggam bayi.",
    ],
    nutritionNote:
      "Praktis dibuat dalam 5 menit, tinggi kolin dari telur untuk perkembangan memori bayi.",
  },

  // 12–23 Bulan+
  {
    id: "m1223-semur-daging",
    bracket: "12-23",
    name: "Nasi Semur Bola Daging & Telur Puyuh",
    estimatedCost: "~Rp13.000/porsi",
    tags: ["Menu Keluarga", "Tinggi Zat Besi", "BB Booster"],
    ingredients: [
      "1 centong nasi hangat",
      "50 g daging sapi cincang bentuk bola kecil + 3 telur puyuh rebus",
      "½ buah kentang potong dadu, sedikit kecap manis, bawang merah/putih, sedikit pala",
    ],
    steps: [
      "Tumis bawang merah, bawang putih, dan sedikit pala hingga harum.",
      "Masukkan bola daging, kentang, telur puyuh, air, dan sedikit kecap manis.",
      "Masak dengan api kecil hingga daging & kentang empuk serta kuah meresap.",
    ],
    nutritionNote:
      "Menu keluarga favorit balita yang manis-gurih alami sekaligus kaya zat besi.",
  },
  {
    id: "m1223-ikan-kuah",
    bracket: "12-23",
    name: "Nasi Sup Ikan Kembung / Patin & Tahu",
    estimatedCost: "~Rp10.000/porsi",
    tags: ["Menu Keluarga", "Tinggi Zat Besi"],
    ingredients: [
      "1 centong nasi hangat",
      "50 g fillet ikan kembung atau patin (tanpa duri)",
      "2 potong tahu putih, potongan wortel & tomat, jahe geprek, daun bawang",
    ],
    steps: [
      "Didihkan air bersama jahe, bawang putih geprek, dan wortel hingga agak empuk.",
      "Masukkan ikan, tahu, tomat, dan daun bawang; masak 7–10 menit hingga ikan matang lembut.",
      "Tambahkan sedikit minyak wijen/minyak goreng bersih saat menyajikan agar kalori lebih padat.",
    ],
    nutritionNote:
      "Kuah hangat beraroma jahe sangat nyaman untuk balita yang sedang batuk pilek atau nafsu makan turun.",
  },
  {
    id: "m1223-orak-arik",
    bracket: "12-23",
    name: "Nasi Orak-Arik Telur Ayam Kecap & Tempe",
    estimatedCost: "~Rp8.000/porsi",
    tags: ["Menu Keluarga", "BB Booster"],
    ingredients: [
      "1 centong nasi hangat",
      "1 butir telur + 30 g ayam cincang + 2 potong tempe dadu kecil",
      "1 sdt mentega, bawang putih cincang, sedikit kecap manis & daun bawang",
    ],
    steps: [
      "Tumis bawang putih dengan mentega, masukkan ayam cincang dan tempe hingga matang.",
      "Masukkan telur, buat orak-arik lembut, lalu beri sedikit kecap manis dan daun bawang.",
      "Sajikan hangat bersama nasi dan potongan sayur rebus di sampingnya.",
    ],
    nutritionNote:
      "Menu ekonomis super cepat (<15 menit) dengan kombinasi protein hewani dan nabati yang seimbang.",
  },
  {
    id: "m1223-perkedel-kentang",
    bracket: "12-23",
    name: "Selingan: Perkedel Kentang Kornet/Ayam Kukus",
    estimatedCost: "~Rp8.500/porsi",
    tags: ["Finger Food", "BB Booster"],
    ingredients: [
      "1 buah kentang sedang kukus & haluskan",
      "35 g daging ayam cincang tumis + 1 butir telur (setengah di adonan, setengah untuk celupan)",
      "Bawang putih goreng halus, daun seledri cincang",
    ],
    steps: [
      "Campur kentang halus, ayam tumis, seledri, bawang putih, dan sebagian telur; bentuk pipih kecil.",
      "Celupkan ke sisa telur kocok lalu panggang di teflon beroles minyak/mentega hingga keemasan.",
      "Sajikan hangat sebagai camilan sore padat energi pengganti snack kemasan.",
    ],
    nutritionNote:
      "Sangat efektif sebagai camilan penambah berat badan (BB booster) untuk balita aktif.",
  },
];

export function getMpasiBracketForAge(totalMonths: number): MpasiBracket {
  if (totalMonths < 9) return "6-8";
  if (totalMonths < 12) return "9-11";
  return "12-23";
}
