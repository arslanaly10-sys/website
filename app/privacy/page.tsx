import type { Metadata } from "next";
import { ActionBar, Closing, Nav } from "@/components/Kit";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Northvane does with the details you send through the audit form.",
};

export default function Privacy() {
  return (
    <>
      <Nav base="/" />
      <main id="top">
        <section className="section" id="privacy" aria-labelledby="privacy-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h1 id="privacy-h">Privacy</h1>
                <p>What happens to the details you send us.</p>
              </div>
            </div>
            <div className="faq span-6 start-7">
              <div className="faq__item"><h2>What we collect</h2><p>The name, work email, company and message you type into the audit form. The site sets no tracking cookies.</p></div>
              <div className="faq__item"><h2>Why</h2><p>To reply to your request, book the call and send the written summary afterwards.</p></div>
              <div className="faq__item"><h2>Who sees it</h2><p>The Northvane team and the email and CRM tools we use to answer you. We never sell or share it for marketing.</p></div>
              <div className="faq__item"><h2>Removing it</h2><p>Ask through the audit form and we delete your details within 30 days.</p></div>
            </div>
          </div>
        </section>
      </main>
      <Closing base="/" />
      <ActionBar base="/" />
    </>
  );
}
