"use client";

import { useState } from "react";
import { DoseCalculatorWidget } from "@/components/DoseCalculatorWidget";
import { MpasiPlannerWidget } from "@/components/MpasiPlannerWidget";
import { SymptomTriageWidget } from "@/components/SymptomTriageWidget";

type ToolTab = "dose" | "triage" | "mpasi";

const TABS: readonly {
  id: ToolTab;
  label: string;
  hint: string;
  activeClass: string;
}[] = [
  {
    id: "dose",
    label: "Takaran Obat & Oralit",
    hint: "Geser BB → lihat takaran ml di spuit",
    activeClass: "border-[#d4623e] bg-[#d4623e] text-white",
  },
  {
    id: "triage",
    label: "Cek Gejala 30 Detik",
    hint: "Pantau rumah, dokter, atau IGD?",
    activeClass: "border-[#c42f42] bg-[#c42f42] text-white",
  },
  {
    id: "mpasi",
    label: "Jadwal MPASI 7 Hari",
    hint: "Acak menu + daftar belanja WA",
    activeClass: "border-[#227a57] bg-[#227a57] text-white",
  },
];

export function InstantToolsHub({
  initialTab = "dose",
}: {
  initialTab?: ToolTab;
}) {
  const [activeTab, setActiveTab] = useState<ToolTab>(initialTab);

  return (
    <section
      id="alat-pintar"
      aria-label="Alat Pintar Interaktif RuangOrtu"
      className="ro-card scroll-mt-24 overflow-hidden p-5 sm:p-6"
    >
      <div className="space-y-1">
        <span className="inline-block rounded-full bg-[#ffede2] px-3 py-0.5 text-[11px] font-extrabold text-[#d4623e]">
          Langsung Coba Tanpa Login
        </span>
        <h2 className="text-lg font-extrabold tracking-tight text-[#362620] sm:text-xl">
          Alat Pintar Orang Tua (Interaktif)
        </h2>
        <p className="text-xs text-[#765f55] sm:text-sm">
          Hitung takaran parasetamol berdasarkan berat badan secara visual, cek
          gejala anak dalam 30 detik, atau buat jadwal MPASI &amp; daftar
          belanja 7 hari.
        </p>
      </div>

      {/* 3 Tactile Tool Tabs */}
      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {TABS.map((t) => {
          const selected = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`cursor-pointer rounded-2xl border-2 px-4 py-3 text-left transition-all ${
                selected
                  ? `${t.activeClass} shadow-xs`
                  : "border-[#f0dfd2] bg-[#fffaf6] text-[#4f3a31] hover:border-[#d4623e]/60"
              }`}
            >
              <p className="text-xs font-extrabold sm:text-sm">{t.label}</p>
              <p
                className={`mt-0.5 text-[11px] ${
                  selected ? "text-white/90" : "text-[#8c756b]"
                }`}
              >
                {t.hint}
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-5">
        {activeTab === "dose" && <DoseCalculatorWidget />}
        {activeTab === "triage" && <SymptomTriageWidget />}
        {activeTab === "mpasi" && <MpasiPlannerWidget />}
      </div>
    </section>
  );
}
