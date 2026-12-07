import Link from "next/link";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";

interface PhasePlaceholderProps {
  phase: string;
  title: string;
  description: string;
  plannedItems: string[];
}

export function PhasePlaceholder({
  phase,
  title,
  description,
  plannedItems,
}: PhasePlaceholderProps) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="max-w-2xl space-y-6">
        <div className="space-y-2.5">
          <span className="inline-flex items-center rounded-full border border-[#e5e3dc] bg-white px-2.5 py-0.5 text-xs font-medium text-[#b85637]">
            Disiapkan di {phase}
          </span>
          <h1 className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
            {title}
          </h1>
          <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
            {description}
          </p>
        </div>

        <section className="rounded-xl border border-[#e5e3dc] bg-white p-5">
          <h2 className="text-sm font-semibold text-stone-900">
            Yang akan tersedia di halaman ini
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-stone-600">
            {plannedItems.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b85637]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center rounded-lg bg-[#b85637] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#9a4328]"
          >
            Kembali ke Beranda
          </Link>
          <Link
            href="/profil"
            className="inline-flex items-center rounded-lg border border-[#d6d3c9] bg-white px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-900"
          >
            Kelola Profil Anak
          </Link>
        </div>

        <MedicalDisclaimer compact />
      </div>
    </main>
  );
}
