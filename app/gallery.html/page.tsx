import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { spaPhotos } from "@/lib/data";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({ title: "The spa", description: "A first look at the Soma House Spa experience and treatment rituals.", path: "/gallery.html" });

export default function Page() {
  return <>
    <section className="page-hero"><div className="wrap"><div className="eyebrow">A FIRST LOOK</div><h1 className="page-title">The Soma House feeling.</h1><p className="muted">An unhurried welcome, thoughtful treatments and the freedom to make the experience your own.</p></div></section>
    <section className="page-content wrap"><div className="spa-gallery-grid">{spaPhotos.map((photo, index) => <figure key={photo.src}><div className={`spa-gallery-photo${index === 0 ? " spa-gallery-photo-tall" : ""}`}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 100vw, 45vw" /></div><figcaption><span>{String(index + 1).padStart(2, "0")} · A MOMENT OF CARE</span><h2>{index === 0 ? "Find a little space." : "Make room to unwind."}</h2><p>Thoughtful treatments and quiet moments, shaped around what feels right for you.</p></figcaption></figure>)}</div><div className="spa-gallery-note"><p>A look at the massage, facial and wellness moments that inspire Soma House.</p></div><div className="article-bottom"><Link href="/treatments.html" className="btn">Explore the treatments <span>↗</span></Link></div></section>
  </>;
}
