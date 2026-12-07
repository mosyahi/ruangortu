export function MedicalDisclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      aria-label="Catatan medis"
      className={`rounded-2xl border border-[#f2e2d6] bg-white/85 text-[#786258] ${
        compact ? "px-4 py-3 text-xs" : "p-4 text-xs sm:px-5"
      }`}
    >
      <p className="leading-relaxed">
        <span className="font-bold text-[#4d3830]">Catatan Medis:</span>{" "}
        Informasi di RuangOrtu mengacu pada pedoman Kemenkes RI (Buku KIA &amp;
        Permenkes No. 2/2020), IDAI, dan WHO sebagai pendamping edukatif serta
        catatan mandiri orang tua. Aplikasi ini bukan pengganti pemeriksaan
        dokter anak atau tenaga kesehatan.
      </p>
    </aside>
  );
}
