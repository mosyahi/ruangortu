"use client";

import { useState } from "react";
import { BabyAlertScene } from "@/components/AnimatedScenes";
import { AlertIcon } from "@/components/Icons";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";
import { EMERGENCY_CONTACTS, EMERGENCY_GUIDES } from "@/data/emergency";

export function DaruratWorkspace() {
  const [activeId, setActiveId] = useState(EMERGENCY_GUIDES[0].id);

  const activeGuide =
    EMERGENCY_GUIDES.find((g) => g.id === activeId) ?? EMERGENCY_GUIDES[0];

  return (
    <main className="animate-ro-fade-up mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      {/* Emergency Top Banner with Animated Fever Baby & Pulsing Cross */}
      <section className="rounded-[2rem] border-2 border-[#f7cad1] bg-gradient-to-br from-[#fff0f2] via-white to-[#fff9f4] p-5 sm:p-6">
        <div className="flex flex-col-reverse items-center gap-5 sm:flex-row sm:justify-between">
          <div className="space-y-2.5 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ffe2e6] px-3 py-0.5 text-xs font-extrabold text-[#c42f42]">
              <AlertIcon className="h-3.5 w-3.5" />
              <span>Kartu Pertolongan Pertama (1-Klik)</span>
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-[#362620] sm:text-2xl">
              Tanda Bahaya &amp; Panduan Cepat Darurat Anak
            </h1>
            <p className="max-w-xl text-xs leading-relaxed text-[#6d5950] sm:text-sm">
              Tetap tenang. Bila anak tidak sadar, kesulitan bernapas, bibir
              membiru, atau kejang &gt;5 menit, segera hubungi layanan darurat
              atau bawa langsung ke IGD terdekat.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1 sm:justify-start">
              <a
                href="tel:119"
                className="inline-flex items-center rounded-full border-b-[3px] border-[#961f2f] bg-[#c42f42] px-5 py-2.5 text-sm font-extrabold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#ad2537]"
              >
                Hubungi 119
              </a>
              <a
                href="tel:112"
                className="inline-flex items-center rounded-full border-2 border-[#c42f42] bg-white px-4 py-2 text-sm font-extrabold text-[#c42f42] transition-colors hover:bg-[#fff0f2]"
              >
                Darurat 112
              </a>
            </div>
          </div>

          <BabyAlertScene className="h-36 w-36 sm:h-40 sm:w-40" />
        </div>
      </section>

      {/* 1-Click Condition Selector */}
      <div
        role="tablist"
        aria-label="Pilih kondisi darurat"
        className="flex flex-wrap gap-2"
      >
        {EMERGENCY_GUIDES.map((guide) => {
          const selected = guide.id === activeGuide.id;
          return (
            <button
              key={guide.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(guide.id)}
              className={`cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                selected
                  ? "border-[#b42318] bg-[#b42318] text-white"
                  : "border-[#d6d3c9] bg-white text-stone-700 hover:border-[#b42318] hover:text-[#b42318]"
              }`}
            >
              {guide.shortTitle}
            </button>
          );
        })}
      </div>

      {/* Selected First-Aid Card */}
      <article className="ro-card space-y-5 p-5 sm:p-6">
        <header className="space-y-1 border-b border-[#f0eee8] pb-4">
          <h2 className="text-lg font-semibold text-stone-900 sm:text-xl">
            {activeGuide.title}
          </h2>
          <p className="text-xs text-stone-500 sm:text-sm">
            {activeGuide.subtitle}
          </p>
        </header>

        {/* Steps to Do Now */}
        <section className="space-y-2.5">
          <h3 className="text-sm font-semibold text-[#1f6b3b]">
            Langkah Lakukan Sekarang
          </h3>
          <ol className="space-y-2.5 text-sm leading-relaxed text-stone-800">
            {activeGuide.stepsNow.map((step, index) => (
              <li key={step} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f4faf5] text-xs font-semibold text-[#1f6b3b]">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Do Not Do & When to go to IGD */}
        <div className="grid gap-4 md:grid-cols-2">
          <section className="rounded-xl border border-[#f3d1ce] bg-[#fef3f2] p-4">
            <h3 className="text-xs font-semibold tracking-wide text-[#b42318] uppercase">
              Jangan Dilakukan
            </h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-stone-800 sm:text-sm">
              {activeGuide.doNotDo.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-[#f2dfc0] bg-[#fef9ee] p-4">
            <h3 className="text-xs font-semibold tracking-wide text-[#9a5b13] uppercase">
              Segera ke IGD Jika
            </h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-stone-800 sm:text-sm">
              {activeGuide.goToIgdWhen.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <p className="border-t border-[#f0eee8] pt-3 text-xs text-stone-500">
          Acuan medis: {activeGuide.source}
        </p>
      </article>

      {/* Emergency Contacts Directory */}
      <section className="ro-card p-5">
        <h2 className="text-sm font-semibold text-stone-900">
          Nomor Darurat Resmi Indonesia
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {EMERGENCY_CONTACTS.map((contact) => (
            <a
              key={contact.number}
              href={contact.telHref}
              className="rounded-lg border border-[#e5e3dc] bg-[#faf9f5] p-3.5 transition-colors hover:border-[#b85637] hover:bg-white"
            >
              <p className="text-base font-semibold text-[#b42318]">
                {contact.number}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-stone-900">
                {contact.name}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-stone-500">
                {contact.note}
              </p>
            </a>
          ))}
        </div>
      </section>

      <MedicalDisclaimer compact />
    </main>
  );
}
