import { PrivacyPage } from "@/components/pages/OtherPages";
import { pageMeta } from "@/lib/meta";
import { getDict } from "@/lib/site";

const t = getDict("ar");
export const metadata = pageMeta("ar", "/privacy", t.privacy.title, t.privacy.description);
export default function Page() {
  return <PrivacyPage t={t} />;
}
