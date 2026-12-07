"use client";

import { useMemo, useState } from "react";
import { BabyAlertScene } from "@/components/AnimatedScenes";

type AgeBand = "under3m" | "3to12m" | "1to5y";
type SymptomKey =
  | "demam"
  | "batuk_sesak"
  | "diare_muntah"
  | "ruam"
  | "jatuh"
  | "rewel";

interface TriageOption {
  id: string;
  label: string;
  severity: "igd" | "dokter";
}

const SYMPTOMS: Record<
  SymptomKey,
  {
    label: string;
    checks: readonly TriageOption[];
    homeSteps: readonly string[];
    doctorNote: string;
  }
> = {
  demam: {
    label: "Demam",
    checks: [
      { id: "kejang", label: "Anak mengalami kejang atau kaku/kelojotan", severity: "igd" },
      { id: "lemas", label: "Sangat lemas, sulit dibangunkan, atau tidak mau minum sama sekali", severity: "igd" },
      { id: "sesak_demam", label: "Napas cepat / ada tarikan dinding dada ke dalam", severity: "igd" },
      { id: "ruam_ungu", label: "Muncul bintik/ruam keunguan yang tidak pudar saat ditekan", severity: "igd" },
      { id: "demam_3hari", label: "Demam sudah berlangsung ≥3 hari (72 jam) atau suhu ≥39,5°C", severity: "dokter" },
      { id: "nyeri_pipis", label: "Anak menangis kesakitan saat pipis atau memegang telinga terus", severity: "dokter" },
    ],
    homeSteps: [
      "Pakaikan baju tipis satu lapis dan jaga ruangan tetap nyaman.",
      "Berikan cairan (ASI / air putih / kuah sup) lebih sering agar tidak dehidrasi.",
      "Kompres air hangat di lipatan ketiak/selangkangan dan berikan parasetamol sesuai berat badan bila anak rewel.",
    ],
    doctorNote:
      "Jadwalkan pemeriksaan dokter dalam 24 jam untuk cek sumber infeksi (termasuk evaluasi DBD bila demam memasuki hari ke-3).",
  },
  batuk_sesak: {
    label: "Batuk / Pilek / Sesak",
    checks: [
      { id: "tarikan_dada", label: "Dada tampak cekung/tertarik ke dalam saat bernapas atau cuping hidung kembang-kempis", severity: "igd" },
      { id: "bibir_biru", label: "Bibir, lidah, atau ujung jari tampak kebiruan / pucat sekali", severity: "igd" },
      { id: "napas_cepat", label: "Napas sangat cepat (>50x/menit usia 2–12 bln atau >40x/menit usia 1–5 thn)", severity: "igd" },
      { id: "batuk_lama", label: "Batuk pilek >7–10 hari tidak membaik atau disertai demam tinggi", severity: "dokter" },
      { id: "mengi", label: "Terdengar bunyi mengi ('ngik-ngik') ringan saat mengembuskan napas", severity: "dokter" },
    ],
    homeSteps: [
      "Berikan cairan hangat (ASI lebih sering untuk bayi; air hangat/sup untuk balita; madu hanya untuk usia ≥1 tahun).",
      "Bersihkan hidung tersumbat dengan tetes/semprot cairan NaCl (saline) khusus bayi.",
      "Jauhkan anak 100% dari asap rokok dan debu ruangan.",
    ],
    doctorNote:
      "Periksakan ke dokter agar paru-paru didengarkan dengan stetoskop untuk memastikan bukan pneumonia atau asma.",
  },
  diare_muntah: {
    label: "Diare / Muntah",
    checks: [
      { id: "dehidrasi_berat", label: "Mata cekung, menangis tanpa air mata, mulut sangat kering, atau tidak pipis >6 jam", severity: "igd" },
      { id: "muntah_hijau", label: "Muntah berwarna hijau/kuning pekat, ada darah, atau selalu muntah tiap minum", severity: "igd" },
      { id: "bab_darah", label: "BAB bercampur darah segar atau anak tampak sangat lemas/mengantuk terus", severity: "igd" },
      { id: "diare_sering", label: "BAB cair >5x dalam 24 jam atau berlangsung lebih dari 3 hari", severity: "dokter" },
    ],
    homeSteps: [
      "Berikan Oralit perlahan sesendok demi sesendok setiap selesai BAB cair (50–100 ml untuk <2 thn; 100–200 ml untuk ≥2 thn).",
      "Teruskan ASI dan berikan makanan lunak bergizi porsi kecil tapi sering.",
      "Hindari minuman manis/soda dan jangan memberi obat penghenti diare dewasa.",
    ],
    doctorNote:
      "Periksakan ke dokter/Puskesmas untuk evaluasi status hidrasi dan pemberian suplemen Zinc 10 hari.",
  },
  ruam: {
    label: "Ruam / Bintik Kulit",
    checks: [
      { id: "bengkak_wajah", label: "Ruam disertai bengkak bibir/kelopak mata, sesak napas, atau suara serak (tanda alergi berat)", severity: "igd" },
      { id: "ruam_tekan", label: "Bintik merah gelap/keunguan seperti memar yang tidak memudar saat ditekan gelas bening", severity: "igd" },
      { id: "ruam_demam", label: "Ruam disertai demam tinggi, sariawan banyak di mulut, atau lenting berisi cairan", severity: "dokter" },
      { id: "ruam_nanah", label: "Ruam tampak bernanah, sangat basah, atau tidak membaik >3 hari", severity: "dokter" },
    ],
    homeSteps: [
      "Pakaikan baju katun longgar yang menyerap keringat dan mandikan dengan air suhu ruang (sabun lembut tanpa pewangi tajam).",
      "Jika ruam popok ringan, lebih sering ganti popok, biarkan kulit bernapas, dan oleskan krim zinc oxide.",
      "Potong kuku anak agar tidak menggaruk dan memicu infeksi.",
    ],
    doctorNote:
      "Konsultasikan ke dokter untuk membedakan alergi, flu Singapura (HFMD), campak, cacar air, atau infeksi jamur.",
  },
  jatuh: {
    label: "Jatuh / Benturan Kepala",
    checks: [
      { id: "pingsan", label: "Anak sempat pingsan, kejang, bingung, atau tidak langsung menangis kuat", severity: "igd" },
      { id: "muntah_jatuh", label: "Muntah berulang (>1–2 kali) atau keluar darah/cairan bening dari hidung/telinga", severity: "igd" },
      { id: "ngantuk_aneh", label: "Anak tampak mengantuk tidak wajar, sulit dibangunkan, atau pupil mata tidak sama besar", severity: "igd" },
      { id: "benjol_lunak", label: "Benjolan besar terasa lunak/lembek atau anak terus menangis kesakitan >1 jam", severity: "dokter" },
    ],
    homeSteps: [
      "Tenangkan anak dan kompres dingin (es dibalut kain bersih) pada area benjol selama 10–15 menit.",
      "Amati kesadaran, cara berjalan, dan respons anak dengan ketat selama 24–48 jam ke depan.",
      "Anak boleh tidur, tetapi cek responsnya tiap beberapa jam untuk memastikan ia mudah dibangunkan.",
    ],
    doctorNote:
      "Periksakan ke dokter agar kondisi kepala dan saraf anak dipastikan aman.",
  },
  rewel: {
    label: "Rewel Ekstrem / Susah Minum",
    checks: [
      { id: "menolak_minum", label: "Menolak ASI/minum sama sekali >8 jam atau popok kering >6 jam", severity: "igd" },
      { id: "nangis_melengking", label: "Menangis melengking kesakitan terus-menerus >3 jam atau perut tampak keras membuncit", severity: "igd" },
      { id: "rewel_demam", label: "Rewel disertai demam, sariawan mulut, atau menarik-narik telinga", severity: "dokter" },
    ],
    homeSteps: [
      "Cek kebutuhan dasar: popok basah, gerah/kedinginan, lapar, ngantuk, atau gusi bengkak tumbuh gigi.",
      "Gendong skin-to-skin / dekap tenang di ruangan redup dengan suara lembut menenangkan.",
      "Jika sedang tumbuh gigi, berikan teether dingin dari kulkas dan makanan lembut sejuk.",
    ],
    doctorNote:
      "Periksakan ke dokter untuk mencari sumber nyeri tersembunyi seperti infeksi telinga, sariawan, atau ISK.",
  },
};

