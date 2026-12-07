export const SITE_NAME = "RuangOrtu";
export const SITE_TAGLINE = "Buku KIA Digital & Pendamping Parenting Indonesia";
export const SITE_DESCRIPTION =
  "Pendamping tumbuh kembang anak, kalkulator gizi (Z-Score) & KMS digital standar Kemenkes/WHO, jadwal imunisasi IDAI & Posyandu, checklist milestone KPSP, panduan MPASI lokal, dan pustaka parenting terpercaya untuk orang tua Indonesia.";
export const REPO_URL = "https://github.com/mosyahi/ruangortu";
export const AUTHOR_NAME = "Moch Syarif Hidayat";
export const AUTHOR_URL = "https://github.com/mosyahi";

export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://ruangortu-id.vercel.app");
  return raw.replace(/\/+$/, "");
}
