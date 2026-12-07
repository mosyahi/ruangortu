"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BabyMpasiScene } from "@/components/AnimatedScenes";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";
import { MpasiPlannerWidget } from "@/components/MpasiPlannerWidget";
import { WarningAlertBox } from "@/components/WarningAlertBox";
import {
  DOMAIN_LABELS,
  getMilestoneStageForAge,
  MILESTONE_STAGES,
  type MilestoneDomain,
} from "@/data/milestones";
import {
  FEEDING_RULES,
  FOUR_PILLARS_MPASI,
  getMpasiBracketForAge,
  MPASI_BRACKETS,
  MPASI_MENUS,
  type MenuTag,
  type MpasiBracket,
} from "@/data/mpasi";
import { calculateChildAge } from "@/lib/age";
import { setActiveChildId, toggleMilestoneItem } from "@/lib/storage";
import { useRuangOrtuStore } from "@/lib/use-ruangortu-store";

type TabKey = "milestone" | "mpasi";

export function TumbuhWorkspace() {
  const { store, activeChild, hydrated } = useRuangOrtuStore();
  const [tab, setTab] = useState<TabKey>("milestone");
  const [stageOverrideId, setStageOverrideId] = useState<string | null>(null);
  const [domainFilter, setDomainFilter] = useState<"all" | MilestoneDomain>(
    "all"
  );
  const [mpasiBracketOverride, setMpasiBracketOverride] =
    useState<MpasiBracket | null>(null);
  const [menuTagFilter, setMenuTagFilter] = useState<"all" | MenuTag>("all");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const childAge =
    hydrated && activeChild ? calculateChildAge(activeChild.birthDate) : null;

  const recommendedStage = useMemo(
    () =>
      childAge
        ? getMilestoneStageForAge(childAge.totalMonths)
        : MILESTONE_STAGES[3],
    [childAge]
  );

  const currentStage =
    MILESTONE_STAGES.find((s) => s.id === stageOverrideId) ?? recommendedStage;

  const childMilestoneMap = useMemo(
    () => (activeChild ? (store.milestones[activeChild.id] ?? {}) : {}),
    [activeChild, store.milestones]
  );

  const stageDoneCount = currentStage.items.filter(
    (item) => childMilestoneMap[item.id]
  ).length;
  const stagePct = Math.round(
    (stageDoneCount / currentStage.items.length) * 100
  );

  const visibleMilestoneItems = useMemo(() => {
    if (domainFilter === "all") return currentStage.items;
    return currentStage.items.filter((item) => item.domain === domainFilter);
  }, [currentStage, domainFilter]);

  const recommendedMpasiBracket: MpasiBracket = childAge
    ? getMpasiBracketForAge(childAge.totalMonths)
    : "6-8";
  const activeMpasiBracket = mpasiBracketOverride ?? recommendedMpasiBracket;
  const activeBracketInfo =
    MPASI_BRACKETS.find((b) => b.id === activeMpasiBracket) ?? MPASI_BRACKETS[0];

  const visibleMenus = useMemo(() => {
    return MPASI_MENUS.filter((menu) => {
      if (menu.bracket !== activeMpasiBracket) return false;
      if (menuTagFilter !== "all" && !menu.tags.includes(menuTagFilter))
        return false;
      return true;
    });
  }, [activeMpasiBracket, menuTagFilter]);

  return (
    <main className="animate-ro-fade-up mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      {/* Header with Animated Baby & Steaming MPASI Scene */}
      <div className="rounded-[2rem] border-2 border-[#f5e1ad] bg-gradient-to-br from-[#fff8e0] via-white to-[#fff9f4] p-5 sm:p-6">
        <div className="flex flex-col-reverse items-center gap-4 sm:flex-row sm:justify-between">
          <div className="space-y-2 text-center sm:text-left">
            <span className="inline-block rounded-full border border-[#f2dc9b] bg-white px-3 py-0.5 text-xs font-extrabold text-[#9b660d]">
              Stimulasi &amp; Gizi Harian
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#362620]">
              Milestone KPSP &amp; Panduan MPASI
            </h1>
            <p className="max-w-xl text-sm text-[#6d5950]">
              Pantau perkembangan 4 aspek acuan Buku KIA/KPSP dan lihat ide menu
              MPASI lokal terjangkau sesuai usia anak.
            </p>

            <div className="pt-1">
              <div className="inline-flex w-fit rounded-full border-2 border-[#ecd6c7] bg-white p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setTab("milestone")}
                  className={`cursor-pointer rounded-full px-4 py-1.5 font-extrabold transition-colors ${
                    tab === "milestone"
                      ? "bg-[#d4623e] text-white"
                      : "text-[#765f55] hover:text-[#362620]"
                  }`}
                >
                  Milestone KPSP
                </button>
                <button
                  type="button"
                  onClick={() => setTab("mpasi")}
                  className={`cursor-pointer rounded-full px-4 py-1.5 font-extrabold transition-colors ${
                    tab === "mpasi"
                      ? "bg-[#d4623e] text-white"
                      : "text-[#765f55] hover:text-[#362620]"
                  }`}
                >
                  Panduan MPASI
                </button>
              </div>
            </div>
          </div>

          <BabyMpasiScene className="h-32 w-32 sm:h-36 sm:w-36" />
        </div>
      </div>

      {/* Multi-child quick switcher */}
      {hydrated && store.children.length > 1 && (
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
                  setStageOverrideId(null);
                  setMpasiBracketOverride(null);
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

      {tab === "milestone" ? (
        <div className="space-y-5">
          {/* Age Stage Selector */}
          <div className="flex flex-wrap items-center gap-1.5">
            {MILESTONE_STAGES.map((stage) => {
              const selected = stage.id === currentStage.id;
              const isRecommended =
                Boolean(activeChild) && stage.id === recommendedStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setStageOverrideId(stage.id)}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    selected
                      ? "border-[#b85637] bg-[#b85637] text-white"
                      : isRecommended
                        ? "border-[#b85637]/60 bg-[#fdf3ef] text-[#b85637]"
                        : "border-[#d6d3c9] bg-white text-stone-600 hover:border-stone-400 hover:text-stone-900"
                  }`}
                >
                  {stage.shortLabel}
                  {isRecommended && !selected ? " · Usia Anak" : ""}
                </button>
              );
            })}
          </div>

          {/* Stage Overview + Progress */}
          <section className="ro-card p-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-0.5">
                <h2 className="text-base font-semibold text-stone-900">
                  {currentStage.label}
                </h2>
                <p className="text-xs leading-relaxed text-stone-600">
                  {currentStage.summary}
                </p>
              </div>
              {hydrated && activeChild && (
                <span className="shrink-0 text-xs font-semibold text-[#b85637]">
                  {stageDoneCount}/{currentStage.items.length} tercapai (
                  {stagePct}%)
                </span>
              )}
            </div>

            {hydrated && activeChild ? (
              <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-[#f3ebe5]">
                <div
                  className="ro-progress-fill h-full rounded-full bg-[#d4623e] transition-all duration-500"
                  style={{ width: `${stagePct}%` }}
                />
              </div>
            ) : hydrated ? (
              <p className="mt-3 text-xs text-stone-500">
                <Link
                  href="/profil"
                  className="font-medium text-[#b85637] hover:underline"
                >
                  Buat profil anak
                </Link>{" "}
                untuk menyimpan centang checklist milestone secara otomatis di
                perangkat.
              </p>
            ) : null}
          </section>

          {/* Domain Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setDomainFilter("all")}
              className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                domainFilter === "all"
                  ? "border-stone-800 bg-stone-800 text-white"
                  : "border-[#d6d3c9] bg-white text-stone-600 hover:text-stone-900"
              }`}
            >
              Semua Aspek
            </button>
            {(Object.keys(DOMAIN_LABELS) as MilestoneDomain[]).map((domain) => (
              <button
                key={domain}
                type="button"
                onClick={() => setDomainFilter(domain)}
                className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                  domainFilter === domain
                    ? "border-stone-800 bg-stone-800 text-white"
                    : "border-[#d6d3c9] bg-white text-stone-600 hover:text-stone-900"
                }`}
              >
                {DOMAIN_LABELS[domain]}
              </button>
            ))}
          </div>

          {/* Checklist Cards */}
          <div className="space-y-2.5">
            {visibleMilestoneItems.map((item) => {
              const checked = Boolean(childMilestoneMap[item.id]);
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    if (activeChild) toggleMilestoneItem(activeChild.id, item.id);
                  }}
                  className={`ro-card flex items-start gap-3 p-4 transition-colors ${
                    activeChild
                      ? "cursor-pointer hover:border-[#cc6441]"
                      : ""
                  }`}
                >
                  {activeChild && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleMilestoneItem(activeChild.id, item.id);
                      }}
                      aria-pressed={checked}
                      aria-label={`Tandai milestone: ${item.text}`}
                      className={`mt-0.5 flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded border transition-colors ${
                        checked
                          ? "border-[#b85637] bg-[#b85637] text-white"
                          : "border-[#c7c3b8] bg-white"
                      }`}
                    >
                      {checked && (
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2.2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        >
                          <path d="M3.5 8.5l3 3 6-6.5" />
                        </svg>
                      )}
                    </button>
                  )}

                  <div className="space-y-1">
                    <span className="inline-block rounded bg-[#f3f1ea] px-2 py-0.5 text-[11px] font-medium text-stone-700">
                      {DOMAIN_LABELS[item.domain]}
                    </span>
                    <p
                      className={`text-sm leading-relaxed ${
                        checked
                          ? "text-stone-500 line-through"
                          : "text-stone-800"
                      }`}
                    >
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Daily Stimulation & Animated Baby Red Flags */}
          <div className="space-y-4">
            <section className="ro-card p-5">
              <h3 className="text-sm font-extrabold text-[#362620]">
                Ide Stimulasi Harian di Rumah
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#6d5950] sm:text-sm">
                {currentStage.stimulations.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#f4b740]" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>

            <WarningAlertBox title="Tanda Bahaya (Red Flags) — Segera Skrining ke Dokter Anak">
              <ul className="space-y-1.5">
                {currentStage.redFlags.map((flag) => (
                  <li key={flag} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c42f42]" />
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </WarningAlertBox>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Gentle note if active child is still <6 months */}
          {hydrated && activeChild && childAge && childAge.totalMonths < 6 && (
            <div className="rounded-xl border border-[#e5e3dc] bg-white px-4 py-3 text-xs text-stone-600">
              Usia <strong className="text-stone-800">{activeChild.name}</strong>{" "}
              saat ini masih di fase{" "}
              <strong className="text-stone-800">ASI Eksklusif (&lt;6 bulan)</strong>.
              Anda bisa membaca panduan di bawah sebagai persiapan sebelum mulai
              MPASI tepat di usia 6 bulan.
            </div>
          )}

          {/* Age Bracket Selector */}
          <div className="flex flex-wrap items-center gap-2">
            {MPASI_BRACKETS.map((b) => {
              const selected = b.id === activeMpasiBracket;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setMpasiBracketOverride(b.id);
                    setOpenMenuId(null);
                  }}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    selected
                      ? "border-[#b85637] bg-[#b85637] text-white"
                      : "border-[#d6d3c9] bg-white text-stone-600 hover:border-stone-400 hover:text-stone-900"
                  }`}
                >
                  {b.label}
                </button>
              );
            })}
          </div>

          {/* Texture, Portion, Frequency Card */}
          <section className="ro-card p-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-3 text-xs">
              <div className="space-y-1">
                <p className="font-semibold text-stone-900">Tekstur</p>
                <p className="leading-relaxed text-stone-600">
                  {activeBracketInfo.texture}
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-stone-900">Porsi per Makan</p>
                <p className="leading-relaxed text-stone-600">
                  {activeBracketInfo.portion}
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-stone-900">Frekuensi &amp; ASI</p>
                <p className="leading-relaxed text-stone-600">
                  {activeBracketInfo.frequency} {activeBracketInfo.asiNote}
                </p>
              </div>
            </div>

            <div className="border-t border-[#f0eee8] pt-3 text-xs leading-relaxed text-stone-700">
              <span className="font-semibold text-[#b85637]">Kunci Usia {activeBracketInfo.label}:</span>{" "}
              {activeBracketInfo.keyTip}
            </div>
          </section>

          {/* 4 Pillars */}
          <section className="ro-card p-5">
            <h2 className="text-sm font-semibold text-stone-900">
              4 Pilar Menu Lengkap MPASI (Standar IDAI &amp; Kemenkes)
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
              {FOUR_PILLARS_MPASI.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-lg border border-[#f0eee8] bg-[#faf9f5] p-3 space-y-1"
                >
                  <p className="font-semibold text-stone-900">{pillar.title}</p>
                  <p className="leading-relaxed text-stone-600">
                    {pillar.examples}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Local Affordable Menu Ideas */}
          <section className="space-y-3">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-sm font-semibold text-stone-900">
                Ide Menu Lokal &amp; Terjangkau ({activeBracketInfo.label})
              </h2>

              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    "all",
                    "BB Booster",
                    "Tinggi Zat Besi",
                    "Finger Food",
                    "Menu Keluarga",
                  ] as const
                ).map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setMenuTagFilter(tag)}
                    className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                      menuTagFilter === tag
                        ? "border-stone-800 bg-stone-800 text-white"
                        : "border-[#d6d3c9] bg-white text-stone-600 hover:text-stone-900"
                    }`}
                  >
                    {tag === "all" ? "Semua" : tag}
                  </button>
                ))}
              </div>
            </div>

            {visibleMenus.length === 0 ? (
              <div className="rounded-xl border border-[#e5e3dc] bg-white p-5 text-center text-xs text-stone-500">
                Belum ada menu dengan filter tersebut pada kelompok usia ini.
                Pilih &ldquo;Semua&rdquo; untuk melihat seluruh ide menu.
              </div>
            ) : (
              <div className="grid gap-3.5 sm:grid-cols-2">
                {visibleMenus.map((menu) => {
                  const isOpen = openMenuId === menu.id;
                  return (
                    <article
                      key={menu.id}
                      className="ro-card p-5 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-stone-900">
                          {menu.name}
                        </h3>
                        <span className="shrink-0 rounded-full bg-[#f4faf5] px-2 py-0.5 text-[11px] font-medium text-[#1f6b3b]">
                          {menu.estimatedCost}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {menu.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded bg-[#fdf3ef] px-2 py-0.5 text-[11px] font-medium text-[#b85637]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <p className="text-xs leading-relaxed text-stone-600">
                        {menu.nutritionNote}
                      </p>

                      <button
                        type="button"
                        onClick={() => setOpenMenuId(isOpen ? null : menu.id)}
                        className="cursor-pointer text-xs font-medium text-[#b85637] hover:underline"
                      >
                        {isOpen ? "Tutup Resep" : "Lihat Bahan & Cara Buat"}
                      </button>

                      {isOpen && (
                        <div className="space-y-3 border-t border-[#f0eee8] pt-3 text-xs">
                          <div>
                            <p className="font-semibold text-stone-800">
                              Bahan:
                            </p>
                            <ul className="mt-1 list-disc space-y-1 pl-4 text-stone-600">
                              {menu.ingredients.map((ing) => (
                                <li key={ing}>{ing}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="font-semibold text-stone-800">
                              Cara Membuat:
                            </p>
                            <ol className="mt-1 list-decimal space-y-1 pl-4 text-stone-600">
                              {menu.steps.map((step) => (
                                <li key={step}>{step}</li>
                              ))}
                            </ol>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* 7-Day MPASI & Market Shopping List Generator */}
          <section className="ro-card p-5 space-y-3">
            <div className="space-y-0.5">
              <h2 className="text-sm font-extrabold text-[#362620]">
                Generator Rencana MPASI 7 Hari &amp; Daftar Belanja Pasar
              </h2>
              <p className="text-xs text-[#765f55]">
                Centang bahan yang tersedia di rumah untuk menyusun jadwal
                mingguan hemat &amp; salin ke WhatsApp.
              </p>
            </div>
            <MpasiPlannerWidget />
          </section>

          {/* Feeding Rules */}
          <section className="rounded-xl border border-[#e5e3dc] bg-white p-5">
            <h2 className="text-sm font-semibold text-stone-900">
              Aturan Makan (Feeding Rules) untuk Mencegah GTM
            </h2>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-stone-600">
              {FEEDING_RULES.map((rule) => (
                <li key={rule} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b85637]" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}

      <MedicalDisclaimer compact />
    </main>
  );
}
