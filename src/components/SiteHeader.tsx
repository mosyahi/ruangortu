"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AlertIcon, RuangOrtuLogo, UserIcon } from "@/components/Icons";
import { calculateChildAge } from "@/lib/age";
import { SITE_NAME } from "@/lib/site";
import { useRuangOrtuStore } from "@/lib/use-ruangortu-store";

const NAV_LINKS = [
  { href: "/", label: "Beranda", activeClass: "bg-[#ffede2] text-[#d4623e]" },
  { href: "/kms", label: "Gizi & KMS", activeClass: "bg-[#e6f7ee] text-[#227a57]" },
  { href: "/imunisasi", label: "Imunisasi", activeClass: "bg-[#e9f4ff] text-[#246da8]" },
  { href: "/tumbuh", label: "Tumbuh & MPASI", activeClass: "bg-[#fff5d6] text-[#9b660d]" },
  { href: "/pustaka", label: "Pustaka", activeClass: "bg-[#f2edff] text-[#6446a6]" },
  { href: "/panduan", label: "Panduan", activeClass: "bg-[#ffede2] text-[#d4623e]" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { activeChild, hydrated } = useRuangOrtuStore();

  const childAge = activeChild ? calculateChildAge(activeChild.birthDate) : null;

  return (
    <header className="no-print sticky top-0 z-30 px-3 pt-2.5 sm:px-6 sm:pt-3.5">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 rounded-full border-2 border-[#f2e2d6] bg-white/92 px-3 shadow-[0_10px_28px_-16px_rgba(180,81,48,0.22)] backdrop-blur-md sm:h-16 sm:px-4">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 font-extrabold tracking-tight text-[#362620]"
          >
            <span className="hover-wiggle flex h-9 w-9 items-center justify-center rounded-full bg-[#fff3ea] border border-[#f5dccb]">
              <RuangOrtuLogo size={24} className="h-6 w-6" />
            </span>
            <span className="text-base sm:text-lg">{SITE_NAME}</span>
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
                      ? `rounded-full px-3.5 py-1.5 font-extrabold transition-all ${item.activeClass}`
                      : "rounded-full px-3 py-1.5 font-bold text-[#765f55] transition-colors hover:bg-[#fff6ef] hover:text-[#362620]"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <Link
            href="/profil"
            className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-extrabold transition-all ${
              pathname.startsWith("/profil")
                ? "border-[#d4623e] bg-[#ffede2] text-[#d4623e]"
                : "border-[#f0dfd2] bg-[#fffaf6] text-[#59443b] hover:border-[#d4623e] hover:text-[#d4623e]"
            }`}
          >
            <UserIcon className="h-3.5 w-3.5 shrink-0" />
            {hydrated && activeChild ? (
              <span className="max-w-[92px] truncate sm:max-w-[140px]">
                {activeChild.name}
                {childAge?.isValid ? ` · ${childAge.shortLabel}` : ""}
              </span>
            ) : (
              <span>Profil</span>
            )}
          </Link>

          <Link
            href="/darurat"
            className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-extrabold transition-all ${
              pathname.startsWith("/darurat")
                ? "border-[#c42f42] bg-[#c42f42] text-white"
                : "border-[#f7cad1] bg-[#fff0f2] text-[#c42f42] hover:border-[#c42f42]"
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span
                className={`animate-ro-alert-pulse absolute inline-flex h-full w-full rounded-full ${
                  pathname.startsWith("/darurat") ? "bg-white" : "bg-[#d9384a]"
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
