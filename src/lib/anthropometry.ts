import {
  HCFA_BOYS,
  HCFA_GIRLS,
  LHFA_BOYS,
  LHFA_GIRLS,
  type LmsPoint,
  WFA_BOYS,
  WFA_GIRLS,
  WFLH_BOYS,
  WFLH_GIRLS,
} from "@/data/who-lms";
import type { Gender } from "@/types/child";

export type IndicatorCode = "bbu" | "pbu" | "bbpb" | "lku";
export type StatusTone = "normal" | "caution" | "alert";

export interface IndicatorEvaluation {
  code: IndicatorCode;
  label: string;
  shortLabel: string;
  zScore: number;
  category: string;
  tone: StatusTone;
  summary: string;
  actionTip: string;
}

export interface GrowthEvaluation {
  bbu: IndicatorEvaluation | null;
  pbu: IndicatorEvaluation | null;
  bbpb: IndicatorEvaluation | null;
  lku: IndicatorEvaluation | null;
}

export interface WeightTrendResult {
  status: "naik" | "mendatar" | "turun";
  deltaKg: number;
  deltaZ: number | null;
  intervalMonths: number;
  headline: string;
  advice: string;
}

function interpolateLms(
  table: readonly LmsPoint[],
  x: number
): { l: number; m: number; s: number } | null {
  const first = table[0];
  const last = table[table.length - 1];
  if (x < first[0] || x > last[0]) return null;

  for (let i = 0; i < table.length - 1; i++) {
    const a = table[i];
    const b = table[i + 1];
    if (x >= a[0] && x <= b[0]) {
      const span = b[0] - a[0];
      const t = span === 0 ? 0 : (x - a[0]) / span;
      return {
        l: a[1] + (b[1] - a[1]) * t,
        m: a[2] + (b[2] - a[2]) * t,
        s: a[3] + (b[3] - a[3]) * t,
      };
    }
  }
  return { l: last[1], m: last[2], s: last[3] };
}

/**
 * Inverse LMS: compute measurement value at a given Z-score (for plotting KMS reference curves).
 */
export function valueFromZ(l: number, m: number, s: number, z: number): number {
  if (Math.abs(l) < 1e-6) {
    return m * Math.exp(s * z);
  }
  const base = 1 + l * s * z;
  if (base <= 0) return 0;
  return m * Math.pow(base, 1 / l);
}

/**
 * Official WHO Z-Score calculation with restricted tails for |Z| > 3 on weight-based indicators.
 */
function calculateWhoZScore(
  value: number,
  l: number,
  m: number,
  s: number,
  useRestrictedTails: boolean
): number {
  if (value <= 0 || m <= 0 || s <= 0) return 0;
  let z: number;
  if (Math.abs(l) < 1e-6) {
    z = Math.log(value / m) / s;
  } else {
    z = (Math.pow(value / m, l) - 1) / (l * s);
  }

  if (useRestrictedTails) {
    if (z > 3) {
      const sd3pos = valueFromZ(l, m, s, 3);
      const sd2pos = valueFromZ(l, m, s, 2);
      const sd23pos = sd3pos - sd2pos;
      if (sd23pos > 0) z = 3 + (value - sd3pos) / sd23pos;
    } else if (z < -3) {
      const sd3neg = valueFromZ(l, m, s, -3);
      const sd2neg = valueFromZ(l, m, s, -2);
      const sd23neg = sd2neg - sd3neg;
      if (sd23neg > 0) z = -3 + (value - sd3neg) / sd23neg;
    }
  }

  return Math.round(z * 100) / 100;
}

export function getReferenceTable(
  indicator: "bbu" | "pbu" | "lku",
  gender: Gender
): readonly LmsPoint[] {
  if (indicator === "bbu") return gender === "L" ? WFA_BOYS : WFA_GIRLS;
  if (indicator === "pbu") return gender === "L" ? LHFA_BOYS : LHFA_GIRLS;
  return gender === "L" ? HCFA_BOYS : HCFA_GIRLS;
}

