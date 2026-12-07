import type { Metadata } from "next";
import { ProfileManager } from "@/components/ProfileManager";

export const metadata: Metadata = {
  title: "Profil Anak & Backup Data",
  description:
    "Kelola profil anak secara lokal di perangkat serta export/import backup JSON RuangOrtu.",
};

export default function ProfilPage() {
  return <ProfileManager />;
}
