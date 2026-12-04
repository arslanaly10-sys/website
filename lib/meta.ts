import type { Metadata } from "next";
import type { Locale } from "./i18n/types";
import { getDict, path, site } from "./site";

/* Every page's metadata: title, description, canonical, the other language as an hreflang alternate, and the share
   image. `p` is the page's path without the /ar prefix ("/", "/growth", "/services/cold-email"). */
export function pageMeta(locale: Locale, p: string, title: string | null, description: string, extra: Metadata = {}): Metadata {
  const d = getDict(locale);
  return {
    metadataBase: new URL(site.url),
    title: title ? `${title} | ${d.meta.siteName}` : d.meta.title,
    description,
    alternates: {
      canonical: path(locale, p),
      languages: { en: path("en", p), ar: path("ar", p), "x-default": path("en", p) },
    },
    openGraph: {
      type: "website",
      siteName: d.meta.siteName,
      locale: locale === "ar" ? "ar_SA" : "en_US",
      images: [locale === "ar" ? "/share-ar.jpg" : "/share.jpg"],
      title: title ?? d.meta.title,
      description,
    },
    twitter: { card: "summary_large_image" },
    other: { "site-kind": "other", "page-type": "service" },
    ...extra,
  };
}
