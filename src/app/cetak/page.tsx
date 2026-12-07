import type { Metadata } from "next";
import { PrintSummaryView } from "@/components/PrintSummaryView";

export const metadata: Metadata = {
  title: "Cetak Ringkasan Buku KIA Anak",
  description:
    "Cetak atau simpan PDF ringkasan gizi (Z-Score), riwayat timbang, imunisasi, dan milestone KPSP anak untuk konsultasi ke Posyandu atau dokter anak.",
};

export default function CetakPage() {
  return <PrintSummaryView />;
}
