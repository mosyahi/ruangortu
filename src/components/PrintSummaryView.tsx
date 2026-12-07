"use client";

import Link from "next/link";
import { RuangOrtuLogo } from "@/components/Icons";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";
import { IMMUNIZATION_SCHEDULE } from "@/data/immunizations";
import { getMilestoneStageForAge } from "@/data/milestones";
import {
  calculateAgeInMonthsAt,
  calculateChildAge,
  formatDateId,
  getTodayIso,
} from "@/lib/age";
import { evaluateGrowth, formatZScore } from "@/lib/anthropometry";
import { setActiveChildId } from "@/lib/storage";
import { useRuangOrtuStore } from "@/lib/use-ruangortu-store";

export function PrintSummaryView() {
  const { store, activeChild, hydrated } = useRuangOrtuStore();

  if (!hydrated) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="h-44 rounded-xl border border-[#e5e3dc] bg-white" />
      </main>
    );
  }

  if (!activeChild) {
    return (
      <main className="mx-auto max-w-3xl space-y-4 px-4 py-10 sm:px-6">
        <h1 className="text-xl font-semibold text-stone-900">
          Cetak Ringkasan Buku KIA Anak
        </h1>
        <p className="text-sm text-stone-600">
          Belum ada profil anak yang tersimpan. Buat profil anak terlebih dahulu
          untuk mencetak ringkasan gizi, imunisasi, dan milestone.
        </p>
        <Link
          href="/profil"
          className="inline-flex rounded-lg bg-[#b85637] px-4 py-2 text-sm font-medium text-white hover:bg-[#9a4328]"
        >
          Buat Profil Anak
        </Link>
      </main>
    );
  }

  const todayIso = getTodayIso();
  const age = calculateChildAge(activeChild.birthDate);
  const childRecords = store.growthRecords
    .filter((r) => r.childId === activeChild.id)
    .sort((a, b) => a.date.localeCompare(b.date));
  const latestGrowth = childRecords[childRecords.length - 1] ?? null;
  const latestAgeM = latestGrowth
    ? calculateAgeInMonthsAt(activeChild.birthDate, latestGrowth.date)
    : null;

  const latestEval =
    latestGrowth && latestAgeM !== null && latestAgeM <= 60
      ? evaluateGrowth({
          gender: activeChild.gender,
          ageMonths: latestAgeM,
          weightKg: latestGrowth.weightKg,
          heightCm: latestGrowth.heightCm,
          headCm: latestGrowth.headCm,
        })
      : null;

  const vaccineMap = store.immunizations[activeChild.id] ?? {};
  const doneVaccines = IMMUNIZATION_SCHEDULE.filter(
    (v) => vaccineMap[v.id]?.done
  );
  const pendingGovVaccines = IMMUNIZATION_SCHEDULE.filter(
    (v) => v.program === "pemerintah" && !vaccineMap[v.id]?.done
  );

  const stage = getMilestoneStageForAge(age.totalMonths);
  const milestoneMap = store.milestones[activeChild.id] ?? {};
  const doneMilestones = stage.items.filter((m) => milestoneMap[m.id]);

  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      {/* Screen-only Action Bar */}
      <div className="no-print flex flex-col gap-3 rounded-xl border border-[#e5e3dc] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <Link
            href="/"
            className="text-xs font-medium text-stone-500 hover:text-[#b85637]"
          >
            ← Kembali ke Beranda
          </Link>
          <p className="text-sm font-semibold text-stone-900">
            Ringkasan Siap Cetak / Simpan PDF (Posyandu &amp; Dokter Anak)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {store.children.length > 1 &&
            store.children.map((child) => (
              <button
                key={child.id}
                type="button"
                onClick={() => setActiveChildId(child.id)}
                className={`cursor-pointer rounded-full border px-2.5 py-1 text-xs font-medium ${
                  child.id === activeChild.id
                    ? "border-[#b85637] bg-[#fdf3ef] text-[#b85637]"
                    : "border-[#d6d3c9] bg-white text-stone-600"
                }`}
              >
                {child.name}
              </button>
            ))}

          <button
            type="button"
            onClick={() => window.print()}
            className="cursor-pointer rounded-lg bg-[#b85637] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#9a4328]"
          >
            Cetak / Simpan PDF
          </button>
        </div>
      </div>

      {/* Printable Document Sheet */}
      <article className="space-y-6 rounded-xl border border-[#e5e3dc] bg-white p-6 sm:p-8 print:border-0 print:p-0">
        {/* Document Header */}
        <header className="flex items-start justify-between gap-4 border-b border-[#e5e3dc] pb-4">
          <div className="flex items-center gap-3">
            <RuangOrtuLogo size={36} className="h-9 w-9" />
            <div>
              <h1 className="text-lg font-semibold text-stone-900">
                Ringkasan Tumbuh Kembang Anak — RuangOrtu
              </h1>
              <p className="text-xs text-stone-500">
                Dicetak tanggal {formatDateId(todayIso)} · Acuan Kemenkes RI,
                IDAI &amp; WHO
              </p>
            </div>
          </div>
        </header>

        {/* Child Identity */}
        <section className="print-break-avoid space-y-2">
          <h2 className="text-xs font-semibold tracking-wide text-[#b85637] uppercase">
            1. Identitas Anak
          </h2>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 rounded-lg border border-[#f0eee8] bg-[#faf9f5] p-4 text-xs sm:grid-cols-3">
            <div>
              <dt className="text-stone-500">Nama Panggilan</dt>
              <dd className="font-semibold text-stone-900">{activeChild.name}</dd>
            </div>
            <div>
              <dt className="text-stone-500">Jenis Kelamin</dt>
              <dd className="font-semibold text-stone-900">
                {activeChild.gender === "L" ? "Laki-laki" : "Perempuan"}
              </dd>
            </div>
            <div>
              <dt className="text-stone-500">Tanggal Lahir / Usia</dt>
              <dd className="font-semibold text-stone-900">
                {formatDateId(activeChild.birthDate)} ({age.label})
              </dd>
            </div>
            <div>
              <dt className="text-stone-500">Berat Lahir</dt>
              <dd className="font-medium text-stone-800">
                {activeChild.birthWeightKg ? `${activeChild.birthWeightKg} kg` : "-"}
              </dd>
            </div>
            <div>
              <dt className="text-stone-500">Panjang Lahir</dt>
              <dd className="font-medium text-stone-800">
                {activeChild.birthHeightCm ? `${activeChild.birthHeightCm} cm` : "-"}
              </dd>
            </div>
            <div>
              <dt className="text-stone-500">Lingkar Kepala Lahir</dt>
              <dd className="font-medium text-stone-800">
                {activeChild.birthHeadCm ? `${activeChild.birthHeadCm} cm` : "-"}
              </dd>
            </div>
          </dl>
          {activeChild.notes && (
            <p className="text-xs text-stone-600">
              <span className="font-medium text-stone-800">Catatan:</span>{" "}
              {activeChild.notes}
            </p>
          )}
        </section>

        {/* Growth & Z-Score Summary */}
        <section className="print-break-avoid space-y-3">
          <h2 className="text-xs font-semibold tracking-wide text-[#b85637] uppercase">
            2. Riwayat Pengukuran &amp; Status Gizi (Z-Score)
          </h2>

          {latestEval && latestGrowth && (
            <div className="grid grid-cols-2 gap-2.5 text-xs sm:grid-cols-4">
              {[latestEval.bbu, latestEval.pbu, latestEval.bbpb, latestEval.lku]
                .filter((x) => x !== null)
                .map((item) => (
                  <div
                    key={item.code}
                    className="rounded-lg border border-[#e5e3dc] p-2.5"
                  >
                    <p className="text-[11px] text-stone-500">
                      {item.shortLabel}
                    </p>
                    <p className="font-semibold text-stone-900">
                      {formatZScore(item.zScore)}
                    </p>
                    <p className="mt-0.5 text-[11px] text-stone-600">
                      {item.category}
                    </p>
                  </div>
                ))}
            </div>
          )}

          {childRecords.length === 0 ? (
            <p className="text-xs text-stone-500">
              Belum ada catatan timbangan bulanan yang tersimpan.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#e5e3dc] text-stone-500">
                    <th className="py-2 pr-3 font-medium">Tanggal</th>
                    <th className="py-2 pr-3 font-medium">Usia</th>
                    <th className="py-2 pr-3 font-medium">BB (kg)</th>
                    <th className="py-2 pr-3 font-medium">PB/TB (cm)</th>
                    <th className="py-2 pr-3 font-medium">LK (cm)</th>
                    <th className="py-2 font-medium">Catatan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0eee8] text-stone-800">
                  {childRecords.map((rec) => {
                    const m = calculateAgeInMonthsAt(
                      activeChild.birthDate,
                      rec.date
                    );
                    return (
                      <tr key={rec.id}>
                        <td className="py-2 pr-3">{formatDateId(rec.date)}</td>
                        <td className="py-2 pr-3">{m !== null ? `${m} bln` : "-"}</td>
                        <td className="py-2 pr-3 font-medium">{rec.weightKg}</td>
                        <td className="py-2 pr-3">{rec.heightCm ?? "-"}</td>
                        <td className="py-2 pr-3">{rec.headCm ?? "-"}</td>
                        <td className="py-2 text-stone-500">{rec.note ?? "-"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Immunization Summary */}
        <section className="print-break-avoid space-y-2.5">
          <h2 className="text-xs font-semibold tracking-wide text-[#b85637] uppercase">
            3. Ringkasan Imunisasi ({doneVaccines.length} Tercatat Selesai)
          </h2>

          {doneVaccines.length === 0 ? (
            <p className="text-xs text-stone-500">
              Belum ada imunisasi yang ditandai selesai.
            </p>
          ) : (
            <ul className="divide-y divide-[#f0eee8] rounded-lg border border-[#e5e3dc] text-xs">
              {doneVaccines.map((v) => {
                const rec = vaccineMap[v.id];
                return (
                  <li key={v.id} className="px-3 py-2">
                    <span className="font-semibold text-stone-900">
                      {v.shortName}
                    </span>{" "}
                    <span className="text-stone-500">({v.ageLabel})</span>
                    {rec?.date ? ` · ${formatDateId(rec.date)}` : ""}
                    {rec?.location ? ` · ${rec.location}` : ""}
                    {rec?.kipiNote ? (
                      <span className="block text-stone-500">
                        KIPI: {rec.kipiNote}
                      </span>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          )}

          {pendingGovVaccines.length > 0 && (
            <p className="text-xs text-stone-600">
              <span className="font-medium text-stone-800">
                Vaksin Program Pemerintah berikutnya:
              </span>{" "}
              {pendingGovVaccines
                .slice(0, 4)
                .map((v) => `${v.shortName} (${v.ageLabel})`)
                .join(", ")}
            </p>
          )}
        </section>

        {/* Milestone Summary */}
        <section className="print-break-avoid space-y-2">
          <h2 className="text-xs font-semibold tracking-wide text-[#b85637] uppercase">
            4. Milestone KPSP — {stage.label} ({doneMilestones.length}/
            {stage.items.length} Tercapai)
          </h2>
          <ul className="space-y-1 text-xs text-stone-700">
            {stage.items.map((item) => {
              const checked = Boolean(milestoneMap[item.id]);
              return (
                <li key={item.id} className="flex items-start gap-2">
                  <span className="font-mono text-stone-500">
                    [{checked ? "x" : " "}]
                  </span>
                  <span>{item.text}</span>
                </li>
              );
            })}
          </ul>
        </section>

        <MedicalDisclaimer compact />
      </article>
    </main>
  );
}
