import type { Metadata } from "next";
import { PhasePlaceholder } from "@/components/PhasePlaceholder";

export const metadata: Metadata = {
  title: "Jadwal & Tracker Imunisasi",
  description:
    "Jadwal imunisasi otomatis berdasarkan tanggal lahir anak mengacu pada Program Pemerintah (Posyandu) dan IDAI.",
};

export default function ImunisasiPage() {
  return (
    <PhasePlaceholder
      phase="Fase 3"
      title="Jadwal & Tracker Imunisasi"
      description="Timeline imunisasi otomatis sesuai usia anak dengan pemisahan jelas antara vaksin gratis Program Pemerintah (Posyandu/Puskesmas) dan rekomendasi tambahan IDAI."
      plannedItems={[
        "Checklist imunisasi lengkap beserta catatan tanggal suntik, lokasi, dan reaksi KIPI.",
        "Penjelasan manfaat vaksin, reaksi wajar pasca-imunisasi, dan tanda bahaya.",
        "Panduan Imunisasi Kejar (Catch-Up) apabila ada jadwal yang sempat terlewat.",
        "Export pengingat jadwal imunisasi langsung ke Google/Apple Calendar (.ics).",
      ]}
    />
  );
}
