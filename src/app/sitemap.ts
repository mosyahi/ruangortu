import type { MetadataRoute } from "next";
import { PARENTING_ARTICLES } from "@/data/parenting";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/alat`, changeFrequency: "monthly", priority: 0.95 },
    { url: `${siteUrl}/kms`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/imunisasi`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/tumbuh`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/pustaka`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/darurat`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/panduan`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/profil`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/cetak`, changeFrequency: "monthly", priority: 0.5 },
  ];

  const articleRoutes: MetadataRoute.Sitemap = PARENTING_ARTICLES.map(
    (article) => ({
      url: `${siteUrl}/pustaka/${article.slug}`,
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  return [...staticRoutes, ...articleRoutes];
}
