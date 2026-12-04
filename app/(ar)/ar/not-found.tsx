import { NotFoundPage } from "@/components/pages/OtherPages";
import { getDict } from "@/lib/site";

export default function NotFound() {
  return <NotFoundPage t={getDict("ar")} />;
}
