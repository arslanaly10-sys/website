import type { Locale, PhotoKey } from "@/lib/i18n/types";
import { photos, src, srcSet } from "@/lib/photos";

/* one licensed photograph (lib/photos.ts) at three widths, its alt text in the page's language */
export default function Photo({ k, locale, sizes, priority = false }: { k: PhotoKey; locale: Locale; sizes: string; priority?: boolean }) {
  const p = photos[k];
  return (
    <img
      src={src(k, 1600)}
      srcSet={srcSet(k)}
      sizes={sizes}
      width={p.w}
      height={p.h}
      alt={p.alt[locale]}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      data-source="unsplash"
      data-unsplash={p.id}
    />
  );
}
