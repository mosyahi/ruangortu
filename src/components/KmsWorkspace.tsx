"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BabyAlertScene, BabyGrowthScene } from "@/components/AnimatedScenes";
import { TrashIcon } from "@/components/Icons";
import { KmsChart, type KmsChartPoint } from "@/components/KmsChart";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";
import {
  calculateAgeInMonthsAt,
  calculateChildAge,
  formatDateId,
  getTodayIso,
} from "@/lib/age";
import {
  analyzeWeightTrend,
  evaluateGrowth,
  formatZScore,
  type IndicatorEvaluation,
  type StatusTone,
} from "@/lib/anthropometry";
import {
  addGrowthMeasurement,
  deleteGrowthMeasurement,
  setActiveChildId,
} from "@/lib/storage";
import { useRuangOrtuStore } from "@/lib/use-ruangortu-store";
import type { Gender } from "@/types/child";

const TONE_STYLES: Record<StatusTone, string> = {
  normal: "border-[#dce8de] bg-[#f4faf5] text-[#1f6b3b]",
  caution: "border-[#f2dfc0] bg-[#fef9ee] text-[#9a5b13]",
  alert: "border-[#f3d1ce] bg-[#fef3f2] text-[#b42318]",
};

function IndicatorCard({ item }: { item: IndicatorEvaluation }) {
  return (
    <article className="ro-card p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-0.5">
          <p className="text-xs font-semibold text-[#786258]">{item.label}</p>
          <p className="text-lg font-extrabold tracking-tight text-[#3a2a24]">
            {formatZScore(item.zScore)}
          </p>
        </div>
        <span
          className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${TONE_STYLES[item.tone]}`}
        >
          {item.category}
        </span>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-[#59443b]">
        {item.summary}
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-[#786258]">
        {item.actionTip}
      </p>
    </article>
  );
}

export function KmsWorkspace() {
  const { store, activeChild, hydrated } = useRuangOrtuStore();

  // Mode: "profile" (linked to active child) or "quick" (standalone calculator)
  const [manualMode, setManualMode] = useState<"auto" | "quick">("auto");
  const isProfileMode = manualMode === "auto" && Boolean(activeChild);

  // Profile measurement form state (defer todayIso until client hydrated for Next.js 16 prerender)
  const todayIso = hydrated ? getTodayIso() : "";
  const [dateInput, setDateInput] = useState("");
  const date = dateInput || todayIso;
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [head, setHead] = useState("");
  const [note, setNote] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  // Quick calculator state
  const [quickGender, setQuickGender] = useState<Gender>("L");
  const [quickAgeMonths, setQuickAgeMonths] = useState("10");
  const [quickWeight, setQuickWeight] = useState("9.0");
  const [quickHeight, setQuickHeight] = useState("73.0");
  const [quickHead, setQuickHead] = useState("45.2");

  // Chart controls
  const [chartIndicator, setChartIndicator] = useState<"bbu" | "pbu" | "lku">(
    "bbu"
  );
  const [chartWindowOverride, setChartWindowOverride] = useState<
    12 | 24 | 60 | null
  >(null);

  const childAge = activeChild ? calculateChildAge(activeChild.birthDate) : null;

  const childRecords = useMemo(() => {
    if (!activeChild) return [];
    return store.growthRecords
      .filter((r) => r.childId === activeChild.id)
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [store.growthRecords, activeChild]);

  // Build chronological points including birth measurement (if available)
  const allPointsByIndicator = useMemo(() => {
    if (!isProfileMode || !activeChild) {
      const m = Number(quickAgeMonths.replace(",", "."));
      const w = Number(quickWeight.replace(",", "."));
      const h = Number(quickHeight.replace(",", "."));
      const hc = Number(quickHead.replace(",", "."));
      const validM = Number.isFinite(m) && m >= 0 && m <= 60;
      return {
        bbu:
          validM && Number.isFinite(w) && w > 0
            ? [{ id: "quick", ageMonths: m, value: w, dateLabel: "Hitung Cepat" }]
            : [],
        pbu:
          validM && Number.isFinite(h) && h > 0
            ? [{ id: "quick", ageMonths: m, value: h, dateLabel: "Hitung Cepat" }]
            : [],
        lku:
          validM && Number.isFinite(hc) && hc > 0
            ? [{ id: "quick", ageMonths: m, value: hc, dateLabel: "Hitung Cepat" }]
            : [],
      };
    }

    const bbu: KmsChartPoint[] = [];
    const pbu: KmsChartPoint[] = [];
    const lku: KmsChartPoint[] = [];

    const hasBirthDateRecord = childRecords.some(
      (r) => r.date === activeChild.birthDate
    );

    if (!hasBirthDateRecord) {
      if (activeChild.birthWeightKg) {
        bbu.push({
          id: "birth-bbu",
          ageMonths: 0,
          value: activeChild.birthWeightKg,
          dateLabel: formatDateId(activeChild.birthDate),
          isBirth: true,
        });
      }
      if (activeChild.birthHeightCm) {
        pbu.push({
          id: "birth-pbu",
          ageMonths: 0,
          value: activeChild.birthHeightCm,
          dateLabel: formatDateId(activeChild.birthDate),
          isBirth: true,
        });
      }
      if (activeChild.birthHeadCm) {
        lku.push({
          id: "birth-lku",
          ageMonths: 0,
          value: activeChild.birthHeadCm,
          dateLabel: formatDateId(activeChild.birthDate),
          isBirth: true,
        });
      }
    }

    for (const rec of childRecords) {
      const ageM = calculateAgeInMonthsAt(activeChild.birthDate, rec.date);
      if (ageM === null || ageM > 60) continue;
      const dateLabel = formatDateId(rec.date);
      bbu.push({
        id: rec.id,
        ageMonths: ageM,
        value: rec.weightKg,
        dateLabel,
        note: rec.note,
      });
      if (rec.heightCm) {
        pbu.push({
          id: rec.id,
          ageMonths: ageM,
          value: rec.heightCm,
          dateLabel,
          note: rec.note,
        });
      }
      if (rec.headCm) {
        lku.push({
          id: rec.id,
          ageMonths: ageM,
          value: rec.headCm,
          dateLabel,
          note: rec.note,
        });
      }
    }

    return { bbu, pbu, lku };
  }, [
    isProfileMode,
    activeChild,
    childRecords,
    quickAgeMonths,
    quickWeight,
    quickHeight,
    quickHead,
  ]);

  const defaultWindow: 12 | 24 | 60 = useMemo(() => {
    const refMonths = isProfileMode
      ? (childAge?.totalMonths ?? 12)
      : Number(quickAgeMonths) || 12;
    if (refMonths <= 11) return 12;
    if (refMonths <= 23) return 24;
    return 60;
  }, [isProfileMode, childAge, quickAgeMonths]);

  const activeChartWindow = chartWindowOverride ?? defaultWindow;

  // Evaluate either latest saved record (profile mode) or live quick-calc inputs
  const activeEvaluation = useMemo(() => {
    if (!isProfileMode || !activeChild) {
      const m = Number(quickAgeMonths.replace(",", "."));
      const w = Number(quickWeight.replace(",", "."));
      const h = Number(quickHeight.replace(",", "."));
      const hc = Number(quickHead.replace(",", "."));
      if (!Number.isFinite(m) || m < 0 || m > 60) return null;
      return {
        label: `Hasil Hitung Cepat (${quickGender === "L" ? "Laki-laki" : "Perempuan"}, ${m} bln)`,
        result: evaluateGrowth({
          gender: quickGender,
          ageMonths: m,
          weightKg: Number.isFinite(w) && w > 0 ? w : undefined,
          heightCm: Number.isFinite(h) && h > 0 ? h : undefined,
          headCm: Number.isFinite(hc) && hc > 0 ? hc : undefined,
        }),
      };
    }

    const latest = childRecords[childRecords.length - 1];
    if (latest) {
      const ageM = calculateAgeInMonthsAt(activeChild.birthDate, latest.date);
      if (ageM !== null && ageM <= 60) {
        return {
          label: `Evaluasi Terbaru (${formatDateId(latest.date)} · Usia ${ageM} bln)`,
          result: evaluateGrowth({
            gender: activeChild.gender,
            ageMonths: ageM,
            weightKg: latest.weightKg,
            heightCm: latest.heightCm,
            headCm: latest.headCm,
          }),
        };
      }
    }

    if (activeChild.birthWeightKg || activeChild.birthHeightCm || activeChild.birthHeadCm) {
      return {
        label: `Evaluasi Data Lahir (${formatDateId(activeChild.birthDate)} · Usia 0 bln)`,
        result: evaluateGrowth({
          gender: activeChild.gender,
          ageMonths: 0,
          weightKg: activeChild.birthWeightKg,
          heightCm: activeChild.birthHeightCm,
          headCm: activeChild.birthHeadCm,
        }),
      };
    }

    return null;
  }, [
    isProfileMode,
    activeChild,
    childRecords,
    quickGender,
    quickAgeMonths,
    quickWeight,
    quickHeight,
    quickHead,
  ]);

  const weightTrend = useMemo(() => {
    if (!isProfileMode || !activeChild) return null;
    const pts = allPointsByIndicator.bbu;
    if (pts.length < 2) return null;
    const prev = pts[pts.length - 2];
    const curr = pts[pts.length - 1];
    return analyzeWeightTrend({
      gender: activeChild.gender,
      prev: { ageMonths: prev.ageMonths, weightKg: prev.value },
      curr: { ageMonths: curr.ageMonths, weightKg: curr.value },
    });
  }, [isProfileMode, activeChild, allPointsByIndicator.bbu]);

  function parseDecimal(raw: string): number | undefined {
    const clean = raw.trim().replace(",", ".");
    if (!clean) return undefined;
    const n = Number(clean);
    return Number.isFinite(n) && n > 0 ? n : undefined;
  }

  function handleSaveMeasurement(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!activeChild) return;

    const ageM = calculateAgeInMonthsAt(activeChild.birthDate, date);
    if (ageM === null) {
      setFormError("Tanggal pengukuran tidak boleh sebelum tanggal lahir anak.");
      return;
    }
    if (date > todayIso) {
      setFormError("Tanggal pengukuran tidak boleh melebihi hari ini.");
      return;
    }
    if (ageM > 60) {
      setFormError(
        "Standar Antropometri KMS Balita Kemenkes/WHO berlaku untuk usia 0–60 bulan."
      );
      return;
    }

    const w = parseDecimal(weight);
    const h = parseDecimal(height);
    const hc = parseDecimal(head);

    if (!w || w < 0.5 || w > 35) {
      setFormError("Masukkan berat badan yang valid (0,5 – 35 kg).");
      return;
    }
    if (h !== undefined && (h < 35 || h > 130)) {
      setFormError("Panjang/tinggi badan sebaiknya di antara 35 – 130 cm.");
      return;
    }
    if (hc !== undefined && (hc < 25 || hc > 60)) {
      setFormError("Lingkar kepala sebaiknya di antara 25 – 60 cm.");
      return;
    }

    setFormError(null);
    addGrowthMeasurement({
      childId: activeChild.id,
      date,
      weightKg: w,
      heightCm: h,
      headCm: hc,
      note: note.trim() || undefined,
    });
    setWeight("");
    setHeight("");
    setHead("");
    setNote("");
    setSavedNotice("Catatan timbangan tersimpan dan kurva KMS diperbarui.");
  }

  const evalCards: IndicatorEvaluation[] = activeEvaluation
    ? [
        activeEvaluation.result.bbu,
        activeEvaluation.result.pbu,
        activeEvaluation.result.bbpb,
        activeEvaluation.result.lku,
      ].filter((x): x is IndicatorEvaluation => x !== null)
    : [];

  const activeGender: Gender =
    isProfileMode && activeChild ? activeChild.gender : quickGender;

  return (
    <main className="animate-ro-fade-up mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      {/* Page Header with Animated Growth Baby Scene */}
      <div className="rounded-[2rem] border-2 border-[#d4ecdf] bg-gradient-to-br from-[#eaf9f1] via-white to-[#fff9f4] p-5 sm:p-6">
        <div className="flex flex-col-reverse items-center gap-4 sm:flex-row sm:justify-between">
          <div className="space-y-2 text-center sm:text-left">
            <span className="inline-block rounded-full border border-[#c6e7d6] bg-white px-3 py-0.5 text-xs font-extrabold text-[#227a57]">
              Pemantauan Pertumbuhan Anak
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#362620]">
              Kalkulator Gizi &amp; KMS Digital
            </h1>
            <p className="max-w-xl text-sm text-[#6d5950]">
              Evaluasi Z-Score usia 0–60 bulan dan kurva pertumbuhan standar
              Kemenkes RI (Permenkes No. 2/2020) &amp; WHO.
            </p>

            {/* Mode Switcher & Print */}
            {hydrated && activeChild && (
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1 sm:justify-start">
                <Link
                  href="/cetak"
                  className="ro-btn-soft px-3.5 py-1.5 text-xs font-extrabold"
                >
                  Cetak Ringkasan
                </Link>
                <div className="inline-flex w-fit rounded-full border-2 border-[#ecd6c7] bg-white p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setManualMode("auto")}
                    className={`cursor-pointer rounded-full px-3 py-1 font-extrabold transition-colors ${
                      isProfileMode
                        ? "bg-[#d4623e] text-white"
                        : "text-[#765f55] hover:text-[#362620]"
                    }`}
                  >
                    Profil {activeChild.name}
                  </button>
                  <button
                    type="button"
                    onClick={() => setManualMode("quick")}
                    className={`cursor-pointer rounded-full px-3 py-1 font-extrabold transition-colors ${
                      !isProfileMode
                        ? "bg-[#d4623e] text-white"
                        : "text-[#765f55] hover:text-[#362620]"
                    }`}
                  >
                    Hitung Cepat
                  </button>
                </div>
              </div>
            )}
          </div>

          <BabyGrowthScene className="h-32 w-32 sm:h-36 sm:w-36" />
        </div>
      </div>

      {/* Multi-child switcher strip if >1 child */}
      {hydrated && isProfileMode && store.children.length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {store.children.map((child) => {
            const selected = child.id === activeChild?.id;
            const cAge = calculateChildAge(child.birthDate);
            return (
              <button
                key={child.id}
                type="button"
                onClick={() => {
                  setActiveChildId(child.id);
                  setChartWindowOverride(null);
                  setSavedNotice(null);
                }}
                className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  selected
                    ? "border-[#b85637] bg-[#fdf3ef] text-[#b85637]"
                    : "border-[#d6d3c9] bg-white text-stone-600 hover:border-stone-400 hover:text-stone-900"
                }`}
              >
                {child.name} ({cAge.shortLabel})
              </button>
            );
          })}
        </div>
      )}

      {/* Helpful notice when no profile yet */}
      {hydrated && !activeChild && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e5e3dc] bg-white px-4 py-3 text-xs text-stone-600">
          <p>
            Anda sedang memakai <strong className="text-stone-800">Mode Hitung Cepat</strong>.
            Buat profil anak agar riwayat timbangan bulanan dan kurva KMS
            tersimpan otomatis di perangkat.
          </p>
          <Link
            href="/profil"
            className="shrink-0 font-medium text-[#b85637] hover:underline"
          >
            Buat Profil Anak →
          </Link>
        </div>
      )}

      {/* Input Form + Evaluation Results */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Form */}
        <section className="ro-card p-5 lg:col-span-5">
          {isProfileMode && activeChild ? (
            <form onSubmit={handleSaveMeasurement} className="space-y-4">
              <div className="space-y-0.5">
                <h2 className="text-sm font-semibold text-stone-900">
                  Catat Pengukuran {activeChild.name}
                </h2>
                <p className="text-xs text-stone-500">
                  {activeChild.gender === "L" ? "Laki-laki" : "Perempuan"} ·
                  Usia saat ini {childAge?.label}
                </p>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="rounded-lg border border-[#f3d1ce] bg-[#fef3f2] px-3 py-2 text-xs font-medium text-[#b42318]"
                >
                  {formError}
                </p>
              )}

              {savedNotice && (
                <p
                  role="status"
                  className="rounded-lg border border-[#dce8de] bg-[#f4faf5] px-3 py-2 text-xs font-medium text-[#1f6b3b]"
                >
                  {savedNotice}
                </p>
              )}

              <label className="block space-y-1 text-xs">
                <span className="font-medium text-stone-700">
                  Tanggal Timbang / Ukur
                </span>
                <input
                  type="date"
                  value={date}
                  min={activeChild.birthDate}
                  max={todayIso}
                  onChange={(e) => setDateInput(e.target.value)}
                  className="w-full rounded-lg border border-[#d6d3c9] bg-white px-3 py-2 text-sm text-stone-900 focus:border-[#b85637] focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1 text-xs">
                  <span className="font-medium text-stone-700">
                    Berat Badan (kg) <span className="text-[#b85637]">*</span>
                  </span>
                  <input
                    type="number"
                    inputMode="decimal"
                    step="0.01"
                    min="0.5"
                    max="35"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="9.2"
                    className="w-full rounded-lg border border-[#d6d3c9] bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#b85637] focus:outline-none"
                  />
                </label>

                <label className="block space-y-1 text-xs">
                  <span className="font-medium text-stone-700">
                    {(childAge?.totalMonths ?? 0) < 24
                      ? "Panjang Badan (cm)"
                      : "Tinggi Badan (cm)"}
                  </span>
                  <input
                    type="number"
                    inputMode="decimal"
                    step="0.1"
                    min="35"
                    max="130"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="73.5"
                    className="w-full rounded-lg border border-[#d6d3c9] bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#b85637] focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1 text-xs">
                  <span className="font-medium text-stone-700">
                    Lingkar Kepala (cm)
                  </span>
                  <input
                    type="number"
                    inputMode="decimal"
                    step="0.1"
                    min="25"
                    max="60"
                    value={head}
                    onChange={(e) => setHead(e.target.value)}
                    placeholder="45.5"
                    className="w-full rounded-lg border border-[#d6d3c9] bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#b85637] focus:outline-none"
                  />
                </label>

                <label className="block space-y-1 text-xs">
                  <span className="font-medium text-stone-700">
                    Catatan (opsional)
                  </span>
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Posyandu"
                    maxLength={80}
                    className="w-full rounded-lg border border-[#d6d3c9] bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#b85637] focus:outline-none"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-lg bg-[#b85637] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9a4328]"
              >
                Simpan &amp; Hitung Z-Score
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="space-y-0.5">
                <h2 className="text-sm font-semibold text-stone-900">
                  Kalkulator Z-Score Cepat
                </h2>
                <p className="text-xs text-stone-500">
                  Ubah angka di bawah untuk langsung melihat status gizi WHO /
                  Kemenkes RI (0–60 bulan).
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    ["L", "Laki-laki"],
                    ["P", "Perempuan"],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setQuickGender(val)}
                    className={`cursor-pointer rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                      quickGender === val
                        ? "border-[#b85637] bg-[#fdf3ef] text-[#b85637]"
                        : "border-[#d6d3c9] bg-white text-stone-600 hover:border-stone-400"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1 text-xs">
                  <span className="font-medium text-stone-700">
                    Usia (0–60 bulan)
                  </span>
                  <input
                    type="number"
                    inputMode="decimal"
                    step="1"
                    min="0"
                    max="60"
                    value={quickAgeMonths}
                    onChange={(e) => setQuickAgeMonths(e.target.value)}
                    className="w-full rounded-lg border border-[#d6d3c9] bg-white px-3 py-2 text-sm text-stone-900 focus:border-[#b85637] focus:outline-none"
                  />
                </label>

                <label className="block space-y-1 text-xs">
                  <span className="font-medium text-stone-700">
                    Berat Badan (kg)
                  </span>
                  <input
                    type="number"
                    inputMode="decimal"
                    step="0.1"
                    min="0.5"
                    max="35"
                    value={quickWeight}
                    onChange={(e) => setQuickWeight(e.target.value)}
                    className="w-full rounded-lg border border-[#d6d3c9] bg-white px-3 py-2 text-sm text-stone-900 focus:border-[#b85637] focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1 text-xs">
                  <span className="font-medium text-stone-700">
                    Panjang/Tinggi (cm)
                  </span>
                  <input
                    type="number"
                    inputMode="decimal"
                    step="0.5"
                    min="35"
                    max="130"
                    value={quickHeight}
                    onChange={(e) => setQuickHeight(e.target.value)}
                    className="w-full rounded-lg border border-[#d6d3c9] bg-white px-3 py-2 text-sm text-stone-900 focus:border-[#b85637] focus:outline-none"
                  />
                </label>

                <label className="block space-y-1 text-xs">
                  <span className="font-medium text-stone-700">
                    Lingkar Kepala (cm)
                  </span>
                  <input
                    type="number"
                    inputMode="decimal"
                    step="0.2"
                    min="25"
                    max="60"
                    value={quickHead}
                    onChange={(e) => setQuickHead(e.target.value)}
                    className="w-full rounded-lg border border-[#d6d3c9] bg-white px-3 py-2 text-sm text-stone-900 focus:border-[#b85637] focus:outline-none"
                  />
                </label>
              </div>
            </div>
          )}
        </section>

        {/* Right: Z-Score Results & Trend */}
        <section className="space-y-3 lg:col-span-7">
          {weightTrend && (
            <div
              className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-xs ${
                weightTrend.status === "naik"
                  ? "border-[#cce7d7] bg-[#eefaf3] text-[#1f6b3b]"
                  : weightTrend.status === "mendatar"
                    ? "border-[#f3dcb3] bg-[#fff8e6] text-[#9a5b13]"
                    : "border-[#f7cad1] bg-[#fff0f2] text-[#c42f42]"
              }`}
            >
              {weightTrend.status === "turun" && (
                <BabyAlertScene compact className="h-16 w-16 shrink-0" />
              )}
              <div>
                <p className="font-extrabold">{weightTrend.headline}</p>
                <p className="mt-1 leading-relaxed opacity-90">
                  {weightTrend.advice}
                </p>
              </div>
            </div>
          )}

          {activeEvaluation && evalCards.length > 0 ? (
            <>
              <p className="text-xs font-medium text-stone-500">
                {activeEvaluation.label}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {evalCards.map((item) => (
                  <IndicatorCard key={item.code} item={item} />
                ))}
              </div>
            </>
          ) : (
            <div className="flex h-full min-h-[180px] items-center justify-center rounded-xl border border-dashed border-[#d6d3c9] bg-white p-6 text-center text-sm text-stone-500">
              Masukkan berat badan, panjang/tinggi badan, atau lingkar kepala
              untuk melihat hasil Z-Score dan kategorinya.
            </div>
          )}
        </section>
      </div>

      {/* Interactive KMS Curve Chart */}
      <section className="ro-card p-5">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-stone-900">
              Grafik Kurva Pertumbuhan (KMS Digital)
            </h2>
            <p className="text-xs text-stone-500">
              Standar {activeGender === "L" ? "Anak Laki-laki" : "Anak Perempuan"}{" "}
              · Klik titik pada kurva untuk melihat detail per bulan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Indicator Switch */}
            <div className="inline-flex rounded-lg border border-[#e5e3dc] bg-[#faf9f5] p-0.5 text-xs">
              {(
                [
                  ["bbu", "BB/U"],
                  ["pbu", "PB/TB/U"],
                  ["lku", "LK/U"],
                ] as const
              ).map(([code, label]) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setChartIndicator(code)}
                  className={`cursor-pointer rounded-md px-2.5 py-1 font-medium transition-colors ${
                    chartIndicator === code
                      ? "bg-white text-[#b85637] shadow-2xs"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Age Window Switch */}
            <div className="inline-flex rounded-lg border border-[#e5e3dc] bg-[#faf9f5] p-0.5 text-xs">
              {([12, 24, 60] as const).map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setChartWindowOverride(w)}
                  className={`cursor-pointer rounded-md px-2 py-1 font-medium transition-colors ${
                    activeChartWindow === w
                      ? "bg-white text-stone-900 shadow-2xs"
                      : "text-stone-500 hover:text-stone-900"
                  }`}
                >
                  0–{w}b
                </button>
              ))}
            </div>
          </div>
        </div>

        <KmsChart
          gender={activeGender}
          indicator={chartIndicator}
          maxMonth={activeChartWindow}
          points={allPointsByIndicator[chartIndicator]}
        />
      </section>

      {/* Measurement History List (Profile mode) */}
      {isProfileMode && activeChild && (
        <section className="ro-card p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-stone-900">
              Riwayat Timbangan {activeChild.name} ({childRecords.length})
            </h2>
            <span className="text-xs text-stone-400">Tersimpan lokal</span>
          </div>

          {childRecords.length === 0 ? (
            <p className="text-xs text-stone-500">
              Belum ada catatan timbangan bulanan. Gunakan formulir di atas
              setelah kunjungan Posyandu atau dokter anak.
            </p>
          ) : (
            <div className="divide-y divide-[#f0eee8]">
              {[...childRecords].reverse().map((rec) => {
                const ageM = calculateAgeInMonthsAt(
                  activeChild.birthDate,
                  rec.date
                );
                const ev =
                  ageM !== null && ageM <= 60
                    ? evaluateGrowth({
                        gender: activeChild.gender,
                        ageMonths: ageM,
                        weightKg: rec.weightKg,
                        heightCm: rec.heightCm,
                        headCm: rec.headCm,
                      })
                    : null;

                return (
                  <div
                    key={rec.id}
                    className="flex flex-col gap-2 py-3 text-xs sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-stone-900">
                          {formatDateId(rec.date)}
                        </span>
                        {ageM !== null && (
                          <span className="rounded bg-[#f3f1ea] px-1.5 py-0.5 text-[11px] text-stone-600">
                            {ageM} bln
                          </span>
                        )}
                        {ev?.bbu && (
                          <span
                            className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${TONE_STYLES[ev.bbu.tone]}`}
                          >
                            {ev.bbu.category}
                          </span>
                        )}
                      </div>
                      <p className="text-stone-600">
                        BB <strong>{rec.weightKg} kg</strong>
                        {rec.heightCm ? (
                          <>
                            {" "}
                            · PB/TB <strong>{rec.heightCm} cm</strong>
                          </>
                        ) : null}
                        {rec.headCm ? (
                          <>
                            {" "}
                            · LK <strong>{rec.headCm} cm</strong>
                          </>
                        ) : null}
                        {rec.note ? (
                          <span className="text-stone-400"> · {rec.note}</span>
                        ) : null}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => deleteGrowthMeasurement(rec.id)}
                      aria-label={`Hapus catatan ${formatDateId(rec.date)}`}
                      className="inline-flex w-fit cursor-pointer items-center gap-1 rounded-md border border-[#e5e3dc] px-2.5 py-1 text-stone-500 transition-colors hover:border-[#f3d1ce] hover:text-[#b42318]"
                    >
                      <TrashIcon className="h-3.5 w-3.5" />
                      <span>Hapus</span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      <MedicalDisclaimer compact />
    </main>
  );
}
