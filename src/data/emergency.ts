export interface EmergencyGuide {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  stepsNow: readonly string[];
  doNotDo: readonly string[];
  goToIgdWhen: readonly string[];
  source: string;
}

export const EMERGENCY_CONTACTS: readonly {
  name: string;
  number: string;
  telHref: string;
  note: string;
}[] = [
  {
    name: "Gawat Darurat Medis Nasional (PSC)",
    number: "119",
    telHref: "tel:119",
    note: "Layanan ambulans & kegawatdaruratan medis Kemenkes RI (24 jam).",
  },
  {
    name: "Panggilan Darurat Terpadu Daerah",
    number: "112",
    telHref: "tel:112",
    note: "Nomor darurat tunggal bebas pulsa di berbagai kota/kabupaten Indonesia.",
  },
  {
    name: "Halo Kemenkes",
    number: "1500-567",
    telHref: "tel:1500567",
    note: "Informasi layanan kesehatan masyarakat resmi Kemenkes RI.",
  },
];

export const EMERGENCY_GUIDES: readonly EmergencyGuide[] = [
  {
    id: "kejang-demam",
    title: "Kejang Demam",
    shortTitle: "Kejang Demam",
    subtitle: "Tubuh anak kaku/kelojotan, mata mendelik ke atas disertai demam",
    stepsNow: [
      "Tetap tenang dan segera catat jam mulai kejang untuk memantau durasinya.",
      "Baringkan anak dalam posisi MIRING ke satu sisi di tempat datar dan aman (jauh dari benda keras/tajam) agar air liur atau muntahan keluar dan tidak menyumbat napas.",
      "Longgarkan pakaian anak terutama di sekitar leher dan dada.",
      "Bila kejang berlangsung >5 menit dan Anda memiliki obat anti-kejang dubur (diazepam rektal) yang pernah diresepkan dokter anak, berikan sesuai dosis resep lalu segera bawa ke IGD.",
      "Setelah kejang berhenti, ukur suhu tubuh dan tetap bawa anak diperiksa dokter untuk mencari penyebab demam.",
    ],
    doNotDo: [
      "JANGAN memasukkan sendok, jari, kain, air, kopi, atau obat minum ke dalam mulut anak saat kejang.",
      "JANGAN menahan paksa gerakan tangan/kaki anak yang sedang kelojotan.",
      "JANGAN meninggalkan anak sendirian di atas kasur tinggi tanpa pengaman.",
    ],
    goToIgdWhen: [
      "Kejang berlangsung lebih dari 5 menit atau berulang kembali dalam 24 jam.",
      "Ini adalah kejang pertama kali pada anak atau terjadi pada bayi usia <6 bulan.",
      "Anak sulit bernapas, bibir membiru, atau tetap sangat lemas/tidak sadar setelah kejang selesai.",
    ],
    source: "IDAI (Konsensus Penatalaksanaan Kejang Demam)",
  },
  {
    id: "tersedak",
    title: "Anak Tersedak",
    shortTitle: "Tersedak",
    subtitle: "Tidak bisa bersuara/batuk lemah, memegang leher, wajah/bibir mulai membiru",
    stepsNow: [
      "Jika anak masih bisa batuk kuat dan bersuara: dorong anak untuk terus batuk, JANGAN pukul punggungnya dulu sambil terus awasi.",
      "BAYI <1 TAHUN (tidak bisa batuk/bersuara): posisikan tengkurap di lengan bawah Anda dengan kepala lebih rendah dari dada, sangga rahang (bukan leher), lalu lakukan 5 tepukan mantap di antara tulang belikat (5 back blows).",
      "Jika benda belum keluar (bayi <1 tahun): balikkan bayi telentang di lengan lain dengan kepala tetap lebih rendah, lakukan 5 tekanan dada di tengah tulang dada memakai 2 jari (5 chest thrusts). Ulangi 5 tepukan + 5 tekanan hingga benda keluar.",
      "ANAK ≥1 TAHUN (sadar, tidak bisa batuk/bernapas): berdiri/berlutut di belakang anak, lingkarkan lengan ke pinggang, letakkan kepalan tangan tepat di atas pusar (bawah tulang dada), lalu lakukan dorongan ke dalam dan ke atas (Heimlich maneuver) berulang hingga benda keluar.",
      "Jika anak menjadi tidak sadar: segera minta orang sekitar menghubungi 119, baringkan di alas datar keras, dan mulai RJP (Resusitasi Jantung Paru).",
    ],
    doNotDo: [
      "JANGAN mengorek mulut/tenggorokan secara membabi-buta dengan jari bila benda tidak terlihat jelas (berisiko mendorong benda makin dalam).",
      "JANGAN memberi minum air atau makanan saat saluran napas tersumbat.",
      "JANGAN menggantung bayi terbalik dengan memegang kakinya.",
    ],
    goToIgdWhen: [
      "Benda asing belum keluar, anak membiru, atau sempat tidak sadarkan diri.",
      "Setelah benda keluar, anak masih batuk terus-menerus, napas berbunyi (mengi/stridor), atau sulit menelan.",
    ],
    source: "IDAI & AHA Pediatric Basic Life Support",
  },
  {
    id: "diare-dehidrasi",
    title: "Diare & Dehidrasi",
    shortTitle: "Diare & Oralit",
    subtitle: "BAB cair berulang, muntah, risiko kekurangan cairan pada bayi & balita",
    stepsNow: [
      "Larutkan 1 sachet Oralit standar (200 ml) dengan tepat 1 gelas air matang suhu ruang (jangan terlalu kental atau terlalu encer).",
      "Berikan Oralit setiap selesai BAB cair: anak <2 tahun sebanyak 50–100 ml; anak ≥2 tahun sebanyak 100–200 ml. Berikan perlahan sesendok demi sesendok (1 sendok tiap 1–2 menit) agar tidak memicu muntah.",
      "Jika anak muntah, tunggu 10 menit lalu coba berikan Oralit kembali lebih perlahan.",
      "Teruskan ASI sesering mungkin, berikan makanan lunak bergizi, dan tambahkan Zinc 10 hari sesuai anjuran tenaga kesehatan.",
      "Pantau jumlah popok basah / frekuensi buang air kecil setiap 4–6 jam.",
    ],
    doNotDo: [
      "JANGAN memberi obat penghenti diare dewasa atau antibiotik tanpa resep dokter.",
      "JANGAN memberi minuman bersoda, teh manis pekat, atau jus kemasan.",
      "JANGAN menghentikan ASI selama anak diare.",
    ],
    goToIgdWhen: [
      "Anak tampak sangat lemas, mata cekung, menangis tanpa air mata, mulut sangat kering, atau tidak pipis >6 jam.",
      "Anak tidak mau minum sama sekali atau selalu muntah tiap diberi cairan.",
      "BAB disertai darah atau anak mengalami demam tinggi terus-menerus.",
    ],
    source: "Kemenkes RI (Lintas Diare) & WHO",
  },
  {
    id: "demam-tinggi",
    title: "Demam Tinggi",
    shortTitle: "Demam Tinggi",
    subtitle: "Suhu terukur ≥38,5°C–39°C, anak menggigil atau tampak sangat rewel",
    stepsNow: [
      "Ukur suhu tubuh menggunakan termometer digital di ketiak/dahi untuk memastikan angka pasti.",
      "Pakaikan baju satu lapis yang tipis, longgar, dan menyerap keringat; jaga suhu ruangan tetap sejuk nyaman.",
      "Berikan cairan lebih sering (ASI, air putih, kuah sup, atau oralit bila perlu) untuk mencegah dehidrasi.",
      "Berikan parasetamol sesuai dosis berat badan (10–15 mg/kgBB per kali pemberian) bila anak tampak rewel atau tidak nyaman.",
      "Bantu kenyamanan dengan kompres air hangat suam-suam kuku di lipatan ketiak, leher, dan selangkangan.",
    ],
    doNotDo: [
      "JANGAN mengompres anak dengan air dingin/es atau alkohol.",
      "JANGAN membungkus anak dengan selimut tebal saat suhu sedang tinggi.",
      "JANGAN memberikan aspirin pada anak.",
    ],
    goToIgdWhen: [
      "Bayi usia di bawah 3 bulan mengalami demam ≥38°C (wajib evaluasi dokter segera).",
      "Suhu ≥40°C, kejang, sesak napas/tarikan dada, kaku kuduk, ruam keunguan yang tidak memudar saat ditekan, atau anak sulit dibangunkan.",
      "Demam berlangsung lebih dari 3 hari (72 jam).",
    ],
    source: "IDAI & WHO",
  },
  {
    id: "jatuh-dan-luka-bakar",
    title: "Terbentur Kepala & Luka Bakar",
    shortTitle: "Jatuh / Luka Bakar",
    subtitle: "Anak terjatuh dari tempat tidur/kursi atau terkena air panas/setrika",
    stepsNow: [
      "BENTURAN KEPALA RINGAN: tenangkan anak, kompres dingin (es dibalut kain) pada benjolan selama 10–15 menit, dan pantau ketat kondisi kesadaran anak selama 24–48 jam ke depan.",
      "LUKA BAKAR RINGAN: segera jauhkan dari sumber panas, lepaskan pakaian/popok di sekitar luka (kecuali jika menempel erat pada kulit), lalu alirkan air bersih suhu ruang (bukan es) selama 15–20 menit.",
      "Tutup luka bakar ringan secara longgar menggunakan kasa steril lembap atau plastik bersih (cling wrap) sebelum diperiksa dokter bila area cukup luas.",
    ],
    doNotDo: [
      "JANGAN mengoleskan pasta gigi (odol), mentega, kecap, tepung, atau minyak pada luka bakar (menahan panas & memicu infeksi).",
      "JANGAN memecahkan lepuhan (gelembung air) pada luka bakar.",
      "JANGAN mengabaikan muntah berulang atau kantuk tidak wajar setelah anak terjatuh.",
    ],
    goToIgdWhen: [
      "Pasca benturan kepala: anak sempat pingsan, muntah berulang (>1–2x), mengantuk tidak wajar/sulit dibangunkan, kejang, keluar darah/cairan bening dari hidung/telinga, atau terjadi pada bayi <3 bulan.",
      "Luka bakar mengenai wajah, tangan, kaki, area kelamin, melingkari anggota gerak, atau luasnya melebihi telapak tangan anak.",
    ],
    source: "IDAI & Palang Merah / First Aid Pediatric Guidelines",
  },
];
