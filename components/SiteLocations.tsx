import Link from "next/link";
import { categories } from "@/lib/data";
export default function SiteLocations() {
  return <section className="site-locations-section" aria-labelledby="community-rooms-title"><div className="wrap"><div className="site-locations-heading"><div><div className="eyebrow">FIND YOUR PEOPLE</div><h2 id="community-rooms-title">Rooms for every mood</h2><p>Pick a room to discover creators and conversation.</p></div><Link href="/Category.html" className="site-locations-link">ALL ROOMS <span aria-hidden="true">↗</span></Link></div><ul className="site-locations-grid">{categories.map((room, index) => <li key={room.slug}><Link href={`/Category/${room.slug}.html`}><span>{String(index + 1).padStart(2, "0")}</span><b>{room.title}</b><i aria-hidden="true">↗</i></Link></li>)}</ul></div></section>;
}
