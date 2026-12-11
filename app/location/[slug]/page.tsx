import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createPageMetadata } from "@/lib/seo";
import { getMetroLocation, metroLocations } from "@/lib/locations";
import { siteUrl } from "@/lib/data";

type LocationPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return metroLocations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = getMetroLocation(slug);
  if (!location) return { title: "Location not found" };

  const title = `Spa & Massage in ${location.city}`;
  const description = `Explore massage, facial and spa treatments for ${location.city}, ${location.state}. Contact Soma House Spa to confirm appointment availability and venue details.`;
  return {
    ...createPageMetadata({ title, description, path: `/location/${location.slug}` }),
    keywords: [`spa in ${location.city}`, `massage in ${location.city}`, `facial in ${location.city}`, `Soma House Spa ${location.city}`],
  };
}

export default async function LocationPage({ params }: LocationPageProps) {
  const { slug } = await params;
  const location = getMetroLocation(slug);
  if (!location) notFound();

  const faqs = [
    {
      question: `Can I book a Soma House treatment in ${location.city}?`,
      answer: `Please contact Soma House to confirm current appointment availability and the exact venue in ${location.city}. This page does not represent a confirmed branch address, so wait for details before travelling.`,
    },
    {
      question: `Which treatment can I ask about in ${location.city}?`,
      answer: "The menu includes Swedish massage, deep tissue massage, aromatherapy, hot stone, facials and body care. Ask about the current options and session lengths when you enquire.",
    },
    {
      question: `How should I plan my visit in ${location.city}?`,
      answer: "Confirm the address, appointment time, treatment duration and current rate directly with the spa. Arrive a few minutes early and share any comfort or access needs before the session.",
    },
    {
      question: "Can I adjust the treatment once it begins?",
      answer: "Yes. Share your pressure preference before the session and ask for a change, a pause or a different focus at any time.",
    },
  ];
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Spa and massage information for ${location.city}`,
    description: `Treatment information and appointment planning for ${location.city}, ${location.state}.`,
    url: `${siteUrl}/location/${location.slug}`,
    about: { "@type": "City", name: location.city, containedInPlace: { "@type": "AdministrativeArea", name: location.state } },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    <section className="page-hero">
      <div className="wrap">
        <div className="eyebrow">SOMA HOUSE · {location.state.toUpperCase()}</div>
        <h1 className="page-title">Spa &amp; massage in {location.city}.</h1>
        <p className="muted">Explore thoughtful massage, facial and body treatments, then ask us to confirm current appointment availability and venue details in {location.city}.</p>
      </div>
    </section>
    <section className="page-content wrap metro-location-content">
      <div className="metro-location-intro">
        <div>
          <div className="eyebrow">A THOUGHTFUL PAUSE</div>
          <h2>Choose care that fits your day.</h2>
          <p className="muted">From a gentle full-body reset to focused work on tired muscles, the Soma House menu gives you a clear place to begin. Share your preferences and questions when you enquire; your comfort guides the session.</p>
          <p className="muted">{location.planningNote}</p>
        </div>
        <aside className="metro-confirmation-card">
          <span>APPOINTMENTS BY CONFIRMATION</span>
          <h2>Know the details before you travel.</h2>
          <p>We confirm service availability, the exact venue, timing and current rates directly. This city page is not a published branch address.</p>
          <Link className="btn" href="/contact-us.html">Ask about {location.city} <span aria-hidden="true">↗</span></Link>
        </aside>
      </div>

      <section className="metro-location-section">
        <div className="eyebrow">TREATMENT OPTIONS</div>
        <h2>Find the style that feels right.</h2>
        <div className="metro-treatment-list">
          <article><h3>Massage</h3><p>Compare flowing Swedish massage, focused deep tissue and aromatherapy options.</p><Link href="/treatments.html">Explore massage treatments →</Link></article>
          <article><h3>Facial care</h3><p>Ask about a gentle facial ritual and share any skin sensitivities before booking.</p><Link href="/treatments/radiance-facial.html">Explore facial care →</Link></article>
          <article><h3>Body rituals</h3><p>Find out whether a warm stone treatment or botanical body polish suits your visit.</p><Link href="/treatments.html">View the full menu →</Link></article>
        </div>
      </section>

      <section className="metro-location-section metro-visit-guide">
        <div className="eyebrow">PLANNING A VISIT IN {location.city.toUpperCase()}</div>
        <h2>A few details make the experience easier.</h2>
        <ol>
          <li><b>Ask about availability.</b><span>Share your preferred day, time and treatment so the spa can confirm what is currently possible.</span></li>
          <li><b>Confirm the venue.</b><span>Request the exact address and directions before you make travel plans.</span></li>
          <li><b>Share what matters.</b><span>Mention pressure preferences, allergies, sensitivities or access needs before your appointment.</span></li>
          <li><b>Arrive with time to settle.</b><span>Plan to arrive a few minutes early and speak up if you need an adjustment during the session.</span></li>
        </ol>
      </section>

      <section className="metro-location-section metro-location-faq" aria-labelledby="location-faq-title">
        <div className="eyebrow">LOCAL VISIT FAQs</div>
        <h2 id="location-faq-title">Spa questions for {location.city}.</h2>
        {faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
      </section>

      <div className="article-bottom"><Link className="text-link" href="/location.html">Browse all city pages →</Link><Link className="btn" href="/treatments.html">Explore treatments <span aria-hidden="true">↗</span></Link></div>
    </section>
  </>;
}
