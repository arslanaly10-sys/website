import { NextResponse } from "next/server";

const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  // A plain form post (JavaScript off) gets a page, not JSON: a 303 to /request with the outcome.
  // system.js sends Accept: application/json and keeps the JSON answers below.
  const page = !(req.headers.get("accept") ?? "").includes("application/json");
  // the Arabic form sends locale=ar, so its no-JavaScript answer is the Arabic request page
  let base = (req.headers.get("referer") ?? "").includes("/ar/") ? "/ar" : "";
  const answer = (status: "sent" | "fields" | "failed", json: Record<string, unknown>, code = 200) =>
    page ? NextResponse.redirect(new URL(`${base}/request?status=${status}`, req.url), 303) : NextResponse.json(json, { status: code });
  let body: Record<string, unknown>;
  try {
    // The site's form posts FormData (system.js); JSON is accepted too, for other clients.
    const type = req.headers.get("content-type") ?? "";
    body = type.includes("application/json")
      ? await req.json()
      : Object.fromEntries((await req.formData()).entries());
  } catch {
    return answer("fields", { error: "Invalid request" }, 400);
  }
  if (body.locale === "ar") base = "/ar";
  // Honeypot field: real visitors never fill it.
  if (clean(body.website)) return answer("sent", { ok: true });

  const lead = {
    name: clean(body.name, 200),
    email: clean(body.email, 200),
    company: clean(body.company, 200),
    region: clean(body.region, 100),
    interest: clean(body.interest, 200),
    locale: clean(body.locale, 5) || "en",
    message: clean(body.message),
    submittedAt: new Date().toISOString(),
    source: "northvane-website",
  };
  if (!lead.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(lead.email)) {
    return answer("fields", { error: "Add your name and a valid work email" }, 400);
  }

  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (hook) {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    }).catch(() => null);
    if (!res || !res.ok) {
      console.error("Contact webhook failed", res?.status);
      return answer("failed", { error: "The request did not reach the team. Wait a minute and send it again" }, 502);
    }
  } else {
    // No webhook configured yet: the lead is recorded in the Vercel runtime logs.
    console.log("New contact request", JSON.stringify(lead));
  }
  return answer("sent", { ok: true });
}
