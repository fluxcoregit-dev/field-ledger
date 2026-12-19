import type { MetadataRoute } from "next";
import { calculators, siteUrl } from "@/config/calculators";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const legal = ["/about", "/methodology", "/disclaimer", "/privacy-policy", "/terms", "/contact"];

  return [
    {
      url: `${base}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...calculators.map((item) => ({
      url: `${base}/calculators/${item.slug}`,
      lastModified: item.lastUpdated,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...legal.map((path) => ({
      url: `${base}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
