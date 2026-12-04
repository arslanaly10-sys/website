import { notFound } from "next/navigation";
import ServicePage from "@/components/pages/ServicePage";
import type { ServiceSlug } from "@/lib/i18n/types";
import { pageMeta } from "@/lib/meta";
import { getDict } from "@/lib/site";

const t = getDict("ar");
export const dynamicParams = false;
export function generateStaticParams() {
  return t.services.map((s) => ({ slug: s.slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = t.services.find((x) => x.slug === slug);
  return s ? pageMeta("ar", `/services/${slug}`, s.title, s.description) : {};
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!t.services.some((x) => x.slug === slug)) notFound();
  return <ServicePage t={t} slug={slug as ServiceSlug} />;
}
