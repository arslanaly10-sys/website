import type { MetadataRoute } from "next";
import { allPaths, getDict, path, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return allPaths(getDict("en")).map((p) => ({
    url: `${site.url}${p === "/" ? "" : p}`,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : 0.8,
    alternates: { languages: { en: `${site.url}${path("en", p)}`, ar: `${site.url}${path("ar", p)}` } },
  }));
}
