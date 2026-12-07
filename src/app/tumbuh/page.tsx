import type { Metadata } from "next";
import { TumbuhWorkspace } from "@/components/TumbuhWorkspace";

export const metadata: Metadata = {
  title: "Milestone KPSP & Panduan MPASI Lokal",
  description:
    "Checklist perkembangan 4 aspek acuan Buku KIA/KPSP (0–5 tahun), ide stimulasi harian, tanda bahaya, serta panduan dan ide menu MPASI lokal terjangkau.",
};

export default function TumbuhPage() {
  return <TumbuhWorkspace />;
}
