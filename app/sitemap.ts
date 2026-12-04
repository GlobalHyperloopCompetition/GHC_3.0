
import type { MetadataRoute } from "next";

const BASE_URL = "https://ghciitm.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const publicRoutes = [
    "",
    "/about/mission",
    "/about/team",
    "/about/activity",
    "/categories",
    "/contact",
    "/events/ghc1.0",
    "/events/lecture-series",
    "/gallery/ghc-2025",
    "/gallery/ghc-2026",
    "/documents",
  ];

  return publicRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
