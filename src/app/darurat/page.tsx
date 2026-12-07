import type { Metadata } from "next";
import { PhasePlaceholder } from "@/components/PhasePlaceholder";

export const metadata: Metadata = {
  title: "Kartu Pertolongan Pertama & Darurat",
  description:
    "Panduan cepat 1-klik untuk kondisi darurat anak di rumah serta akses cepat layanan gawat darurat 119.",
};

export default function DaruratPage() {
  return (
    <PhasePlaceholder
      phase="Fase 5"
      title="Kartu Pertolongan Pertama (Darurat)"
      description="Panduan ringkas 1-klik untuk menghadapi kondisi darurat anak di rumah sebelum mendapat penanganan medis."
      plannedItems={[
        "Langkah cepat kejang demam, anak tersedak, diare & dehidrasi (takaran oralit), serta luka jatuh/bakar.",
        "Daftar hal yang harus dihindari agar tidak memperburuk kondisi anak.",
        "Akses cepat panggilan darurat nasional 119 dan tanda bahaya kapan harus segera ke IGD.",
      ]}
    />
  );
}
