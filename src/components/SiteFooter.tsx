import Link from "next/link";
import { GitHubIcon, RuangOrtuLogo } from "@/components/Icons";
import { AUTHOR_NAME, AUTHOR_URL, REPO_URL, SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="no-print mt-16 border-t-2 border-[#f2e2d6] bg-white pb-24 md:pb-0">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div className="space-y-2.5 sm:col-span-2">
            <div className="flex items-center gap-2 font-extrabold text-[#362620]">
              <RuangOrtuLogo size={24} className="h-6 w-6" />
              <span>{SITE_NAME}</span>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-[#6d5950]">
              Pendamping tumbuh kembang anak, Buku KIA digital, dan pustaka
              parenting independen untuk orang tua Indonesia berdasarkan acuan
              Kemenkes RI, IDAI, dan WHO. RuangOrtu bersifat edukatif, bukan
              pengganti konsultasi dokter, dan tidak memungut biaya apa pun.
            </p>
            <p className="text-xs text-[#8d766c]">
              Data profil dan catatan anak disimpan langsung di browser
              perangkat ini (localStorage) tanpa perlu login.
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <p className="font-extrabold text-[#362620]">Menu Utama</p>
            <ul className="space-y-1.5 text-[#6d5950]">
              <li>
                <Link
                  href="/alat"
                  className="hover:text-[#d4623e] hover:underline"
                >
                  Alat Pintar (Takaran Obat, Cek Gejala &amp; MPASI)
                </Link>
              </li>
              <li>
                <Link
                  href="/kms"
                  className="hover:text-[#d4623e] hover:underline"
                >
                  Kalkulator Gizi &amp; KMS Digital
                </Link>
              </li>
              <li>
                <Link
                  href="/imunisasi"
                  className="hover:text-[#d4623e] hover:underline"
                >
                  Jadwal Imunisasi (IDAI &amp; Posyandu)
                </Link>
              </li>
              <li>
                <Link
                  href="/tumbuh"
                  className="hover:text-[#d4623e] hover:underline"
                >
                  Milestone KPSP &amp; Panduan MPASI
                </Link>
              </li>
              <li>
                <Link
                  href="/pustaka"
                  className="hover:text-[#d4623e] hover:underline"
                >
                  Pustaka Parenting &amp; Contoh Kasus
                </Link>
              </li>
              <li>
                <Link
                  href="/darurat"
                  className="hover:text-[#d4623e] hover:underline"
                >
                  Kartu Pertolongan Pertama
                </Link>
              </li>
              <li>
                <Link
                  href="/panduan"
                  className="hover:text-[#d4623e] hover:underline"
                >
                  Panduan Cara Pakai &amp; FAQ
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-[#f7ece4] pt-6 text-xs text-[#8d766c] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {SITE_NAME}. Dibuat oleh{" "}
            <a
              href={AUTHOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#362620] underline decoration-[#e6cfc0] underline-offset-2 transition-colors hover:text-[#d4623e] hover:decoration-[#d4623e]"
            >
              {AUTHOR_NAME}
            </a>
            .
          </p>

          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-[#ecd6c7] bg-[#fff9f4] px-3.5 py-1.5 text-xs font-bold text-[#4b3830] transition-colors hover:border-[#d4623e] hover:bg-white hover:text-[#d4623e]"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>Open Source Repository</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
