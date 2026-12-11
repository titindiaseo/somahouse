import Link from "next/link";
import { metroLocations } from "@/lib/locations";
export default function Footer() {
  return <footer className="footer"><div className="wrap">
    <div className="footer-grid">
      <div><div className="footer-brand">Soma House</div><p>A considered pause in the middle of everyday life. Thoughtful spa rituals, attentive hands and a little room to exhale.</p><p>Every treatment is adapted to your comfort. Please share any sensitivities or preferences before we begin.</p></div>
      <div><b>Explore</b><Link href="/treatments.html">All treatments</Link><Link href="/price.html">Treatment guide</Link><Link href="/gallery.html">The spa</Link><Link href="/blog.html">Wellness journal</Link></div>
      <div><b>Plan your visit</b><Link href="/contact-us.html">Book a treatment</Link><Link href="/faq.html">Frequently asked questions</Link><Link href="/about.html">Our approach</Link><Link href="/location.html">Visit the spa</Link></div>
      <div><b>Information</b><Link href="/privacy.html">Privacy</Link><Link href="/terms.html">Terms</Link></div>
    </div>
    <section className="footer-location-links" aria-labelledby="footer-location-title">
      <h2 id="footer-location-title">Explore spa pages by city</h2>
      <ul>{metroLocations.slice(0, 20).map((location) => <li key={location.slug}><Link href={`/location/${location.slug}`}>{location.city}</Link></li>)}</ul>
      <Link className="footer-location-all" href="/location.html">See all 50 city pages →</Link>
    </section>
    <div className="copyright">© {new Date().getFullYear()} Soma House Spa. Treatment descriptions are for relaxation and general wellbeing; they are not medical advice.</div>
  </div></footer>;
}
