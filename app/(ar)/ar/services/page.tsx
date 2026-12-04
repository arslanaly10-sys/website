import { redirect } from "next/navigation";
import { path } from "@/lib/site";

/* /services has no page of its own: the list lives on the home page */
export default function Page() {
  redirect(`${path("ar", "/")}#services`);
}
