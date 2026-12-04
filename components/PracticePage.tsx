import type { Practice } from "@/lib/content";
import { ActionBar, Arrow, Closing, MAIN_ACTION, Nav } from "@/components/Kit";
import ContactForm from "@/components/ContactForm";

export default function PracticePage({ p }: { p: Practice }) {
  const [first] = p.offers;
  return (
    <>
      <Nav base="/" current={p.slug} />
      <main id="top">
        <section className="hero hero--statement" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text hero__in">
              <div>
                <h1 id="hero-h">{p.heading}</h1>
                <p className="hero__lead">{p.lede}</p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#start">{MAIN_ACTION}<Arrow /></a>
                  <a className="btn btn--secondary" href="#services">See the services</a>
                </div>
              </div>
              <dl className="hero__facts">
                <div><dt>First step</dt><dd>{first[0]}</dd></div>
                <div><dt>Length</dt><dd>{first[1]}</dd></div>
                <div><dt>Pricing</dt><dd>{first[2]}</dd></div>
                <div><dt>Markets</dt><dd>North America, Europe, GCC</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section className="section" id="services" aria-labelledby="services-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="services-h">{p.label} services</h2>
                <p>Take one service at a time, or combine them into one programme run by one team.</p>
              </div>
            </div>
            <ul className="rows span-6 start-7">
              {p.services.map(([t, b]) => (
                <li key={t}><span className="rows__name">{t}<small>{b}</small></span></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section ground-surface" id="pricing" aria-labelledby="pricing-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="pricing-h">Engagements and pricing</h2>
                <p>Start with the fixed-price step, then continue month to month. The written proposal after the audit call gives the figure for your scope.</p>
              </div>
            </div>
            <ul className="rows span-6 start-7">
              {p.offers.map(([name, len, pricing, body]) => (
                <li key={name}>
                  <span className="rows__name">{name}<small>{body}</small></span>
                  <span className="rows__value">{len}, {pricing.toLowerCase()}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section ground-surface" id="process" aria-labelledby="process-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="process-h">The {p.steps.length} stages of a {p.label.toLowerCase()} project</h2>
                <p>Each stage ends with a working demo or a written report.</p>
              </div>
            </div>
            <ul className="rows span-6 start-7">
              {p.steps.map(([t, b]) => (
                <li key={t}><span className="rows__name">{t}<small>{b}</small></span></li>
              ))}
              <li><span className="rows__name">Tools<small>{p.tools.join(", ")}</small></span></li>
            </ul>
          </div>
        </section>

        <section className="section" id="questions" aria-labelledby="questions-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="questions-h">Questions</h2>
                <p className="muted">What buyers ask about {p.label.toLowerCase()} work.</p>
              </div>
              <a className="link" href="#start">Send us your question</a>
            </div>
            <div className="faq span-6 start-7">
              {p.faq.map(([q, a]) => (
                <details className="faq__item" key={q} open><summary>{q}</summary><p>{a}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="start" aria-labelledby="start-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="start-h">Your free audit call</h2>
                <p>Tell us where you want to grow. We reply within one business day with a time, then send a written summary after the call.</p>
              </div>
            </div>
            <div className="card span-6 start-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Closing base="/" />
      <ActionBar />
    </>
  );
}
