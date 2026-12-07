"use client";

import { useMemo, useState } from "react";
import type { MpasiBracket } from "@/data/mpasi";

type IngredientKey =
  | "telur"
  | "hati"
  | "ikan"
  | "ayam"
  | "daging"
  | "tempe"
  | "santan";

const INGREDIENTS: Record<
  IngredientKey,
  { label: string; marketItem: string; estCost: number }
> = {
  telur: { label: "Telur Ayam/Puyuh", marketItem: "Telur ayam 1/2 kg + telur puyuh 1 pak", estCost: 22000 },
  hati: { label: "Hati Ayam", marketItem: "Hati ayam segar 3–4 pasang", estCost: 12000 },
  ikan: { label: "Ikan Kembung/Lele", marketItem: "Ikan kembung / patin segar 1/2 kg", estCost: 24000 },
  ayam: { label: "Daging Ayam", marketItem: "Paha ayam fillet 300 g", estCost: 20000 },
  daging: { label: "Daging Sapi", marketItem: "Daging sapi giling 250 g", estCost: 34000 },
  tempe: { label: "Tahu & Tempe", marketItem: "Tahu putih + tempe 1 papan", estCost: 10000 },
  santan: { label: "Santan & Lemak", marketItem: "Santan segar/kemasan + minyak kelapa", estCost: 12000 },
};

interface MealOption {
  name: string;
  need: IngredientKey;
  bracket: MpasiBracket[];
  snack: string;
}

const MEAL_POOL: readonly MealOption[] = [
  { name: "Bubur / Nasi Tim Hati Ayam Santan & Wortel", need: "hati", bracket: ["6-8", "9-11", "12-23"], snack: "Puding Telur Pisang Santan" },
  { name: "Bubur / Tim Ikan Kembung Kuning & Labu", need: "ikan", bracket: ["6-8", "9-11", "12-23"], snack: "Alpukat Lumat + Santan" },
  { name: "Opor Ayam Santan & Tahu Sutra Lembut", need: "ayam", bracket: ["6-8", "9-11", "12-23"], snack: "Omelet Telur Lembut" },
  { name: "Bola Nasi / Bubur Daging Sapi & Kentang", need: "daging", bracket: ["6-8", "9-11", "12-23"], snack: "Perkedel Kentang Kukus" },
  { name: "Orak-Arik Telur, Tempe & Sup Bayam", need: "telur", bracket: ["9-11", "12-23"], snack: "Pisang Kukus Keju/Santan" },
  { name: "Bubur Telur Puyuh, Tahu & Labu Kuning", need: "telur", bracket: ["6-8", "9-11"], snack: "Puding Roti Santan" },
  { name: "Sup Ikan Patin/Kembung Jahe & Tahu Putih", need: "ikan", bracket: ["6-8", "9-11", "12-23"], snack: "Bola Tahu Telur Kukus" },
  { name: "Semur Ayam Cincang, Tempe & Wortel", need: "ayam", bracket: ["9-11", "12-23"], snack: "Ubi Kukus Santan" },
  { name: "Tim Hati Ayam Kecap Manis Ringan & Brokoli", need: "hati", bracket: ["9-11", "12-23"], snack: "Telur Rebus / Dadar Potong" },
  { name: "Soto Daging Sapi Santan & Bihun/Nasi", need: "daging", bracket: ["9-11", "12-23"], snack: "Bola Kentang Daging" },
  { name: "Bubur Gurih Tahu Tempe, Telur & Minyak Kelapa", need: "tempe", bracket: ["6-8", "9-11", "12-23"], snack: "Puree / Potongan Pepaya Matang" },
  { name: "Nasi Gurih Santan, Ayam Suwir & Telur", need: "santan", bracket: ["6-8", "9-11", "12-23"], snack: "Puding Telur Santan" },
];

const DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"] as const;

