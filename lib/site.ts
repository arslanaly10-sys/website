import en from "./i18n/en";
import ar from "./i18n/ar";
import type { Dict, Locale, PracticeSlug, ServiceSlug } from "./i18n/types";

export const site = {
  name: "Northvane",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
};

/* The scheduling link (Cal.com, Calendly). While it is null every "Book a free audit call" button opens the
   contact form; set it here and every button on both languages opens the calendar instead. */
export const CAL_LINK: string | null = null;

export const dicts: Record<Locale, Dict> = { en, ar };
export const getDict = (locale: Locale) => dicts[locale];

/* paths: the Arabic site mirrors the English one under /ar */
export const path = (locale: Locale, p = "/") => (locale === "ar" ? (p === "/" ? "/ar" : `/ar${p}`) : p);
export const practicePath = (locale: Locale, slug: PracticeSlug) => path(locale, `/${slug}`);
export const servicePath = (locale: Locale, slug: ServiceSlug) => path(locale, `/services/${slug}`);
export const ctaHref = (locale: Locale) => CAL_LINK ?? path(locale, "/contact");
export const otherLocale = (locale: Locale): Locale => (locale === "en" ? "ar" : "en");

/* every page path in one list, for the sitemap and the link check */
export const allPaths = (d: Dict) => [
  "/",
  ...d.practices.map((p) => `/${p.slug}`),
  ...d.services.map((s) => `/services/${s.slug}`),
  "/about",
  "/contact",
  "/privacy",
];
