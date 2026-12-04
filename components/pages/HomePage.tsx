import { CalendarCheck, Database, EnvelopeOpen, UserCheck } from "@phosphor-icons/react/ssr";
import type { Dict } from "@/lib/i18n/types";
import { ActionBar, Closing, Cta, Nav } from "@/components/Kit";
import Photo from "@/components/Photo";
import Proof from "@/components/Proof";
import { path, practicePath, servicePath } from "@/lib/site";

/* type: service
   hero: product (headline first, the live flow wide below it, after supahero.io), the lead's phrase rotating
   sections: services (three practices, outreach first), how (four steps, the picture-develops moment), who
   (industries, markets, the Gulf photograph), tools, proof (only when filled), pricing, questions, closing */

const flowIcons = [EnvelopeOpen, UserCheck, CalendarCheck, Database];

export default function HomePage({ t }: { t: Dict }) {
  const L = t.locale;
  const h = t.home;
  return (
    <>
      <Nav t={t} alt={path(L === "en" ? "ar" : "en", "/")} />
      <main id="top">
        <section className="hero hero--product nv-hero" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text hero__in">
              <div className="hero__head">
                <h1 id="hero-h">{h.h1}</h1>
                <p className="hero__lead">
                  {h.leadBefore}{" "}
                  {/* the rotating phrase: nv-hero.js cycles it; screen readers and no-script visitors get every phrase once */}
                  <span className="nv-rotate" aria-hidden="true" data-words={JSON.stringify(h.rotating)}>
                    <span className="nv-rotate__word">{h.rotating[0]}</span>
                  </span>
                  <span className="sr-only">{h.rotating.join(L === "ar" ? "، " : ", ")}</span>
                  {h.leadAfter}
                </p>
                <div className="btn-row">
                  <Cta t={t} />
                  <a className="btn btn--secondary" href="#how">{h.secondary}</a>
                </div>
              </div>
              {/* the hero's visual: an example of the work, a reply turning into a booked meeting, stepping through on a loop */}
              <div className="hero__stage nv-stage">
                <figure className="nv-flow" data-flow aria-labelledby="flow-h">
                  <figcaption className="nv-flow__top">
                    <span id="flow-h">{h.flowTitle}</span>
                    <span className="nv-chip">{t.ui.example}</span>
                  </figcaption>
                  <ol className="nv-flow__steps" role="list">
                    {h.flow.map(([title, body], i) => {
                      const Icon = flowIcons[i];
                      return (
                        <li className="nv-flow__step" key={title}>
                          <span className="nv-flow__icon"><Icon size={20} aria-hidden="true" /></span>
                          <b>{title}</b>
                          <span>{body}</span>
                        </li>
                      );
                    })}
                  </ol>
                  <div className="nv-flow__bar" aria-hidden="true"><i /></div>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="services" aria-labelledby="services-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="services-h">{h.servicesH}</h2>
              <p>{h.servicesP}</p>
            </div>
            <div className="nv-cards">
              {t.practices.map((p, i) => (
                <article className={`nv-card${i === 0 ? " nv-card--lead" : ""}`} key={p.slug}>
                  <p className="nv-card__label">
                    {p.label}
                    {i === 0 && <span className="nv-chip nv-chip--accent">{t.ui.mostStart}</span>}
                  </p>
                  <h3><a href={practicePath(L, p.slug)}>{p.promise}</a></h3>
                  <p className="nv-card__body">{p.blurb}</p>
                  <ul className="nv-card__list" role="list">
                    {t.services.filter((s) => s.practice === p.slug).map((s) => (
                      <li key={s.slug}><a href={servicePath(L, s.slug)}>{s.name}</a></li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section ground-surface" id="how" aria-labelledby="how-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="how-h">{h.howH}</h2>
                <p>{h.howP}</p>
              </div>
              <ol className="rows nv-steps" role="list">
                {h.how.map(([title, body]) => (
                  <li key={title}><span className="rows__name">{title}<small>{body}</small></span></li>
                ))}
              </ol>
            </div>
            <figure className="develop span-6 start-7" data-moment="picture-develops">
              <Photo k="meeting" locale={L} sizes="(max-width: 1023px) 100vw, 50vw" />
            </figure>
          </div>
        </section>

        <section className="section" id="who" aria-labelledby="who-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="who-h">{h.whoH}</h2>
                <p>{h.whoP}</p>
              </div>
              <h3 className="nv-sub">{h.industriesH}</h3>
              <ul className="rows" role="list">
                {h.industries.map(([title, body]) => (
                  <li key={title}><span className="rows__name">{title}<small>{body}</small></span></li>
                ))}
              </ul>
            </div>
            <div className="span-6 start-7">
              <div className="nv-photo nv-photo--wide"><Photo k="dubai" locale={L} sizes="(max-width: 1023px) 100vw, 50vw" /></div>
              <h3 className="nv-sub">{h.marketsH}</h3>
              <ul className="rows" role="list">
                {h.markets.map(([title, body]) => (
                  <li key={title}><span className="rows__name">{title}<small>{body}</small></span></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section ground-surface" id="tools" aria-labelledby="tools-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="tools-h">{h.toolsH}</h2>
              <p>{h.toolsP}</p>
            </div>
            <div className="ic-grid ic-grid--mosaic ic-grid--cols-4" dir="ltr">
              {h.tools.map(([file, name, use, shape]) => (
                <div className="ic-cell" key={file}>
                  <span className={`ic-tile ic-tile--48${shape?.includes("ic-wide") ? " ic-tile--wide" : ""}`}>
                    <img className={`ic ic-40 ${shape ?? ""}`} src={`/assets/icons/${file}.svg`} alt={`${name} logo`} width={40} height={40} loading="lazy" />
                  </span>
                  <div>
                    <div className="ic-cell__name">{name}</div>
                    <div className="ic-cell__meta" dir={t.dir}>{use}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Proof t={t} />

        <section className="section" id="pricing" aria-labelledby="pricing-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="pricing-h">{h.pricingH}</h2>
                <p>{h.pricingP}</p>
              </div>
              <p className="nv-tag"><b>{h.pricingTag[0]}</b><span>{h.pricingTag[1]}</span></p>
            </div>
            <ul className="rows span-6 start-7" role="list">
              {t.practices.map((p) => (
                <li key={p.slug}>
                  <span className="rows__name"><a href={practicePath(L, p.slug)}>{p.offers[0][0]}</a><small>{p.label}</small></span>
                  <span className="rows__value">{p.offers[0][1]}</span>
                </li>
              ))}
              <li>
                <span className="rows__name">{h.ongoing[0]}<small>{h.ongoing[1]}</small></span>
              </li>
            </ul>
          </div>
        </section>

        <section className="section" id="questions" aria-labelledby="questions-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="questions-h">{h.faqH}</h2>
                <p className="muted">{h.faqP}</p>
              </div>
              <a className="link" href={path(L, "/contact")}>{t.ui.contact}</a>
            </div>
            <div className="faq span-6 start-7">
              {h.faq.map(([q, a]) => (
                <details className="faq__item" key={q} open>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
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
