import type { Metadata } from "next";
import { PanduanWorkspace } from "@/components/PanduanWorkspace";

export const metadata: Metadata = {
  title: "Panduan Cara Pakai, Kamus Awam & FAQ",
  description:
    "Langkah mudah menggunakan RuangOrtu untuk orang awam, kamus istilah medis bahasa sehari-hari, tanya jawab (FAQ), serta daftar sumber rujukan resmi Kemenkes RI, IDAI, dan WHO.",
};

export default function PanduanPage() {
  return <PanduanWorkspace />;
}