export function getCurveSeries(
  indicator: "bbu" | "pbu" | "lku",
  gender: Gender,
  maxMonth: number
): Array<{
  month: number;
  sdNeg3: number;
  sdNeg2: number;
  median: number;
  sdPos1: number;
  sdPos2: number;
}> {
  const table = getReferenceTable(indicator, gender);
  const step = maxMonth <= 12 ? 1 : maxMonth <= 24 ? 2 : 3;
  const points = [];
  for (let m = 0; m <= maxMonth; m += step) {
    const lms = interpolateLms(table, m);
    if (!lms) continue;
    points.push({
      month: m,
      sdNeg3: valueFromZ(lms.l, lms.m, lms.s, -3),
      sdNeg2: valueFromZ(lms.l, lms.m, lms.s, -2),
      median: lms.m,
      sdPos1: valueFromZ(lms.l, lms.m, lms.s, 1),
      sdPos2: valueFromZ(lms.l, lms.m, lms.s, 2),
    });
  }
  return points;
}

function classifyBbu(z: number): Omit<IndicatorEvaluation, "code" | "label" | "shortLabel" | "zScore"> {
  if (z < -3) {
    return {
      category: "Berat badan sangat kurang",
      tone: "alert",
      summary: "Berat badan berada di bawah -3 SD untuk usianya.",
      actionTip:
        "Segera konsultasikan ke dokter anak atau Puskesmas untuk evaluasi asupan nutrisi dan kemungkinan penyebab medis.",
    };
  }
  if (z < -2) {
    return {
      category: "Berat badan kurang",
      tone: "caution",
      summary: "Berat badan berada di antara -3 SD sampai kurang dari -2 SD.",
      actionTip:
        "Evaluasi kecukupan kalori & protein hewani harian, pantau kenaikan BB 2–4 minggu lagi, dan konsultasikan ke tenaga kesehatan.",
    };
  }
  if (z <= 1) {
    return {
      category: "Berat badan normal",
      tone: "normal",
      summary: "Berat badan berada pada rentang normal (-2 SD s/d +1 SD).",
      actionTip:
        "Pertahankan pola makan bergizi seimbang dan lanjutkan timbang rutin setiap bulan untuk menjaga tren kurva tetap naik.",
    };
  }
  return {
    category: "Risiko berat badan lebih",
    tone: "caution",
    summary: "Berat badan di atas +1 SD untuk usianya.",
    actionTip:
      "Periksa bersama indikator BB/PB atau BB/TB. Hindari minuman manis/camilan tinggi gula dan dorong aktivitas fisik sesuai usia.",
  };
}

function classifyPbu(z: number, ageMonths: number): Omit<IndicatorEvaluation, "code" | "label" | "shortLabel" | "zScore"> {
  const term = ageMonths < 24 ? "Panjang badan" : "Tinggi badan";
  if (z < -3) {
    return {
      category: "Sangat pendek (severely stunted)",
      tone: "alert",
      summary: `${term} berada di bawah -3 SD — memerlukan evaluasi pertumbuhan linear segera.`,
      actionTip:
        "Segera periksa ke dokter anak/Puskesmas untuk evaluasi stunting, kecukupan protein hewani, zat besi, dan riwayat infeksi berulang.",
    };
  }
  if (z < -2) {
    return {
      category: "Pendek (stunted)",
      tone: "caution",
      summary: `${term} berada di antara -3 SD sampai kurang dari -2 SD.`,
      actionTip:
        "Pastikan pengukuran dilakukan dengan tepat (telentang <2 thn, berdiri ≥2 thn) dan konsultasikan intervensi gizi dini ke tenaga kesehatan.",
    };
  }
  if (z <= 3) {
    return {
      category: "Normal",
      tone: "normal",
      summary: `${term} berada pada rentang normal (-2 SD s/d +3 SD).`,
      actionTip:
        "Lanjutkan asupan protein hewani rutin, tidur cukup, dan stimulasi aktif agar pertumbuhan tinggi tetap optimal.",
    };
  }
  return {
    category: "Tinggi",
    tone: "normal",
    summary: `${term} berada di atas +3 SD (di atas rata-rata usianya).`,
    actionTip:
      "Umumnya normal bila mengikuti potensi genetik orang tua; diskusikan saat kontrol rutin bila ada keluhan lain.",
  };
}

