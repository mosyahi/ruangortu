import type { Metadata } from "next";
import { PhasePlaceholder } from "@/components/PhasePlaceholder";

export const metadata: Metadata = {
  title: "Kalkulator Gizi & KMS Digital",
  description:
    "Hitung Z-Score BB/U, PB/TB/U, BB/PB, dan LK/U serta pantau kurva KMS standar Kemenkes RI & WHO.",
};

export default function KmsPage() {
  return (
    <PhasePlaceholder
      phase="Fase 2"
      title="Kalkulator Gizi & KMS Digital"
      description="Evaluasi status gizi anak usia 0–60 bulan berdasarkan standar Antropometri Kemenkes RI (Permenkes No. 2/2020) dan WHO lengkap dengan grafik kurva pertumbuhan."
      plannedItems={[
        "Kalkulator Z-Score untuk BB/U, PB/TB/U (deteksi dini stunting), BB/PB atau BB/TB, dan LK/U.",
        "Catatan riwayat timbangan bulanan per profil anak yang tersimpan lokal.",
        "Grafik kurva KMS digital interaktif (-3 SD s/d +3 SD) dengan deteksi dini tren berat badan mendatar.",
        "Penjelasan hasil dalam bahasa sederhana beserta langkah praktis untuk orang tua.",
      ]}
    />
  );
}
