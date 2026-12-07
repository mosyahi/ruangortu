import Link from "next/link";
import { RuangOrtuLogo } from "@/components/Icons";
import { SITE_NAME } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#e5e3dc] bg-[#faf9f5]/95 backdrop-blur-xs">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-semibold tracking-tight text-stone-900"
        >
          <RuangOrtuLogo size={28} className="h-7 w-7" />
          <span className="text-base">{SITE_NAME}</span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="flex items-center gap-4 text-sm text-stone-600"
        >
          <Link
            href="/#fitur-utama"
            className="transition-colors hover:text-stone-900"
          >
            Fitur
          </Link>
          <Link
            href="/#roadmap"
            className="transition-colors hover:text-stone-900"
          >
            Tahapan
          </Link>
        </nav>
      </div>
    </header>
  );
}
