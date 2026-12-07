"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BabyAlertScene, BabyShieldScene } from "@/components/AnimatedScenes";
import { DownloadIcon } from "@/components/Icons";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";
import {
  CATCH_UP_PRINCIPLES,
  IMMUNIZATION_SCHEDULE,
  type VaccineScheduleItem,
} from "@/data/immunizations";
import { calculateChildAge, formatDateId, getTodayIso } from "@/lib/age";
import { addMonthsToIso, buildVaccineIcs, downloadIcsFile } from "@/lib/ics";
import { saveImmunizationRecord, setActiveChildId } from "@/lib/storage";
import { useRuangOrtuStore } from "@/lib/use-ruangortu-store";
import type { ImmunizationRecord } from "@/types/child";

type FilterType = "all" | "pemerintah" | "idai" | "pending";
type VaccineStatus = "done" | "due-soon" | "catch-up" | "upcoming" | "reference";

function getVaccineStatus(params: {
  done: boolean;
  childAgeMonths: number | null;
  recommendedMonth: number;
}): VaccineStatus {
  if (params.done) return "done";
  if (params.childAgeMonths === null) return "reference";
  if (params.childAgeMonths > params.recommendedMonth + 1) return "catch-up";
  if (params.childAgeMonths >= params.recommendedMonth - 1) return "due-soon";
  return "upcoming";
}

const STATUS_BADGE: Record<
  Exclude<VaccineStatus, "reference">,
  { label: string; className: string }
> = {
  done: {
    label: "Selesai",
    className: "border-[#dce8de] bg-[#f4faf5] text-[#1f6b3b]",
  },
  "due-soon": {
    label: "Jadwal Dekat",
    className: "border-[#f2dfc0] bg-[#fef9ee] text-[#9a5b13]",
  },
  "catch-up": {
    label: "Perlu Kejar",
    className: "border-[#f3d1ce] bg-[#fef3f2] text-[#b42318]",
  },
  upcoming: {
    label: "Akan Datang",
    className: "border-[#e5e3dc] bg-[#faf9f5] text-stone-600",
  },
};

function VaccineNoteEditor({
  childId,
  vaccineId,
  record,
  todayIso,
  onSaved,
}: {
  childId: string;
  vaccineId: string;
  record: ImmunizationRecord | undefined;
  todayIso: string;
  onSaved: () => void;
}) {
  const [date, setDate] = useState(record?.date ?? "");
  const [location, setLocation] = useState(record?.location ?? "");
  const [kipiNote, setKipiNote] = useState(record?.kipiNote ?? "");

  function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveImmunizationRecord(childId, vaccineId, {
      done: record?.done ?? true,
      date: date || undefined,
      location: location.trim() || undefined,
      kipiNote: kipiNote.trim() || undefined,
    });
    onSaved();
  }

  return (
    <form
      onSubmit={handleSave}
      className="space-y-3 rounded-lg border border-[#e5e3dc] bg-[#faf9f5] p-3.5"
    >
      <p className="text-xs font-semibold text-stone-800">
        Catatan Pelaksanaan &amp; Reaksi KIPI
      </p>
      <div className="grid gap-2.5 sm:grid-cols-2">
        <label className="block space-y-1 text-xs">
          <span className="text-stone-600">Tanggal Suntik</span>
          <input
            type="date"
            value={date}
            max={todayIso || undefined}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-md border border-[#d6d3c9] bg-white px-2.5 py-1.5 text-xs text-stone-900 focus:border-[#b85637] focus:outline-none"
          />
        </label>
        <label className="block space-y-1 text-xs">
          <span className="text-stone-600">Lokasi (Posyandu / Klinik)</span>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Misal: Posyandu Melati"
            maxLength={60}
            className="w-full rounded-md border border-[#d6d3c9] bg-white px-2.5 py-1.5 text-xs text-stone-900 placeholder:text-stone-400 focus:border-[#b85637] focus:outline-none"
          />
        </label>
      </div>
      <label className="block space-y-1 text-xs">
        <span className="text-stone-600">Catatan Reaksi Pasca-Suntik (KIPI)</span>
        <input
          type="text"
          value={kipiNote}
          onChange={(e) => setKipiNote(e.target.value)}
          placeholder="Misal: Demam ringan 37,8°C malam hari, membaik keesokan pagi"
          maxLength={140}
          className="w-full rounded-md border border-[#d6d3c9] bg-white px-2.5 py-1.5 text-xs text-stone-900 placeholder:text-stone-400 focus:border-[#b85637] focus:outline-none"
        />
      </label>
      <button
        type="submit"
        className="cursor-pointer rounded-md bg-[#b85637] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#9a4328]"
      >
        Simpan Catatan
      </button>
    </form>
  );
}

