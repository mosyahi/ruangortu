"use client";

import { useMemo, useState } from "react";
import { BabyAlertScene } from "@/components/AnimatedScenes";
import { useRuangOrtuStore } from "@/lib/use-ruangortu-store";

type CalcMode = "parasetamol" | "oralit";
type FormulaKey = "drops" | "sirup120" | "forte250";

const FORMULAS: Record<
  FormulaKey,
  {
    label: string;
    shortLabel: string;
    mgPerMl: number;
    maxScaleMl: number;
    unitNote: string;
    stepMl: number;
    tip: string;
  }
> = {
  drops: {
    label: "Drops / Tetes Bayi (100 mg / 1 ml)",
    shortLabel: "Drops 100mg/ml",
    mgPerMl: 100,
    maxScaleMl: 2.0,
    unitNote: "Gunakan pipet tetes bawaan kemasan (skala 0,1 ml).",
    stepMl: 0.1,
    tip: "Umumnya praktis untuk bayi <10 kg agar volume cairan sedikit.",
  },
  sirup120: {
    label: "Sirup Standar (120 mg / 5 ml)",
    shortLabel: "Sirup 120mg/5ml",
    mgPerMl: 24,
    maxScaleMl: 10,
    unitNote: "1 sendok takar standar = 5 ml (gunakan spuit/sendok takar obat, bukan sendok teh dapur).",
    stepMl: 0.5,
    tip: "Sediaan paling umum (cek label botol: 120 mg per 5 ml).",
  },
  forte250: {
    label: "Sirup Forte (250 mg / 5 ml)",
    shortLabel: "Forte 250mg/5ml",
    mgPerMl: 50,
    maxScaleMl: 10,
    unitNote: "Konsentrasi lebih pekat! Pastikan benar-benar memakai botol Forte 250 mg/5 ml.",
    stepMl: 0.25,
    tip: "Praktis untuk balita/anak >12 kg agar tidak perlu minum terlalu banyak ml.",
  },
};

function roundToStep(value: number, step: number): number {
  return Math.round(value / step) * step;
}

function formatMl(val: number): string {
  return val.toFixed(val < 2 ? 1 : val % 1 === 0 ? 0 : 1).replace(".", ",");
}

