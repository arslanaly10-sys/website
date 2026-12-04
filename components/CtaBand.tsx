import Link from "next/link";

export default function CtaBand() {
  return (
    <section className="ctaBand band">
      <div className="wrap">
        <div>
          <h2>Find out where AI and outbound can move your numbers</h2>
          <p>A free 30-minute audit covering your pipeline, your workflows and the three highest-return changes you can make this quarter.</p>
        </div>
        <div className="heroAct">
          <Link className="cta" href="/contact">Book a free audit</Link>
        </div>
      </div>
    </section>
  );
}
