import HomePage from "@/components/pages/HomePage";
import { pageMeta } from "@/lib/meta";
import { getDict } from "@/lib/site";

const t = getDict("en");
export const metadata = pageMeta("en", "/", null, t.meta.description);
export default function Page() {
  return <HomePage t={t} />;
}
