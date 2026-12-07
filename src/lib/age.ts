export interface ChildAge {
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  totalDays: number;
  label: string;
  shortLabel: string;
  isValid: boolean;
}

export interface AgePhaseInfo {
  phaseTitle: string;
  nutritionLabel: string;
  nutritionDetail: string;
  nextVaccineHint: string;
  milestoneHint: string;
  monthlyFocus: string[];
}

const MONTH_NAMES_ID = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

export function parseIsoDate(iso: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

export function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatDateId(iso: string): string {
  const date = parseIsoDate(iso);
  if (!date) return iso;
  return `${date.getDate()} ${MONTH_NAMES_ID[date.getMonth()]} ${date.getFullYear()}`;
}

export function calculateAgeInMonthsAt(
  birthDateIso: string,
  targetDateIso: string
): number | null {
  const birth = parseIsoDate(birthDateIso);
  const target = parseIsoDate(targetDateIso);
  if (!birth || !target || target < birth) return null;
  const diffDays =
    (target.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24);
  return Math.round((diffDays / 30.4375) * 10) / 10;
}

export function calculateChildAge(
  birthDateIso: string,
  referenceDate: Date = new Date()
): ChildAge {
  const birth = parseIsoDate(birthDateIso);
  if (!birth) {
    return {
      years: 0,
      months: 0,
      days: 0,
      totalMonths: 0,
      totalDays: 0,
      label: "Tanggal lahir belum valid",
      shortLabel: "-",
      isValid: false,
    };
  }

  const ref = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );

  if (birth > ref) {
    return {
      years: 0,
      months: 0,
      days: 0,
      totalMonths: 0,
      totalDays: 0,
      label: "Belum lahir",
      shortLabel: "0 hr",
      isValid: false,
    };
  }

  let years = ref.getFullYear() - birth.getFullYear();
  let months = ref.getMonth() - birth.getMonth();
  let days = ref.getDate() - birth.getDate();

  if (days < 0) {
    const prevMonthLastDay = new Date(
      ref.getFullYear(),
      ref.getMonth(),
      0
    ).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const totalMonths = years * 12 + months;
  const totalDays = Math.floor(
    (ref.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24)
  );

  let label = "";
  let shortLabel = "";

  if (totalMonths === 0) {
    label = `${days} hari`;
    shortLabel = `${days} hr`;
  } else if (years === 0) {
    label = days > 0 ? `${months} bulan ${days} hari` : `${months} bulan`;
    shortLabel = `${months} bln`;
  } else {
    const parts = [`${years} tahun`];
    if (months > 0) parts.push(`${months} bulan`);
    if (years < 2 && days > 0) parts.push(`${days} hari`);
    label = parts.join(" ");
    shortLabel = months > 0 ? `${years} thn ${months} bln` : `${years} thn`;
  }

  return {
    years,
    months,
    days,
    totalMonths,
    totalDays,
    label,
    shortLabel,
    isValid: true,
  };
}

export function getAgePhaseInfo(totalMonths: number): AgePhaseInfo {
  if (totalMonths < 6) {
    return {
      phaseTitle: "Fase ASI Eksklusif (0–5 Bulan)",
      nutritionLabel: "ASI Eksklusif",
      nutritionDetail: "Susui on demand minimal 8–12 kali sehari tanpa tambahan air atau makanan lain.",
      nextVaccineHint:
        totalMonths < 1
          ? "HB-0 (<24 jam), BCG & Polio OPV-1 (usia 1 bln)"
          : totalMonths < 2
            ? "DPT-HB-Hib 1, Polio 2, PCV 1 & Rotavirus 1 (usia 2 bln)"
            : totalMonths < 4
              ? "DPT-HB-Hib 2–3, PCV 2 & Rotavirus (usia 3–4 bln)"
              : "Persiapan vaksin Influenza (6 bln) & MR (9 bln)",
      milestoneHint: "Pantau angkat kepala, kontak mata, senyum sosial, dan mulai tengkurap.",
      monthlyFocus: [
        "Timbang berat badan & ukur panjang badan rutin tiap bulan di Posyandu/faskes.",
        "Terapkan tidur aman: posisi telentang di alas rata tanpa bantal atau boneka.",
        "Lakukan tummy time bertahap saat bayi bangun dan dalam pengawasan.",
      ],
    };
  }

  if (totalMonths < 9) {
    return {
      phaseTitle: "Fase Awal MPASI (6–8 Bulan)",
      nutritionLabel: "MPASI Bubur Kental Halus",
      nutritionDetail: "2–3x makan utama (menu lengkap: karbohidrat, protein hewani, lemak) + ASI.",
      nextVaccineHint:
        totalMonths < 9
          ? "Influenza dosis 1 (6 bln) & persiapan Campak-Rubela MR-1 (9 bln)"
          : "Campak-Rubela MR-1 & Japanese Encephalitis (9 bln)",
      milestoneHint: "Pantau duduk mandiri, meraih benda, dan mulai mengoceh suku kata.",
      monthlyFocus: [
        "Berikan protein hewani (telur, hati ayam, ikan, daging) sejak hari pertama MPASI.",
        "Terapkan aturan makan (feeding rules): jadwal teratur, maks 30 menit, tanpa distraksi layar.",
        "Perhatikan kenaikan berat badan tiap bulan agar kurva KMS tetap menanjak.",
      ],
    };
  }

  if (totalMonths < 12) {
    return {
      phaseTitle: "Fase MPASI Cincang & Finger Food (9–11 Bulan)",
      nutritionLabel: "MPASI Cincang Halus/Kasar",
      nutritionDetail: "3–4x makan utama (125–200 ml) + 1–2x selingan + finger food lembut.",
      nextVaccineHint: "MR-1 (9 bln) & persiapan PCV-3 / Varisela / Hep A (usia 12 bln)",
      milestoneHint: "Pantau merangkak, berdiri berpegangan, pincer grasp, dan menoleh saat dipanggil.",
      monthlyFocus: [
        "Naikkan tekstur bertahap dari saring ke cincang agar otot mengunyah terlatih.",
        "Latih makan mandiri dengan finger food lembut yang aman dipegang bayi.",
        "Ajak bicara dua arah, main cilukba, dan bacakan buku bergambar setiap hari.",
      ],
    };
  }

  if (totalMonths < 24) {
    return {
      phaseTitle: "Fase Batita & Makanan Keluarga (12–23 Bulan)",
      nutritionLabel: "Makanan Keluarga (200–250 ml)",
      nutritionDetail: "3–4x makan utama + 2x selingan padat kalori, teruskan ASI hingga 2 tahun.",
      nextVaccineHint:
        totalMonths < 18
          ? "PCV-3 (12 bln), Varisela, Hep A, lalu persiapan Booster DPT & MR-2 (18 bln)"
          : "Booster DPT-HB-Hib & MR-2 (18 bln) + persiapan Tifoid (24 bln)",
      milestoneHint: "Pantau berjalan mandiri, kosakata bertambah, dan menunjuk benda yang diinginkan.",
      monthlyFocus: [
        "Hindari paparan layar (HP/TV) di bawah usia 2 tahun agar perkembangan bicara optimal.",
        "Biasakan anak makan bersama keluarga di meja makan tanpa jalan-jalan.",
        "Lengkapi imunisasi booster usia 18 bulan di Posyandu/Puskesmas.",
      ],
    };
  }

  return {
    phaseTitle: "Fase Balita Aktif & Prasekolah (2–5 Tahun)",
    nutritionLabel: "Gizi Seimbang Keluarga",
    nutritionDetail: "3x makan utama bergizi seimbang + 2x selingan sehat, cukup air putih.",
    nextVaccineHint: "Tifoid (mulai 24 bln, ulang tiap 3 thn), Influenza tahunan & Booster sesuai IDAI",
    milestoneHint: "Pantau kalimat 2–3 kata+, kemandirian makan/berpakaian, dan bermain bersama teman.",
    monthlyFocus: [
      "Batasi screen time maksimal 1 jam/hari dengan konten edukatif & didampingi orang tua.",
      "Tetap pantau tinggi & berat badan berkala untuk memastikan pertumbuhan linear optimal.",
      "Dampingi regulasi emosi saat tantrum dengan tenang, konsisten, dan tanpa membentak.",
    ],
  };
}
