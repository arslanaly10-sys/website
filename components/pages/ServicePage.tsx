import type { Dict, ServiceSlug } from "@/lib/i18n/types";
import { ActionBar, Closing, Cta, Nav } from "@/components/Kit";
import Photo from "@/components/Photo";
import { path, practicePath, servicePath } from "@/lib/site";

/* One page per service: a split hero with its photograph, what you get, how it runs and who it suits, questions,
   then the two other services in the same practice. */
export default function ServicePage({ t, slug }: { t: Dict; slug: ServiceSlug }) {
  const L = t.locale;
  const s = t.services.find((x) => x.slug === slug)!;
  const p = t.practices.find((x) => x.slug === s.practice)!;
  const related = t.services.filter((x) => x.practice === s.practice && x.slug !== slug);
  return (
    <>
      <Nav t={t} current={slug} alt={path(L === "en" ? "ar" : "en", `/services/${slug}`)} />
      <main id="top">
        <section className="hero hero--split nv-service-hero" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-6">
                <p className="nv-kicker"><a href={practicePath(L, p.slug)}>{p.label}</a> <span aria-hidden="true">/</span> {s.name}</p>
                <h1 id="hero-h">{s.heading}</h1>
                <p className="hero__lead">{s.lede}</p>
                <div className="btn-row">
                  <Cta t={t} />
                  <a className="btn btn--secondary" href="#get">{t.servicePage.getH}</a>
                </div>
              </div>
              <div className="hero__media span-6 start-7 nv-photo">
                <Photo k={s.photo} locale={L} sizes="(max-width: 1023px) 100vw, 50vw" priority />
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="get" aria-labelledby="get-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="get-h">{t.servicePage.getH}</h2>
                <p>{t.servicePage.getP}</p>
              </div>
              <dl className="nv-facts">
                {s.facts.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            </div>
            <ul className="rows span-6 start-7" role="list">
              {s.deliverables.map(([title, body]) => (
                <li key={title}><span className="rows__name">{title}<small>{body}</small></span></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section ground-surface" id="process" aria-labelledby="process-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="process-h">{t.servicePage.howH}</h2>
              </div>
              <ol className="rows nv-steps" role="list">
                {s.steps.map(([title, body]) => (
                  <li key={title}><span className="rows__name">{title}<small>{body}</small></span></li>
                ))}
              </ol>
            </div>
            <div className="span-6 start-7">
              <div className="section-head">
                <h2 id="fit-h">{t.servicePage.fitH}</h2>
                <p>{t.servicePage.fitP}</p>
              </div>
              <ul className="nv-checks" role="list" aria-labelledby="fit-h">
                {s.fit.map((f) => <li key={f}>{f}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="questions" aria-labelledby="questions-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="questions-h">{t.ui.questions}</h2>
              </div>
              <a className="link" href={path(L, "/contact")}>{t.ui.contact}</a>
            </div>
            <div className="faq span-6 start-7">
              {s.faq.map(([q, a]) => (
                <details className="faq__item" key={q} open><summary>{q}</summary><p>{a}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section className="section ground-surface" id="related" aria-labelledby="related-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="related-h">{t.ui.related}</h2>
            </div>
            <div className="nv-cards nv-cards--two">
              {related.map((r) => (
                <article className="nv-card nv-card--photo" key={r.slug}>
                  <div className="nv-card__media"><Photo k={r.photo} locale={L} sizes="(max-width: 1023px) 100vw, 50vw" /></div>
                  <h3><a href={servicePath(L, r.slug)}>{r.name}</a></h3>
                  <p className="nv-card__body">{r.short}</p>
                  <span className="nv-card__more" aria-hidden="true">{t.ui.learnMore}</span>
                </article>
              ))}
            </div>
            <p className="nv-all"><a className="link" href={practicePath(L, p.slug)}>{p.label}: {t.ui.allServices}</a></p>
          </div>
        </section>
      </main>
      <Closing t={t} />
      <ActionBar t={t} />
    </>
  );
}
