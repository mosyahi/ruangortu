import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";
import { PARENTING_ARTICLES } from "@/data/parenting";
import { getSiteUrl, SITE_NAME } from "@/lib/site";

export function generateStaticParams() {
  return PARENTING_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = PARENTING_ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    return { title: "Artikel Tidak Ditemukan" };
  }
  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `/pustaka/${article.slug}`,
    },
    openGraph: {
      type: "article",
      locale: "id_ID",
      title: article.title,
      description: article.excerpt,
      url: `/pustaka/${article.slug}`,
      siteName: SITE_NAME,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
  };
}

export default async function PustakaArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = PARENTING_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = PARENTING_ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    3
  );
  const siteUrl = getSiteUrl();
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    inLanguage: "id-ID",
    mainEntityOfPage: `${siteUrl}/pustaka/${article.slug}`,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/icon-512.png`,
      },
    },
  };

  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Link
        href="/pustaka"
        className="inline-flex items-center text-xs font-medium text-stone-600 hover:text-[#b85637]"
      >
        ← Kembali ke Pustaka Parenting
      </Link>

      <article className="space-y-6 rounded-xl border border-[#e5e3dc] bg-white p-5 sm:p-8">
        <header className="space-y-3 border-b border-[#f0eee8] pb-5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded bg-[#fdf3ef] px-2.5 py-0.5 font-medium text-[#b85637]">
              {article.category}
            </span>
            <span className="text-stone-400">·</span>
            <span className="text-stone-500">
              {article.readMinutes} menit baca
            </span>
            <span className="text-stone-400">·</span>
            <span className="text-stone-500">
              Terverifikasi {article.verifiedDate}
            </span>
          </div>

          <h1 className="text-2xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-3xl">
            {article.title}
          </h1>

          <p className="text-sm leading-relaxed text-stone-600">
            {article.excerpt}
          </p>
        </header>

        {/* Ringkasan 30 Detik */}
        <section className="rounded-xl border border-[#e5e3dc] bg-[#faf9f5] p-4 sm:p-5">
          <h2 className="text-xs font-semibold tracking-wide text-[#b85637] uppercase">
            Ringkasan 30 Detik
          </h2>
          <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-stone-800">
            {article.summary30s.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b85637]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Body Sections */}
        <div className="space-y-6">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2.5">
              <h2 className="text-base font-semibold text-stone-900">
                {sec.heading}
              </h2>
              <ul className="space-y-2 text-sm leading-relaxed text-stone-700">
                {sec.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-stone-400" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* When to Consult */}
        <section className="rounded-xl border border-[#f3d1ce] bg-[#fef3f2] p-4 text-sm">
          <h2 className="font-semibold text-[#b42318]">
            Kapan Perlu Konsultasi ke Dokter / Profesional
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-stone-700 sm:text-sm">
            {article.whenToConsult}
          </p>
        </section>

        {/* Sources */}
        <footer className="border-t border-[#f0eee8] pt-4 text-xs text-stone-500">
          <span className="font-medium text-stone-700">Sumber Rujukan:</span>{" "}
          {article.sources.join(" · ")}
        </footer>
      </article>

      {/* Related articles */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-stone-900">
          Baca Artikel Lainnya
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`/pustaka/${item.slug}`}
              className="rounded-xl border border-[#e5e3dc] bg-white p-4 transition-colors hover:border-[#b85637]"
            >
              <span className="text-[11px] font-medium text-[#b85637]">
                {item.category}
              </span>
              <p className="mt-1 text-xs font-semibold leading-snug text-stone-900">
                {item.title}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <MedicalDisclaimer compact />
    </main>
  );
}
