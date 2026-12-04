import type { Metadata } from "next";
import RootShell from "@/components/RootShell";
import { NotFoundPage } from "@/components/pages/OtherPages";
import { getDict } from "@/lib/site";

/* a URL no route matches, in either language: the English 404 inside the full site shell */
export const metadata: Metadata = { title: "Page not found | Northvane", robots: { index: false } };
export default function GlobalNotFound() {
  return <RootShell locale="en"><NotFoundPage t={getDict("en")} /></RootShell>;
}
