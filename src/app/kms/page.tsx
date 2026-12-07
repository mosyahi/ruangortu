import type { Metadata } from "next";
import { KmsWorkspace } from "@/components/KmsWorkspace";

export const metadata: Metadata = {
  title: "Kalkulator Gizi & KMS Digital",
  description:
    "Hitung Z-Score BB/U, PB/TB/U (deteksi stunting), BB/PB, dan LK/U usia 0–60 bulan serta pantau kurva pertumbuhan KMS standar Kemenkes RI & WHO.",
};

export default function KmsPage() {
  return <KmsWorkspace />;
}
