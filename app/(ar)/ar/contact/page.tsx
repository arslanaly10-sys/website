import { ContactPage } from "@/components/pages/OtherPages";
import { pageMeta } from "@/lib/meta";
import { getDict } from "@/lib/site";

const t = getDict("ar");
export const metadata = pageMeta("ar", "/contact", t.contact.title, t.contact.description);
export default function Page() {
  return <ContactPage t={t} />;
}
