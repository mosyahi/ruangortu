export function MedicalDisclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      aria-label="Catatan medis"
      className={`rounded-xl border border-[#e5e3dc] bg-white text-stone-600 ${
        compact ? "px-4 py-3 text-xs" : "p-4 text-xs sm:px-5"
      }`}
    >
      <p className="leading-relaxed">
        <span className="font-semibold text-stone-800">Catatan Medis:</span>{" "}
        Informasi di RuangOrtu mengacu pada pedoman Kemenkes RI (Buku KIA &amp;
        Permenkes No. 2/2020), IDAI, dan WHO sebagai pendamping edukatif serta
        catatan mandiri orang tua. Aplikasi ini bukan pengganti pemeriksaan
        dokter anak atau tenaga kesehatan.
      </p>
    </aside>
  );
}
