import { Format, Hub } from "@lucasmarkes/hairline/react";
import type { Dict } from "@/lib/i18n/types";
import { ActionBar, Arrow, Closing, Cta, Nav } from "@/components/Kit";
import ContactForm from "@/components/ContactForm";
import Photo from "@/components/Photo";
import { caseStudies, founder, logos, team, testimonials } from "@/lib/proof";
import { path } from "@/lib/site";

const other = (t: Dict, p: string) => path(t.locale === "en" ? "ar" : "en", p);
const pick = (t: Dict, v: { en: string; ar?: string }) => (t.locale === "ar" && v.ar ? v.ar : v.en);

export function AboutPage({ t }: { t: Dict }) {
  const a = t.about;
  const L = t.locale;
  return (
    <>
      <Nav t={t} current="about" alt={other(t, "/about")} />
      <main id="top">
        <section className="hero hero--statement" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text hero__in">
              <div>
                <h1 id="hero-h">{a.h1}</h1>
                <p className="hero__lead">{a.lede}</p>
                <div className="btn-row">
                  <Cta t={t} />
                  <a className="btn btn--secondary" href="#principles">{a.rulesH}</a>
                </div>
              </div>
              <dl className="hero__facts">
                {a.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
            </div>
          </div>
        </section>

        <section className="section" id="principles" aria-labelledby="principles-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="principles-h">{a.rulesH}</h2>
                <p>{a.rulesP}</p>
              </div>
              <Format className="nv-figure nv-figure--wide" label={L === "ar" ? "ملف من أسطر مائلة يمر عليها المؤشر فتستقيم" : "A file of crooked lines; the pointer runs a formatter down it and each line snaps square"} intensity={0.6} />
            </div>
            <ul className="rows span-6 start-7" role="list">
              {a.rules.map(([title, body]) => <li key={title}><span className="rows__name">{title}<small>{body}</small></span></li>)}
            </ul>
          </div>
        </section>

        <section className="section ground-surface" id="one-team" aria-labelledby="one-team-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="one-team-h">{a.whyH}</h2>
                <p>{a.whyP}</p>
              </div>
              <Hub className="nv-figure nv-figure--wide" label={L === "ar" ? "محور بثمانية مربعات على روابط متقطعة؛ يرتفع المربع تحت المؤشر ويصبح رابطه متصلاً" : "A hub with eight tiles on dashed links; the tile under the pointer rises and its link turns solid"} intensity={0.6} />
            </div>
            <ul className="rows span-6 start-7" role="list">
              {a.why.map(([title, body]) => <li key={title}><span className="rows__name">{title}<small>{body}</small></span></li>)}
            </ul>
          </div>
        </section>

        {/* the founder and team: hidden until lib/proof.ts holds the owner's real details */}
        {founder && (
          <section className="section" id="founder" aria-labelledby="founder-h">
            <div className="wrap grid grid--top">
              <div className="span-5">
                <div className="section-head">
                  <h2 id="founder-h">{a.founderH}</h2>
                  <p><b>{founder.name}</b>, {pick(t, founder.role)}</p>
                </div>
                <p>{pick(t, founder.story)}</p>
                {team?.locations && <p className="muted">{team.size} · {team.locations.join(", ")}</p>}
              </div>
              {founder.photo && (
                <div className="span-6 start-7 nv-photo"><img src={founder.photo} alt={founder.name} loading="lazy" /></div>
              )}
            </div>
          </section>
        )}
      </main>
      <Closing t={t} />
      <ActionBar t={t} />
    </>
  );
}

export function ContactPage({ t }: { t: Dict }) {
  const c = t.contact;
  return (
    <>
      <Nav t={t} current="contact" alt={other(t, "/contact")} />
      <main id="top">
        <section className="section nv-contact" id="start" aria-labelledby="start-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h1 id="start-h">{c.h1}</h1>
                <p>{c.lede}</p>
              </div>
              <h2 className="nv-sub">{c.nextH}</h2>
              <ol className="rows nv-steps" role="list">
                {c.next.map(([title, body]) => <li key={title}><span className="rows__name">{title}<small>{body}</small></span></li>)}
              </ol>
              <div className="nv-photo nv-photo--small"><Photo k="deal" locale={t.locale} sizes="(max-width: 1023px) 100vw, 40vw" /></div>
            </div>
            <div className="card span-6 start-7">
              <ContactForm t={t} />
            </div>
          </div>
        </section>
      </main>
      <Closing t={t} />
    </>
  );
}

export function PrivacyPage({ t }: { t: Dict }) {
  const p = t.privacy;
  return (
    <>
      <Nav t={t} alt={other(t, "/privacy")} />
      <main id="top">
        <section className="section" id="privacy" aria-labelledby="privacy-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h1 id="privacy-h">{p.h1}</h1>
                <p>{p.p}</p>
              </div>
            </div>
            <div className="faq span-6 start-7">
              {p.items.map(([h, b]) => <div className="faq__item" key={h}><h2>{h}</h2><p>{b}</p></div>)}
            </div>
          </div>
        </section>
      </main>
      <Closing t={t} />
      <ActionBar t={t} />
    </>
  );
}

export function RequestPage({ t, status }: { t: Dict; status?: string }) {
  const key = status === "fields" || status === "failed" ? status : "sent";
  const c = t.request[key];
  return (
    <>
      <Nav t={t} alt={other(t, `/request?status=${key}`)} />
      <main id="top">
        <section className="section" id="request" aria-labelledby="request-h">
          <div className="wrap grid grid--top">
            <div className="span-6">
              <div className="section-head">
                <h1 id="request-h">{c.h}</h1>
                <p role="status">{c.p}</p>
              </div>
              <a className="btn btn--primary" href={c.link[1]}>{c.link[0]}<Arrow rtl={t.dir === "rtl"} /></a>
            </div>
          </div>
        </section>
      </main>
      <Closing t={t} />
    </>
  );
}

export function CasesPage({ t }: { t: Dict }) {
  const c = t.cases;
  return (
    <>
      <Nav t={t} current="cases" alt={other(t, "/case-studies")} />
      <main id="top">
        <section className="section" id="cases" aria-labelledby="cases-h">
          <div className="wrap">
            <div className="section-head">
              <h1 id="cases-h">{c.h1}</h1>
              <p>{c.lede}</p>
            </div>
            <div className="nv-cards">
              {caseStudies.map((s) => (
                <article className="nv-card" key={s.slug} id={s.slug}>
                  <p className="nv-card__label">{s.client}</p>
                  <h2 className="nv-card__title">{pick(t, s.title)}</h2>
                  <p className="nv-card__body">{pick(t, s.summary)}</p>
                  <ul className="nv-card__list" role="list">{s.results.map((r) => <li key={r.en}>{pick(t, r)}</li>)}</ul>
                </article>
              ))}
            </div>
            {logos.length > 0 && (
              <>
                <h2 className="nv-sub">{c.logosH}</h2>
                <ul className="nv-logos" role="list">{logos.map((l) => <li key={l.name}><img src={`/assets/clients/${l.file}`} alt={l.name} loading="lazy" /></li>)}</ul>
              </>
            )}
            {testimonials.length > 0 && (
              <>
                <h2 className="nv-sub">{c.quotesH}</h2>
                <div className="nv-quotes">
                  {testimonials.map((q) => (
                    <figure className="nv-quote" key={q.name}>
                      <blockquote><p>{pick(t, q.quote)}</p></blockquote>
                      <figcaption><b>{q.name}</b> <span>{pick(t, q.role)}, {q.company}</span></figcaption>
                    </figure>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </main>
      <Closing t={t} />
      <ActionBar t={t} />
    </>
  );
}

export function NotFoundPage({ t }: { t: Dict }) {
  return (
    <>
      <Nav t={t} alt={path(t.locale === "en" ? "ar" : "en", "/")} />
      <main id="top">
        <section className="section" id="missing" aria-labelledby="missing-h">
          <div className="wrap">
            <div className="section-head">
              <h1 id="missing-h">{t.notFound.h}</h1>
              <p>{t.notFound.p}</p>
            </div>
            <a className="btn btn--primary" href={path(t.locale, "/")}>{t.notFound.link}<Arrow rtl={t.dir === "rtl"} /></a>
          </div>
        </section>
      </main>
      <Closing t={t} />
    </>
  );
}
