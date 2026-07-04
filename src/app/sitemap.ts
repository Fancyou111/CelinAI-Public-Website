import type { MetadataRoute } from "next";
import { publicBaseUrl, publicReviewPaths } from "@/modules/public-site/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicReviewPaths.map((path) => ({
    url: new URL(path, publicBaseUrl).toString(),
    lastModified: "2026-07-04",
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
