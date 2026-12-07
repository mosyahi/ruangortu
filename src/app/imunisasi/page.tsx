import type { Metadata } from "next";
import { ImmunizationWorkspace } from "@/components/ImmunizationWorkspace";

export const metadata: Metadata = {
  title: "Jadwal & Tracker Imunisasi",
  description:
    "Timeline imunisasi otomatis berdasarkan tanggal lahir anak (Program Pemerintah Posyandu & IDAI), catatan KIPI, panduan kejar, dan export kalender .ics.",
};

export default function ImunisasiPage() {
  return <ImmunizationWorkspace />;
}
