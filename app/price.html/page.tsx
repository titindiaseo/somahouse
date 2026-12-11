import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/lib/data";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Treatment guide",
  description: "Compare Soma House Spa treatments and session lengths.",
  path: "/price.html",
});

export default function Page() {
  return <>
    <section className="page-hero"><div className="wrap"><div className="eyebrow">PLAN YOUR PAUSE</div><h1 className="page-title">A guide to your treatment.</h1><p className="muted">Find a treatment length and style that fits your day. Contact us for current availability and rates.</p></div></section>
    <section className="page-content wrap"><div className="spa-price-list">{categories.map((service, index) => <article key={service.slug}><span>{String(index + 1).padStart(2, "0")}</span><div><h2>{service.title}</h2><p className="muted">{service.bestFor}</p></div><b>{service.duration}</b><Link href={`/treatments/${service.slug}.html`} aria-label={`Read about ${service.title}`}>↗</Link></article>)}</div><div className="notice"><strong>Rates & availability</strong><p>Contact the spa for current treatment rates, availability and any appointment details. Final prices and cancellation terms should be confirmed when booking.</p><Link className="text-link" href="/contact-us.html">Request an appointment →</Link></div></section>
  </>;
}
