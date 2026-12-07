import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-start px-4 py-20 sm:px-6">
      <p className="font-mono text-xs font-semibold text-[#b85637]">404</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-stone-600">
        Tautan yang Anda buka mungkin salah ketik atau halaman tersebut belum
        tersedia di RuangOrtu.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-[#b85637] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#9a4328]"
      >
        Kembali ke beranda
      </Link>
    </main>
  );
}
