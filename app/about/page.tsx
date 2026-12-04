import type { Metadata } from "next";
import { ActionBar, Arrow, Closing, MAIN_ACTION, Nav } from "@/components/Kit";
import { Format, Hub } from "@lucasmarkes/hairline/react";

export const metadata: Metadata = {
  title: "About",
  description: "Northvane is one senior team across lead generation, AI automation and custom software for B2B companies.",
};

export default function About() {
  return (
    <>
      <Nav base="/" current="about" />
      <main id="top">
        <section className="hero hero--statement" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text hero__in">
              <div>
                <h1 id="hero-h">One senior team for sales, automation and software</h1>
                <p className="hero__lead">
                  Growing B2B companies often hire three vendors for one goal: more revenue with less manual work. Northvane puts lead
                  generation, AI automation and software under one plan, one weekly report and one invoice.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="/#start">{MAIN_ACTION}<Arrow /></a>
                  <a className="btn btn--secondary" href="#principles">See how we work</a>
                </div>
              </div>
              <dl className="hero__facts">
                <div><dt>Practices</dt><dd>Growth, AI and automation, software</dd></div>
                <div><dt>Markets</dt><dd>North America, Europe, GCC</dd></div>
                <div><dt>Languages</dt><dd>English and Arabic</dd></div>
                <div><dt>First step</dt><dd>A fixed-price sprint</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section className="section" id="principles" aria-labelledby="principles-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="principles-h">Four working rules</h2>
                <p>They shape every engagement, from a 30-day pipeline sprint to a year-long product build.</p>
              </div>
              <Format className="nv-figure nv-figure--wide" label="A file of crooked lines; the pointer runs a formatter down it and each line snaps square" intensity={0.6} play />
            </div>
            <ul className="rows span-6 start-7">
              <li><span className="rows__name">The people who scope it do the work<small>The senior people on the audit call are the people on your project.</small></span></li>
              <li><span className="rows__name">One number agreed first<small>Meetings booked, hours saved or a launch date, reported every week.</small></span></li>
              <li><span className="rows__name">Small first, then scale<small>Every engagement starts with a fixed-price sprint, so budgets grow only after results.</small></span></li>
              <li><span className="rows__name">Your systems, your data<small>We build in your accounts, document everything and hand over cleanly.</small></span></li>
            </ul>
          </div>
        </section>

        <section className="section ground-surface" id="one-team" aria-labelledby="one-team-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="one-team-h">Why the three practices sit in one team</h2>
                <p>Each one hands work to the next without a new agency, brief or contract.</p>
              </div>
              <Hub className="nv-figure nv-figure--wide" label="A hub with eight tiles on dashed links; the tile under the pointer rises and its link turns solid" intensity={0.6} play />
            </div>
            <ul className="rows span-6 start-7">
              <li><span className="rows__name">Leads turn into automation work<small>When outbound finds buyers, the same team automates qualification, follow-up and CRM hygiene.</small></span></li>
              <li><span className="rows__name">Automation grows into product<small>When a workflow outgrows Zapier or n8n, our engineers turn it into software without starting over.</small></span></li>
              <li><span className="rows__name">One plan, one report, one invoice<small>A single roadmap across revenue, operations and product, reviewed with you every month.</small></span></li>
            </ul>
          </div>
        </section>
      </main>
      <Closing base="/" />
      <ActionBar base="/" />
    </>
  );
}
