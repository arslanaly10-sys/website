import { NextResponse } from "next/server";

const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    // The site's form posts FormData (system.js); JSON is accepted too, for other clients.
    const type = req.headers.get("content-type") ?? "";
    body = type.includes("application/json")
      ? await req.json()
      : Object.fromEntries((await req.formData()).entries());
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  // Honeypot field: real visitors never fill it.
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const lead = {
    name: clean(body.name, 200),
    email: clean(body.email, 200),
    company: clean(body.company, 200),
    region: clean(body.region, 100),
    interest: clean(body.interest, 200),
    message: clean(body.message),
    submittedAt: new Date().toISOString(),
    source: "northvane-website",
  };
  if (!lead.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(lead.email)) {
    return NextResponse.json({ error: "Please add your name and a valid work email." }, { status: 400 });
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
      return NextResponse.json({ error: "We couldn't send your request. Please email us instead." }, { status: 502 });
    }
  } else {
    // No webhook configured yet: the lead is recorded in the Vercel runtime logs.
    console.log("New contact request", JSON.stringify(lead));
  }
  return NextResponse.json({ ok: true });
}
