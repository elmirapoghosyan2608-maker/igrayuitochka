import type { MetadataRoute } from "next";
import { PREVIEW_CATALOG } from "@/data/preview-catalog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://igrayuitochka.ru";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/en/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/contacts`, changeFrequency: "monthly", priority: 0.6 },
  ];

  const catalogRoutes: MetadataRoute.Sitemap = PREVIEW_CATALOG.map((item) => ({
    url: `${baseUrl}/catalog/${item.slug}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...catalogRoutes];
}
