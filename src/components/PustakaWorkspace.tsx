"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ParentReadingScene } from "@/components/AnimatedScenes";
import { ArrowRightIcon } from "@/components/Icons";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";
import { WarningAlertBox } from "@/components/WarningAlertBox";
import {
  PARENTING_ARTICLES,
  PARENTING_CASE_STUDIES,
  PARENTING_MYTHS,
  type ArticleCategory,
} from "@/data/parenting";

type SubTab = "cases" | "articles" | "myths";

const ARTICLE_CATEGORIES: readonly ArticleCategory[] = [
  "Newborn",
  "ASI & Menyusui",
  "MPASI & GTM",
  "Penyakit Umum",
  "Tantrum & Emosi",
  "Aturan Gawai",
  "Perkembangan",
  "Kesehatan Mental Ibu",
];

export function PustakaWorkspace() {
  const [subTab, setSubTab] = useState<SubTab>("cases");
  const [query, setQuery] = useState("");
  const [articleCategory, setArticleCategory] = useState<
    "all" | ArticleCategory
  >("all");
  const [openCaseId, setOpenCaseId] = useState<string>(
    PARENTING_CASE_STUDIES[0].id
  );
  const [openMythIds, setOpenMythIds] = useState<Record<string, boolean>>({
    [PARENTING_MYTHS[0].id]: true,
  });

  const q = query.trim().toLowerCase();

  const filteredCases = useMemo(() => {
    if (!q) return PARENTING_CASE_STUDIES;
    return PARENTING_CASE_STUDIES.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.badge.toLowerCase().includes(q) ||
        c.situation.toLowerCase().includes(q) ||
        c.analysis.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredArticles = useMemo(() => {
    return PARENTING_ARTICLES.filter((a) => {
      if (articleCategory !== "all" && a.category !== articleCategory) {
        return false;
      }
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.summary30s.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [articleCategory, q]);

  const filteredMyths = useMemo(() => {
    if (!q) return PARENTING_MYTHS;
    return PARENTING_MYTHS.filter(
      (m) =>
        m.myth.toLowerCase().includes(q) ||
        m.topic.toLowerCase().includes(q) ||
        m.fact.toLowerCase().includes(q)
    );
  }, [q]);

  function toggleMyth(id: string) {
    setOpenMythIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <main className="animate-ro-fade-up mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      {/* Header with Animated Parent & Child Reading Scene */}
      <div className="rounded-[2rem] border-2 border-[#dfd5f7] bg-gradient-to-br from-[#f3eeff] via-white to-[#fff9f4] p-5 sm:p-6">
        <div className="flex flex-col-reverse items-center gap-4 sm:flex-row sm:justify-between">
          <div className="space-y-2 text-center sm:text-left">
            <span className="inline-block rounded-full border border-[#dfd5f7] bg-white px-3 py-0.5 text-xs font-extrabold text-[#6446a6]">
              Belajar Bareng Orang Tua
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#362620]">
              Pustaka Parenting, Contoh Kasus &amp; Mitos
            </h1>
            <p className="max-w-xl text-sm text-[#6d5950]">
              Informasi tenang, ringkas, dan terverifikasi berdasarkan pedoman
              IDAI, Kemenkes RI, dan WHO.
            </p>
            <div className="pt-1">
              <Link
                href="/darurat"
                className="inline-flex w-fit items-center rounded-full border-2 border-[#f7cad1] bg-[#fff0f2] px-3.5 py-1.5 text-xs font-extrabold text-[#c42f42] transition-colors hover:border-[#c42f42]"
              >
                Butuh Pertolongan Pertama? Buka Darurat →
              </Link>
            </div>
          </div>

          <ParentReadingScene className="h-32 w-32 sm:h-36 sm:w-36" />
        </div>
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex w-fit rounded-lg border border-[#d6d3c9] bg-white p-0.5 text-xs">
          {(
            [
              ["cases", `Contoh Kasus (${PARENTING_CASE_STUDIES.length})`],
              ["articles", `Artikel (${PARENTING_ARTICLES.length})`],
              ["myths", `Mitos vs Fakta (${PARENTING_MYTHS.length})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSubTab(key)}
              className={`cursor-pointer rounded-md px-3 py-1.5 font-medium transition-colors ${
                subTab === key
                  ? "bg-[#b85637] text-white"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <label className="relative block sm:w-64">
          <span className="sr-only">Cari topik parenting</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari: DBD, kuning, kolik, madu, GTM, bedong..."
            className="w-full rounded-lg border border-[#d6d3c9] bg-white px-3 py-1.5 text-xs text-stone-900 placeholder:text-stone-400 focus:border-[#b85637] focus:outline-none"
          />
        </label>
      </div>

      {/* TAB 1: CONTOH KASUS NYATA */}
      {subTab === "cases" && (
        <section className="space-y-3" aria-label="Contoh kasus nyata">
          {filteredCases.length === 0 ? (
            <div className="rounded-xl border border-[#e5e3dc] bg-white p-6 text-center text-sm text-stone-500">
              Tidak ditemukan contoh kasus untuk kata kunci tersebut.
            </div>
          ) : (
            filteredCases.map((cs) => {
              const isOpen = openCaseId === cs.id || Boolean(q);
              return (
                <article
                  key={cs.id}
                  className="ro-card p-5"
                >
                  <button
                    type="button"
                    onClick={() => setOpenCaseId(isOpen ? "" : cs.id)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-start justify-between gap-3 text-left"
                  >
                    <div className="space-y-1.5">
                      <span className="inline-block rounded-full bg-[#fdf3ef] px-2.5 py-0.5 text-[11px] font-medium text-[#b85637]">
                        {cs.badge} · Studi Kasus
                      </span>
                      <h2 className="text-base font-semibold text-stone-900">
                        {cs.title}
                      </h2>
                    </div>
                    <span className="mt-1 shrink-0 text-xs font-medium text-[#b85637]">
                      {isOpen ? "Tutup" : "Buka"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-4 space-y-4 border-t border-[#f0eee8] pt-4 text-xs">
                      <div className="grid gap-3 rounded-lg bg-[#faf9f5] p-3.5 sm:grid-cols-2">
                        <div className="space-y-1">
                          <p className="font-semibold text-stone-900">Situasi</p>
                          <p className="leading-relaxed text-stone-600">
                            {cs.situation}
                          </p>
                        </div>
                        <div className="space-y-1">
                          <p className="font-semibold text-stone-900">
                            Analisis Singkat
                          </p>
                          <p className="leading-relaxed text-stone-600">
                            {cs.analysis}
                          </p>
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-lg border border-[#dce8de] bg-[#f4faf5] p-3.5">
                          <p className="font-semibold text-[#1f6b3b]">
                            Yang Boleh Dilakukan
                          </p>
                          <ul className="mt-2 list-disc space-y-1.5 pl-4 leading-relaxed text-stone-700">
                            {cs.doList.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-lg border border-[#f2dfc0] bg-[#fef9ee] p-3.5">
                          <p className="font-semibold text-[#9a5b13]">
                            Yang Harus Dihindari
                          </p>
                          <ul className="mt-2 list-disc space-y-1.5 pl-4 leading-relaxed text-stone-700">
                            {cs.dontList.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <WarningAlertBox title="Tanda Bahaya — Kapan Harus ke IGD / Dokter">
                        <ul className="list-disc space-y-1 pl-4">
                          {cs.igdFlags.map((flag) => (
                            <li key={flag}>{flag}</li>
                          ))}
                        </ul>
                      </WarningAlertBox>

                      <p className="text-[11px] text-stone-500">
                        Rujukan: {cs.sources.join(", ")}
                      </p>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </section>
      )}

      {/* TAB 2: ARTIKEL PARENTING */}
      {subTab === "articles" && (
        <section className="space-y-4" aria-label="Artikel parenting">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setArticleCategory("all")}
              className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                articleCategory === "all"
                  ? "border-stone-800 bg-stone-800 text-white"
                  : "border-[#d6d3c9] bg-white text-stone-600 hover:text-stone-900"
              }`}
            >
              Semua Kategori
            </button>
            {ARTICLE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setArticleCategory(cat)}
                className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                  articleCategory === cat
                    ? "border-stone-800 bg-stone-800 text-white"
                    : "border-[#d6d3c9] bg-white text-stone-600 hover:text-stone-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredArticles.length === 0 ? (
            <div className="rounded-xl border border-[#e5e3dc] bg-white p-6 text-center text-sm text-stone-500">
              Belum ada artikel yang cocok dengan filter atau pencarian Anda.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {filteredArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/pustaka/${article.slug}`}
                  className="ro-card-interactive group flex flex-col justify-between p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <span className="rounded bg-[#fdf3ef] px-2 py-0.5 font-medium text-[#b85637]">
                        {article.category}
                      </span>
                      <span className="text-stone-400">
                        {article.readMinutes} mnt baca · {article.verifiedDate}
                      </span>
                    </div>

                    <h2 className="text-base font-semibold leading-snug text-stone-900 group-hover:text-[#b85637]">
                      {article.title}
                    </h2>

                    <p className="text-xs leading-relaxed text-stone-600">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#f0eee8] pt-3 text-xs">
                    <span className="text-[11px] text-stone-500">
                      Rujukan: {article.sources.join(", ")}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#b85637]">
                      <span>Baca</span>
                      <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 3: MITOS VS FAKTA */}
      {subTab === "myths" && (
        <section className="space-y-3" aria-label="Mitos vs Fakta parenting">
          {filteredMyths.length === 0 ? (
            <div className="rounded-xl border border-[#e5e3dc] bg-white p-6 text-center text-sm text-stone-500">
              Tidak ditemukan topik mitos untuk kata kunci tersebut.
            </div>
          ) : (
            filteredMyths.map((item) => {
              const isOpen = Boolean(openMythIds[item.id]) || Boolean(q);
              return (
                <article
                  key={item.id}
                  className="ro-card p-5"
                >
                  <button
                    type="button"
                    onClick={() => toggleMyth(item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-start justify-between gap-3 text-left"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-[#f3f1ea] px-2 py-0.5 text-[11px] font-medium text-stone-700">
                          {item.topic}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                            item.verdict === "Mitos Berbahaya"
                              ? "bg-[#fef3f2] text-[#b42318]"
                              : "bg-[#fef9ee] text-[#9a5b13]"
                          }`}
                        >
                          {item.verdict}
                        </span>
                      </div>
                      <h2 className="text-sm font-semibold leading-snug text-stone-900 sm:text-base">
                        &ldquo;{item.myth}&rdquo;
                      </h2>
                    </div>

                    <span className="mt-1 shrink-0 text-xs font-medium text-[#b85637]">
                      {isOpen ? "Tutup" : "Lihat Fakta"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-3.5 space-y-2.5 border-t border-[#f0eee8] pt-3.5 text-xs leading-relaxed">
                      <p className="text-stone-700">
                        <span className="font-semibold text-[#1f6b3b]">
                          Fakta Medis:
                        </span>{" "}
                        {item.fact}
                      </p>
                      <p className="rounded-lg bg-[#faf9f5] p-3 text-stone-600">
                        <span className="font-semibold text-stone-800">
                          Yang Sebaiknya Dilakukan:
                        </span>{" "}
                        {item.practicalTip}
                      </p>
                      <p className="text-[11px] text-stone-500">
                        Rujukan: {item.sources.join(", ")}
                      </p>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </section>
      )}

      <MedicalDisclaimer compact />
    </main>
  );
}
