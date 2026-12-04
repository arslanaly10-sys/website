import { ActionBar, Arrow, Closing, MAIN_ACTION, Nav } from "@/components/Kit";
import Mark from "@/components/Mark";
import ContactForm from "@/components/ContactForm";
import { homeFaq, getPractice } from "@/lib/content";

/* type: service
   deal: hero product (after supahero.io), nav-centre, close-type, footer-dark, rhythm surface-pairs, buttons solid, mark: the client's N
   moments: picture-develops in #process; the hero's visual is a built sample of the audit summary (no photograph)
   screens at 1440x900: hero 1, services 1, process 1, pricing 1, tools 1, questions 1, start 1, closing 1 */

const tools: [file: string, name: string, use: string, shape?: string][] = [
  ["hubspot", "HubSpot", "CRM and pipeline", "ic-wide"],
  ["linkedin", "LinkedIn", "Outbound and ads"],
  ["twilio", "Twilio", "Voice agents"],
  ["whatsapp", "WhatsApp", "Chat assistants"],
  ["n8n", "n8n", "Workflows", "ic-wide"],
  ["zapier", "Zapier", "Workflows", "ic-wide"],
  ["openai", "OpenAI", "Language models", "ic-ink"],
  ["anthropic", "Claude", "Language models", "ic-land ic-ink"],
  ["python", "Python", "Agents and data"],
  ["react", "React", "Web and mobile apps"],
  ["nextjs", "Next.js", "Web platforms"],
  ["aws", "AWS", "Cloud hosting", "ic-land"],
];

const lines = [
  "Outbound, appointment setting, SEO and paid media",
  "AI agents, voice and chat assistants, workflow automation",
  "Product design, web and mobile apps, agentic AI",
];

const faq = homeFaq;

