import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://deimos.ai",
      lastModified: new Date("2026-06-06"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
