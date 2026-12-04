import { notFound } from "next/navigation";
import { CasesPage } from "@/components/pages/OtherPages";
import { pageMeta } from "@/lib/meta";
import { caseStudies } from "@/lib/proof";
import { getDict } from "@/lib/site";

/* answers 404 until lib/proof.ts holds a real case study */
const t = getDict("en");
export const metadata = pageMeta("en", "/case-studies", t.cases.title, t.cases.description);
export default function Page() {
  if (caseStudies.length === 0) notFound();
  return <CasesPage t={t} />;
}
