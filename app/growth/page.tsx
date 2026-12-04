import type { Metadata } from "next";
import PracticePage from "@/components/PracticePage";
import { getPractice } from "@/lib/content";

const p = getPractice("growth");
export const metadata: Metadata = { title: p.title, description: p.description, alternates: { canonical: "/growth" } };

export default function Page() {
  return <PracticePage p={p} />;
}
