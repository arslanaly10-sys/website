import Link from "next/link";
import type { Practice } from "@/lib/content";
import Faq from "./Faq";
import OfferCard from "./OfferCard";

export default function PracticePage({ p }: { p: Practice }) {
  return (
    <>
      <section className="phero band">
        <div className="wrap">
          <div>
            <span className="k">{p.label}</span>
            <h1>{p.heading}</h1>
            <p className="lede">{p.lede}</p>
            <div className="heroAct"><Link className="cta inv" href="/contact">Book a strategy call</Link></div>
          </div>
          <div className="outs">{p.outcomes.map((o) => <div key={o}>{o}</div>)}</div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="head"><h2>What we deliver</h2><p>Six services you can take one at a time, or combine into a single programme run by one team.</p></div>
          <div className="svc">{p.services.map(([t, b]) => <div key={t}><h3>{t}</h3><p>{b}</p></div>)}</div>
        </div>
      </section>
      <section className="band stone">
        <div className="wrap">
          <div className="head"><h2>Ways to work with us</h2><p>Start with a fixed-scope step, then continue month to month once you&apos;ve seen the results.</p></div>
          <div className="offers">{p.offers.map((o) => <OfferCard key={o[0]} offer={o} />)}</div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="head"><h2>Our process</h2><p>The same four stages on every project, with a working demo or report at the end of each.</p></div>
          <div className="steps">
            {p.steps.map(([t, b], i) => (
              <div className="step" key={t}><small>Step {i + 1}</small><b>{t}</b><p>{b}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="band sec">
        <div className="wrap split">
          <div><h2>Tools and stack</h2><p className="mute" style={{ marginTop: 16 }}>We work with the platforms you already have, and recommend new ones only when they clearly pay back.</p></div>
          <div className="tags">{p.tools.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
      </section>
      <section className="band sec">
        <div className="wrap split"><h2>Common questions</h2><Faq items={p.faq} /></div>
      </section>
    </>
  );
}
