import { RequestPage } from "@/components/pages/OtherPages";
import { getDict } from "@/lib/site";

/* where the form lands when it posts without JavaScript: /api/contact answers a plain post with a 303 here */
const t = getDict("en");
export const metadata = { title: t.request.title, robots: { index: false, follow: false } };
export default async function Page({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  return <RequestPage t={t} status={status} />;
}
