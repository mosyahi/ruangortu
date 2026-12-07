import type { Metadata } from "next";
import { PhasePlaceholder } from "@/components/PhasePlaceholder";

export const metadata: Metadata = {
  title: "Pustaka Parenting & Contoh Kasus",
  description:
    "Artikel parenting ringkas, studi kasus nyata sehari-hari, dan rubrik Mitos vs Fakta berbasis rujukan IDAI/Kemenkes/WHO.",
};

export default function PustakaPage() {
  return (
    <PhasePlaceholder
      phase="Fase 5"
      title="Pustaka Parenting, Contoh Kasus & Mitos vs Fakta"
      description="Referensi parenting yang tenang, ringkas, dan berbasis bukti medis untuk menjawab kebingungan sehari-hari orang tua di Indonesia."
      plannedItems={[
        "Artikel terstruktur dengan Ringkasan 30 Detik, langkah praktis, sumber resmi, dan tanggal verifikasi.",
        "Rubrik Contoh Kasus Nyata (GTM tumbuh gigi, demam pasca-DPT, speech delay, diare, tantrum) lengkap dengan kapan harus ke IGD.",
        "Rubrik Mitos vs Fakta parenting Indonesia dengan bahasa sopan dan berbasis medis.",
      ]}
    />
  );
}
