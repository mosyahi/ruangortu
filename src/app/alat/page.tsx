import type { Metadata } from "next";
import { InstantToolsHub } from "@/components/InstantToolsHub";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";

export const metadata: Metadata = {
  title: "Alat Pintar: Takaran Obat, Cek Gejala & Jadwal MPASI",
  description:
    "Kalkulator takaran parasetamol & oralit visual sesuai berat badan, triage cek gejala anak 30 detik, dan generator rencana MPASI 7 hari + daftar belanja pasar.",
};

export default function AlatPage() {
  return (
    <main className="animate-ro-fade-up mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      <InstantToolsHub initialTab="dose" />
      <MedicalDisclaimer compact />
    </main>
  );
}
