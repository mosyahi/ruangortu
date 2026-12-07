import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — ${SITE_TAGLINE}`,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#faf9f5",
    theme_color: "#b85637",
    lang: "id",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    shortcuts: [
      {
        name: "Kartu Darurat Anak",
        short_name: "Darurat",
        url: "/darurat",
        description: "Panduan cepat 1-klik kejang demam, tersedak, diare & 119",
      },
      {
        name: "Kalkulator Gizi & KMS",
        short_name: "KMS",
        url: "/kms",
        description: "Hitung Z-Score dan pantau kurva pertumbuhan anak",
      },
      {
        name: "Jadwal Imunisasi",
        short_name: "Imunisasi",
        url: "/imunisasi",
        description: "Checklist imunisasi Posyandu & IDAI",
      },
    ],
  };
}
