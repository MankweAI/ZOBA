import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://zoba.co.za",
      lastModified: new Date("2026-12-15"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://zoba.co.za/privacy",
      lastModified: new Date("2026-12-15"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://zoba.co.za/terms",
      lastModified: new Date("2026-12-15"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
