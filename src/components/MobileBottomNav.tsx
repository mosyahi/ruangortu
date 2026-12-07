"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookIcon,
  ChartIcon,
  HomeIcon,
  ShieldIcon,
  SparkleIcon,
} from "@/components/Icons";

const ITEMS = [
  { href: "/", label: "Beranda", Icon: HomeIcon },
  { href: "/kms", label: "KMS", Icon: ChartIcon },
  { href: "/imunisasi", label: "Imunisasi", Icon: ShieldIcon },
  { href: "/tumbuh", label: "Tumbuh", Icon: SparkleIcon },
  { href: "/pustaka", label: "Pustaka", Icon: BookIcon },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigasi bawah mobile"
      className="no-print fixed right-0 bottom-0 left-0 z-30 border-t border-[#f2e2d6] bg-white/95 backdrop-blur-sm md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 gap-1 px-2 py-1.5">
        {ITEMS.map(({ href, label, Icon }) => {
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 text-[11px] transition-all ${
                isActive
                  ? "bg-[#ffefe5] font-bold text-[#cc6441]"
                  : "font-semibold text-[#8c756b] hover:text-[#3a2a24]"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
