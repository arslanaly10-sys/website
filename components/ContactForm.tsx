import type { Dict } from "@/lib/i18n/types";

/* The kit's booking-form (system.md, Forms): system.js checks it on submit, shows each error under its field, posts it
   to data-endpoint (our own /api/contact) and shows data-sent only after that answers. Without JavaScript it posts
   as a plain form and /api/contact answers with the request page in the form's own language. */
export default function ContactForm({ t }: { t: Dict }) {
  const f = t.form;
  return (
    <form className="form" action="/api/contact" method="post" data-endpoint="/api/contact" data-sent={f.sent} noValidate>
      <input type="hidden" name="locale" value={t.locale} />
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-website">{f.honeypot}</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="field">
        <label htmlFor="f-name">{f.name}</label>
        <input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
        <p className="field__error" id="f-name-err" hidden>{f.nameErr}</p>
      </div>
      <div className="field">
        <label htmlFor="f-email">{f.email}</label>
        <input id="f-email" name="email" type="email" dir="ltr" autoComplete="email" inputMode="email" required aria-describedby="f-email-err" />
        <p className="field__error" id="f-email-err" hidden>{f.emailErr}</p>
      </div>
      <div className="field">
        <label htmlFor="f-company">{f.company}</label>
        <input id="f-company" name="company" type="text" autoComplete="organization" />
      </div>
      <div className="field">
        <label htmlFor="f-interest">{f.interest}</label>
        <select id="f-interest" name="interest" defaultValue={f.interests[0]}>
          {f.interests.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div className="field field--full">
        <label htmlFor="f-message">{f.message}</label>
        <textarea id="f-message" name="message" rows={4} />
      </div>
      <div className="btn-row">
        <button className="btn btn--primary" type="submit">{t.ui.cta}</button>
      </div>
      <p className="form__status" role="status" data-form-status />
      <p className="t-small muted">{f.hint}</p>
    </form>
  );
}
