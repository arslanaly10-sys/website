"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Mark from "./Mark";

const links = [
  { href: "/growth", label: "Growth" },
  { href: "/ai-automation", label: "AI & Automation" },
  { href: "/software", label: "Software" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className="hdr">
      <div className="wrap">
        <Link className="brand" href="/">
          <Mark />
          Northvane
        </Link>
        <button
          className="burger"
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          Menu
        </button>
        <nav className={`menu${open ? " open" : ""}`} id="menu" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link className="cta" href="/contact">
          Book a strategy call
        </Link>
      </div>
    </header>
  );
}
