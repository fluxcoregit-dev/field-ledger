import type { MetadataRoute } from "next";
import { calculators } from "@/config/calculators";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/methodology",
    "/disclaimer",
    "/privacy-policy",
    "/terms",
    "/contact",
    ...calculators.map((item) => `/calculators/${item.slug}`),
  ];
  return paths.map((path) => ({
    url: path || "/",
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
