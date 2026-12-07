"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ParentReadingScene } from "@/components/AnimatedScenes";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";
import {
  FAQ_ITEMS,
  OFFICIAL_REFERENCES,
  PLAIN_GLOSSARY,
  USAGE_STEPS,
} from "@/data/faq";

export function PanduanWorkspace() {
  const [faqFilter, setFaqFilter] = useState<
    "all" | "Cara Pakai" | "Data & Medis" | "Privasi & Offline"
  >("all");
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const visibleFaqs = useMemo(() => {
    if (faqFilter === "all") return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) => item.category === faqFilter);
  }, [faqFilter]);

  return (
    <main className="animate-ro-fade-up mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      {/* Header Banner */}
      <section className="rounded-[2rem] border-2 border-[#f2dfd1] bg-gradient-to-br from-[#fff2e6] via-white to-[#eefaf3] p-5 sm:p-6">
        <div className="flex flex-col-reverse items-center gap-4 sm:flex-row sm:justify-between">
          <div className="space-y-2 text-center sm:text-left">
            <span className="inline-block rounded-full border border-[#f2d8c8] bg-white px-3 py-0.5 text-xs font-extrabold text-[#d4623e]">
              Ramah Orang Awam · Jelas &amp; Transparan
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#362620] sm:text-3xl">
              Panduan Cara Pakai, Kamus Awam &amp; FAQ
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-[#6d5950]">
              Baru pertama kali membuka RuangOrtu? Ikuti 4 langkah mudah di
              bawah, pahami istilah medis dengan bahasa sehari-hari, dan cek
              sumber rujukan resmi yang kami gunakan.
            </p>
          </div>
          <ParentReadingScene className="h-32 w-32 sm:h-36 sm:w-36" />
        </div>
      </section>

      {/* 4 Easy Steps */}
      <section className="space-y-4">
        <div className="space-y-0.5">
          <h2 className="text-lg font-extrabold text-[#362620]">
            Cara Pakai RuangOrtu dalam 4 Langkah Mudah
          </h2>
          <p className="text-xs text-[#765f55]">
            Tidak perlu login, tidak ribet—semua langsung jalan dari browser HP
            atau komputer Anda.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {USAGE_STEPS.map((item) => (
            <article
              key={item.step}
              className="ro-card flex flex-col justify-between p-5 space-y-3"
            >
              <div className="space-y-1.5">
                <span className="inline-block rounded-full bg-[#ffede2] px-2.5 py-0.5 text-[11px] font-extrabold text-[#d4623e]">
                  {item.step}
                </span>
                <h3 className="text-base font-extrabold text-[#362620]">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#6d5950]">
                  {item.description}
                </p>
              </div>
              <Link
                href={item.href}
                className="inline-flex w-fit text-xs font-extrabold text-[#d4623e] hover:underline"
              >
                {item.ctaLabel} →
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Plain-Language Glossary for Ordinary Parents */}
      <section className="space-y-4">
        <div className="space-y-0.5">
          <h2 className="text-lg font-extrabold text-[#362620]">
            Kamus Istilah Sederhana (Bahasa Sehari-hari)
          </h2>
          <p className="text-xs text-[#765f55]">
            Arti singkat beberapa istilah Posyandu / dokter anak yang sering
            muncul di RuangOrtu.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {PLAIN_GLOSSARY.map((g) => (
            <div
              key={g.term}
              className="rounded-2xl border-2 border-[#f2e2d6] bg-white p-4 space-y-1"
            >
              <p className="text-sm font-extrabold text-[#362620]">{g.term}</p>
              <p className="text-xs leading-relaxed text-[#6d5950]">
                {g.meaning}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="scroll-mt-24 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-0.5">
            <h2 className="text-lg font-extrabold text-[#362620]">
              Pertanyaan yang Sering Ditanyakan (FAQ)
            </h2>
            <p className="text-xs text-[#765f55]">
              Jawaban cepat soal privasi, backup data, hingga akurasi perhitungan.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              ["all", "Cara Pakai", "Data & Medis", "Privasi & Offline"] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFaqFilter(cat)}
                className={`cursor-pointer rounded-full border-2 px-3 py-1 text-xs font-extrabold transition-colors ${
                  faqFilter === cat
                    ? "border-[#d4623e] bg-[#d4623e] text-white"
                    : "border-[#f0dfd2] bg-white text-[#6d5950] hover:border-[#d4623e]"
                }`}
              >
                {cat === "all" ? "Semua" : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          {visibleFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <article key={faq.id} className="ro-card p-4 sm:p-5">
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-start justify-between gap-3 text-left"
                >
                  <div className="space-y-1">
                    <span className="inline-block rounded-full bg-[#fff3ea] px-2 py-0.5 text-[10px] font-extrabold text-[#d4623e]">
                      {faq.category}
                    </span>
                    <h3 className="text-sm font-extrabold text-[#362620] sm:text-base">
                      {faq.question}
                    </h3>
                  </div>
                  <span className="mt-1 shrink-0 text-xs font-extrabold text-[#d4623e]">
                    {isOpen ? "Tutup" : "Lihat"}
                  </span>
                </button>

                {isOpen && (
                  <p className="mt-3 border-t border-[#f5e7dc] pt-3 text-xs leading-relaxed text-[#59443b] sm:text-sm">
                    {faq.answer}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Official Medical Sources Transparency */}
      <section className="ro-card p-5 sm:p-6 space-y-3">
        <div className="space-y-0.5">
          <h2 className="text-base font-extrabold text-[#362620]">
            Sumber Rujukan Resmi &amp; Validitas Data
          </h2>
          <p className="text-xs text-[#765f55]">
            Seluruh rumus, tabel pertumbuhan, jadwal vaksin, dan edukasi di
            RuangOrtu disusun dari pedoman kesehatan resmi (bukan karangan):
          </p>
        </div>

        <ul className="divide-y divide-[#f5e7dc]">
          {OFFICIAL_REFERENCES.map((ref) => (
            <li key={ref.title} className="py-2.5 text-xs">
              <p className="font-extrabold text-[#362620]">{ref.title}</p>
              <p className="mt-0.5 text-[#6d5950]">{ref.scope}</p>
            </li>
          ))}
        </ul>
      </section>

      <MedicalDisclaimer compact />
    </main>
  );
}
