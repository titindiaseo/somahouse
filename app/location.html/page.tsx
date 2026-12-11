import type { Metadata } from "next";
import Link from "next/link";
import { metroLocations } from "@/lib/locations";
import { createPageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/data";

export const metadata: Metadata = createPageMetadata({
  title: "Spa locations across India",
  description: "Browse Soma House Spa treatment and appointment information for 50 major Indian cities. Confirm current availability and venue details before visiting.",
  path: "/location.html",
  keywords: ["spa locations India", "massage spa cities India", "Soma House Spa locations"],
});

const locationFaqs = [
  { question: "Does every city page mean there is a local branch?", answer: "No. These pages help you explore treatment information by city. Contact Soma House to confirm current appointment availability and the exact venue before travelling." },
  { question: "How do I check if an appointment is available in my city?", answer: "Send an enquiry with your city, preferred treatment and timing. The spa will confirm whether an appointment can be arranged and share the venue details." },
  { question: "Can I request a particular massage or facial?", answer: "Yes. Browse the treatment menu and mention the style or session length you prefer. The spa can confirm current options when you enquire." },
  { question: "Where can I read about treatments before contacting the spa?", answer: "Visit the treatment menu for session descriptions and lengths, and read the FAQs for guidance about comfort, pressure and preparing for a visit." },
];

export default function LocationDirectoryPage() {
  const directorySchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Soma House Spa city guide",
    description: "Treatment and appointment planning information for 50 major Indian cities.",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: metroLocations.length,
      itemListElement: metroLocations.map((location, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: location.city,
        url: `${siteUrl}/location/${location.slug}`,
      })),
    },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: locationFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(directorySchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    <section className="page-hero">
      <div className="wrap">
        <div className="eyebrow">CITY GUIDE</div>
        <h1 className="page-title">Explore spa treatment information by city.</h1>
        <p className="muted">Choose a city to read about treatments and plan an enquiry. Appointment availability and exact venue details are confirmed directly before you travel.</p>
      </div>
    </section>
    <section className="page-content wrap metro-location-directory">
      <div className="metro-location-directory-heading">
        <div className="eyebrow">50 CITY PAGES</div>
        <h2>Find your city.</h2>
        <p className="muted">City pages provide local planning guidance; they do not indicate a confirmed branch address.</p>
      </div>
      <ul className="metro-city-grid">
        {metroLocations.map((location) => <li key={location.slug}><Link href={`/location/${location.slug}`}><span>{location.state}</span><strong>{location.city}</strong><i aria-hidden="true">↗</i></Link></li>)}
      </ul>
      <section className="metro-location-faq" aria-labelledby="location-directory-faq-title">
        <div className="eyebrow">LOCATION FAQs</div>
        <h2 id="location-directory-faq-title">Before you plan a visit.</h2>
        {locationFaqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
      </section>
      <div className="article-bottom"><Link className="btn" href="/contact-us.html">Ask about an appointment <span aria-hidden="true">↗</span></Link></div>
    </section>
  </>;
}
