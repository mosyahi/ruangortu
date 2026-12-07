import type { Metadata } from "next";
import { PhasePlaceholder } from "@/components/PhasePlaceholder";

export const metadata: Metadata = {
  title: "Milestone KPSP & Panduan MPASI",
  description:
    "Checklist perkembangan anak acuan KPSP/Buku KIA serta panduan MPASI lokal terjangkau sesuai usia.",
};

export default function TumbuhPage() {
  return (
    <PhasePlaceholder
      phase="Fase 4"
      title="Milestone Perkembangan & MPASI Lokal"
      description="Pemantauan tahapan perkembangan anak (0–60 bulan) berdasarkan acuan KPSP/Buku KIA serta panduan MPASI praktis dengan bahan lokal terjangkau."
      plannedItems={[
        "Checklist 4 aspek perkembangan: Motorik Kasar, Motorik Halus, Bicara & Bahasa, dan Sosial-Kemandirian.",
        "Ide stimulasi harian sederhana di rumah dan tanda bahaya (red flags) per rentang usia.",
        "Matriks tekstur, porsi, frekuensi, dan prinsip menu lengkap MPASI (6–24 bulan+).",
        "Kumpulan ide menu lokal hemat gizi tinggi (telur, hati ayam, ikan kembung, tempe, santan) & tips atasi GTM.",
      ]}
    />
  );
}
