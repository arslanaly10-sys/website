import { MAIN_ACTION } from "@/components/Kit";

/* The kit's booking-form (system.md, Forms): system.js checks it on submit, shows each error under its
   field, posts it to data-endpoint (our own /api/contact) and shows data-sent only after that answers. */
export default function ContactForm() {
  return (
    <form
      className="form"
      action="/api/contact"
      method="post"
      data-endpoint="/api/contact"
      data-sent="Your audit request is in. We reply within one business day with a time for the call."
      noValidate
    >
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-website">Leave this empty</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="field">
        <label htmlFor="f-name">Your name</label>
        <input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
        <p className="field__error" id="f-name-err" hidden>Write your name, so we know who to reply to.</p>
      </div>
      <div className="field">
        <label htmlFor="f-email">Work email</label>
        <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="f-email-err" />
        <p className="field__error" id="f-email-err" hidden>Write an email address with an @, like name@company.com.</p>
      </div>
      <div className="field">
        <label htmlFor="f-company">Company</label>
        <input id="f-company" name="company" type="text" autoComplete="organization" />
      </div>
      <div className="field">
        <label htmlFor="f-interest">What you need most</label>
        <select id="f-interest" name="interest" defaultValue="More qualified sales meetings">
          <option>More qualified sales meetings</option>
          <option>AI agents or workflow automation</option>
          <option>Custom software or a product build</option>
          <option>Not sure yet</option>
        </select>
      </div>
      <div className="field field--full">
        <label htmlFor="f-message">Your goals, tools and timeline</label>
        <textarea id="f-message" name="message" rows={4} />
      </div>
      <div className="btn-row">
        <button className="btn btn--primary" type="submit">{MAIN_ACTION}</button>
      </div>
      <p className="form__status" role="status" data-form-status />
      <p className="t-small muted">Free and 30 minutes long. We reply within one business day</p>
    </form>
  );
}
