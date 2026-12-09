import Image from "next/image";
import Link from "next/link";
import { profiles } from "@/lib/data";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
export const metadata: Metadata = createPageMetadata({ title: "Creator gallery", description: "Browse creator preview artwork from the CamSession community.", path: "/gallery.html" });
export default function Page() { return <><section className="page-hero"><div className="wrap"><div className="eyebrow">CAMSESSION COMMUNITY</div><h1 className="page-title">Creator gallery</h1><p className="muted">A visual introduction to the creators in our website preview.</p></div></section><section className="page-content wrap"><div className="gallery-grid">{profiles.map((profile)=><Link className="gallery-card" href={`/profile/${profile.slug}.html`} key={profile.slug}><div className="gallery-image"><Image src={profile.image} alt={`${profile.name}, CamSession preview`} fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"/></div><h3>{profile.name}</h3><p className="muted">{profile.room} · preview profile</p></Link>)}</div><p className="notice">Sample profiles and images illustrate the website design. Creator details are not connected to live accounts.</p></section></>; }
