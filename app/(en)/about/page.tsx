import { AboutPage } from "@/components/pages/OtherPages";
import { pageMeta } from "@/lib/meta";
import { getDict } from "@/lib/site";

const t = getDict("en");
export const metadata = pageMeta("en", "/about", t.about.title, t.about.description);
export default function Page() {
  return <AboutPage t={t} />;
}
