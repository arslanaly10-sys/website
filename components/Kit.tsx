import { CaretDown, List, X } from "@phosphor-icons/react/ssr";
import Mark from "@/components/Mark";
import { practices } from "@/lib/content";

/* The shared parts of every page, in the markup of the design kit in public/assets
   (system.css, system.js, motion, layout). `base` is "" on the home page, so links stay
   on-page anchors there, and "/" on inner pages, so the same links lead back home. */

export const MAIN_ACTION = "Book a free audit";

export function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

function Logo({ base }: { base: string }) {
  return (
    <a className="nav__logo" href={base ? "/" : "#top"}>
      <Mark className="nv-mark" />
      Northvane
    </a>
  );
}

export function Nav({ base = "", current }: { base?: string; current?: string }) {
  const cur = (slug: string) => (current === slug ? { "aria-current": "page" as const } : {});
  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <Logo base={base} />
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href={`${base}#services`} {...cur("services")}>
              Services{" "}
              <CaretDown className="chev" size={12} weight="bold" aria-hidden="true" />
            </a>
            {/* the phone sheet's expand button, given here so it carries the Phosphor caret (system.js adds its label and state) */}
            <button className="nav__expand" type="button"><CaretDown size={16} aria-hidden="true" /></button>
            {/* a mega menu after navbar.gallery's most common pattern: one column per practice, its services as links,
                and a feature panel for the one action */}
            <div className="nav__menu">
              <div className="wrap grid">
                {practices.map((p) => (
                  <div className="menu-col span-3" key={p.slug}>
                    <a className="menu-col__head" href={`/${p.slug}`} {...cur(p.slug)}>
                      {p.label}
                      <span>Starts with the {p.offers[0][0]}</span>
                    </a>
                    <ul className="menu-col__list">
                      {p.services.map(([t]) => (
                        <li key={t}><a href={`/${p.slug}#services`}>{t}</a></li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="menu-feature span-3">
                  <p className="menu-feature__title">Free audit call</p>
                  <p>30 minutes on your pipeline, manual work and tools, then a written list of the three changes worth making first</p>
                  <a className="link" href={`${base}#start`}>{MAIN_ACTION}</a>
                </div>
              </div>
            </div>
          </div>
          <div className="nav__item"><a className="nav__link" href={`${base}#process`}>Process</a></div>
          <div className="nav__item"><a className="nav__link" href={`${base}#pricing`}>Pricing</a></div>
          <div className="nav__item"><a className="nav__link" href={`${base}#tools`}>Tools</a></div>
          <div className="nav__item"><a className="nav__link" href="/about" {...cur("about")}>About</a></div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href={`${base}#start`}>{MAIN_ACTION}</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu" data-own-icons="">
          <List className="nv-toggle-open" size={20} aria-hidden="true" />
          <X className="nv-toggle-close" size={20} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

export function Closing({ base = "" }: { base?: string }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Book a free 30-minute audit</h2>
            <p>We review your pipeline and send the three changes worth making first.</p>
          </div>
          {/* the action with its risk-reducer beside it (a cta.gallery pattern): only facts the page already states */}
          <div className="nv-cta">
            <a className="btn btn--primary btn--xl" href={`${base}#start`}>
              {MAIN_ACTION}
              <Arrow />
            </a>
            <p>Free and 30 minutes long, with a written summary after the call</p>
          </div>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="footer__mark" href={base ? "/" : "#top"}>
                <Mark className="nv-mark" />
                Northvane
              </a>
            </div>
            {practices.map((p) => (
              <div className="span-2 footer__col" key={p.slug}>
                <h3>{p.label}</h3>
                <ul>
                  {p.short.slice(0, 2).map((s) => (
                    <li key={s}><a href={`/${p.slug}`}>{s}</a></li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="span-2 footer__col">
              <h3>Company</h3>
              <ul>
                <li><a href="/about">About</a></li>
                <li><a href={`${base}#pricing`}>Pricing</a></li>
                <li><a href={`${base}#questions`}>Questions</a></li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>&copy; {year} Northvane &nbsp; <a href="/privacy">Privacy</a></span>
            <details className="credits">
              <summary>Photo credits and trademarks</summary>
              <p>
                Photographs via Wikimedia Commons: notebook by Jan Kahánek (CC0);
                scattered paper by Brandi Redd (CC0). Tool logos from SVG Logos by Gil Barbara (CC0).
                Product names and logos are trademarks of their owners.
              </p>
            </details>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* the phone's foot bar (system.md, Nav): system.js shows it once the hero's button has scrolled away */
export function ActionBar({ base = "" }: { base?: string }) {
  return (
    <nav className="actionbar" aria-label="Quick actions">
      <a className="btn btn--primary" href={`${base}#start`}>{MAIN_ACTION}</a>
    </nav>
  );
}
