import { Branches, Plot, Relay } from "@lucasmarkes/hairline/react";
import type { Dict, PracticeSlug } from "@/lib/i18n/types";
import { ActionBar, Closing, Cta, Nav } from "@/components/Kit";
import Photo from "@/components/Photo";
import { path, servicePath } from "@/lib/site";

/* one Hairline figure per practice, in its process section: the work drawn as the thing it moves */
const figures = {
  growth: { Figure: Plot, label: { en: "A bar chart of seven tabs that lift as the pointer brushes them", ar: "رسم بياني من سبعة أعمدة ترتفع حين يمر عليها المؤشر" } },
  "ai-automation": { Figure: Relay, label: { en: "A hub with four branches; the path to the tile under the pointer lights hop by hop", ar: "محور بأربعة فروع يضيء مساره خطوة بخطوة نحو المربع تحت المؤشر" } },
  software: { Figure: Branches, label: { en: "A commit graph with a branch forking off main and merging back", ar: "مخطط تفرعات برمجية يتفرع فيه فرع عن الأساس ثم يندمج معه" } },
} as const;

export default function PracticePage({ t, slug }: { t: Dict; slug: PracticeSlug }) {
  const L = t.locale;
  const p = t.practices.find((x) => x.slug === slug)!;
  const services = t.services.filter((s) => s.practice === slug);
  const { Figure, label } = figures[slug];
  const lower = (s: string) => (L === "en" ? s.replace(/^\w/, (c) => c.toLowerCase()) : s);
  return (
    <>
      <Nav t={t} current={slug} alt={path(L === "en" ? "ar" : "en", `/${slug}`)} />
      <main id="top">
        <section className="hero hero--statement" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text hero__in">
              <div>
                <p className="nv-kicker"><a href={`${path(L, "/")}#services`}>{t.ui.services}</a> <span aria-hidden="true">/</span> {p.label}</p>
                <h1 id="hero-h">{p.heading}</h1>
                <p className="hero__lead">{p.lede}</p>
                <div className="btn-row">
                  <Cta t={t} />
                  <a className="btn btn--secondary" href="#services">{t.practicePage.servicesH(p.label)}</a>
                </div>
              </div>
              <dl className="hero__facts">
                {p.facts.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="section" id="services" aria-labelledby="services-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="services-h">{t.practicePage.servicesH(p.label)}</h2>
              <p>{t.practicePage.servicesP}</p>
            </div>
            <div className="nv-cards">
              {services.map((s) => (
                <article className="nv-card nv-card--photo" key={s.slug}>
                  <div className="nv-card__media"><Photo k={s.photo} locale={L} sizes="(max-width: 1023px) 100vw, 33vw" /></div>
                  <h3><a href={servicePath(L, s.slug)}>{s.name}</a></h3>
                  <p className="nv-card__body">{s.short}</p>
                  <span className="nv-card__more" aria-hidden="true">{t.ui.learnMore}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section ground-surface" id="process" aria-labelledby="process-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="process-h">{t.practicePage.howH}</h2>
                <p>{t.practicePage.howP}</p>
              </div>
              <Figure className="nv-figure" label={label[L]} intensity={0.6} />
            </div>
            <ol className="rows span-6 start-7 nv-steps" role="list">
              {p.steps.map(([title, body]) => (
                <li key={title}><span className="rows__name">{title}<small>{body}</small></span></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="pricing" aria-labelledby="pricing-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="pricing-h">{t.practicePage.pricingH}</h2>
                <p>{t.practicePage.pricingP}</p>
              </div>
              <p className="nv-tag"><b>{p.offers[0][1]}</b><span>{p.offers[0][0]}, {lower(p.offers[0][2])}</span></p>
            </div>
            <ul className="rows span-6 start-7" role="list">
              {p.offers.map(([name, len, pricing, body]) => (
                <li key={name}>
                  <span className="rows__name">{name}<small>{body}</small></span>
                  <span className="rows__value">{len}, {lower(pricing)}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section ground-surface" id="questions" aria-labelledby="questions-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="questions-h">{t.ui.questions}</h2>
                <p className="muted">{t.practicePage.faqP}</p>
              </div>
              <a className="link" href={path(L, "/contact")}>{t.ui.contact}</a>
            </div>
            <div className="faq span-6 start-7">
              {p.faq.map(([q, a]) => (
                <details className="faq__item" key={q} open><summary>{q}</summary><p>{a}</p></details>
              ))}
              {t.home.faq.slice(2, 4).map(([q, a]) => (
                <details className="faq__item nv-wide" key={q} open><summary>{q}</summary><p>{a}</p></details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Closing t={t} />
      <ActionBar t={t} />
    </>
  );
}

