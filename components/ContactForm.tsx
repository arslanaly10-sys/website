"use client";
import { useState, type FormEvent } from "react";

type Status = { kind: "idle" | "sending" | "ok" | "error"; msg?: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!data.name?.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email?.trim() ?? "")) {
      setStatus({ kind: "error", msg: "Please add your name and a valid work email." });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      form.reset();
      setStatus({ kind: "ok", msg: `Thanks, ${data.name.trim()}. We'll reply within one business day.` });
    } catch (err) {
      setStatus({ kind: "error", msg: err instanceof Error ? err.message : "Something went wrong. Please try again." });
    }
  }
  return (
    <form onSubmit={onSubmit} noValidate>
      {/* Honeypot: hidden from people, filled by bots */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: "-9999px" }} aria-hidden="true" />
      <div className="row2">
        <label htmlFor="f-name">Full name<input id="f-name" name="name" autoComplete="name" required /></label>
        <label htmlFor="f-email">Work email<input id="f-email" name="email" type="email" autoComplete="email" required /></label>
      </div>
      <div className="row2">
        <label htmlFor="f-co">Company<input id="f-co" name="company" autoComplete="organization" /></label>
        <label htmlFor="f-reg">Region
          <select id="f-reg" name="region" defaultValue="North America">
            <option>North America</option><option>UK &amp; Europe</option><option>GCC</option><option>Other</option>
          </select>
        </label>
      </div>
      <label htmlFor="f-int">What do you need most?
        <select id="f-int" name="interest" defaultValue="More qualified leads and meetings">
          <option>More qualified leads and meetings</option>
          <option>AI agents or workflow automation</option>
          <option>Custom software or a product build</option>
          <option>Not sure yet, let&apos;s talk</option>
        </select>
      </label>
      <label htmlFor="f-msg">Tell us a bit more<textarea id="f-msg" name="message" placeholder="Your goals, current tools, and timeline" /></label>
      <button className="cta" type="submit" style={{ justifySelf: "start" }} disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending…" : "Send request"}
      </button>
      <div className={`ok${status.msg ? " on" : ""}`} role="status">{status.msg}</div>
    </form>
  );
}
