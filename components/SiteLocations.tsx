import Link from "next/link";
import { metroLocations } from "@/lib/locations";

export default function SiteLocations() {
  return <section className="site-locations-section" aria-labelledby="site-locations-title">
    <div className="wrap">
      <div className="site-locations-heading">
        <div>
          <div className="eyebrow">CITY GUIDE</div>
          <h2 id="site-locations-title">Spa planning, city by city.</h2>
          <p>Browse treatment information for 50 major Indian cities. Confirm appointment availability and the exact venue before travelling; these pages do not imply a local branch.</p>
        </div>
        <Link href="/location.html" className="site-locations-link">ALL CITY PAGES <span aria-hidden="true">↗</span></Link>
      </div>
      <ul className="site-locations-grid location-city-grid">
        {metroLocations.map((location) => <li key={location.slug}><Link href={`/location/${location.slug}`}><span>{location.state}</span><b>{location.city}</b><i aria-hidden="true">↗</i></Link></li>)}
      </ul>
    </div>
  </section>;
}
