"use client";

import Link from "next/link";
import { useState } from "react";
import { BackupControls } from "@/components/BackupControls";
import { ChildProfileForm } from "@/components/ChildProfileForm";
import {
  CuteBearCompanion,
  FloatingSkyDecor,
  FloatingSparkle,
} from "@/components/CuteIllustrations";
import {
  AlertIcon,
  ArrowRightIcon,
  BookIcon,
  ChartIcon,
  PlusIcon,
  RuangOrtuLogo,
  ShieldIcon,
  SparkleIcon,
} from "@/components/Icons";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";
import { IMMUNIZATION_SCHEDULE } from "@/data/immunizations";
import { getMilestoneStageForAge } from "@/data/milestones";
import {
  calculateAgeInMonthsAt,
  calculateChildAge,
  formatDateId,
  getAgePhaseInfo,
} from "@/lib/age";
import { evaluateGrowth } from "@/lib/anthropometry";
import { addMonthsToIso } from "@/lib/ics";
import {
  addChildProfile,
  seedDemoProfiles,
  setActiveChildId,
} from "@/lib/storage";
import { useRuangOrtuStore } from "@/lib/use-ruangortu-store";
import type { ChildProfileInput } from "@/types/child";

const DIRECTORY_ITEMS = [
  {
    href: "/kms",
    title: "Gizi & KMS Digital",
    desc: "Hitung Z-Score BB/U, PB/TB/U, BB/PB, LK/U dan pantau kurva pertumbuhan.",
    Icon: ChartIcon,
    badgeBg: "bg-[#ecf8f2] text-[#247858]",
  },
  {
    href: "/imunisasi",
    title: "Jadwal Imunisasi",
    desc: "Timeline otomatis vaksin Posyandu & IDAI, catatan KIPI, serta export .ics.",
    Icon: ShieldIcon,
    badgeBg: "bg-[#eef6ff] text-[#276ea8]",
  },
  {
    href: "/tumbuh",
    title: "Milestone & MPASI",
    desc: "Checklist perkembangan KPSP 4 aspek, ide stimulasi, dan menu MPASI lokal.",
    Icon: SparkleIcon,
    badgeBg: "bg-[#fff8e1] text-[#9d6910]",
  },
  {
    href: "/pustaka",
    title: "Pustaka & Contoh Kasus",
    desc: "Artikel ringkas terverifikasi, studi kasus nyata, dan Mitos vs Fakta.",
    Icon: BookIcon,
    badgeBg: "bg-[#f4f0ff] text-[#6446a6]",
  },
];

