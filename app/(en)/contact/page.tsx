import { ContactPage } from "@/components/pages/OtherPages";
import { pageMeta } from "@/lib/meta";
import { getDict } from "@/lib/site";

const t = getDict("en");
export const metadata = pageMeta("en", "/contact", t.contact.title, t.contact.description);
export default function Page() {
  return <ContactPage t={t} />;
}
