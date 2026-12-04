import { CaretDown, List, X } from "@phosphor-icons/react/ssr";
import Mark from "@/components/Mark";
import type { Dict } from "@/lib/i18n/types";
import { ctaHref, otherLocale, path, practicePath, servicePath } from "@/lib/site";
import { caseStudies } from "@/lib/proof";

/* The shared parts of every page, in the markup of the design kit in public/assets (system.css, system.js, motion,
   layout), for either language. `alt` is this page's path in the other language, for the language switch. */

/* the kit's drawn arrow; in Arabic it is drawn pointing left (and nudges left on hover, site.css) */
export function Arrow({ rtl = false }: { rtl?: boolean }) {
  return rtl ? (
    <svg className="m-arrow m-arrow--rtl" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M11 6H3" />
      <path className="m-arrow__head" d="M7.5 2.5 4 6l3.5 3.5" />
    </svg>
  ) : (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

export function Cta({ t, className = "btn btn--primary", arrow = true }: { t: Dict; className?: string; arrow?: boolean }) {
  return (
    <a className={className} href={ctaHref(t.locale)}>
      {t.ui.cta}
      {arrow && <Arrow rtl={t.dir === "rtl"} />}
    </a>
  );
}

export function Nav({ t, current, alt }: { t: Dict; current?: string; alt: string }) {
  const L = t.locale;
  const cur = (key: string) => (current === key ? { "aria-current": "page" as const } : {});
  const services = (slugs: string[]) => t.services.filter((s) => slugs.includes(s.slug));
  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">{t.ui.skip}</a>
        <a className="nav__logo" href={path(L, "/")}>
          <Mark className="nv-mark" />
          {t.meta.siteName}
        </a>
        <nav className="nav__links" aria-label={t.ui.menu}>
          <div className="nav__item">
            <a className="nav__link" href={`${path(L, "/")}#services`} {...cur("services")}>
              {t.ui.services} <CaretDown className="chev" size={12} weight="bold" aria-hidden="true" />
            </a>
            <button className="nav__expand" type="button"><CaretDown size={16} aria-hidden="true" /></button>
            {/* navbar.gallery's common mega menu: one column per practice with its service pages, and a panel for the one action */}
            <div className="nav__menu">
              <div className="wrap grid">
                {t.practices.map((p) => (
                  <div className="menu-col span-3" key={p.slug}>
                    <a className="menu-col__head" href={practicePath(L, p.slug)} {...cur(p.slug)}>
                      {p.label}
                      <span>{p.promise}</span>
                    </a>
                    <ul className="menu-col__list">
                      {services(p.services).map((s) => (
                        <li key={s.slug}><a href={servicePath(L, s.slug)} {...cur(s.slug)}>{s.name}</a></li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="menu-feature span-3">
                  <p className="menu-feature__title">{t.ui.cta}</p>
                  <p>{t.ui.ctaHint}</p>
                  <a className="link" href={ctaHref(L)}>{t.ui.contact}</a>
                </div>
              </div>
            </div>
          </div>
          <div className="nav__item"><a className="nav__link" href={`${path(L, "/")}#how`}>{t.ui.how}</a></div>
          <div className="nav__item"><a className="nav__link" href={`${path(L, "/")}#pricing`}>{t.ui.pricing}</a></div>
          {caseStudies.length > 0 && (
            <div className="nav__item"><a className="nav__link" href={path(L, "/case-studies")} {...cur("cases")}>{t.ui.caseStudies}</a></div>
          )}
          <div className="nav__item"><a className="nav__link" href={path(L, "/about")} {...cur("about")}>{t.ui.about}</a></div>
          <div className="nav__item nv-lang-item">
            <a className="nav__link nv-lang" href={alt} hrefLang={otherLocale(L)} lang={otherLocale(L)} aria-label={t.ui.switchAria}>
              {t.ui.switchLabel}
            </a>
          </div>
        </nav>
        <div className="nav__actions">
          <a className="nv-lang nv-lang--bar" href={alt} hrefLang={otherLocale(L)} lang={otherLocale(L)} aria-label={t.ui.switchAria}>
            {t.ui.switchLabel}
          </a>
          <Cta t={t} arrow={false} />
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label={t.ui.menu} data-own-icons="">
          <List className="nv-toggle-open" size={20} aria-hidden="true" />
          <X className="nv-toggle-close" size={20} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

export function Closing({ t }: { t: Dict }) {
  const L = t.locale;
  const year = new Date().getFullYear();
  return (
    <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">{t.ui.closingH}</h2>
            <p>{t.ui.closingP}</p>
          </div>
          {/* the action with its risk-reducer beside it (a cta.gallery pattern): only facts the page already states */}
          <div className="nv-cta">
            <Cta t={t} className="btn btn--primary btn--xl" />
            <p>{t.ui.ctaHint}</p>
          </div>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-3 stack-4">
              <a className="footer__mark" href={path(L, "/")}>
                <Mark className="nv-mark" />
                {t.meta.siteName}
              </a>
            </div>
            {t.practices.map((p) => (
              <div className="span-2 footer__col" key={p.slug}>
                <h3><a href={practicePath(L, p.slug)}>{p.label}</a></h3>
                <ul>
                  {t.services.filter((s) => s.practice === p.slug).map((s) => (
                    <li key={s.slug}><a href={servicePath(L, s.slug)}>{s.name}</a></li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="span-3 footer__col">
              <h3>{t.ui.company}</h3>
              <ul>
                <li><a href={path(L, "/about")}>{t.ui.about}</a></li>
                {caseStudies.length > 0 && <li><a href={path(L, "/case-studies")}>{t.ui.caseStudies}</a></li>}
                <li><a href={`${path(L, "/")}#pricing`}>{t.ui.pricing}</a></li>
                <li><a href={path(L, "/contact")}>{t.ui.contact}</a></li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>&copy; {year} {t.meta.siteName} &nbsp; <a href={path(L, "/privacy")}>{t.ui.privacy}</a></span>
            <details className="credits">
              <summary>{t.ui.credits}</summary>
              <p>{t.ui.creditsBody}</p>
            </details>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* the phone's foot bar (system.md, Nav): system.js shows it once the hero's button has scrolled away */
export function ActionBar({ t }: { t: Dict }) {
  return (
    <nav className="actionbar" aria-label={t.ui.quick}>
      <Cta t={t} arrow={false} />
    </nav>
  );
}
