"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BabyAlertScene,
  BabyGrowthScene,
  BabyMpasiScene,
  BabyShieldScene,
  MotherBabyScene,
  ParentReadingScene,
} from "@/components/AnimatedScenes";
import { BackupControls } from "@/components/BackupControls";
import { ChildProfileForm } from "@/components/ChildProfileForm";
import { ArrowRightIcon, PlusIcon, RuangOrtuLogo } from "@/components/Icons";
import { InstantToolsHub } from "@/components/InstantToolsHub";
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
        <div className="ro-card h-56" />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="ro-card h-36" />
          <div className="ro-card h-36" />
        </div>
      </main>
    );
  }

  // Empty state: Storybook Animated Hero with Mother & Baby rocking
  if (!activeChild) {
    return (
      <main className="animate-ro-fade-up mx-auto max-w-5xl space-y-8 px-4 py-6 sm:px-6 sm:py-9">
        {/* 100% Storybook Animated Hero */}
        <section className="relative overflow-hidden rounded-[2rem] border-2 border-[#f2dfd1] bg-gradient-to-br from-[#fff2e6] via-[#ffffff] to-[#eaf9f1] p-6 shadow-[0_14px_38px_-18px_rgba(180,81,48,0.22)] sm:p-9">
          <div className="flex flex-col-reverse items-center gap-6 md:flex-row md:justify-between">
            <div className="max-w-xl space-y-4 text-center md:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#f4d7c4] bg-white px-3.5 py-1 text-xs font-extrabold text-[#d4623e] shadow-2xs">
                <RuangOrtuLogo size={16} className="h-4 w-4" />
                <span>Buku KIA Digital &amp; Teman Parenting Indonesia</span>
              </div>

              <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-[#362620] sm:text-4xl">
                Temani Tumbuh Kembang Si Kecil dengan Hangat &amp; Tenang
              </h1>

              <p className="text-sm leading-relaxed text-[#6d5950] sm:text-base">
                Pantau gizi (Z-Score &amp; KMS), jadwal imunisasi, milestone
                perkembangan, ide MPASI lokal, dan pertolongan pertama sesuai
                standar{" "}
                <strong className="text-[#362620]">
                  Kemenkes RI, IDAI, dan WHO
                </strong>
                . Ringan, gratis, dan data tersimpan aman di perangkat Anda.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1 md:justify-start">
                <button
                  type="button"
                  onClick={() => setShowQuickAdd((prev) => !prev)}
                  className="ro-btn-primary inline-flex cursor-pointer items-center gap-1.5 px-5 py-2.5 text-sm font-extrabold"
                >
                  <PlusIcon className="h-4 w-4" />
                  <span>Tambah Profil Anak</span>
                </button>
                <button
                  type="button"
                  onClick={() => seedDemoProfiles()}
                  className="ro-btn-soft cursor-pointer px-5 py-2.5 text-sm font-extrabold"
                >
                  Coba Contoh Dashboard
                </button>
                <Link
                  href="/panduan"
                  className="px-2 py-1 text-xs font-extrabold text-[#765f55] underline decoration-[#e6cfc0] underline-offset-4 hover:text-[#d4623e]"
                >
                  Panduan &amp; FAQ →
                </Link>
              </div>
            </div>

            <MotherBabyScene className="h-48 w-48 sm:h-56 sm:w-56" />
          </div>
        </section>

        {showQuickAdd && (
          <section className="ro-card animate-ro-fade-up max-w-2xl p-5 sm:p-6">
            <div className="mb-4 space-y-0.5">
              <h2 className="text-base font-extrabold text-[#362620]">
                Buat Profil Anak Pertama
              </h2>
              <p className="text-xs text-[#765f55]">
                Data disimpan 100% lokal di browser perangkat Anda untuk
                menghitung usia detail, kurva KMS, dan jadwal imunisasi.
              </p>
            </div>
            <ChildProfileForm
              onSubmit={handleQuickCreate}
              onCancel={() => setShowQuickAdd(false)}
            />
          </section>
        )}

        {/* Instant Wow Factor: Live Interactive Tools right on Homepage */}
        <InstantToolsHub initialTab="dose" />

        {/* Animated Module Showcase Cards */}
        <section className="space-y-4">
          <h2 className="text-base font-extrabold text-[#362620]">
            Jelajahi Ruang Tumbuh Kembang
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/kms"
              className="ro-card-interactive group flex items-center gap-4 bg-gradient-to-br from-[#eefaf3] via-white to-white p-5"
            >
              <BabyGrowthScene className="h-24 w-24 shrink-0" />
              <div className="min-w-0 flex-1 space-y-1">
                <span className="inline-block rounded-full bg-[#e6f7ee] px-2.5 py-0.5 text-[11px] font-extrabold text-[#227a57]">
                  Kemenkes &amp; WHO
                </span>
                <h3 className="text-base font-extrabold text-[#362620] group-hover:text-[#227a57]">
                  Gizi &amp; KMS Digital
                </h3>
                <p className="text-xs leading-relaxed text-[#6d5950]">
                  Kalkulator Z-Score (BB/U, Stunting TB/U, BB/TB, LK/U) &amp;
                  kurva pertumbuhan.
                </p>
              </div>
            </Link>

            <Link
              href="/imunisasi"
              className="ro-card-interactive group flex items-center gap-4 bg-gradient-to-br from-[#eef6ff] via-white to-white p-5"
            >
              <BabyShieldScene className="h-24 w-24 shrink-0" />
              <div className="min-w-0 flex-1 space-y-1">
                <span className="inline-block rounded-full bg-[#e9f4ff] px-2.5 py-0.5 text-[11px] font-extrabold text-[#246da8]">
                  Posyandu &amp; IDAI
                </span>
                <h3 className="text-base font-extrabold text-[#362620] group-hover:text-[#246da8]">
                  Jadwal Imunisasi
                </h3>
                <p className="text-xs leading-relaxed text-[#6d5950]">
                  Checklist vaksin otomatis, catatan KIPI, panduan kejar &amp;
                  export kalender .ics.
                </p>
              </div>
            </Link>

            <Link
              href="/tumbuh"
              className="ro-card-interactive group flex items-center gap-4 bg-gradient-to-br from-[#fff8e4] via-white to-white p-5"
            >
              <BabyMpasiScene className="h-24 w-24 shrink-0" />
              <div className="min-w-0 flex-1 space-y-1">
                <span className="inline-block rounded-full bg-[#fff5d6] px-2.5 py-0.5 text-[11px] font-extrabold text-[#9b660d]">
                  KPSP &amp; Menu Lokal
                </span>
                <h3 className="text-base font-extrabold text-[#362620] group-hover:text-[#9b660d]">
                  Milestone &amp; MPASI
                </h3>
                <p className="text-xs leading-relaxed text-[#6d5950]">
                  Checklist perkembangan 0–5 thn, stimulasi harian, &amp; 12
                  resep MPASI hemat.
                </p>
              </div>
            </Link>

            <Link
              href="/pustaka"
              className="ro-card-interactive group flex items-center gap-4 bg-gradient-to-br from-[#f4f0ff] via-white to-white p-5"
            >
              <ParentReadingScene className="h-24 w-24 shrink-0" />
              <div className="min-w-0 flex-1 space-y-1">
                <span className="inline-block rounded-full bg-[#f2edff] px-2.5 py-0.5 text-[11px] font-extrabold text-[#6446a6]">
                  Edukasi Terverifikasi
                </span>
                <h3 className="text-base font-extrabold text-[#362620] group-hover:text-[#6446a6]">
                  Pustaka &amp; Contoh Kasus
                </h3>
                <p className="text-xs leading-relaxed text-[#6d5950]">
                  Artikel 30 detik, studi kasus GTM/demam/speech delay, &amp;
                  Mitos vs Fakta.
                </p>
              </div>
            </Link>
          </div>

          {/* Highlighted Animated Emergency Strip */}
          <Link
            href="/darurat"
            className="ro-card-interactive group flex flex-col items-center gap-4 border-[#f7cad1] bg-gradient-to-r from-[#fff0f2] via-white to-[#fff7f8] p-5 sm:flex-row"
          >
            <BabyAlertScene compact className="h-20 w-20 shrink-0" />
            <div className="min-w-0 flex-1 space-y-1 text-center sm:text-left">
              <span className="inline-block rounded-full bg-[#ffe2e6] px-2.5 py-0.5 text-[11px] font-extrabold text-[#c42f42]">
                Akses Cepat 1-Klik · Darurat 119
              </span>
              <h3 className="text-base font-extrabold text-[#362620] group-hover:text-[#c42f42]">
                Tanda Bahaya &amp; Kartu Pertolongan Pertama Anak
              </h3>
              <p className="text-xs leading-relaxed text-[#6d5950]">
                Panduan sigap kejang demam, anak tersedak, diare &amp; oralit,
                demam tinggi, serta benturan kepala / luka bakar.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#c42f42] px-4 py-2 text-xs font-extrabold text-white">
              <span>Buka Kartu</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </span>
          </Link>
        </section>

        <BackupControls hasData={false} compact />
        <MedicalDisclaimer compact />
      </main>
    );
  }

  // Active Child Storybook Dashboard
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
    <main className="animate-ro-fade-up mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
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
                className={`cursor-pointer rounded-full border-2 px-4 py-1.5 text-xs font-extrabold transition-all ${
                  isSelected
                    ? "border-[#d4623e] bg-[#d4623e] text-white shadow-xs"
                    : "border-[#f0dfd2] bg-white text-[#6d5950] hover:border-[#d4623e] hover:text-[#d4623e]"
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
          className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-[#765f55] border border-[#f0dfd2] transition-colors hover:border-[#d4623e] hover:text-[#d4623e]"
        >
          <PlusIcon className="h-3.5 w-3.5" />
          <span>Kelola / Tambah Anak</span>
        </Link>
      </div>

      {/* Animated Mother & Baby Active Child Hero */}
      <section className="relative overflow-hidden rounded-[2rem] border-2 border-[#f2dfd1] bg-gradient-to-br from-[#fff1e4] via-white to-[#eaf9f1] p-5 shadow-[0_14px_34px_-18px_rgba(180,81,48,0.22)] sm:p-7">
        <div className="flex flex-col-reverse items-center gap-5 sm:flex-row sm:justify-between">
          <div className="space-y-2.5 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <span className="rounded-full bg-[#ffede2] px-3 py-0.5 text-xs font-extrabold text-[#d4623e]">
                {phase.phaseTitle}
              </span>
              <span className="rounded-full border border-[#f0dfd2] bg-white px-2.5 py-0.5 text-xs font-bold text-[#765f55]">
                {activeChild.gender === "L" ? "Laki-laki" : "Perempuan"}
              </span>
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-[#362620] sm:text-3xl">
              Halo, {activeChild.name}!
            </h1>

            <p className="text-sm text-[#6d5950]">
              Usia saat ini:{" "}
              <span className="font-extrabold text-[#362620]">{age.label}</span>{" "}
              <span className="text-[#c8b2a6]">·</span>{" "}
              <span>Lahir {formatDateId(activeChild.birthDate)}</span>
            </p>

            {birthSummary.length > 0 && (
              <p className="text-xs font-semibold text-[#8c756b]">
                {birthSummary.join(" · ")}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1.5 sm:justify-start">
              <Link
                href="/cetak"
                className="ro-btn-primary inline-flex items-center px-4 py-1.5 text-xs font-extrabold"
              >
                Cetak Ringkasan KIA
              </Link>
              <Link
                href="/profil"
                className="ro-btn-soft inline-flex items-center px-4 py-1.5 text-xs font-extrabold"
              >
                Edit Profil
              </Link>
            </div>
          </div>

          <MotherBabyScene className="h-40 w-40 sm:h-44 sm:w-44" />
        </div>
      </section>

      {/* 4 Animated Character Module Cards */}
      <section aria-label="Ringkasan utama" className="grid gap-4 sm:grid-cols-2">
        {/* 1. Gizi & KMS */}
        <Link
          href="/kms"
          className="ro-card-interactive group flex items-center gap-4 bg-gradient-to-br from-[#eefaf3] via-white to-white p-5"
        >
          <BabyGrowthScene className="h-24 w-24 shrink-0" />
          <div className="min-w-0 flex-1 space-y-1">
            <span className="inline-block rounded-full bg-[#e6f7ee] px-2.5 py-0.5 text-[11px] font-extrabold text-[#227a57]">
              Gizi &amp; KMS Digital
            </span>
            <p className="text-sm font-extrabold text-[#362620] group-hover:text-[#227a57]">
              {latestGrowth
                ? `${latestGrowth.weightKg} kg${
                    latestGrowth.heightCm ? ` · ${latestGrowth.heightCm} cm` : ""
                  }`
                : activeChild.birthWeightKg
                  ? `Data lahir: ${activeChild.birthWeightKg} kg`
                  : "Belum ada timbangan"}
            </p>
            <p className="text-xs leading-relaxed text-[#6d5950]">
              {latestGrowth
                ? `${
                    latestEval?.bbpb
                      ? `${latestEval.bbpb.category} · `
                      : latestEval?.bbu
                        ? `${latestEval.bbu.category} · `
                        : ""
                  }${formatDateId(latestGrowth.date)}`
                : "Catat berat & tinggi untuk lihat kurva Z-Score."}
            </p>
          </div>
        </Link>

        {/* 2. Imunisasi */}
        <Link
          href="/imunisasi"
          className="ro-card-interactive group flex items-center gap-4 bg-gradient-to-br from-[#eef6ff] via-white to-white p-5"
        >
          <BabyShieldScene className="h-24 w-24 shrink-0" />
          <div className="min-w-0 flex-1 space-y-1">
            <span className="inline-block rounded-full bg-[#e9f4ff] px-2.5 py-0.5 text-[11px] font-extrabold text-[#246da8]">
              Jadwal Imunisasi
            </span>
            <p className="text-sm font-extrabold text-[#362620] group-hover:text-[#246da8]">
              {govDoneCount}/{govVaccines.length} Vaksin Pemerintah
            </p>
            <p className="text-xs leading-relaxed text-[#6d5950]">
              {nextPendingVaccine
                ? `Berikutnya: ${nextPendingVaccine.shortName} (${formatDateId(
                    addMonthsToIso(
                      activeChild.birthDate,
                      nextPendingVaccine.recommendedMonth
                    )
                  )})`
                : phase.nextVaccineHint}
            </p>
          </div>
        </Link>

        {/* 3. Milestone & MPASI */}
        <Link
          href="/tumbuh"
          className="ro-card-interactive group flex items-center gap-4 bg-gradient-to-br from-[#fff8e4] via-white to-white p-5"
        >
          <BabyMpasiScene className="h-24 w-24 shrink-0" />
          <div className="min-w-0 flex-1 space-y-1">
            <span className="inline-block rounded-full bg-[#fff5d6] px-2.5 py-0.5 text-[11px] font-extrabold text-[#9b660d]">
              Milestone &amp; MPASI
            </span>
            <p className="text-sm font-extrabold text-[#362620] group-hover:text-[#9b660d]">
              {milestoneDoneCount}/{currentMilestoneStage.items.length}{" "}
              Milestone ({currentMilestoneStage.shortLabel})
            </p>
            <p className="text-xs leading-relaxed text-[#6d5950]">
              {phase.nutritionLabel} · Cek stimulasi &amp; menu lokal.
            </p>
          </div>
        </Link>

        {/* 4. Pustaka */}
        <Link
          href="/pustaka"
          className="ro-card-interactive group flex items-center gap-4 bg-gradient-to-br from-[#f4f0ff] via-white to-white p-5"
        >
          <ParentReadingScene className="h-24 w-24 shrink-0" />
          <div className="min-w-0 flex-1 space-y-1">
            <span className="inline-block rounded-full bg-[#f2edff] px-2.5 py-0.5 text-[11px] font-extrabold text-[#6446a6]">
              Pustaka Parenting
            </span>
            <p className="text-sm font-extrabold text-[#362620] group-hover:text-[#6446a6]">
              Artikel, Kasus &amp; Mitos
            </p>
            <p className="text-xs leading-relaxed text-[#6d5950]">
              Studi kasus GTM, demam, speech delay &amp; Mitos vs Fakta medis.
            </p>
          </div>
        </Link>
      </section>

      {/* Emergency First Aid Strip with Animated Fever Baby */}
      <Link
        href="/darurat"
        className="ro-card-interactive group flex flex-col items-center gap-4 border-[#f7cad1] bg-gradient-to-r from-[#fff0f2] via-white to-[#fff7f8] p-4 sm:flex-row sm:px-5"
      >
        <BabyAlertScene compact className="h-20 w-20 shrink-0" />
        <div className="min-w-0 flex-1 space-y-0.5 text-center sm:text-left">
          <p className="text-xs font-extrabold text-[#c42f42]">
            Tanda Bahaya (Segera ke Dokter / IGD) · Darurat 119
          </p>
          <p className="text-sm font-extrabold text-[#362620]">
            Kartu Pertolongan Pertama Anak di Rumah
          </p>
          <p className="text-xs text-[#6d5950]">
            Langkah cepat 1-klik untuk kejang demam, tersedak, diare/oralit,
            demam tinggi, dan jatuh/luka bakar.
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#c42f42] px-4 py-2 text-xs font-extrabold text-white">
          <span>Buka Darurat</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </span>
      </Link>

      {/* Live Interactive Smart Tools Hub */}
      <InstantToolsHub initialTab="dose" />

      {/* Age-tailored Monthly Focus */}
      <section className="ro-card p-5 sm:p-6">
        <div className="space-y-1">
          <h2 className="text-sm font-extrabold text-[#362620]">
            Fokus Perawatan Usia {age.shortLabel}
          </h2>
          <p className="text-xs text-[#765f55]">{phase.nutritionDetail}</p>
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

      <BackupControls hasData={store.children.length > 0} compact />
      <MedicalDisclaimer compact />
    </main>
  );
}
