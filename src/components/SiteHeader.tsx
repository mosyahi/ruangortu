"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AlertIcon, RuangOrtuLogo, UserIcon } from "@/components/Icons";
import { calculateChildAge } from "@/lib/age";
import { SITE_NAME } from "@/lib/site";
import { useRuangOrtuStore } from "@/lib/use-ruangortu-store";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/kms", label: "Gizi & KMS" },
  { href: "/imunisasi", label: "Imunisasi" },
  { href: "/tumbuh", label: "Tumbuh & MPASI" },
  { href: "/pustaka", label: "Pustaka" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { activeChild, hydrated } = useRuangOrtuStore();

  const childAge = activeChild ? calculateChildAge(activeChild.birthDate) : null;

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#e5e3dc] bg-[#faf9f5]/95 backdrop-blur-xs">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-semibold tracking-tight text-stone-900"
          >
            <RuangOrtuLogo size={28} className="h-7 w-7" />
            <span className="text-base">{SITE_NAME}</span>
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-5 text-sm md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    isActive
                      ? "font-medium text-[#b85637]"
                      : "text-stone-600 transition-colors hover:text-stone-900"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/profil"
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              pathname.startsWith("/profil")
                ? "border-[#b85637] bg-[#fdf3ef] text-[#b85637]"
                : "border-[#d6d3c9] bg-white text-stone-700 hover:border-stone-400 hover:text-stone-900"
            }`}
          >
            <UserIcon className="h-3.5 w-3.5 shrink-0" />
            {hydrated && activeChild ? (
              <span className="max-w-[120px] truncate sm:max-w-[160px]">
                {activeChild.name}
                {childAge?.isValid ? ` · ${childAge.shortLabel}` : ""}
              </span>
            ) : (
              <span>Profil Anak</span>
            )}
          </Link>

          <Link
            href="/darurat"
            className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              pathname.startsWith("/darurat")
                ? "border-[#b42318] bg-[#b42318] text-white"
                : "border-[#f3d1ce] bg-[#fef3f2] text-[#b42318] hover:border-[#b42318]"
            }`}
          >
            <AlertIcon className="h-3.5 w-3.5 shrink-0" />
            <span>Darurat</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
