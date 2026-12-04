import HomePage from "@/components/pages/HomePage";
import { pageMeta } from "@/lib/meta";
import { getDict } from "@/lib/site";

const t = getDict("ar");
export const metadata = pageMeta("ar", "/", null, t.meta.description);
export default function Page() {
  return <HomePage t={t} />;
}
