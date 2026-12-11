import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categories, siteName, siteUrl } from "@/lib/data";
import { createPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return categories.map((service) => ({ slug: `${service.slug}.html` }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = categories.find((item) => item.slug === slug.replace(/\.html$/, ""));
  if (!service) return { title: "Spa treatment", robots: { index: false, follow: false } };
  return createPageMetadata({ title: service.title, description: service.description, path: `/treatments/${service.slug}.html` });
}

export default async function TreatmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = categories.find((item) => item.slug === slug.replace(/\.html$/, ""));
  if (!service) notFound();
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    serviceType: "Spa treatment",
    provider: { "@type": "DaySpa", name: siteName, url: siteUrl },
    url: `${siteUrl}/treatments/${service.slug}.html`,
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
    <section className="page-hero"><div className="wrap"><div className="eyebrow"><Link href="/treatments.html">TREATMENTS</Link> / SOMA HOUSE</div><h1 className="page-title">{service.title}</h1><p className="muted">{service.description}</p></div></section>
    <section className="page-content wrap spa-treatment-detail"><div className="spa-treatment-illustration" aria-hidden="true"><span>✳</span><b>{service.duration}</b></div><div className="spa-treatment-copy"><div className="eyebrow">A MOMENT FOR YOU</div><h2>{service.bestFor}.</h2><p className="muted">Your therapist will check in about pressure, preferences and any areas to avoid before the treatment begins. You can ask for an adjustment or pause at any time.</p><dl><div><dt>Time</dt><dd>{service.duration}</dd></div><div><dt>Good to know</dt><dd>Personalized to your comfort</dd></div><div><dt>Booking</dt><dd>Ask us about current rates and availability</dd></div></dl><Link className="btn" href="/contact-us.html">Request this treatment <span>↗</span></Link></div></section>
    <section className="section spa-treatment-flow"><div className="wrap"><div className="section-head"><div><div className="eyebrow">YOUR SESSION</div><h2>Considered from the first hello.</h2><p className="muted">A few clear steps help you settle into {service.title.toLowerCase()} with confidence.</p></div></div><div className="spa-visit-details"><article><span>01</span><h3>Talk it through</h3><p>Share what you are hoping for, your pressure preference and any areas you want the therapist to avoid.</p></article><article><span>02</span><h3>Settle into the ritual</h3><p>Your session follows the treatment style described above, with time to ask questions before it begins.</p></article><article><span>03</span><h3>Adjust as you need</h3><p>Ask for more or less pressure, a change of focus or a pause whenever you need one.</p></article><article><span>04</span><h3>Take a quiet moment</h3><p>Give yourself a little time to get ready and return to your day at a comfortable pace.</p></article></div></div></section>
    <section className="section soft-section"><div className="wrap spa-care-note"><div><div className="eyebrow">GOOD TO KNOW</div><h2>Is this treatment right for me?</h2><p className="muted">{service.bestFor}. If you have a health concern, sensitivity, allergy or are unsure whether massage or a body treatment is suitable for you, speak with a qualified health professional and tell the spa before booking.</p></div><div className="panel"><strong>Personal comfort</strong><p className="muted">Spa treatments are for relaxation and general wellbeing. They are not medical care, and you can stop or adjust the session at any time.</p><Link className="text-link" href="/faq.html">Read common questions →</Link></div></div></section>
    <section className="section soft-section"><div className="wrap"><div className="section-head"><div><div className="eyebrow">EXPLORE MORE</div><h2>Another way to unwind.</h2></div><Link href="/treatments.html" className="arrow">ALL TREATMENTS ↗</Link></div><div className="spa-related-list">{categories.filter((item) => item.slug !== service.slug).slice(0, 3).map((item) => <Link href={`/treatments/${item.slug}.html`} key={item.slug}><span>{item.duration}</span><b>{item.title}</b><i>↗</i></Link>)}</div></div></section>
  </>;
}