export function MpasiPlannerWidget() {
  const [bracket, setBracket] = useState<MpasiBracket>("9-11");
  const [selected, setSelected] = useState<IngredientKey[]>([
    "telur",
    "hati",
    "ikan",
    "ayam",
    "tempe",
    "santan",
  ]);
  const [seed, setSeed] = useState(1);
  const [copied, setCopied] = useState(false);

  function toggleIngredient(key: IngredientKey) {
    setCopied(false);
    setSelected((prev) => {
      if (prev.includes(key)) {
        return prev.length > 2 ? prev.filter((k) => k !== key) : prev;
      }
      return [...prev, key];
    });
  }

  const plan = useMemo(() => {
    const matching = MEAL_POOL.filter(
      (m) => m.bracket.includes(bracket) && selected.includes(m.need)
    );
    const pool = matching.length >= 2 ? matching : MEAL_POOL.filter((m) => m.bracket.includes(bracket));

    return DAYS.map((day, idx) => {
      const morning = pool[(idx * 2 + seed) % pool.length];
      const evening = pool[(idx * 2 + seed + 1) % pool.length];
      return {
        day,
        morning: morning.name,
        evening: evening.name,
        snack: morning.snack,
      };
    });
  }, [bracket, selected, seed]);

  const shoppingList = useMemo(() => {
    const items = selected.map((k) => INGREDIENTS[k]);
    const vegCost = 18000;
    const total = items.reduce((acc, i) => acc + i.estCost, 0) + vegCost;
    return {
      lines: [
        ...items.map((i) => i.marketItem),
        "Sayur & buah pengenalan (wortel, bayam, labu, pisang)",
        "Bumbu aromatik (bawang merah, bawang putih, daun salam, jahe)",
      ],
      total,
    };
  }, [selected]);

  async function handleCopyWa() {
    const ageLabel =
      bracket === "6-8"
        ? "6–8 Bulan (Bubur Kental Halus)"
        : bracket === "9-11"
          ? "9–11 Bulan (Cincang + Finger Food)"
          : "12–24 Bulan+ (Makanan Keluarga)";

    const lines = [
      `*Rencana MPASI 7 Hari — RuangOrtu*`,
      `Usia: ${ageLabel}`,
      "",
      ...plan.map(
        (d) =>
          `*${d.day}*\n• Pagi/Siang: ${d.morning}\n• Sore: ${d.evening}\n• Selingan: ${d.snack}`
      ),
      "",
      `*Daftar Belanja Pasar (~Rp${shoppingList.total.toLocaleString("id-ID")}/minggu):*`,
      ...shoppingList.lines.map((l) => `- ${l}`),
    ];

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="rounded-2xl border-2 border-[#f2e2d6] bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ["6-8", "6–8 Bulan"],
                ["9-11", "9–11 Bulan"],
                ["12-23", "12–24 Bulan+"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setBracket(k);
                  setCopied(false);
                }}
                className={`cursor-pointer rounded-full border-2 px-3 py-1 text-xs font-extrabold transition-all ${
                  bracket === k
                    ? "border-[#d4623e] bg-[#d4623e] text-white"
                    : "border-[#f0dfd2] bg-[#fffaf6] text-[#6d5950]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setSeed((s) => s + 3);
              setCopied(false);
            }}
            className="ro-btn-primary cursor-pointer px-4 py-1.5 text-xs font-extrabold"
          >
            Acak Menu 7 Hari ↻
          </button>
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-bold text-[#765f55]">
            Centang bahan lokal yang tersedia di kulkas / pasar dekat rumah:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(INGREDIENTS) as IngredientKey[]).map((key) => {
              const active = selected.includes(key);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleIngredient(key)}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-bold transition-all ${
                    active
                      ? "border-[#9b660d] bg-[#fff5d6] text-[#7a4f06]"
                      : "border-[#e6d5c8] bg-white text-[#8c756b]"
                  }`}
                >
                  {active ? "✓ " : "+ "}
                  {INGREDIENTS[key].label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 7-Day Grid */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {plan.map((item) => (
          <div
            key={item.day}
            className="rounded-2xl border-2 border-[#f2e2d6] bg-white p-3.5 text-xs space-y-1.5"
          >
            <p className="font-extrabold text-[#d4623e]">{item.day}</p>
            <p className="text-[#362620]">
              <span className="font-bold text-[#765f55]">Pagi/Siang:</span>{" "}
              {item.morning}
            </p>
            <p className="text-[#362620]">
              <span className="font-bold text-[#765f55]">Sore:</span>{" "}
              {item.evening}
            </p>
            <p className="text-[#227a57]">
              <span className="font-bold">Selingan:</span> {item.snack}
            </p>
          </div>
        ))}
      </div>

      {/* Auto Shopping List + WA Copy */}
      <div className="rounded-2xl border-2 border-[#d4ecdf] bg-[#eefaf3] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold text-[#1e5c42]">
              Daftar Belanja Pasar Otomatis (Estimasi ~Rp
              {shoppingList.total.toLocaleString("id-ID")}/minggu)
            </p>
            <p className="text-[11px] text-[#457863]">
              Menu lengkap protein hewani wajib di setiap makan utama.
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyWa}
            className="cursor-pointer rounded-full bg-[#227a57] px-4 py-1.5 text-xs font-extrabold text-white transition-colors hover:bg-[#195e43]"
          >
            {copied ? "Tersalin! Siap Paste ke WA" : "Salin ke WhatsApp"}
          </button>
        </div>

        <ul className="mt-2.5 grid gap-1 text-xs text-[#2f5745] sm:grid-cols-2">
          {shoppingList.lines.map((line) => (
            <li key={line}>• {line}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
