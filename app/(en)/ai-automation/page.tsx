import PracticePage from "@/components/pages/PracticePage";
import { pageMeta } from "@/lib/meta";
import { getDict } from "@/lib/site";

const t = getDict("en");
const p = t.practices.find((x) => x.slug === "ai-automation")!;
export const metadata = pageMeta("en", "/ai-automation", p.title, p.description);
export default function Page() {
  return <PracticePage t={t} slug="ai-automation" />;
}