function classifyBbpb(z: number): Omit<IndicatorEvaluation, "code" | "label" | "shortLabel" | "zScore"> {
  if (z < -3) {
    return {
      category: "Gizi buruk (severely wasted)",
      tone: "alert",
      summary: "Proporsi berat terhadap panjang/tinggi badan berada di bawah -3 SD.",
      actionTip:
        "Segera bawa anak ke Puskesmas atau dokter anak untuk tata laksana gizi buruk secara medis.",
    };
  }
  if (z < -2) {
    return {
      category: "Gizi kurang (wasted)",
      tone: "caution",
      summary: "Berat badan kurang proporsional dibandingkan panjang/tinggi badannya.",
      actionTip:
        "Tingkatkan kepadatan energi makanan (protein hewani + lemak tambahan sehat) dan jadwalkan pemantauan rutin di faskes.",
    };
  }
  if (z <= 1) {
    return {
      category: "Gizi baik (normal)",
      tone: "normal",
      summary: "Proporsi berat badan terhadap panjang/tinggi badan berada di rentang gizi baik.",
      actionTip:
        "Teruskan pola makan gizi seimbang dan jadwal makan teratur tanpa distraksi layar.",
    };
  }
  if (z <= 2) {
    return {
      category: "Berisiko gizi lebih",
      tone: "caution",
      summary: "Proporsi berat terhadap tinggi berada di antara +1 SD s/d +2 SD.",
      actionTip:
        "Atur porsi camilan padat gula/olahan, perbanyak aktivitas gerak, dan pantau kurva secara berkala.",
    };
  }
  if (z <= 3) {
    return {
      category: "Gizi lebih (overweight)",
      tone: "caution",
      summary: "Proporsi berat terhadap tinggi berada di antara +2 SD s/d +3 SD.",
      actionTip:
        "Konsultasikan pengaturan pola makan sehat keluarga dan aktivitas fisik anak ke dokter anak atau ahli gizi.",
    };
  }
  return {
    category: "Obesitas",
    tone: "alert",
    summary: "Proporsi berat terhadap tinggi berada di atas +3 SD.",
    actionTip:
      "Disarankan berkonsultasi dengan dokter anak untuk rencana perbaikan gaya hidup sehat tanpa diet ketat yang membahayakan tumbuh kembang.",
  };
}

function classifyLku(z: number): Omit<IndicatorEvaluation, "code" | "label" | "shortLabel" | "zScore"> {
  if (z < -2) {
    return {
      category: "Di bawah normal (mikrosefali)",
      tone: "alert",
      summary: "Lingkar kepala berada di bawah -2 SD untuk usianya.",
      actionTip:
        "Ulangi pengukuran dengan pita ukur akurat dan konsultasikan ke dokter anak untuk evaluasi perkembangan saraf.",
    };
  }
  if (z <= 2) {
    return {
      category: "Normal",
      tone: "normal",
      summary: "Lingkar kepala berada pada rentang normal (-2 SD s/d +2 SD).",
      actionTip:
        "Lanjutkan pemantauan lingkar kepala rutin sesuai jadwal kontrol di Buku KIA.",
    };
  }
  return {
    category: "Di atas normal (makrosefali)",
    tone: "caution",
    summary: "Lingkar kepala berada di atas +2 SD untuk usianya.",
    actionTip:
      "Perlu dievaluasi bersama tren bulan sebelumnya dan ukuran kepala orang tua; konsultasikan ke dokter anak saat kontrol.",
  };
}