export function HomeDashboard() {
  const { store, activeChild, hydrated } = useRuangOrtuStore();
  const [showQuickAdd, setShowQuickAdd] = useState(false);

  function handleQuickCreate(input: ChildProfileInput) {
    addChildProfile(input);
    setShowQuickAdd(false);
  }

  if (!hydrated) {
    return (
      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
        <div className="ro-card h-44" />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="ro-card h-28" />
          <div className="ro-card h-28" />
        </div>
      </main>
    );
  }

  // Empty state: first-time visitor with no child profile yet
  if (!activeChild) {
    return (
      <main className="animate-ro-fade-up mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
        {/* Cute Warm Welcome Hero */}
        <section className="relative overflow-hidden rounded-3xl border-[1.5px] border-[#f2e2d6] bg-gradient-to-br from-[#fff4ea] via-white to-[#eefaf3] p-6 shadow-[0_10px_30px_-16px_rgba(180,81,48,0.18)] sm:p-8">
          <FloatingSkyDecor />

          <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center">
            <CuteBearCompanion size={76} />

            <div className="max-w-2xl space-y-3.5">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#f2d8c8] bg-white/90 px-3 py-1 text-xs font-bold text-[#cc6441]">
                <RuangOrtuLogo size={16} className="h-4 w-4" />
                <span>Buku KIA Digital &amp; Teman Parenting Indonesia</span>
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight text-[#3a2a24] sm:text-3xl">
                Temani Tumbuh Kembang Si Kecil dengan Tenang
              </h1>

              <p className="text-sm leading-relaxed text-[#6d5950] sm:text-base">
                Pantau gizi (Z-Score &amp; KMS), jadwal imunisasi, milestone
                perkembangan, ide MPASI lokal, dan panduan parenting sesuai
                standar{" "}
                <span className="font-bold text-[#3a2a24]">
                  Kemenkes RI, IDAI, dan WHO
                </span>
                . Ringan, ramah HP, dan 100% privat di perangkat Anda.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setShowQuickAdd((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#cc6441] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#b45130]"
                >
                  <PlusIcon className="h-4 w-4" />
                  <span>Tambah Profil Anak</span>
                </button>
                <button
                  type="button"
                  onClick={() => seedDemoProfiles()}
                  className="cursor-pointer rounded-full border border-[#e6cfc0] bg-white px-5 py-2.5 text-sm font-bold text-[#59443b] transition-all hover:border-[#cc6441] hover:text-[#cc6441]"
                >
                  Lihat Contoh Dashboard
                </button>
              </div>
            </div>
          </div>
        </section>

        {showQuickAdd && (
          <section className="ro-card animate-ro-fade-up max-w-2xl p-5 sm:p-6">
            <div className="mb-4 space-y-0.5">
              <h2 className="text-base font-extrabold text-[#3a2a24]">
                Buat Profil Anak Pertama
              </h2>
              <p className="text-xs text-[#786258]">
                Data ini hanya tersimpan di browser perangkat Anda untuk
                menghitung usia, jadwal imunisasi, dan rekomendasi fase anak.
              </p>
            </div>
            <ChildProfileForm
              onSubmit={handleQuickCreate}
              onCancel={() => setShowQuickAdd(false)}
            />
          </section>
        )}

        <section className="space-y-3.5">
          <div className="flex items-center gap-2">
            <FloatingSparkle className="h-4 w-4" />
            <h2 className="text-base font-extrabold text-[#3a2a24]">
              Fitur Utama RuangOrtu
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {DIRECTORY_ITEMS.map(({ href, title, desc, Icon, badgeBg }) => (
              <Link
                key={href}
                href={href}
                className="ro-card-interactive group p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`hover-wiggle flex h-10 w-10 items-center justify-center rounded-2xl ${badgeBg}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-sm font-extrabold text-[#3a2a24] group-hover:text-[#cc6441]">
                      {title}
                    </h3>
                  </div>
                  <ArrowRightIcon className="mt-2 h-4 w-4 text-[#b39b8f] transition-transform group-hover:translate-x-1 group-hover:text-[#cc6441]" />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#6d5950]">
                  {desc}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <BackupControls hasData={false} compact />
        <MedicalDisclaimer compact />
      </main>
    );
  }

  // Active child dashboard
  const age = calculateChildAge(activeChild.birthDate);
  const phase = getAgePhaseInfo(age.totalMonths);
  const childGrowthRecords = store.growthRecords
    .filter((rec) => rec.childId === activeChild.id)
    .sort((a, b) => b.date.localeCompare(a.date));
  const latestGrowth = childGrowthRecords[0];
  const latestGrowthAge = latestGrowth
    ? calculateAgeInMonthsAt(activeChild.birthDate, latestGrowth.date)
    : null;
  const latestEval =
    latestGrowth && latestGrowthAge !== null && latestGrowthAge <= 60
      ? evaluateGrowth({
          gender: activeChild.gender,
          ageMonths: latestGrowthAge,
          weightKg: latestGrowth.weightKg,
          heightCm: latestGrowth.heightCm,
          headCm: latestGrowth.headCm,
        })
      : null;

  const birthSummary: string[] = [];
  if (activeChild.birthWeightKg)
    birthSummary.push(`BB lahir ${activeChild.birthWeightKg} kg`);
  if (activeChild.birthHeightCm)
    birthSummary.push(`PB lahir ${activeChild.birthHeightCm} cm`);
  if (activeChild.birthHeadCm)
    birthSummary.push(`LK lahir ${activeChild.birthHeadCm} cm`);

  const childVaccines = store.immunizations[activeChild.id] ?? {};
  const govVaccines = IMMUNIZATION_SCHEDULE.filter(
    (v) => v.program === "pemerintah"
  );
  const govDoneCount = govVaccines.filter(
    (v) => childVaccines[v.id]?.done
  ).length;
  const nextPendingVaccine =
    govVaccines.find((v) => !childVaccines[v.id]?.done) ??
    IMMUNIZATION_SCHEDULE.find((v) => !childVaccines[v.id]?.done) ??
    null;

  const currentMilestoneStage = getMilestoneStageForAge(age.totalMonths);
  const childMilestoneMap = store.milestones[activeChild.id] ?? {};
  const milestoneDoneCount = currentMilestoneStage.items.filter(
    (item) => childMilestoneMap[item.id]
  ).length;

  return (
    <main className="animate-ro-fade-up mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      {/* Multi-child quick switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {store.children.map((child) => {
            const isSelected = child.id === activeChild.id;
            const cAge = calculateChildAge(child.birthDate);
            return (
              <button
                key={child.id}
                type="button"
                onClick={() => setActiveChildId(child.id)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
                  isSelected
                    ? "border-[#cc6441] bg-[#cc6441] text-white shadow-2xs"
                    : "border-[#eed8c9] bg-white text-[#6d5950] hover:border-[#cc6441] hover:text-[#cc6441]"
                }`}
              >
                {child.name}
                {cAge.isValid ? ` (${cAge.shortLabel})` : ""}
              </button>
            );
          })}
        </div>

        <Link
          href="/profil"
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold text-[#786258] transition-colors hover:bg-white hover:text-[#cc6441]"
        >
          <PlusIcon className="h-3.5 w-3.5" />
          <span>Kelola / Tambah Anak</span>
        </Link>
      </div>

      {/* Cute Active Child Overview Card */}
      <section className="relative overflow-hidden rounded-3xl border-[1.5px] border-[#f2e2d6] bg-gradient-to-br from-[#fff3e8] via-white to-[#eefaf3] p-5 shadow-[0_10px_28px_-16px_rgba(180,81,48,0.2)] sm:p-6">
        <FloatingSkyDecor />

        <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <CuteBearCompanion ageMonths={age.totalMonths} size={68} />

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#ffefe5] px-3 py-0.5 text-xs font-bold text-[#cc6441]">
                  {phase.phaseTitle}
                </span>
                <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-semibold text-[#786258] border border-[#f2e2d6]">
                  {activeChild.gender === "L" ? "Laki-laki" : "Perempuan"}
                </span>
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight text-[#3a2a24]">
                Halo, {activeChild.name}!
              </h1>

              <p className="text-sm text-[#6d5950]">
                Usia saat ini:{" "}
                <span className="font-extrabold text-[#3a2a24]">
                  {age.label}
                </span>{" "}
                <span className="text-[#c8b2a6]">·</span>{" "}
                <span className="text-[#786258]">
                  Lahir {formatDateId(activeChild.birthDate)}
                </span>
              </p>

              {birthSummary.length > 0 && (
                <p className="text-xs font-medium text-[#8d766c]">
                  {birthSummary.join(" · ")}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              href="/cetak"
              className="inline-flex w-fit items-center rounded-full border border-[#e6cfc0] bg-white px-3.5 py-1.5 text-xs font-bold text-[#59443b] transition-colors hover:border-[#cc6441] hover:text-[#cc6441]"
            >
              Cetak Ringkasan
            </Link>
            <Link
              href="/profil"
              className="inline-flex w-fit items-center rounded-full border border-[#e6cfc0] bg-[#fff8f3] px-3.5 py-1.5 text-xs font-bold text-[#59443b] transition-colors hover:border-[#cc6441] hover:bg-white hover:text-[#cc6441]"
            >
              Edit Profil
            </Link>
          </div>
        </div>
      </section>

      {/* 4 Colorful Pastel Summary Cards */}
      <section aria-label="Ringkasan utama" className="grid gap-4 sm:grid-cols-2">
        {/* 1. Gizi & KMS — Mint */}
        <Link
          href="/kms"
          className="ro-card-interactive group flex flex-col justify-between p-5"
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#247858]">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ecf8f2]">
                  <ChartIcon className="h-4 w-4" />
                </span>
                <span>Gizi &amp; KMS Digital</span>
              </span>
              <ArrowRightIcon className="h-4 w-4 text-[#b39b8f] transition-transform group-hover:translate-x-1 group-hover:text-[#247858]" />
            </div>
            <p className="text-sm font-extrabold text-[#3a2a24]">
              {latestGrowth
                ? `${latestGrowth.weightKg} kg${
                    latestGrowth.heightCm ? ` · ${latestGrowth.heightCm} cm` : ""
                  }`
                : activeChild.birthWeightKg
                  ? `Data lahir: ${activeChild.birthWeightKg} kg${
                      activeChild.birthHeightCm
                        ? ` · ${activeChild.birthHeightCm} cm`
                        : ""
                    }`
                  : "Belum ada catatan timbangan"}
            </p>
            <p className="text-xs leading-relaxed text-[#786258]">
              {latestGrowth
                ? `${
                    latestEval?.bbpb
                      ? `${latestEval.bbpb.category} · `
                      : latestEval?.bbu
                        ? `${latestEval.bbu.category} · `
                        : ""
                  }Tercatat ${formatDateId(latestGrowth.date)}.`
                : "Hitung status gizi BB/U, TB/U (stunting), BB/TB, dan LK/U di halaman KMS."}
            </p>
          </div>
        </Link>

        {/* 2. Imunisasi — Sky Blue */}
        <Link
          href="/imunisasi"
          className="ro-card-interactive group flex flex-col justify-between p-5"
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#276ea8]">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#eef6ff]">
                  <ShieldIcon className="h-4 w-4" />
                </span>
                <span>Jadwal Imunisasi</span>
              </span>
              <ArrowRightIcon className="h-4 w-4 text-[#b39b8f] transition-transform group-hover:translate-x-1 group-hover:text-[#276ea8]" />
            </div>
            <p className="text-sm font-extrabold text-[#3a2a24]">
              {govDoneCount}/{govVaccines.length} Vaksin Pemerintah Selesai
            </p>
            <p className="text-xs leading-relaxed text-[#786258]">
              {nextPendingVaccine
                ? `Berikutnya: ${nextPendingVaccine.shortName} (${formatDateId(
                    addMonthsToIso(
                      activeChild.birthDate,
                      nextPendingVaccine.recommendedMonth
                    )
                  )}).`
                : phase.nextVaccineHint}
            </p>
          </div>
        </Link>

        {/* 3. Milestone & MPASI — Butter Yellow */}
        <Link
          href="/tumbuh"
          className="ro-card-interactive group flex flex-col justify-between p-5"
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#9d6910]">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#fff8e1]">
                  <SparkleIcon className="h-4 w-4" />
                </span>
                <span>Milestone &amp; Nutrisi</span>
              </span>
              <ArrowRightIcon className="h-4 w-4 text-[#b39b8f] transition-transform group-hover:translate-x-1 group-hover:text-[#9d6910]" />
            </div>
            <p className="text-sm font-extrabold text-[#3a2a24]">
              {milestoneDoneCount}/{currentMilestoneStage.items.length}{" "}
              Milestone ({currentMilestoneStage.shortLabel})
            </p>
            <p className="text-xs leading-relaxed text-[#786258]">
              {phase.nutritionLabel} · {phase.milestoneHint}
            </p>
          </div>
        </Link>

        {/* 4. Pustaka & Darurat — Lavender + Coral */}
        <div className="ro-card flex flex-col justify-between p-5">
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#6446a6]">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f4f0ff]">
                <BookIcon className="h-4 w-4" />
              </span>
              <span>Pustaka &amp; Pertolongan Pertama</span>
            </span>
            <p className="text-sm font-extrabold text-[#3a2a24]">
              Panduan Parenting &amp; Akses Darurat
            </p>
            <p className="text-xs leading-relaxed text-[#786258]">
              Artikel ringkas, contoh kasus GTM/demam/speech delay, Mitos vs
              Fakta, dan panduan cepat kondisi darurat.
            </p>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Link
              href="/pustaka"
              className="rounded-full border border-[#dfd5f7] bg-[#f4f0ff] px-3 py-1 text-xs font-bold text-[#6446a6] transition-colors hover:border-[#6446a6]"
            >
              Buka Pustaka
            </Link>
            <Link
              href="/darurat"
              className="inline-flex items-center gap-1 rounded-full border border-[#f7cfd5] bg-[#fff0f2] px-3 py-1 text-xs font-bold text-[#c93b4e] transition-colors hover:border-[#c93b4e]"
            >
              <AlertIcon className="h-3 w-3" />
              <span>Kartu Darurat</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Age-tailored Monthly Focus */}
      <section className="ro-card p-5 sm:p-6">
        <div className="flex items-start gap-2.5">
          <FloatingSparkle className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="space-y-1">
            <h2 className="text-sm font-extrabold text-[#3a2a24]">
              Fokus Perawatan Usia {age.shortLabel}
            </h2>
            <p className="text-xs text-[#786258]">{phase.nutritionDetail}</p>
          </div>
        </div>
        <ul className="mt-3.5 space-y-2 text-sm text-[#59443b]">
          {phase.monthlyFocus.map((tip) => (
            <li key={tip} className="flex items-start gap-2.5">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#f4b740]" />
              <span className="leading-relaxed">{tip}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Local Backup & Privacy */}
      <BackupControls hasData={store.children.length > 0} compact />

      {/* Medical Disclaimer */}
      <MedicalDisclaimer compact />
    </main>
  );
}
