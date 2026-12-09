"use client";
import Link from "next/link";
import { useState } from "react";
const links = [["Discover", "/creators.html"], ["Rooms", "/Category.html"], ["Creators", "/location.html"], ["Watch", "/videos.html"], ["Community", "/blog.html"], ["About", "/about.html"]];
export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="header"><div className="wrap nav">
    <Link href="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark">CS</span><span>CamSession<small>LIVE YOUR MOMENT</small></span></Link>
    <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}<span>Menu</span></button>
    <nav className={open ? "nav-links open" : "nav-links"}>{links.map(([label, url]) => <Link key={url} href={url} onClick={() => setOpen(false)}>{label}</Link>)}<Link href="/contact-us.html" className="nav-cta" onClick={() => setOpen(false)}>Get started <span aria-hidden="true">↗</span></Link></nav>
  </div></header>;
}
