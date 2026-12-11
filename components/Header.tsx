"use client";
import Link from "next/link";
import { useState } from "react";
const links = [
  ["Treatments", "/treatments.html"],
  ["Cities", "/location.html"],
  ["Our approach", "/about.html"],
  ["Journal", "/blog.html"],
  ["FAQs", "/faq.html"],
];
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="wrap nav">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none">
              <path d="M24 37c-8-5-13-11-13-17 0-4 3-7 7-7 3 0 5 2 6 5 1-3 3-5 6-5 4 0 7 3 7 7 0 6-5 12-13 17Z" stroke="currentColor" strokeWidth="1.6" />
              <path d="M24 36V18M16 22l8 8 8-8" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </span>
          <span>
            Soma House<small>SPA · BODY · MIND</small>
          </span>
        </Link>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
          <span>Menu</span>
        </button>
        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map(([label, url]) => (
            <Link key={url} href={url} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <Link
            href="/contact-us.html"
            className="nav-cta"
            onClick={() => setOpen(false)}
          >
            Book a treatment <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
