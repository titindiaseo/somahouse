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

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(directorySchema) }} />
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
      <div className="article-bottom"><Link className="btn" href="/contact-us.html">Ask about an appointment <span aria-hidden="true">↗</span></Link></div>
    </section>
  </>;
}
