import type { Metadata } from "next";
import { ActionBar, Arrow, Closing, Nav } from "@/components/Kit";

/* Where the audit form lands when it posts without JavaScript (system.js sends it with fetch otherwise):
   /api/contact answers a plain form post with a 303 to /request?status=sent|fields|failed. */

export const metadata: Metadata = { title: "Audit request", robots: { index: false, follow: false } };

const copy = {
  sent: {
    h: "Your audit request is in",
    p: "We reply within one business day with a time for the 30-minute call.",
    link: ["Back to the home page", "/"],
  },
  fields: {
    h: "Your request was not sent",
    p: "It needs your name and a work email with an @, like name@company.com. Add them and send it again.",
    link: ["Back to the audit form", "/#start"],
  },
  failed: {
    h: "Your request was not sent",
    p: "Our form could not reach the team just now. Wait a minute and send it again from the audit form.",
    link: ["Back to the audit form", "/#start"],
  },
} as const;

export default async function Request({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const c = copy[(status as keyof typeof copy) in copy ? (status as keyof typeof copy) : "sent"];
  return (
    <>
      <Nav base="/" />
      <main id="top">
        <section className="section" id="request" aria-labelledby="request-h">
          <div className="wrap grid grid--top">
            <div className="span-6">
              <div className="section-head">
                <h1 id="request-h">{c.h}</h1>
                <p role="status">{c.p}</p>
              </div>
              <a className="btn btn--primary" href={c.link[1]}>{c.link[0]}<Arrow /></a>
            </div>
          </div>
        </section>
      </main>
      <Closing base="/" />
      <ActionBar base="/" />
    </>
  );
}
