import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Northvane is one senior team across sales, AI automation and custom software, accountable for outcomes.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <section className="phero band">
        <div className="wrap">
          <div>
            <span className="k">About Northvane</span>
            <h1>Senior people, accountable for outcomes</h1>
            <p className="lede">We started Northvane because growing companies were stuck coordinating three vendors for one goal: more revenue with less manual work. So we built one team that covers all three.</p>
          </div>
          <div className="outs">
            <div>One team across sales, AI and software</div>
            <div>Fixed-scope first steps</div>
            <div>Clients in North America, Europe and the GCC</div>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="head"><h2>How we work</h2><p>Four principles that shape every engagement, from a 30-day pipeline sprint to a year-long product build.</p></div>
          <div className="why">
            <div><b>Senior people only</b><p>The people who scope your project are the people who do the work. No bait-and-switch to junior teams.</p></div>
            <div><b>Outcomes before output</b><p>We agree on the measure first, such as meetings booked, hours saved or a launch date, and report against it every week.</p></div>
            <div><b>Small first, then scale</b><p>Every relationship starts with a fixed-scope sprint, so trust is earned before budgets grow.</p></div>
            <div><b>Your systems, your data</b><p>We build in your accounts and tools, document everything, and hand over cleanly. You are never locked in.</p></div>
          </div>
        </div>
      </section>
      <section className="band stone">
        <div className="wrap split">
          <h2>Why one partner for three practices</h2>
          <div className="why" style={{ gridTemplateColumns: "minmax(0,1fr)" }}>
            <div><b>Leads that turn into automation work</b><p>When outbound finds buyers, the same team automates qualification, follow-up and CRM hygiene, so nothing falls between agencies.</p></div>
            <div><b>Automation that grows into product</b><p>When a workflow outgrows Zapier or n8n, our engineers turn it into proper software without starting over.</p></div>
            <div><b>One plan, one report, one invoice</b><p>A single roadmap across revenue, operations and product, reviewed with you every month.</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
