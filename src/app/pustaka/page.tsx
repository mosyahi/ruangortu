import type { Metadata } from "next";
import { PustakaWorkspace } from "@/components/PustakaWorkspace";

export const metadata: Metadata = {
  title: "Pustaka Parenting, Contoh Kasus & Mitos vs Fakta",
  description:
    "Artikel parenting ringkas terverifikasi, contoh kasus nyata sehari-hari (GTM, demam, speech delay, diare, tantrum), dan rubrik Mitos vs Fakta acuan IDAI, Kemenkes RI, dan WHO.",
};

export default function PustakaPage() {
  return <PustakaWorkspace />;
}