export function SymptomTriageWidget() {
  const [ageBand, setAgeBand] = useState<AgeBand>("3to12m");
  const [symptom, setSymptom] = useState<SymptomKey>("demam");
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const activeSymptom = SYMPTOMS[symptom];

  function toggleCheck(id: string) {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
    setCopied(false);
  }

  function handleSelectSymptom(next: SymptomKey) {
    setSymptom(next);
    setCheckedIds({});
    setCopied(false);
  }

  const outcome = useMemo(() => {
    const selectedChecks = activeSymptom.checks.filter((c) => checkedIds[c.id]);
    const hasIgd =
      selectedChecks.some((c) => c.severity === "igd") ||
      (ageBand === "under3m" && (symptom === "demam" || symptom === "jatuh"));
    const hasDokter =
      selectedChecks.some((c) => c.severity === "dokter") ||
      ageBand === "under3m";

    if (hasIgd) return { level: "igd" as const, selectedChecks };
    if (hasDokter) return { level: "dokter" as const, selectedChecks };
    return { level: "rumah" as const, selectedChecks };
  }, [activeSymptom, checkedIds, ageBand, symptom]);

  async function handleCopySummary() {
    const ageText =
      ageBand === "under3m"
        ? "< 3 bulan"
        : ageBand === "3to12m"
          ? "3–12 bulan"
          : "1–5 tahun";
    const statusText =
      outcome.level === "igd"
        ? "SEGERA KE IGD"
        : outcome.level === "dokter"
          ? "PERIKSA KE DOKTER (24 JAM)"
          : "PANTAU DI RUMAH";
    const flags = outcome.selectedChecks.length
      ? outcome.selectedChecks.map((c) => `- ${c.label}`).join("\n")
      : "- Tidak ada tanda bahaya yang dicentang";

    const summary = [
      `Ringkasan Cek Gejala RuangOrtu`,
      `Usia anak: ${ageText}`,
      `Keluhan utama: ${activeSymptom.label}`,
      `Tanda teramati:\n${flags}`,
      `Rekomendasi awal: ${statusText}`,
    ].join("\n\n");

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="space-y-4">
      {/* Step 1: Age + Main Symptom */}
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border-2 border-[#f2e2d6] bg-white p-4 space-y-2">
          <p className="text-xs font-extrabold text-[#362620]">
            1. Pilih Usia Anak
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                ["under3m", "< 3 bln"],
                ["3to12m", "3–12 bln"],
                ["1to5y", "1–5 thn"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setAgeBand(k)}
                className={`cursor-pointer rounded-xl border-2 py-2 text-xs font-extrabold transition-all ${
                  ageBand === k
                    ? "border-[#d4623e] bg-[#ffede2] text-[#d4623e]"
                    : "border-[#f0dfd2] bg-[#fffaf6] text-[#6d5950] hover:border-[#d4623e]/60"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          {ageBand === "under3m" && (
            <p className="text-[11px] font-bold text-[#c42f42]">
              Bayi &lt;3 bulan sangat sensitif—demam atau jatuh selalu perlu
              evaluasi medis segera.
            </p>
          )}
        </div>

        <div className="rounded-2xl border-2 border-[#f2e2d6] bg-white p-4 space-y-2">
          <p className="text-xs font-extrabold text-[#362620]">
            2. Keluhan Utama Saat Ini
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(SYMPTOMS) as SymptomKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => handleSelectSymptom(key)}
                className={`cursor-pointer rounded-full border-2 px-3 py-1 text-xs font-extrabold transition-all ${
                  symptom === key
                    ? "border-[#d4623e] bg-[#d4623e] text-white"
                    : "border-[#f0dfd2] bg-[#fffaf6] text-[#6d5950] hover:border-[#d4623e]"
                }`}
              >
                {SYMPTOMS[key].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Step 2: Check accompanying signs */}
      <div className="rounded-2xl border-2 border-[#f2e2d6] bg-white p-4 space-y-2.5">
        <p className="text-xs font-extrabold text-[#362620]">
          3. Centang Jika Ada Tanda Berikut (Kosongkan Jika Tidak Ada)
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {activeSymptom.checks.map((opt) => {
            const active = Boolean(checkedIds[opt.id]);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => toggleCheck(opt.id)}
                className={`flex cursor-pointer items-start gap-2.5 rounded-xl border-2 p-3 text-left text-xs transition-all ${
                  active
                    ? opt.severity === "igd"
                      ? "border-[#c42f42] bg-[#fff0f2] text-[#5c2028]"
                      : "border-[#d98a1c] bg-[#fff8e4] text-[#5c3d0c]"
                    : "border-[#f2e2d6] bg-[#fffcf9] text-[#59443b] hover:border-[#d4623e]/60"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] font-bold ${
                    active
                      ? opt.severity === "igd"
                        ? "border-[#c42f42] bg-[#c42f42] text-white"
                        : "border-[#d98a1c] bg-[#d98a1c] text-white"
                      : "border-[#cdb8a9] bg-white"
                  }`}
                >
                  {active ? "✓" : ""}
                </span>
                <span className="font-semibold leading-snug">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 3: Live Color-Coded Decision Card */}
      {outcome.level === "igd" ? (
        <div className="animate-ro-fade-up rounded-3xl border-2 border-[#f2aeb7] bg-gradient-to-br from-[#fff0f2] via-white to-[#fff6f7] p-5">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
            <BabyAlertScene className="h-28 w-28 shrink-0" />
            <div className="flex-1 space-y-2.5 text-center sm:text-left">
              <span className="inline-block rounded-full bg-[#c42f42] px-3 py-0.5 text-xs font-extrabold text-white">
                STATUS MERAH · SEGERA KE IGD
              </span>
              <h3 className="text-base font-extrabold text-[#a82032] sm:text-lg">
                Bawa Anak ke IGD / Fasilitas Kesehatan Terdekat Sekarang
              </h3>
              <p className="text-xs leading-relaxed text-[#5c3a3f]">
                Terdapat tanda bahaya (atau demam/jatuh pada bayi &lt;3 bulan)
                yang membutuhkan pemeriksaan dokter langsung tanpa menunggu
                besok.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1 sm:justify-start">
                <a
                  href="tel:119"
                  className="rounded-full border-b-[3px] border-[#8c1928] bg-[#c42f42] px-4 py-2 text-xs font-extrabold text-white"
                >
                  Panggil Darurat 119
                </a>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="ro-btn-soft cursor-pointer px-4 py-1.5 text-xs font-extrabold"
                >
                  {copied ? "Ringkasan Disalin!" : "Salin Ringkasan untuk Dokter"}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : outcome.level === "dokter" ? (
        <div className="animate-ro-fade-up rounded-3xl border-2 border-[#f2d699] bg-gradient-to-br from-[#fff8e1] via-white to-[#fffcf2] p-5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-[#d98a1c] px-3 py-0.5 text-xs font-extrabold text-white">
              STATUS KUNING · PERIKSA DOKTER 24 JAM
            </span>
            <button
              type="button"
              onClick={handleCopySummary}
              className="cursor-pointer text-xs font-extrabold text-[#9b660d] hover:underline"
            >
              {copied ? "Ringkasan Disalin!" : "Salin Ringkasan untuk Dokter"}
            </button>
          </div>
          <h3 className="text-base font-extrabold text-[#362620]">
            Jadwalkan Konsultasi ke Dokter Anak / Puskesmas Hari Ini atau Besok
          </h3>
          <p className="text-xs leading-relaxed text-[#6d5950]">
            {activeSymptom.doctorNote}
          </p>
          <ul className="list-disc space-y-1 pl-4 text-xs text-[#59443b]">
            {activeSymptom.homeSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="animate-ro-fade-up rounded-3xl border-2 border-[#c6e7d6] bg-gradient-to-br from-[#eaf9f1] via-white to-[#f6fcf9] p-5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-[#227a57] px-3 py-0.5 text-xs font-extrabold text-white">
              STATUS HIJAU · AMAN PANTAU DI RUMAH
            </span>
            <button
              type="button"
              onClick={handleCopySummary}
              className="cursor-pointer text-xs font-extrabold text-[#227a57] hover:underline"
            >
              {copied ? "Ringkasan Disalin!" : "Salin Catatan Gejala"}
            </button>
          </div>
          <h3 className="text-base font-extrabold text-[#1e5c42]">
            Belum Tampak Tanda Bahaya — Fokus Kenyamanan &amp; Cairan di Rumah
          </h3>
          <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#3d6352]">
            {activeSymptom.homeSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
          <p className="text-[11px] font-semibold text-[#5e7c6e]">
            Tetap pantau tiap beberapa jam. Bila muncul tanda merah di atas atau
            naluri orang tua merasa kondisi memburuk, segera periksa ke dokter.
          </p>
        </div>
      )}
    </div>
  );
}
