import { RuangOrtuLogo } from "@/components/Icons";

const MODULES = [
  {
    title: "Profil Multi-Anak (Lokal)",
    desc: "Catat usia detail, berat/panjang lahir, dan backup JSON langsung di perangkat tanpa login.",
  },
  {
    title: "Kalkulator Gizi & KMS Digital",
    desc: "Hitung Z-Score (BB/U, PB/TB/U, BB/PB, LK/U) dan pantau kurva pertumbuhan standar Kemenkes/WHO.",
  },
  {
    title: "Jadwal & Tracker Imunisasi",
    desc: "Timeline otomatis IDAI & Program Pemerintah (Posyandu), catatan KIPI, panduan kejar, dan export .ics.",
  },
  {
    title: "Milestone KPSP & MPASI Lokal",
    desc: "Checklist perkembangan 4 aspek, ide stimulasi harian, tanda bahaya, serta menu MPASI terjangkau.",
  },
  {
    title: "Pustaka Parenting & Contoh Kasus",
    desc: "Artikel ringkas berbasis rujukan resmi, studi kasus nyata (GTM, demam, speech delay), dan Mitos vs Fakta.",
  },
  {
    title: "Kartu Pertolongan Pertama",
    desc: "Panduan cepat 1-klik untuk kejang demam, anak tersedak, diare/oralit, dan akses cepat darurat 119.",
  },
];

const PHASES = [
  { phase: "Fase 0", label: "Fondasi project, logo, layout ringan & GitHub", done: true },
  { phase: "Fase 1", label: "Navigasi mobile-first, profil multi-anak & Dashboard", done: false },
  { phase: "Fase 2", label: "Kalkulator Z-Score & grafik KMS digital (0–60 bulan)", done: false },
  { phase: "Fase 3", label: "Jadwal & tracker imunisasi IDAI + Posyandu & export .ics", done: false },
  { phase: "Fase 4", label: "Checklist milestone KPSP & panduan MPASI lokal", done: false },
  { phase: "Fase 5", label: "Pustaka parenting, contoh kasus, Mitos vs Fakta & darurat", done: false },
  { phase: "Fase 6", label: "PWA, optimasi SEO, mode cetak ringkasan & rilis v1.0", done: false },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Hero */}
      <section className="max-w-2xl space-y-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#e5e3dc] bg-white px-3 py-1 text-xs font-medium text-stone-600">
          <span className="h-1.5 w-1.5 rounded-full bg-[#b85637]" />
          <span>Fase 0 — Fondasi RuangOrtu</span>
        </div>

        <div className="flex items-center gap-3.5">
          <RuangOrtuLogo size={48} className="h-12 w-12" />
          <h1 className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            RuangOrtu
          </h1>
        </div>

        <p className="text-base leading-relaxed text-stone-600 sm:text-lg">
          Buku KIA digital yang ringan, sederhana, dan privat di perangkat Anda.
          Dirancang untuk membantu orang tua Indonesia memantau gizi, imunisasi,
          milestone perkembangan, MPASI, dan panduan parenting berbasis standar{" "}
          <span className="font-medium text-stone-800">
            Kemenkes RI, IDAI, dan WHO
          </span>
          .
        </p>
      </section>

      {/* Planned Core Modules */}
      <section id="fitur-utama" className="mt-14 scroll-mt-20 space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold tracking-tight text-stone-900">
            Modul Utama yang Akan Dibangun
          </h2>
          <p className="text-sm text-stone-600">
            Fokus pada tampilan bersih, cepat diakses dari HP, dan tanpa fitur
            berlebihan.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[#e5e3dc] bg-white p-5"
            >
              <h3 className="text-sm font-semibold text-stone-900">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="mt-14 scroll-mt-20 space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold tracking-tight text-stone-900">
            Tahapan Pengembangan
          </h2>
          <p className="text-sm text-stone-600">
            Dikerjakan bertahap per branch agar rapi dan langsung siap deploy di
            Vercel.
          </p>
        </div>

        <ol className="divide-y divide-[#f0eee8] rounded-xl border border-[#e5e3dc] bg-white">
          {PHASES.map((item) => (
            <li
              key={item.phase}
              className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm"
            >
              <div className="flex items-baseline gap-3">
                <span className="w-14 shrink-0 font-mono text-xs font-medium text-[#b85637]">
                  {item.phase}
                </span>
                <span className="text-stone-700">{item.label}</span>
              </div>
              <span
                className={
                  item.done
                    ? "shrink-0 rounded-full bg-[#fdf3ef] px-2.5 py-0.5 text-xs font-medium text-[#b85637]"
                    : "shrink-0 rounded-full bg-[#f3f1ea] px-2.5 py-0.5 text-xs text-stone-500"
                }
              >
                {item.done ? "Aktif" : "Berikutnya"}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
