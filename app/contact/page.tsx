import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Book a strategy call",
  description: "Book a free 30-minute audit of your pipeline, workflows and systems with Northvane.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <section className="band">
      <div className="wrap contact">
        <div className="cinfo">
          <div style={{ border: 0, padding: 0 }}>
            <h1 style={{ fontSize: "clamp(34px,4.4vw,52px)" }}>Book a strategy call</h1>
            <p className="lede mute" style={{ marginTop: 16 }}>Tell us where you want to grow. Within one business day we&apos;ll reply with a time for a free 30-minute audit call.</p>
          </div>
          <div><b>Email</b><a href={`mailto:${site.email}`}>{site.email}</a></div>
          <div><b>Regions</b><span>North America · UK &amp; Europe · GCC</span></div>
          <div><b>What happens next</b><span className="mute">A short call, then a written summary of opportunities and a fixed-scope proposal if there&apos;s a fit.</span></div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