function VisualSyringe({
  ml,
  maxMl,
  label,
}: {
  ml: number;
  maxMl: number;
  label: string;
}) {
  const ratio = Math.min(1, Math.max(0.05, ml / maxMl));
  const fillWidth = Math.round(ratio * 180);
  const ticks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="rounded-2xl border-2 border-[#f2e2d6] bg-[#fffaf6] p-4">
      <div className="mb-2 flex items-center justify-between text-xs">
        <span className="font-bold text-[#765f55]">Visual Spuit / Pipet Takar</span>
        <span className="rounded-full bg-[#ffede2] px-2.5 py-0.5 font-extrabold text-[#d4623e]">
          {formatMl(ml)} ml ({label})
        </span>
      </div>

      <svg
        viewBox="0 0 280 76"
        role="img"
        aria-label={`Visual takaran cairan ${formatMl(ml)} ml dari skala ${maxMl} ml`}
        className="h-auto w-full"
      >
        {/* Plunger handle (moves smoothly with dose) */}
        <g
          style={{
            transform: `translateX(${fillWidth - 180}px)`,
            transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <rect x="234" y="28" width="26" height="8" rx="3" fill="#D9C6B8" />
          <rect x="258" y="18" width="7" height="28" rx="3.5" fill="#BFA492" />
        </g>

        {/* Syringe tip (left) */}
        <rect x="10" y="29" width="24" height="6" rx="3" fill="#E6D5C8" />
        <rect x="32" y="24" width="12" height="16" rx="4" fill="#F2E4D9" />

        {/* Glass barrel */}
        <rect
          x="44"
          y="16"
          width="184"
          height="32"
          rx="8"
          fill="#FFFFFF"
          stroke="#D4B8A5"
          strokeWidth="2.2"
        />

        {/* Animated liquid fill */}
        <clipPath id="syringe-barrel-clip">
          <rect x="46" y="18" width="180" height="28" rx="6" />
        </clipPath>
        <g clipPath="url(#syringe-barrel-clip)">
          <rect
            x="46"
            y="18"
            width={fillWidth}
            height="28"
            fill="url(#roLiquidGrad)"
            style={{
              transition: "width 280ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
          {/* Plunger rubber stopper */}
          <rect
            x={46 + fillWidth}
            y="18"
            width="8"
            height="28"
            rx="2"
            fill="#6D5950"
            style={{
              transition: "x 280ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
        </g>

        <defs>
          <linearGradient id="roLiquidGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F49D7A" />
            <stop offset="100%" stopColor="#D4623E" />
          </linearGradient>
        </defs>

        {/* Barrel rim */}
        <rect x="226" y="12" width="6" height="40" rx="3" fill="#D4B8A5" />

        {/* Scale ticks & numbers */}
        {ticks.map((t) => {
          const x = 46 + t * 180;
          const val = Math.round(t * maxMl * 10) / 10;
          return (
            <g key={t}>
              <line
                x1={x}
                y1="40"
                x2={x}
                y2="48"
                stroke="#8C756B"
                strokeWidth="1.5"
              />
              <text
                x={x}
                y="64"
                textAnchor="middle"
                fill="#765f55"
                fontSize="11"
                fontWeight="700"
              >
                {val}ml
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function DoseCalculatorWidget() {
  const { store, activeChild, hydrated } = useRuangOrtuStore();

  const childLatestWeight = useMemo(() => {
    if (!hydrated || !activeChild) return null;
    const recs = store.growthRecords
      .filter((r) => r.childId === activeChild.id)
      .sort((a, b) => b.date.localeCompare(a.date));
    return recs[0]?.weightKg ?? activeChild.birthWeightKg ?? null;
  }, [hydrated, activeChild, store.growthRecords]);

  const [mode, setMode] = useState<CalcMode>("parasetamol");
  const [manualWeight, setManualWeight] = useState<number | null>(null);
  const [formula, setFormula] = useState<FormulaKey>("sirup120");

  const weightKg = manualWeight ?? childLatestWeight ?? 9.5;
  const activeFormula = FORMULAS[formula];

  // IDAI Paracetamol dose: 10–15 mg/kg/dose (capped at 500 mg single dose)
  const minMg = Math.min(500, Math.round(weightKg * 10));
  const maxMg = Math.min(500, Math.round(weightKg * 15));
  const recMg = Math.min(500, Math.round(weightKg * 12.5));

  const minMl = roundToStep(minMg / activeFormula.mgPerMl, activeFormula.stepMl);
  const maxMl = roundToStep(maxMg / activeFormula.mgPerMl, activeFormula.stepMl);
  const recMl = Math.max(
    activeFormula.stepMl,
    roundToStep(recMg / activeFormula.mgPerMl, activeFormula.stepMl)
  );

  // Holliday-Segar daily fluid target + Oralit per loose stool
  const dailyFluidMl = useMemo(() => {
    if (weightKg <= 10) return Math.round(weightKg * 100);
    if (weightKg <= 20) return Math.round(1000 + (weightKg - 10) * 50);
    return Math.round(1500 + (weightKg - 20) * 20);
  }, [weightKg]);

  const oralitPerBab = weightKg < 12 ? "50 – 100 ml" : "100 – 200 ml";
  const glassCount = Math.max(1, Math.round((dailyFluidMl / 200) * 10) / 10);

  return (
    <div className="space-y-4">
      {/* Sub-mode switch */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-full border-2 border-[#ecd6c7] bg-white p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setMode("parasetamol")}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 font-extrabold transition-colors ${
              mode === "parasetamol"
                ? "bg-[#d4623e] text-white"
                : "text-[#765f55] hover:text-[#362620]"
            }`}
          >
            Takaran Parasetamol
          </button>
          <button
            type="button"
            onClick={() => setMode("oralit")}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 font-extrabold transition-colors ${
              mode === "oralit"
                ? "bg-[#246da8] text-white"
                : "text-[#765f55] hover:text-[#362620]"
            }`}
          >
            Oralit &amp; Cairan Harian
          </button>
        </div>

        {hydrated && activeChild && childLatestWeight && manualWeight !== null && (
          <button
            type="button"
            onClick={() => setManualWeight(null)}
            className="cursor-pointer text-xs font-bold text-[#d4623e] hover:underline"
          >
            Pakai BB {activeChild.name} ({childLatestWeight} kg)
          </button>
        )}
      </div>

      {/* Live Weight Slider */}
      <div className="rounded-2xl border-2 border-[#f2e2d6] bg-white p-4">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="dose-weight-slider"
            className="text-xs font-extrabold text-[#362620] sm:text-sm"
          >
            Geser Berat Badan Anak
          </label>
          <span className="rounded-full bg-[#ffede2] px-3 py-1 text-sm font-extrabold text-[#d4623e]">
            {weightKg.toFixed(1).replace(".", ",")} kg
          </span>
        </div>

        <input
          id="dose-weight-slider"
          type="range"
          min={3}
          max={25}
          step={0.5}
          value={weightKg}
          onChange={(e) => setManualWeight(Number(e.target.value))}
          className="mt-3 h-2.5 w-full cursor-pointer accent-[#d4623e]"
        />

        <div className="mt-1 flex justify-between text-[11px] font-bold text-[#8c756b]">
          <span>3 kg (Bayi)</span>
          <span>10 kg (~1 thn)</span>
          <span>15 kg (~3 thn)</span>
          <span>25 kg</span>
        </div>
      </div>

      {mode === "parasetamol" ? (
        <div className="space-y-4">
          {/* Formula Selector */}
          <div className="grid gap-2 sm:grid-cols-3">
            {(Object.keys(FORMULAS) as FormulaKey[]).map((key) => {
              const item = FORMULAS[key];
              const active = formula === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFormula(key)}
                  className={`cursor-pointer rounded-2xl border-2 p-3 text-left transition-all ${
                    active
                      ? "border-[#d4623e] bg-[#fff4ec]"
                      : "border-[#f0dfd2] bg-white hover:border-[#d4623e]/60"
                  }`}
                >
                  <p className="text-xs font-extrabold text-[#362620]">
                    {item.shortLabel}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#765f55]">
                    {item.tip}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Live Animated Syringe Visual */}
          <VisualSyringe
            ml={recMl}
            maxMl={Math.max(activeFormula.maxScaleMl, Math.ceil(recMl))}
            label={activeFormula.shortLabel}
          />

          {/* Clear Dosage Cards */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border-2 border-[#f2dfd1] bg-[#fff8f3] p-3.5">
              <p className="text-[11px] font-bold text-[#765f55]">
                Anjuran Sekali Minum
              </p>
              <p className="mt-0.5 text-xl font-extrabold text-[#d4623e]">
                {formatMl(recMl)} ml
              </p>
              <p className="text-[11px] text-[#765f55]">
                Rentang aman: {formatMl(minMl)}–{formatMl(maxMl)} ml ({minMg}–
                {maxMg} mg)
              </p>
            </div>

            <div className="rounded-2xl border-2 border-[#d4ecdf] bg-[#eefaf3] p-3.5">
              <p className="text-[11px] font-bold text-[#227a57]">
                Jarak Pemberian
              </p>
              <p className="mt-0.5 text-lg font-extrabold text-[#1c6648]">
                Tiap 4–6 jam
              </p>
              <p className="text-[11px] text-[#457863]">
                Hanya diberikan jika anak demam / tidak nyaman.
              </p>
            </div>

            <div className="rounded-2xl border-2 border-[#d3e6fa] bg-[#eef6ff] p-3.5">
              <p className="text-[11px] font-bold text-[#246da8]">
                Batas Maksimal Harian
              </p>
              <p className="mt-0.5 text-lg font-extrabold text-[#1e5c8e]">
                Maks 4–5x / 24 jam
              </p>
              <p className="text-[11px] text-[#4a7496]">
                Jangan menggandakan dosis bila lupa.
              </p>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#6d5950]">
            <strong className="text-[#362620]">Penting:</strong>{" "}
            {activeFormula.unitNote} Perhitungan memakai rumus pedoman IDAI{" "}
            <strong>10–15 mg/kgBB</strong> per kali pemberian. Selalu cek ulang
            konsentrasi di label botol obat Anda.
          </p>

          {weightKg < 5.5 && (
            <div className="flex items-center gap-3 rounded-2xl border-2 border-[#f7cad1] bg-[#fff0f2] p-3.5 text-xs text-[#5c3a3f]">
              <BabyAlertScene compact className="h-16 w-16 shrink-0" />
              <p className="leading-relaxed">
                <strong className="text-[#c42f42]">
                  Perhatian Bayi Kecil (&lt;3 bulan / &lt;5,5 kg):
                </strong>{" "}
                Demam ≥38°C pada bayi di bawah 3 bulan wajib segera diperiksa
                dokter sebelum memberikan obat penurun panas sendiri.
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border-2 border-[#d3e6fa] bg-[#eef6ff] p-4 space-y-1.5">
            <p className="text-xs font-extrabold text-[#246da8]">
              Takaran Oralit Setiap Habis BAB Cair
            </p>
            <p className="text-2xl font-extrabold text-[#1d5b8e]">
              {oralitPerBab}
            </p>
            <p className="text-xs leading-relaxed text-[#4b6f8d]">
              Acuan WHO &amp; Kemenkes RI (Lintas Diare): usia &lt;2 tahun (BB
              &lt;12 kg) 50–100 ml; usia ≥2 tahun (BB ≥12 kg) 100–200 ml tiap
              BAB cair. Larutkan 1 sachet Oralit dalam tepat 200 ml air matang
              suhu ruang dan berikan perlahan sesendok demi sesendok.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-[#d4ecdf] bg-[#eefaf3] p-4 space-y-1.5">
            <p className="text-xs font-extrabold text-[#227a57]">
              Target Cairan Harian (Rumus Holliday-Segar)
            </p>
            <p className="text-2xl font-extrabold text-[#1c6648]">
              ~{dailyFluidMl} ml / hari
            </p>
            <p className="text-xs leading-relaxed text-[#467360]">
              Setara sekitar <strong>{glassCount} gelas belimbing (200 ml)</strong>{" "}
              gabungan dari ASI, air putih, kuah sup, dan susu dalam 24 jam.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
