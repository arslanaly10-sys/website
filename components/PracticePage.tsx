import { homeFaq, type Practice } from "@/lib/content";
import { ActionBar, Arrow, Closing, MAIN_ACTION, Nav } from "@/components/Kit";
import ContactForm from "@/components/ContactForm";
import { Branches, Plot, Relay } from "@lucasmarkes/hairline/react";

/* one Hairline figure per practice, in its process section: the work drawn as the thing it moves */
const figures = {
  growth: { Figure: Plot, label: "A bar chart of seven tabs that lift as the pointer brushes them" },
  "ai-automation": { Figure: Relay, label: "A hub with four branches; the path to the tile under the pointer lights hop by hop" },
  software: { Figure: Branches, label: "A commit graph with a branch forking off main and merging back" },
} as const;

export default function PracticePage({ p }: { p: Practice }) {
  const [first] = p.offers;
  const { Figure, label } = figures[p.slug as keyof typeof figures];
  // "AI" keeps its capitals and takes "an"; the other practices read in lower case
  const kind = p.slug === "ai-automation" ? "AI and automation" : p.label.toLowerCase();
  const article = p.slug === "ai-automation" ? "an" : "a";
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
              <p className="nv-tag"><b>{first[1]}</b><span>{first[0]}, {first[2].replace(/^\w/, (c) => c.toLowerCase())}</span></p>
            </div>
            <ul className="rows span-6 start-7">
              {p.offers.map(([name, len, pricing, body]) => (
                <li key={name}>
                  <span className="rows__name">{name}<small>{body}</small></span>
                  <span className="rows__value">{len}, {pricing.replace(/^\w/, (c) => c.toLowerCase())}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section ground-surface" id="process" aria-labelledby="process-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="process-h">The {p.steps.length} stages of {article} {kind} project</h2>
                <p>Each stage ends with a working demo or a written report.</p>
              </div>
              <Figure className="nv-figure" label={label} intensity={0.6} />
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
                <p className="muted">What buyers ask about {kind} work.</p>
              </div>
              <a className="link" href="#start">Send us your question</a>
            </div>
            <div className="faq span-6 start-7">
              {p.faq.map(([q, a]) => (
                <details className="faq__item" key={q} open><summary>{q}</summary><p>{a}</p></details>
              ))}
              {/* the two every buyer asks (pricing, regions), from 640px up, where the section would otherwise sit half empty */}
              {homeFaq.slice(1, 3).map(([q, a]) => (
                <details className="faq__item nv-wide" key={q} open><summary>{q}</summary><p>{a}</p></details>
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