export default function Home() {
  const growth = getPractice("growth");
  const ai = getPractice("ai-automation");
  const sw = getPractice("software");
  return (
    <>
      <Nav />
      <main id="top">
        {/* the hero after supahero.io's most common pattern (reference only): a large left-aligned headline, one short
            line and the two actions, then the product view wide below it, running off the first screen */}
        <section className="hero hero--product nv-hero" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text hero__in">
              <div className="hero__head">
                <h1 id="hero-h">B2B sales leads, AI agents and software</h1>
                <p className="hero__lead">One senior team for sales meetings, AI agents and custom software, starting with a fixed-price sprint</p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#start">{MAIN_ACTION}<Arrow /></a>
                  <a className="btn btn--secondary" href="#services">See the services</a>
                </div>
              </div>
              {/* the hero's visual: the deliverable itself, a sample of the written summary sent after the audit call */}
              <div className="hero__stage nv-hero-doc">
                <article className="nv-doc" aria-label="A sample audit summary">
                  <header className="nv-doc__top">
                    <span className="nv-doc__brand"><Mark className="nv-mark" />Northvane</span>
                    <span>Sample audit summary</span>
                  </header>
                  <p className="nv-doc__title">Three changes worth making first</p>
                  <dl className="nv-doc__meta">
                    <div><dt>Call</dt><dd>30 minutes</dd></div>
                    <div><dt>Sent</dt><dd>Within one business day</dd></div>
                  </dl>
                  <ol className="nv-doc__list" role="list">
                    <li><b>Warm up two sending domains before the next campaign</b><span>Growth</span></li>
                    <li><b>Read supplier invoices into the finance system automatically</b><span>AI &amp; Automation</span></li>
                    <li><b>Replace the shared quote spreadsheet with a client portal</b><span>Custom software</span></li>
                  </ol>
                  <footer className="nv-doc__foot">
                    <span>Proposed first step</span>
                    <b>AI Readiness Audit, 2 weeks, fixed price</b>
                  </footer>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="services" aria-labelledby="services-h">
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-5">
                <div className="section-head">
                  <h2 id="services-h">Services for sales, operations and product</h2>
                  <p>One plan and one weekly report across all three.</p>
                </div>
                <ul className="rows">
                  {[growth, ai, sw].map((p, i) => (
                    <li key={p.slug}>
                      <span className="rows__name">
                        <a className="link" href={`/${p.slug}`}>{p.label}</a>
                        <small>{lines[i]}</small>
                      </span>
                      <span className="rows__value">{["30-day sprint", "2-week audit", "2–3 week sprint"][i]}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="frame frame--photo frame--split span-6 start-7">
                <img
                  className="frame__img"
                  src="/assets/img/photo-c823.webp"
                  srcSet="/assets/img/photo-c823-500.webp 500w, /assets/img/photo-c823-960.webp 960w, /assets/img/photo-c823.webp 1280w"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  width={1280}
                  height={1839}
                  alt="Sheets of pale grey-green card scattered at angles, seen from above"
                  loading="lazy"
                  decoding="async"
                  data-source="library-057"
                  data-subject="texture"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section ground-surface" id="process" aria-labelledby="process-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="process-h">How an engagement runs, in 4 steps</h2>
                <p>The same order for outbound, automation and software work.</p>
              </div>
              <ul className="rows">
                <li><span className="rows__name">Audit<small>A 30-minute call, then a written list of the three changes worth making first</small></span><span className="rows__value">Free</span></li>
                <li><span className="rows__name">Sprint<small>A fixed-price first step: a pipeline sprint, an AI audit or a discovery sprint</small></span><span className="rows__value">2–4 weeks</span></li>
                <li><span className="rows__name">Build<small>Work happens in your HubSpot, your automation accounts and your cloud, with a demo every two weeks</small></span><span className="rows__value">Your accounts</span></li>
                <li><span className="rows__name">Run<small>A monthly retainer or a dedicated team, reported against the number agreed in the sprint</small></span><span className="rows__value">Monthly</span></li>
              </ul>
            </div>
            <figure className="develop span-6 start-7" data-moment="picture-develops">
              <img
                src="/assets/img/photo-d183.webp"
                srcSet="/assets/img/photo-d183-500.webp 500w, /assets/img/photo-d183-960.webp 960w, /assets/img/photo-d183.webp 1280w"
                sizes="(max-width: 1023px) 100vw, 50vw"
                width={1280}
                height={853}
                alt="An open blank notebook with a ribbon marker and a pencil on a dark wooden table"
                loading="lazy"
                decoding="async"
                data-source="library-057"
                data-subject="desk"
              />
            </figure>
          </div>
        </section>


        <section className="section ground-surface" id="tools" aria-labelledby="tools-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="tools-h">Built in the tools your team already uses</h2>
              <p>We work inside your own accounts, so every lead, workflow and line of code stays yours when the engagement ends.</p>
            </div>
            <div className="ic-grid ic-grid--mosaic ic-grid--cols-4">
              {tools.map(([file, name, use, shape]) => (
                <div className="ic-cell" key={file}>
                  <span className={`ic-tile ic-tile--48${shape?.includes("ic-wide") ? " ic-tile--wide" : ""}`}>
                    <img className={`ic ic-40 ${shape ?? ""}`} src={`/assets/icons/${file}.svg`} alt={`${name} logo`} width={40} height={40} loading="lazy" />
                  </span>
                  <div>
                    <div className="ic-cell__name">{name}</div>
                    <div className="ic-cell__meta">{use}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section" id="pricing" aria-labelledby="pricing-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="pricing-h">First steps and ongoing work</h2>
                <p>Each practice opens with a fixed-price sprint. The proposal after the audit call gives the figure.</p>
              </div>
              <p className="nv-tag"><b>Fixed price</b><span>The first sprint in every practice</span></p>
            </div>
            <ul className="rows span-6 start-7">
              {[growth, ai, sw].map((p) => (
                <li key={p.slug}>
                  <span className="rows__name">{p.offers[0][0]}<small>{p.label}</small></span>
                  <span className="rows__value">{p.offers[0][1]}, {p.offers[0][2].replace(/^\w/, (c) => c.toLowerCase())}</span>
                </li>
              ))}
              <li>
                <span className="rows__name">Ongoing work<small>{growth.offers[1][0]}, {ai.offers[2][0]} or a {sw.offers[2][0].toLowerCase()}, reported every month</small></span>
                <span className="rows__value">Monthly</span>
              </li>
            </ul>
          </div>
        </section>

        <section className="section" id="questions" aria-labelledby="questions-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="questions-h">Questions</h2>
                <p className="muted">What buyers ask before the first call.</p>
              </div>
              <a className="link" href="#start">Send us your question</a>
            </div>
            <div className="faq span-6 start-7">
              {faq.map(([q, a]) => (
                <details className="faq__item" key={q} open>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="start" aria-labelledby="start-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="start-h">Your free audit call</h2>
                <p>Tell us where you want to grow. We reply within one business day with a time for the call.</p>
              </div>
              <ul className="rows">
                <li><span className="rows__name">The call<small>30 minutes on your pipeline, your manual work and the tools you run</small></span></li>
                <li><span className="rows__name">The summary<small>A written list of the three changes worth making first, sent after the call</small></span></li>
                <li><span className="rows__name">The proposal<small>A fixed-price first sprint, if there is a fit</small></span></li>
              </ul>
            </div>
            <div className="card span-6 start-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Closing />
      <ActionBar />
    </>
  );
}
