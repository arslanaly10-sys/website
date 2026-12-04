import PracticePage from "@/components/pages/PracticePage";
import { pageMeta } from "@/lib/meta";
import { getDict } from "@/lib/site";

const t = getDict("ar");
const p = t.practices.find((x) => x.slug === "software")!;
export const metadata = pageMeta("ar", "/software", p.title, p.description);
export default function Page() {
  return <PracticePage t={t} slug="software" />;
}
