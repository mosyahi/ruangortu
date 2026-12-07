"use client";

import { useState, useSyncExternalStore } from "react";
import { getTodayIso } from "@/lib/age";
import type { ChildProfile, ChildProfileInput, Gender } from "@/types/child";

const emptySubscribe = () => () => {};

interface ChildProfileFormProps {
  initial?: ChildProfile | null;
  submitLabel?: string;
  onSubmit: (input: ChildProfileInput) => void;
  onCancel?: () => void;
}

export function ChildProfileForm({
  initial,
  submitLabel = "Simpan Profil Anak",
  onSubmit,
  onCancel,
}: ChildProfileFormProps) {
  const [name, setName] = useState(initial?.name ?? "");
  const [birthDate, setBirthDate] = useState(initial?.birthDate ?? "");
  const [gender, setGender] = useState<Gender>(initial?.gender ?? "L");
  const [birthWeight, setBirthWeight] = useState(
    initial?.birthWeightKg ? String(initial.birthWeightKg) : ""
  );
  const [birthHeight, setBirthHeight] = useState(
    initial?.birthHeightCm ? String(initial.birthHeightCm) : ""
  );
  const [birthHead, setBirthHead] = useState(
    initial?.birthHeadCm ? String(initial.birthHeadCm) : ""
  );
  const [notes, setNotes] = useState(initial?.notes ?? "");
  const [error, setError] = useState<string | null>(null);

  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const todayIso = hydrated ? getTodayIso() : "";

  function parseOptionalPositive(value: string): number | undefined {
    const trimmed = value.trim().replace(",", ".");
    if (!trimmed) return undefined;
    const num = Number(trimmed);
    return Number.isFinite(num) && num > 0 ? num : undefined;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) {
      setError("Nama panggilan anak wajib diisi.");
      return;
    }
    if (!birthDate) {
      setError("Tanggal lahir anak wajib diisi.");
      return;
    }
    if (birthDate > todayIso) {
      setError("Tanggal lahir tidak boleh melebihi hari ini.");
      return;
    }

    const w = parseOptionalPositive(birthWeight);
    const h = parseOptionalPositive(birthHeight);
    const hc = parseOptionalPositive(birthHead);

    if (w !== undefined && (w < 0.5 || w > 8)) {
      setError("Berat lahir sebaiknya di antara 0,5 – 8 kg.");
      return;
    }
    if (h !== undefined && (h < 25 || h > 70)) {
      setError("Panjang lahir sebaiknya di antara 25 – 70 cm.");
      return;
    }
    if (hc !== undefined && (hc < 20 || hc > 50)) {
      setError("Lingkar kepala lahir sebaiknya di antara 20 – 50 cm.");
      return;
    }

    setError(null);
    onSubmit({
      name: cleanName,
      birthDate,
      gender,
      birthWeightKg: w,
      birthHeightCm: h,
      birthHeadCm: hc,
      notes: notes.trim() || undefined,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <p
          role="alert"
          className="rounded-lg border border-[#f3d1ce] bg-[#fef3f2] px-3 py-2 text-xs font-medium text-[#b42318]"
        >
          {error}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5 text-sm">
          <span className="font-medium text-stone-800">
            Nama Panggilan Anak <span className="text-[#b85637]">*</span>
          </span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Misal: Arka atau Nadia"
            maxLength={40}
            className="w-full rounded-lg border border-[#d6d3c9] bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#b85637] focus:outline-none"
          />
        </label>

        <label className="block space-y-1.5 text-sm">
          <span className="font-medium text-stone-800">
            Tanggal Lahir <span className="text-[#b85637]">*</span>
          </span>
          <input
            type="date"
            value={birthDate}
            max={todayIso}
            onChange={(e) => setBirthDate(e.target.value)}
            className="w-full rounded-lg border border-[#d6d3c9] bg-white px-3 py-2 text-sm text-stone-900 focus:border-[#b85637] focus:outline-none"
          />
        </label>
      </div>

      <fieldset className="space-y-1.5">
        <legend className="text-sm font-medium text-stone-800">
          Jenis Kelamin <span className="text-[#b85637]">*</span>
        </legend>
        <div className="grid grid-cols-2 gap-2.5 sm:max-w-xs">
          {(
            [
              ["L", "Laki-laki"],
              ["P", "Perempuan"],
            ] as const
          ).map(([val, label]) => {
            const active = gender === val;
            return (
              <button
                key={val}
                type="button"
                onClick={() => setGender(val)}
                className={`cursor-pointer rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "border-[#b85637] bg-[#fdf3ef] text-[#b85637]"
                    : "border-[#d6d3c9] bg-white text-stone-600 hover:border-stone-400 hover:text-stone-900"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block space-y-1.5 text-sm">
          <span className="font-medium text-stone-700">
            Berat Lahir <span className="text-xs font-normal text-stone-400">(kg, opsional)</span>
          </span>
          <input
            type="number"
            inputMode="decimal"
            step="0.01"
            min="0.5"
            max="8"
            value={birthWeight}
            onChange={(e) => setBirthWeight(e.target.value)}
            placeholder="3.2"
            className="w-full rounded-lg border border-[#d6d3c9] bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#b85637] focus:outline-none"
          />
        </label>

        <label className="block space-y-1.5 text-sm">
          <span className="font-medium text-stone-700">
            Panjang Lahir <span className="text-xs font-normal text-stone-400">(cm, opsional)</span>
          </span>
          <input
            type="number"
            inputMode="decimal"
            step="0.1"
            min="25"
            max="70"
            value={birthHeight}
            onChange={(e) => setBirthHeight(e.target.value)}
            placeholder="49"
            className="w-full rounded-lg border border-[#d6d3c9] bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#b85637] focus:outline-none"
          />
        </label>

        <label className="block space-y-1.5 text-sm">
          <span className="font-medium text-stone-700">
            Lingkar Kepala <span className="text-xs font-normal text-stone-400">(cm, opsional)</span>
          </span>
          <input
            type="number"
            inputMode="decimal"
            step="0.1"
            min="20"
            max="50"
            value={birthHead}
            onChange={(e) => setBirthHead(e.target.value)}
            placeholder="34"
            className="w-full rounded-lg border border-[#d6d3c9] bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#b85637] focus:outline-none"
          />
        </label>
      </div>

      <label className="block space-y-1.5 text-sm">
        <span className="font-medium text-stone-700">
          Catatan Singkat <span className="text-xs font-normal text-stone-400">(opsional)</span>
        </span>
        <input
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Misal: riwayat alergi susu sapi atau lahir di usia 38 minggu"
          maxLength={140}
          className="w-full rounded-lg border border-[#d6d3c9] bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#b85637] focus:outline-none"
        />
      </label>

      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-[#b85637] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#9a4328]"
        >
          {submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-lg border border-[#d6d3c9] bg-white px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-900"
          >
            Batal
          </button>
        )}
      </div>
    </form>
  );
}