export function ImmunizationWorkspace() {
  const { store, activeChild, hydrated } = useRuangOrtuStore();
  const [filter, setFilter] = useState<FilterType>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const todayIso = hydrated ? getTodayIso() : "";
  const childAge =
    hydrated && activeChild ? calculateChildAge(activeChild.birthDate) : null;
  const childRecords = useMemo(
    () => (activeChild ? (store.immunizations[activeChild.id] ?? {}) : {}),
    [activeChild, store.immunizations]
  );

  const stats = useMemo(() => {
    const govItems = IMMUNIZATION_SCHEDULE.filter(
      (v) => v.program === "pemerintah"
    );
    const govDone = govItems.filter((v) => childRecords[v.id]?.done).length;
    const totalDone = IMMUNIZATION_SCHEDULE.filter(
      (v) => childRecords[v.id]?.done
    ).length;
    const catchUpCount =
      childAge !== null
        ? govItems.filter(
            (v) =>
              !childRecords[v.id]?.done &&
              childAge.totalMonths > v.recommendedMonth + 1
          ).length
        : 0;
    return {
      govTotal: govItems.length,
      govDone,
      total: IMMUNIZATION_SCHEDULE.length,
      totalDone,
      catchUpCount,
      govPct: Math.round((govDone / govItems.length) * 100),
    };
  }, [childRecords, childAge]);

  const filteredVaccines = useMemo(() => {
    return IMMUNIZATION_SCHEDULE.filter((v) => {
      if (filter === "pemerintah") return v.program === "pemerintah";
      if (filter === "idai") return v.program === "idai";
      if (filter === "pending") return !childRecords[v.id]?.done;
      return true;
    });
  }, [filter, childRecords]);

  function handleToggleDone(vaccine: VaccineScheduleItem) {
    if (!activeChild) return;
    const current = childRecords[vaccine.id];
    const nextDone = !current?.done;
    saveImmunizationRecord(activeChild.id, vaccine.id, {
      done: nextDone,
      date: nextDone ? current?.date || todayIso : current?.date,
    });
  }

  function handleExportBatchIcs() {
    if (!activeChild) return;
    const pending = IMMUNIZATION_SCHEDULE.filter(
      (v) => !childRecords[v.id]?.done
    );
    if (pending.length === 0) {
      setNotice("Semua jadwal imunisasi pada daftar sudah ditandai selesai.");
      return;
    }
    const content = buildVaccineIcs({
      childName: activeChild.name,
      birthDateIso: activeChild.birthDate,
      vaccines: pending,
    });
    const safeName = activeChild.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    downloadIcsFile(`jadwal-imunisasi-${safeName}.ics`, content);
    setNotice(
      `File kalender (${pending.length} jadwal) berhasil diunduh. Buka file .ics untuk menambahkan ke Google/Apple Calendar.`
    );
  }

  function handleExportSingleIcs(vaccine: VaccineScheduleItem) {
    if (!activeChild) return;
    const content = buildVaccineIcs({
      childName: activeChild.name,
      birthDateIso: activeChild.birthDate,
      vaccines: [vaccine],
    });
    downloadIcsFile(`imunisasi-${vaccine.id}.ics`, content);
    setNotice(`Pengingat kalender untuk ${vaccine.shortName} berhasil diunduh.`);
  }

  return (
    <main className="animate-ro-fade-up mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      {/* Page Header with Animated Shield Baby Scene */}
      <div className="rounded-[2rem] border-2 border-[#d3e6fa] bg-gradient-to-br from-[#eef6ff] via-white to-[#fff9f4] p-5 sm:p-6">
        <div className="flex flex-col-reverse items-center gap-4 sm:flex-row sm:justify-between">
          <div className="space-y-2 text-center sm:text-left">
            <span className="inline-block rounded-full border border-[#cde1f5] bg-white px-3 py-0.5 text-xs font-extrabold text-[#246da8]">
              Perlindungan Vaksin Anak
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#362620]">
              Jadwal &amp; Tracker Imunisasi
            </h1>
            <p className="max-w-xl text-sm text-[#6d5950]">
              Acuan Program Pemerintah (gratis di Posyandu/Puskesmas) dan
              rekomendasi tambahan IDAI untuk usia 0–5 tahun.
            </p>

            {hydrated && activeChild && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleExportBatchIcs}
                  className="ro-btn-primary inline-flex w-fit cursor-pointer items-center gap-1.5 px-4 py-2 text-xs font-extrabold"
                >
                  <DownloadIcon className="h-3.5 w-3.5" />
                  <span>Export Pengingat (.ics)</span>
                </button>
              </div>
            )}
          </div>

          <BabyShieldScene className="h-32 w-32 sm:h-36 sm:w-36" />
        </div>
      </div>

      {/* Multi-child switcher */}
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
                  setExpandedId(null);
                  setNotice(null);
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

      {/* Status Notice */}
      {notice && (
        <p
          role="status"
          className="rounded-xl border border-[#dce8de] bg-[#f4faf5] px-4 py-2.5 text-xs font-medium text-[#1f6b3b]"
        >
          {notice}
        </p>
      )}

      {/* Progress Card (when child active) OR Prompt (when no child) */}
      {hydrated && activeChild && childAge ? (
        <section className="ro-card p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-stone-900">
                Progress Imunisasi {activeChild.name} · Usia {childAge.label}
              </p>
              <p className="text-xs text-stone-500">
                Program Pemerintah (Posyandu):{" "}
                <strong className="text-stone-800">
                  {stats.govDone}/{stats.govTotal} selesai
                </strong>{" "}
                · Total tercatat:{" "}
                <strong className="text-stone-800">
                  {stats.totalDone}/{stats.total}
                </strong>
                {stats.catchUpCount > 0 ? (
                  <>
                    {" "}
                    ·{" "}
                    <span className="font-medium text-[#b42318]">
                      {stats.catchUpCount} jadwal pemerintah perlu dikejar
                    </span>
                  </>
                ) : null}
              </p>
            </div>
            <span className="text-sm font-semibold text-[#b85637]">
              {stats.govPct}% Wajib
            </span>
          </div>

          <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-[#f3ebe5]">
            <div
              className="ro-progress-fill h-full rounded-full bg-[#2b82c9] transition-all duration-500"
              style={{ width: `${stats.govPct}%` }}
            />
          </div>
        </section>
      ) : hydrated ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e5e3dc] bg-white px-4 py-3 text-xs text-stone-600">
          <p>
            Anda sedang melihat jadwal referensi lengkap. Buat profil anak untuk
            menghitung tanggal otomatis, centang riwayat, mencatat KIPI, dan
            export kalender <code className="font-mono">.ics</code>.
          </p>
          <Link
            href="/profil"
            className="shrink-0 font-medium text-[#b85637] hover:underline"
          >
            Buat Profil Anak →
          </Link>
        </div>
      ) : null}

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            ["all", `Semua (${IMMUNIZATION_SCHEDULE.length})`],
            ["pemerintah", "Gratis Pemerintah (Posyandu)"],
            ["idai", "Tambahan IDAI"],
            ...(activeChild ? ([["pending", "Belum Selesai"]] as const) : []),
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              filter === key
                ? "border-[#b85637] bg-[#b85637] text-white"
                : "border-[#d6d3c9] bg-white text-stone-600 hover:border-stone-400 hover:text-stone-900"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Vaccine Timeline List */}
      <section className="space-y-3" aria-label="Daftar jadwal imunisasi">
        {filteredVaccines.length === 0 ? (
          <div className="rounded-xl border border-[#e5e3dc] bg-white p-6 text-center text-sm text-stone-500">
            Semua imunisasi pada filter ini sudah ditandai selesai.
          </div>
        ) : (
          filteredVaccines.map((vaccine) => {
            const record = childRecords[vaccine.id];
            const isDone = Boolean(record?.done);
            const status = getVaccineStatus({
              done: isDone,
              childAgeMonths: childAge ? childAge.totalMonths : null,
              recommendedMonth: vaccine.recommendedMonth,
            });
            const dueIso =
              hydrated && activeChild
                ? addMonthsToIso(
                    activeChild.birthDate,
                    vaccine.recommendedMonth
                  )
                : null;
            const isExpanded = expandedId === vaccine.id;

            return (
              <article
                key={vaccine.id}
                className="ro-card p-4 sm:p-5"
              >
                <div className="flex items-start gap-3">
                  {activeChild && (
                    <button
                      type="button"
                      onClick={() => handleToggleDone(vaccine)}
                      aria-label={
                        isDone
                          ? `Batalkan tanda selesai ${vaccine.name}`
                          : `Tandai selesai ${vaccine.name}`
                      }
                      aria-pressed={isDone}
                      className={`mt-0.5 flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded border transition-colors ${
                        isDone
                          ? "border-[#b85637] bg-[#b85637] text-white"
                          : "border-[#c7c3b8] bg-white hover:border-[#b85637]"
                      }`}
                    >
                      {isDone && (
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

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2
                        className={`text-sm font-semibold ${
                          isDone
                            ? "text-stone-500 line-through"
                            : "text-stone-900"
                        }`}
                      >
                        {vaccine.name}
                      </h2>

                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          vaccine.program === "pemerintah"
                            ? "bg-[#f4faf5] text-[#1f6b3b]"
                            : "bg-[#f3f1ea] text-stone-700"
                        }`}
                      >
                        {vaccine.program === "pemerintah"
                          ? "Gratis Pemerintah"
                          : "Tambahan IDAI"}
                      </span>

                      {status !== "reference" && (
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${STATUS_BADGE[status].className}`}
                        >
                          {STATUS_BADGE[status].label}
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-stone-600">
                      <span className="font-medium text-stone-800">
                        {vaccine.ageLabel}
                      </span>
                      {dueIso && !isDone && (
                        <>
                          {" "}
                          · Target:{" "}
                          <span className="font-medium text-stone-800">
                            {formatDateId(dueIso)}
                          </span>
                        </>
                      )}
                      {isDone && record?.date && (
                        <> · Diberikan: {formatDateId(record.date)}</>
                      )}
                      {record?.location && <> · {record.location}</>}
                    </p>

                    <p className="text-xs leading-relaxed text-stone-500">
                      Melindungi dari: {vaccine.protectsAgainst}
                    </p>

                    {record?.kipiNote && (
                      <p className="text-xs text-stone-600">
                        <span className="font-medium text-stone-800">
                          Catatan KIPI:
                        </span>{" "}
                        {record.kipiNote}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : vaccine.id)
                        }
                        className="cursor-pointer font-medium text-[#b85637] hover:underline"
                      >
                        {isExpanded
                          ? "Tutup Detail"
                          : activeChild
                            ? "Detail, KIPI & Catatan"
                            : "Lihat Manfaat & Panduan Kejar"}
                      </button>

                      {activeChild && !isDone && (
                        <button
                          type="button"
                          onClick={() => handleExportSingleIcs(vaccine)}
                          className="cursor-pointer text-stone-600 hover:text-stone-900 hover:underline"
                        >
                          + Pengingat .ics
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-4 space-y-3 border-t border-[#f0eee8] pt-4 text-xs">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="space-y-1">
                        <p className="font-semibold text-stone-800">Manfaat</p>
                        <p className="leading-relaxed text-stone-600">
                          {vaccine.benefit}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="font-semibold text-stone-800">
                          Panduan Imunisasi Kejar (Catch-Up)
                        </p>
                        <p className="leading-relaxed text-stone-600">
                          {vaccine.catchUpNote}
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-lg border border-[#e5e3dc] bg-[#faf9f5] p-3">
                        <p className="font-semibold text-stone-800">
                          Reaksi Wajar (KIPI Ringan)
                        </p>
                        <p className="mt-1 leading-relaxed text-stone-600">
                          {vaccine.normalKipi}
                        </p>
                      </div>
                      <div className="flex items-start gap-3 rounded-2xl border-2 border-[#f7cad1] bg-[#fff0f2] p-3.5">
                        <BabyAlertScene compact className="h-16 w-16 shrink-0" />
                        <div>
                          <p className="font-extrabold text-[#c42f42]">
                            Tanda Bahaya (Segera ke Dokter/IGD)
                          </p>
                          <p className="mt-1 leading-relaxed text-[#5c3a3f]">
                            {vaccine.warningKipi}
                          </p>
                        </div>
                      </div>
                    </div>

                    {activeChild && (
                      <VaccineNoteEditor
                        key={`${activeChild.id}-${vaccine.id}-${record?.date ?? ""}-${record?.location ?? ""}-${record?.kipiNote ?? ""}`}
                        childId={activeChild.id}
                        vaccineId={vaccine.id}
                        record={record}
                        todayIso={todayIso}
                        onSaved={() =>
                          setNotice(
                            `Catatan imunisasi ${vaccine.shortName} berhasil disimpan.`
                          )
                        }
                      />
                    )}
                  </div>
                )}
              </article>
            );
          })
        )}
      </section>

      {/* Catch-up guide */}
      <section className="ro-card p-5">
        <h2 className="text-sm font-semibold text-stone-900">
          Prinsip Imunisasi Kejar (Jika Ada Jadwal Terlewat)
        </h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-3">
          {CATCH_UP_PRINCIPLES.map((item) => (
            <div key={item.title} className="space-y-1 text-xs">
              <p className="font-semibold text-stone-800">{item.title}</p>
              <p className="leading-relaxed text-stone-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <MedicalDisclaimer compact />
    </main>
  );
}
