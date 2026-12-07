import Link from "next/link";
import { GitHubIcon, RuangOrtuLogo } from "@/components/Icons";
import { AUTHOR_NAME, AUTHOR_URL, REPO_URL, SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="no-print mt-16 border-t border-[#e5e3dc] bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div className="space-y-2.5 sm:col-span-2">
            <div className="flex items-center gap-2 font-semibold text-stone-900">
              <RuangOrtuLogo size={24} className="h-6 w-6" />
              <span>{SITE_NAME}</span>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-stone-600">
              Pendamping tumbuh kembang anak, Buku KIA digital, dan pustaka
              parenting independen untuk orang tua Indonesia berdasarkan acuan
              Kemenkes RI, IDAI, dan WHO. RuangOrtu bersifat edukatif, bukan
              pengganti konsultasi dokter, dan tidak memungut biaya apa pun.
            </p>
            <p className="text-xs text-stone-500">
              Data profil dan catatan anak disimpan langsung di browser
              perangkat ini (localStorage) tanpa perlu login.
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <p className="font-medium text-stone-900">Menu Utama</p>
            <ul className="space-y-1.5 text-stone-600">
              <li>
                <Link
                  href="/#fitur-utama"
                  className="hover:text-[#b85637] hover:underline"
                >
                  Kalkulator Gizi &amp; KMS Digital
                </Link>
              </li>
              <li>
                <Link
                  href="/#fitur-utama"
                  className="hover:text-[#b85637] hover:underline"
                >
                  Jadwal Imunisasi (IDAI &amp; Posyandu)
                </Link>
              </li>
              <li>
                <Link
                  href="/#fitur-utama"
                  className="hover:text-[#b85637] hover:underline"
                >
                  Milestone KPSP &amp; Panduan MPASI
                </Link>
              </li>
              <li>
                <Link
                  href="/#fitur-utama"
                  className="hover:text-[#b85637] hover:underline"
                >
                  Pustaka Parenting &amp; Contoh Kasus
                </Link>
              </li>
              <li>
                <Link
                  href="/#fitur-utama"
                  className="hover:text-[#b85637] hover:underline"
                >
                  Kartu Pertolongan Pertama
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-[#f0eee8] pt-6 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {SITE_NAME}. Dibuat oleh{" "}
            <a
              href={AUTHOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-stone-800 underline decoration-[#d6d3c9] underline-offset-2 transition-colors hover:text-[#b85637] hover:decoration-[#b85637]"
            >
              {AUTHOR_NAME}
            </a>
            .
          </p>

          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-md border border-[#d6d3c9] bg-[#faf9f5] px-3 py-1.5 text-xs font-medium text-stone-800 transition-colors hover:border-stone-400 hover:bg-white hover:text-stone-950"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>Open Source Repository</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
