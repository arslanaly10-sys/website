import type { Dict } from "@/lib/i18n/types";
import { caseStudies, hasProof, logos, testimonials } from "@/lib/proof";
import { path } from "@/lib/site";

/* The proof band: client logos, quotes and case-study results, only from lib/proof.ts, never invented.
   While every list is empty it renders nothing at all. */
export default function Proof({ t }: { t: Dict }) {
  if (!hasProof()) return null;
  const L = t.locale;
  const pick = (v: { en: string; ar?: string }) => (L === "ar" && v.ar ? v.ar : v.en);
  return (
    <section className="section" id="proof" aria-labelledby="proof-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="proof-h">{t.home.proofH}</h2>
          <p>{t.home.proofP}</p>
        </div>
        {logos.length > 0 && (
          <ul className="nv-logos" role="list" aria-label={t.cases.logosH}>
            {logos.map((l) => (
              <li key={l.name}><img src={`/assets/clients/${l.file}`} alt={l.name} loading="lazy" /></li>
            ))}
          </ul>
        )}
        {testimonials.length > 0 && (
          <div className="nv-quotes">
            {testimonials.map((q) => (
              <figure className="nv-quote" key={q.name}>
                <blockquote><p>{pick(q.quote)}</p></blockquote>
                <figcaption><b>{q.name}</b> <span>{pick(q.role)}, {q.company}</span></figcaption>
              </figure>
            ))}
          </div>
        )}
        {caseStudies.length > 0 && (
          <p><a className="link" href={path(L, "/case-studies")}>{t.ui.caseStudies}</a></p>
        )}
      </div>
    </section>
  );
}
