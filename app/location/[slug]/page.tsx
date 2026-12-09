import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProfileGrid from "@/components/ProfileGrid";
import { locations, profiles } from "@/lib/data";
import { createPageMetadata } from "@/lib/seo";
export function generateStaticParams() { return locations.map((location) => ({ slug: `${location.slug}.html` })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const location = locations.find((item) => item.slug === slug.replace(/\.html$/, ""));
  if (!location) return { title: "Creator community", robots: { index: false, follow: false } };
  return createPageMetadata({ title: `${location.title} creators`, description: location.summary, path: `/location/${location.slug}.html`, image: location.image });
}
export default async function CreatorCommunityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const location = locations.find((item) => item.slug === slug.replace(/\.html$/, "")); if (!location) notFound();
  const creators = profiles.filter((profile) => profile.area.toLowerCase() === location.title.toLowerCase());
  return <><section className="page-hero"><div className="wrap"><div className="eyebrow"><Link href="/location.html">CREATOR COMMUNITY</Link> / CAMSESSION</div><h1 className="page-title">{location.title}</h1><p className="muted">{location.summary}</p><div className="location-detail-image"><Image src={location.image} alt={`${location.title} community artwork`} fill priority sizes="(max-width: 700px) 100vw, 1180px"/></div></div></section><section className="page-content wrap"><div className="section-head"><div><div className="eyebrow">CREATOR PREVIEWS</div><h2>Meet creators from {location.title}</h2></div><span className="muted">{creators.length} previews</span></div><ProfileGrid items={creators}/><div className="article-bottom"><Link className="btn alt" href="/location.html">← All communities</Link></div></section></>;
}
