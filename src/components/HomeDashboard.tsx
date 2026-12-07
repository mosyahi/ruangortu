"use client";

import Link from "next/link";
import { useState } from "react";
import { BackupControls } from "@/components/BackupControls";
import { ChildProfileForm } from "@/components/ChildProfileForm";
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
  },
  {
    href: "/imunisasi",
    title: "Jadwal Imunisasi",
    desc: "Timeline otomatis vaksin Posyandu & IDAI, catatan KIPI, serta export .ics.",
    Icon: ShieldIcon,
  },
  {
    href: "/tumbuh",
    title: "Milestone & MPASI",
    desc: "Checklist perkembangan KPSP 4 aspek, ide stimulasi, dan menu MPASI lokal.",
    Icon: SparkleIcon,
  },
  {
    href: "/pustaka",
    title: "Pustaka & Contoh Kasus",
    desc: "Artikel ringkas terverifikasi, studi kasus nyata, dan Mitos vs Fakta.",
    Icon: BookIcon,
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
        <div className="h-44 rounded-xl border border-[#e5e3dc] bg-white" />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="h-28 rounded-xl border border-[#e5e3dc] bg-white" />
          <div className="h-28 rounded-xl border border-[#e5e3dc] bg-white" />
        </div>
      </main>
    );
  }

  // Empty state: first-time visitor with no child profile yet
  if (!activeChild) {
    return (
      <main className="mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6 sm:py-12">
        <section className="max-w-2xl space-y-5">
          <div className="flex items-center gap-3">
            <RuangOrtuLogo size={44} className="h-11 w-11" />
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
                RuangOrtu
              </h1>
              <p className="text-xs font-medium text-[#b85637]">
                Buku KIA Digital &amp; Pendamping Parenting Indonesia
              </p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
            Pantau gizi (Z-Score &amp; KMS), jadwal imunisasi, milestone
            perkembangan, panduan MPASI lokal, dan referensi parenting berbasis
            standar{" "}
            <span className="font-medium text-stone-800">
              Kemenkes RI, IDAI, dan WHO
            </span>
            . Ringan, gratis, dan seluruh data anak tersimpan privat di
            perangkat Anda.
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowQuickAdd((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#b85637] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9a4328]"
            >
              <PlusIcon className="h-4 w-4" />
              <span>Tambah Profil Anak</span>
            </button>
            <button
              type="button"
              onClick={() => seedDemoProfiles()}
              className="cursor-pointer rounded-lg border border-[#d6d3c9] bg-white px-4 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-900"
            >
              Lihat Contoh Dashboard
            </button>
          </div>
        </section>

        {showQuickAdd && (
          <section className="max-w-2xl rounded-xl border border-[#e5e3dc] bg-white p-5 sm:p-6">
            <div className="mb-4 space-y-0.5">
              <h2 className="text-base font-semibold text-stone-900">
                Buat Profil Anak Pertama
              </h2>
              <p className="text-xs text-stone-500">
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

        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-stone-900">
            Fitur Utama RuangOrtu
          </h2>
          <div className="grid gap-3.5 sm:grid-cols-2">
            {DIRECTORY_ITEMS.map(({ href, title, desc, Icon }) => (
              <Link
                key={href}
                href={href}
                className="group rounded-xl border border-[#e5e3dc] bg-white p-5 transition-colors hover:border-[#b85637]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fdf3ef] text-[#b85637]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="text-sm font-semibold text-stone-900 group-hover:text-[#b85637]">
                      {title}
                    </h3>
                  </div>
                  <ArrowRightIcon className="mt-1 h-4 w-4 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#b85637]" />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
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
    <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      {/* Multi-child quick switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {store.children.map((child) => {
            const isSelected = child.id === activeChild.id;
            const cAge = calculateChildAge(child.birthDate);
            return (
              <button
                key={child.id}
                type="button"
                onClick={() => setActiveChildId(child.id)}
                className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  isSelected
                    ? "border-[#b85637] bg-[#fdf3ef] text-[#b85637]"
                    : "border-[#d6d3c9] bg-white text-stone-600 hover:border-stone-400 hover:text-stone-900"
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
          className="inline-flex items-center gap-1 text-xs font-medium text-stone-600 hover:text-[#b85637]"
        >
          <PlusIcon className="h-3.5 w-3.5" />
          <span>Kelola / Tambah Anak</span>
        </Link>
      </div>

      {/* Active Child Overview Card */}
      <section className="rounded-xl border border-[#e5e3dc] bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#fdf3ef] px-2.5 py-0.5 text-xs font-medium text-[#b85637]">
                {phase.phaseTitle}
              </span>
              <span className="text-xs text-stone-500">
                {activeChild.gender === "L" ? "Laki-laki" : "Perempuan"}
              </span>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-stone-900">
              {activeChild.name}
            </h1>

            <p className="text-sm text-stone-700">
              Usia saat ini:{" "}
              <span className="font-semibold text-stone-900">{age.label}</span>{" "}
              <span className="text-stone-400">·</span>{" "}
              <span className="text-stone-500">
                Lahir {formatDateId(activeChild.birthDate)}
              </span>
            </p>

            {birthSummary.length > 0 && (
              <p className="text-xs text-stone-500">
                {birthSummary.join(" · ")}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              href="/cetak"
              className="inline-flex w-fit items-center rounded-lg border border-[#d6d3c9] bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-[#b85637] hover:text-[#b85637]"
            >
              Cetak Ringkasan
            </Link>
            <Link
              href="/profil"
              className="inline-flex w-fit items-center rounded-lg border border-[#d6d3c9] bg-[#faf9f5] px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-stone-400 hover:bg-white hover:text-stone-900"
            >
              Edit Profil
            </Link>
          </div>
        </div>
      </section>

      {/* 4 Practical Summary Cards */}
      <section aria-label="Ringkasan utama" className="grid gap-4 sm:grid-cols-2">
        {/* 1. Gizi & KMS */}
        <Link
          href="/kms"
          className="group flex flex-col justify-between rounded-xl border border-[#e5e3dc] bg-white p-5 transition-colors hover:border-[#b85637]"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#b85637]">
                <ChartIcon className="h-4 w-4" />
                <span>Gizi &amp; KMS Digital</span>
              </span>
              <ArrowRightIcon className="h-4 w-4 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#b85637]" />
            </div>
            <p className="text-sm font-semibold text-stone-900">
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
            <p className="text-xs leading-relaxed text-stone-500">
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

        {/* 2. Imunisasi */}
        <Link
          href="/imunisasi"
          className="group flex flex-col justify-between rounded-xl border border-[#e5e3dc] bg-white p-5 transition-colors hover:border-[#b85637]"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#b85637]">
                <ShieldIcon className="h-4 w-4" />
                <span>Jadwal Imunisasi</span>
              </span>
              <ArrowRightIcon className="h-4 w-4 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#b85637]" />
            </div>
            <p className="text-sm font-semibold text-stone-900">
              {govDoneCount}/{govVaccines.length} Vaksin Pemerintah Selesai
            </p>
            <p className="text-xs leading-relaxed text-stone-500">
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

        {/* 3. Milestone & MPASI */}
        <Link
          href="/tumbuh"
          className="group flex flex-col justify-between rounded-xl border border-[#e5e3dc] bg-white p-5 transition-colors hover:border-[#b85637]"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#b85637]">
                <SparkleIcon className="h-4 w-4" />
                <span>Milestone &amp; Nutrisi</span>
              </span>
              <ArrowRightIcon className="h-4 w-4 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#b85637]" />
            </div>
            <p className="text-sm font-semibold text-stone-900">
              {milestoneDoneCount}/{currentMilestoneStage.items.length}{" "}
              Milestone ({currentMilestoneStage.shortLabel})
            </p>
            <p className="text-xs leading-relaxed text-stone-500">
              {phase.nutritionLabel} · {phase.milestoneHint}
            </p>
          </div>
        </Link>

        {/* 4. Pustaka & Darurat */}
        <div className="flex flex-col justify-between rounded-xl border border-[#e5e3dc] bg-white p-5">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#b85637]">
              <BookIcon className="h-4 w-4" />
              <span>Pustaka &amp; Pertolongan Pertama</span>
            </span>
            <p className="text-sm font-semibold text-stone-900">
              Panduan Parenting &amp; Akses Darurat
            </p>
            <p className="text-xs leading-relaxed text-stone-500">
              Artikel ringkas, contoh kasus GTM/demam/speech delay, Mitos vs
              Fakta, dan panduan cepat kondisi darurat.
            </p>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Link
              href="/pustaka"
              className="rounded-md border border-[#d6d3c9] bg-[#faf9f5] px-2.5 py-1 text-xs font-medium text-stone-800 transition-colors hover:border-[#b85637] hover:text-[#b85637]"
            >
              Buka Pustaka
            </Link>
            <Link
              href="/darurat"
              className="inline-flex items-center gap-1 rounded-md border border-[#f3d1ce] bg-[#fef3f2] px-2.5 py-1 text-xs font-medium text-[#b42318] transition-colors hover:border-[#b42318]"
            >
              <AlertIcon className="h-3 w-3" />
              <span>Kartu Darurat</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Age-tailored Monthly Focus */}
      <section className="rounded-xl border border-[#e5e3dc] bg-white p-5 sm:p-6">
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-stone-900">
            Fokus Perawatan Usia {age.shortLabel}
          </h2>
          <p className="text-xs text-stone-500">{phase.nutritionDetail}</p>
        </div>
        <ul className="mt-3.5 space-y-2 text-sm text-stone-700">
          {phase.monthlyFocus.map((tip) => (
            <li key={tip} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b85637]" />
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
