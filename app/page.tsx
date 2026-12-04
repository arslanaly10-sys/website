import Link from "next/link";
import Console from "@/components/Console";
import Faq from "@/components/Faq";
import OfferCard from "@/components/OfferCard";
import { homeFaq, industries, practices } from "@/lib/content";

export default function Home() {
  return (
    <>
      <section className="hero band">
        <div className="wrap">
          <div className="heroTop">
            <div>
              <h1>Pipeline, automation and software. One senior team.</h1>
              <p className="lede">Northvane finds your buyers, automates the work behind them, and builds the software that scales it, for growing companies across North America, Europe and the Gulf.</p>
              <div className="heroAct">
                <Link className="cta inv" href="/contact">Book a free audit</Link>
                <Link className="cta ghost" href="/ai-automation">See AI services</Link>
              </div>
            </div>
            <div className="facts">
              <div><b>Growth</b>Outbound, inbound and appointment setting</div>
              <div><b>AI &amp; Automation</b>Agents, voice, chat and workflow automation</div>
              <div><b>Software</b>Product design, custom platforms, agentic AI</div>
            </div>
          </div>
          <Console />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head">
            <h2>Three practices, one accountable partner</h2>
            <p>Most companies hire an agency for leads, another for automation and a third for software, then spend months making them work together. We run all three as one team, with one plan and one point of contact.</p>
          </div>
          <div className="prac">
            {practices.map((p) => (
              <Link className="pc" href={`/${p.slug}`} key={p.slug}>
                <span className="k">{p.label}</span>
                <h3>{p.heading}</h3>
                <ul>{p.short.map((s) => <li key={s}>{s}</li>)}</ul>
                <span className="go">Explore {p.nav} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band sec">
        <div className="wrap">
          <div className="head">
            <h2>How an engagement runs</h2>
            <p>Every engagement starts small and fixed in scope, so you see the plan and the people before you commit to anything larger.</p>
          </div>
          <div className="steps">
            <div className="step"><small>Week 1</small><b>Audit</b><p>A free 30-minute call, then a short review of your pipeline, workflows and systems.</p></div>
            <div className="step"><small>Weeks 2–4</small><b>Sprint</b><p>A fixed-scope, fixed-price first project: a campaign, an automation or a product discovery.</p></div>
            <div className="step"><small>Month 2+</small><b>Build</b><p>We scale what works: more channels, more automations, or a full product build.</p></div>
            <div className="step"><small>Ongoing</small><b>Run &amp; improve</b><p>A monthly retainer covering reporting, tuning and new work, all under one contract.</p></div>
          </div>
        </div>
      </section>

      <section className="band stone">
        <div className="wrap">
          <div className="head">
            <h2>Start with a fixed-scope first step</h2>
            <p>Three ways in, one for each practice. Each ends with a clear result and a recommendation, whether or not you continue with us.</p>
          </div>
          <div className="offers">{practices.map((p) => <OfferCard key={p.slug} offer={p.offers[0]} kicker={p.label} />)}</div>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div>
            <h2>Built for the industries that run on pipeline and process</h2>
            <p className="mute" style={{ marginTop: 16 }}>We work with B2B companies of 10 to 500 people. They usually have a proven offer and need more qualified buyers, less manual work, or better software.</p>
          </div>
          <div className="tags">{industries.map((i) => <span key={i}>{i}</span>)}</div>
        </div>
      </section>

      <section className="band sec">
        <div className="wrap">
          <div className="head">
            <h2>Working across three regions</h2>
            <p>One team that covers time zones from Toronto to Riyadh, with delivery adapted to how each market buys.</p>
          </div>
          <div className="mk">
            <div><b>US &amp; Canada</b><p>ROI-led engagements, US working-hours overlap, and contracts in USD.</p></div>
            <div><b>UK &amp; Europe</b><p>GDPR-aware data handling for every AI and outbound project, and EU-hosted options.</p></div>
            <div><b>GCC</b><p>Saudi Arabia, the UAE and Qatar. Arabic and English, WhatsApp-first automation, and digital transformation in line with Vision 2030.</p></div>
          </div>
        </div>
      </section>

      <section className="band sec">
        <div className="wrap split"><h2>Questions we hear first</h2><Faq items={homeFaq} /></div>
      </section>
    </>
  );
}
