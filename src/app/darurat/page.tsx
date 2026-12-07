import type { Metadata } from "next";
import { DaruratWorkspace } from "@/components/DaruratWorkspace";

export const metadata: Metadata = {
  title: "Kartu Pertolongan Pertama & Darurat",
  description:
    "Panduan cepat 1-klik pertolongan pertama anak di rumah (kejang demam, tersedak, diare & oralit, demam tinggi, jatuh/luka bakar) serta akses cepat darurat 119.",
};

export default function DaruratPage() {
  return <DaruratWorkspace />;
}
