"use client";

import { useRef, useState } from "react";
import { DownloadIcon, LockIcon, UploadIcon } from "@/components/Icons";
import { getTodayIso } from "@/lib/age";
import { exportStoreToJson, importStoreFromJson } from "@/lib/storage";

interface BackupControlsProps {
  hasData: boolean;
  compact?: boolean;
}

export function BackupControls({
  hasData,
  compact = false,
}: BackupControlsProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [feedback, setFeedback] = useState<{
    type: "ok" | "error";
    text: string;
  } | null>(null);

  function handleExport() {
    const json = exportStoreToJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ruangortu-backup-${getTodayIso()}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setFeedback({
      type: "ok",
      text: "File backup JSON berhasil diunduh ke perangkat Anda.",
    });
  }

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    try {
      const text = await file.text();
      const result = importStoreFromJson(text);
      if (result.ok) {
        setFeedback({
          type: "ok",
          text: `Backup berhasil dipulihkan (${result.childCount} profil anak).`,
        });
      } else {
        setFeedback({ type: "error", text: result.error });
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Gagal membaca file. Silakan coba lagi.",
      });
    }
  }

  return (
    <div
      className={`rounded-xl border border-[#e5e3dc] bg-white ${
        compact ? "p-4" : "p-5"
      }`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5">
          <LockIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#b85637]" />
          <div className="space-y-0.5">
            <p className="text-sm font-medium text-stone-900">
              Data 100% Privat di Perangkat Ini
            </p>
            <p className="text-xs leading-relaxed text-stone-500">
              Semua catatan tersimpan lokal di browser tanpa server. Unduh
              backup JSON secara berkala agar aman saat ganti HP.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleExport}
            disabled={!hasData}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#d6d3c9] bg-[#faf9f5] px-3 py-1.5 text-xs font-medium text-stone-800 transition-colors hover:border-stone-400 hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <DownloadIcon className="h-3.5 w-3.5" />
            <span>Export JSON</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#d6d3c9] bg-white px-3 py-1.5 text-xs font-medium text-stone-800 transition-colors hover:border-[#b85637] hover:text-[#b85637]"
          >
            <UploadIcon className="h-3.5 w-3.5" />
            <span>Import JSON</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>

      {feedback && (
        <p
          role="status"
          className={`mt-3 rounded-lg px-3 py-2 text-xs font-medium ${
            feedback.type === "ok"
              ? "border border-[#dce8de] bg-[#f4faf5] text-[#1f6b3b]"
              : "border border-[#f3d1ce] bg-[#fef3f2] text-[#b42318]"
          }`}
        >
          {feedback.text}
        </p>
      )}
    </div>
  );
}
