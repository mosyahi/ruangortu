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
  { href: "/", label: "Beranda", Icon: HomeIcon, active: "bg-[#ffede2] text-[#d4623e]" },
  { href: "/kms", label: "KMS", Icon: ChartIcon, active: "bg-[#e6f7ee] text-[#227a57]" },
  { href: "/imunisasi", label: "Vaksin", Icon: ShieldIcon, active: "bg-[#e9f4ff] text-[#246da8]" },
  { href: "/tumbuh", label: "Tumbuh", Icon: SparkleIcon, active: "bg-[#fff5d6] text-[#9b660d]" },
  { href: "/pustaka", label: "Pustaka", Icon: BookIcon, active: "bg-[#f2edff] text-[#6446a6]" },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigasi bawah mobile"
      className="no-print fixed right-3 bottom-3 left-3 z-30 md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 gap-1 rounded-full border-2 border-[#f2e2d6] bg-white/95 p-1.5 shadow-[0_12px_30px_-10px_rgba(180,81,48,0.28)] backdrop-blur-md">
        {ITEMS.map(({ href, label, Icon, active }) => {
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-full py-1.5 text-[11px] transition-all ${
                isActive
                  ? `font-extrabold ${active}`
                  : "font-bold text-[#8c756b] hover:text-[#362620]"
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
