import Link from "next/link";
import Mark from "./Mark";

export default function Footer() {
  return (
    <footer className="band">
      <div className="wrap">
        <div>
          <Link className="brand" href="/">
            <Mark />
            Northvane
          </Link>
          <p style={{ marginTop: 12, maxWidth: "34ch" }}>Pipeline, automation and software for growing companies.</p>
        </div>
        <div>
          <h3>Growth</h3>
          <ul>
            <li><Link href="/growth">Outbound lead generation</Link></li>
            <li><Link href="/growth">Appointment setting</Link></li>
            <li><Link href="/growth">Inbound &amp; SEO</Link></li>
            <li><Link href="/growth">Paid media</Link></li>
          </ul>
        </div>
        <div>
          <h3>AI &amp; Automation</h3>
          <ul>
            <li><Link href="/ai-automation">AI agents</Link></li>
            <li><Link href="/ai-automation">Voice &amp; chat</Link></li>
            <li><Link href="/ai-automation">Workflow automation</Link></li>
            <li><Link href="/ai-automation">AI readiness audit</Link></li>
          </ul>
        </div>
        <div>
          <h3>Company</h3>
          <ul>
            <li><Link href="/software">Custom software</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} Northvane</span>
          <span>North America · UK &amp; Europe · GCC</span>
        </div>
      </div>
    </footer>
  );
}