export function evaluateGrowth(params: {
  gender: Gender;
  ageMonths: number;
  weightKg?: number;
  heightCm?: number;
  headCm?: number;
}): GrowthEvaluation {
  const { gender, ageMonths, weightKg, heightCm, headCm } = params;
  const clampedAge = Math.round(ageMonths * 10) / 10;

  let bbu: IndicatorEvaluation | null = null;
  if (weightKg && weightKg > 0) {
    const lms = interpolateLms(
      gender === "L" ? WFA_BOYS : WFA_GIRLS,
      clampedAge
    );
    if (lms) {
      const z = calculateWhoZScore(weightKg, lms.l, lms.m, lms.s, true);
      bbu = {
        code: "bbu",
        label: "Berat Badan menurut Umur (BB/U)",
        shortLabel: "BB/U",
        zScore: z,
        ...classifyBbu(z),
      };
    }
  }

  let pbu: IndicatorEvaluation | null = null;
  if (heightCm && heightCm > 0) {
    const lms = interpolateLms(
      gender === "L" ? LHFA_BOYS : LHFA_GIRLS,
      clampedAge
    );
    if (lms) {
      const z = calculateWhoZScore(heightCm, lms.l, lms.m, lms.s, false);
      const isLength = ageMonths < 24;
      pbu = {
        code: "pbu",
        label: isLength
          ? "Panjang Badan menurut Umur (PB/U)"
          : "Tinggi Badan menurut Umur (TB/U)",
        shortLabel: isLength ? "PB/U" : "TB/U",
        zScore: z,
        ...classifyPbu(z, ageMonths),
      };
    }
  }

  let bbpb: IndicatorEvaluation | null = null;
  if (weightKg && weightKg > 0 && heightCm && heightCm > 0) {
    const lms = interpolateLms(
      gender === "L" ? WFLH_BOYS : WFLH_GIRLS,
      heightCm
    );
    if (lms) {
      const z = calculateWhoZScore(weightKg, lms.l, lms.m, lms.s, true);
      const isLength = ageMonths < 24;
      bbpb = {
        code: "bbpb",
        label: isLength
          ? "Berat menurut Panjang Badan (BB/PB)"
          : "Berat menurut Tinggi Badan (BB/TB)",
        shortLabel: isLength ? "BB/PB" : "BB/TB",
        zScore: z,
        ...classifyBbpb(z),
      };
    }
  }

  let lku: IndicatorEvaluation | null = null;
  if (headCm && headCm > 0) {
    const lms = interpolateLms(
      gender === "L" ? HCFA_BOYS : HCFA_GIRLS,
      clampedAge
    );
    if (lms) {
      const z = calculateWhoZScore(headCm, lms.l, lms.m, lms.s, false);
      lku = {
        code: "lku",
        label: "Lingkar Kepala menurut Umur (LK/U)",
        shortLabel: "LK/U",
        zScore: z,
        ...classifyLku(z),
      };
    }
  }

  return { bbu, pbu, bbpb, lku };
}

export function formatZScore(z: number): string {
  const sign = z > 0 ? "+" : "";
  return `${sign}${z.toFixed(2).replace(".", ",")} SD`;
}

export function analyzeWeightTrend(params: {
  gender: Gender;
  prev: { ageMonths: number; weightKg: number };
  curr: { ageMonths: number; weightKg: number };
}): WeightTrendResult | null {
  const intervalMonths = Math.max(
    0.1,
    Math.round((params.curr.ageMonths - params.prev.ageMonths) * 10) / 10
  );
  if (params.curr.ageMonths <= params.prev.ageMonths) return null;

  const deltaKg =
    Math.round((params.curr.weightKg - params.prev.weightKg) * 100) / 100;

  const prevEval = evaluateGrowth({
    gender: params.gender,
    ageMonths: params.prev.ageMonths,
    weightKg: params.prev.weightKg,
  }).bbu;
  const currEval = evaluateGrowth({
    gender: params.gender,
    ageMonths: params.curr.ageMonths,
    weightKg: params.curr.weightKg,
  }).bbu;

  const deltaZ =
    prevEval && currEval
      ? Math.round((currEval.zScore - prevEval.zScore) * 100) / 100
      : null;

  if (deltaKg < 0) {
    return {
      status: "turun",
      deltaKg,
      deltaZ,
      intervalMonths,
      headline: `Berat badan turun ${Math.abs(deltaKg).toFixed(2).replace(".", ",")} kg dibanding catatan sebelumnya`,
      advice:
        "Penurunan berat badan (T) perlu segera dievaluasi. Periksa pola makan, riwayat sakit/infeksi, dan konsultasikan ke Posyandu atau dokter anak.",
    };
  }

  // Flag potential weight faltering if weight is flat or Z-score drops sharply
  if (deltaKg < 0.05 || (deltaZ !== null && deltaZ <= -0.5)) {
    return {
      status: "mendatar",
      deltaKg,
      deltaZ,
      intervalMonths,
      headline: "Tren kurva berat badan mulai mendatar (waspada weight faltering)",
      advice:
        "Kenaikan berat badan kurang optimal dibanding pita pertumbuhan usianya. Evaluasi kecukupan kalori, protein hewani, lemak tambahan, dan konsultasikan lebih awal.",
    };
  }

  return {
    status: "naik",
    deltaKg,
    deltaZ,
    intervalMonths,
    headline: `Berat badan naik +${deltaKg.toFixed(2).replace(".", ",")} kg (tren baik)`,
    advice:
      "Pertumbuhan berat badan mengikuti arah kurva dengan baik. Pertahankan pola asuh nutrisi dan timbang rutin tiap bulan.",
  };
}
