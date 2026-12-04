"use client";
import { useEffect, useRef } from "react";

const leads = [
  ["Harbor Logistics", "VP Operations · Toronto", "Meeting booked", "m"],
  ["Qaf Retail Group", "Head of Digital · Riyadh", "Replied", ""],
  ["Fenwick Health", "COO · Manchester", "Replied", ""],
  ["Lumen Dental Co", "Founder · Austin", "Sequence day 3", "n"],
];
const nodes: [string, string, boolean][] = [
  ["1", "New lead arrives", false],
  ["AI", "Agent qualifies and scores", true],
  ["3", "CRM updated, owner assigned", false],
  ["AI", "WhatsApp follow-up sent", true],
];
const bars: [string, number][] = [["Mon", 62], ["Tue", 78], ["Wed", 70], ["Thu", 88], ["Fri", 74]];

export default function Console() {
  const flow = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const f = flow.current;
    if (!f) return;
    const size = () => {
      const n = f.querySelectorAll<HTMLElement>(".node");
      const tok = f.querySelector<HTMLElement>(".tok");
      const rail = f.querySelector<HTMLElement>(".rail");
      if (n.length < 2 || !tok || !rail) return;
      const first = n[0], last = n[n.length - 1];
      const top = first.offsetTop + first.offsetHeight / 2;
      const d = last.offsetTop - first.offsetTop;
      tok.style.top = `${top - 5}px`;
      tok.style.setProperty("--rail", `${d}px`);
      rail.style.top = `${top}px`;
      rail.style.height = `${d}px`;
      rail.style.bottom = "auto";
    };
    const ro = new ResizeObserver(size);
    ro.observe(f);
    size();
    return () => ro.disconnect();
  }, []);
  return (
    <>
      <div className="console" aria-label="Illustration of the Northvane operating model">
        <div className="pane">
          <div className="ph">Pipeline <span>This week</span></div>
          {leads.map(([name, who, st, k]) => (
            <div className="lead" key={name}>
              <b>{name}</b>
              <span className={`st ${k}`}>{st}</span>
              <small>{who}</small>
            </div>
          ))}
        </div>
        <div className="pane">
          <div className="ph">Workflow <span>Live</span></div>
          <div className="flow" ref={flow}>
            <span className="rail" />
            <span className="tok" />
            {nodes.map(([i, t, ai]) => (
              <div className={`node${ai ? " ai" : ""}`} key={t}><i>{i}</i>{t}</div>
            ))}
          </div>
        </div>
        <div className="pane">
          <div className="ph">Client portal <span>Build</span></div>
          <div className="app">
            <div className="kpis">
              <div><b>128</b>Orders</div><div><b>94%</b>On time</div><div><b>3.2h</b>Saved/day</div>
            </div>
            <div className="bars">
              {bars.map(([d, w]) => (
                <div className="br" key={d}>{d}<span style={{ width: `${w}%` }} /></div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="illus">Illustration with sample data.</p>
    </>
  );
}
