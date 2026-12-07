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
    <header className="no-print sticky top-0 z-30 border-b border-[#f2e2d6] bg-[#fff8f3]/92 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-5">
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 font-extrabold tracking-tight text-[#3a2a24]"
          >
            <span className="hover-wiggle flex h-9 w-9 items-center justify-center rounded-2xl border border-[#f2e2d6] bg-white shadow-2xs transition-transform">
              <RuangOrtuLogo size={26} className="h-6 w-6" />
            </span>
            <span className="text-lg">{SITE_NAME}</span>
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-1 text-sm md:flex"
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
                      ? "rounded-full bg-[#ffefe5] px-3.5 py-1.5 font-bold text-[#cc6441]"
                      : "rounded-full px-3 py-1.5 font-semibold text-[#786258] transition-colors hover:bg-white/80 hover:text-[#3a2a24]"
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
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-all ${
              pathname.startsWith("/profil")
                ? "border-[#cc6441] bg-[#ffefe5] text-[#cc6441]"
                : "border-[#eed8c9] bg-white text-[#59443b] hover:border-[#d9724e] hover:text-[#cc6441]"
            }`}
          >
            <UserIcon className="h-3.5 w-3.5 shrink-0" />
            {hydrated && activeChild ? (
              <span className="max-w-[115px] truncate sm:max-w-[155px]">
                {activeChild.name}
                {childAge?.isValid ? ` · ${childAge.shortLabel}` : ""}
              </span>
            ) : (
              <span>Profil Anak</span>
            )}
          </Link>

          <Link
            href="/darurat"
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-all ${
              pathname.startsWith("/darurat")
                ? "border-[#c93b4e] bg-[#c93b4e] text-white"
                : "border-[#f7cfd5] bg-[#fff0f2] text-[#c93b4e] hover:border-[#c93b4e]"
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span
                className={`animate-ro-pulse-dot absolute inline-flex h-full w-full rounded-full ${
                  pathname.startsWith("/darurat") ? "bg-white" : "bg-[#c93b4e]"
                }`}
              />
            </span>
            <AlertIcon className="h-3.5 w-3.5 shrink-0" />
            <span>Darurat</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
