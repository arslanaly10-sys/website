import Link from "next/link";
import type { Offer } from "@/lib/content";

export default function OfferCard({ offer, kicker }: { offer: Offer; kicker?: string }) {
  const [name, duration, pricing, body] = offer;
  return (
    <div className="of">
      {kicker && <span className="mute" style={{ fontSize: 14, fontWeight: 600 }}>{kicker}</span>}
      <h3>{name}</h3>
      <div className="d"><span>{duration}</span><span>{pricing}</span></div>
      <p>{body}</p>
      <Link className="cta ghost" href="/contact" style={{ justifySelf: "start" }}>Start here</Link>
    </div>
  );
}
